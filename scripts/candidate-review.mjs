// Offline review model. Saved observations are evidence, never live countdowns.
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { validStandaloneEvidence } from "../worker/catalog-batch.js";
import { parseSeoulSignal } from "../worker/signal-response.js";
import { importReviewedCrosswalks } from "./import-reviewed-crosswalks.mjs";

export const queueLabels = {
  "geometry-review": "지도 검토 우선", "needs-refresh": "지도 완료 · 관측 재확인 필요",
  "ready": "가져오기 검증 통과", "held": "보류 · 사유 확인", "needs-signal-check": "저장 관측 없음",
  "signal-missing": "선택 필드 미제공 관측", "invalid-observation": "관측 오류 · 시간값 확인",
  "geometry-warning": "구조·연결 근거 추가 필요", "published": "지원 목록에 반영됨"
};
export const holdLabels = {
  geometry: "실제 도로 방향 불명확", position: "시설·제어기 위치 불명확", split: "램프·교통섬·분리 구간",
  metadata: "연결 자료 추가 확인", signal: "보행 필드 제공 재확인", other: "기타 근거 확인"
};
const fields = ["nt", "ne", "et", "se", "st", "sw", "wt", "nw"];
const sameSources = (a, b) => a?.candidatesSha256 === b?.candidatesSha256 && a?.connectionsSha256 === b?.connectionsSha256;
export function assertSources(sources) {
  if (![sources?.candidatesSha256, sources?.connectionsSha256].every(s => /^[a-f0-9]{64}$/.test(s || "")))
    throw Error("원본 후보·연결 자료 해시가 필요합니다.");
}
export const koreanDate = now => new Date(now).toLocaleDateString("en-CA", { timeZone: "Asia/Seoul" });

export function emptyReviewState(mapping) {
  assertSources(mapping.mappingSources);
  return { version: 1, mappingSources: mapping.mappingSources, revision: 0, events: [] };
}
export function validateReviewState(state, mapping) {
  assertSources(mapping.mappingSources);
  if (state?.version !== 1 || !sameSources(state.mappingSources, mapping.mappingSources)
    || !Array.isArray(state.events) || state.revision !== state.events.length)
    throw Error("검토 저장 파일의 버전·원본 해시·이력을 확인하세요. 기존 파일을 덮어쓰지 않습니다.");
  const ids = new Set(mapping.candidates.map(c => c.facilityId));
  for (const [i, event] of state.events.entries()) {
    if (event.revision !== i + 1 || !ids.has(event.facilityId) || !["approve-map", "hold", "reopen"].includes(event.action)
      || !event.note?.trim() || !event.checkedBy?.trim() || !Number.isFinite(Date.parse(event.recordedAt))
      || (event.action === "approve-map" && (!fields.includes(event.signalDirection) || !/^https:\/\/github\.com\/[^\s]+$/.test(event.reference || "")))
      || (event.action === "hold" && !Object.hasOwn(holdLabels, event.reason))) throw Error("검토 이력이 불완전합니다.");
  }
}

function historicalReviews(manifests, mapping) {
  const history = new Map();
  for (const { file, review } of [...manifests].sort((a, b) => String(a.review.checkedOn).localeCompare(String(b.review.checkedOn)) || a.file.localeCompare(b.file))) {
    for (const entry of review.intersections || []) {
      const ids = new Set([...(entry.facilityIds || []), ...(entry.heldFacilityIds || []), ...(entry.excludedWarningFacilityIds || []),
        ...(entry.unavailableFacilityIds || []), ...(entry.mapApprovedFacilityIds || []), ...(entry.signalHeldFacilities || []).map(f => f.facilityId)]);
      for (const facilityId of ids) {
        const explicitlyHeld = [...(entry.heldFacilityIds || []), ...(entry.excludedWarningFacilityIds || [])].includes(facilityId);
        const approved = !explicitlyHeld && (entry.mapApprovedFacilityIds?.includes(facilityId)
          || (entry.mapStatus === "approved" && entry.facilityIds?.includes(facilityId))
          || (entry.status === "approved" && entry.facilityIds?.includes(facilityId)));
        const signalHeld = entry.unavailableFacilityIds?.includes(facilityId) || entry.signalHeldFacilities?.some(f => f.facilityId === facilityId);
        const event = { source: file, intersectionId: entry.intersectionId, compatible: sameSources(review.mappingSources, mapping.mappingSources),
          action: approved ? "approve-map" : signalHeld ? "signal-held" : "hold", note: entry.roadReview,
          checkedBy: review.checkedBy, checkedOn: entry.mapCheckedOn || review.checkedOn, kind: entry.kind,
          signalDirection: entry.standaloneSignalDirection, reason: signalHeld ? "signal" : "legacy", reference: review.reference };
        if (!history.has(facilityId)) history.set(facilityId, []);
        history.get(facilityId).push(event);
      }
    }
  }
  return history;
}

function observationFor(check, field, now) {
  if (!check) return { state: "unobserved", checkedAt: null, ageHours: null, availableFields: [] };
  const time = Date.parse(check.checkedAt), age = now - time;
  const base = { checkedAt: check.checkedAt, ageHours: Number.isFinite(age) ? Math.round(age / 360000) / 10 : null,
    availableFields: fields.filter(f => check.directions?.[f]?.available === true), fresh: Number.isFinite(age) && age >= 0 && age <= 86400000 };
  if (!Number.isFinite(age) || age < 0 || check.httpStatus !== 200) return { ...base, state: "invalid", reason: "응답 시각·HTTP 상태 확인" };
  const value = check.directions?.[field];
  if (value?.available !== true) return { ...base, state: "missing", reason: value?.reason || "선택 보행 필드 관측 없음" };
  try {
    parseSeoulSignal({ itstId: check.intersectionId, trsmUtcTime: value.transmittedAt,
      [field + "PdsgStatNm"]: value.state, [field + "PdsgRmdrCs"]: value.remainingTenths },
    { intersectionId: check.intersectionId, signalDirection: field }, time);
    return { ...base, state: base.fresh ? "available" : "stale-available" };
  } catch (error) { return { ...base, state: "invalid", reason: error.message }; }
}

export function buildCandidateQueue({ mapping, checks = [], manifests = [], catalog = [], state = emptyReviewState(mapping), now = Date.now() }) {
  validateReviewState(state, mapping);
  const latest = new Map(), history = historicalReviews(manifests, mapping), counts = new Map();
  for (const check of checks) {
    const previousTime = Date.parse(latest.get(check.intersectionId)?.checkedAt), time = Date.parse(check.checkedAt);
    if (!latest.has(check.intersectionId) || (Number.isFinite(time) && (!Number.isFinite(previousTime) || time > previousTime))) latest.set(check.intersectionId, check);
  }
  for (const event of state.events) {
    if (!history.has(event.facilityId)) history.set(event.facilityId, []);
    history.get(event.facilityId).push({ ...event, source: "local-state", compatible: true, checkedOn: koreanDate(Date.parse(event.recordedAt)) });
  }
  const published = new Set(catalog.filter(c => c.status === "approved").map(c => c.facilityId).filter(Boolean));
  const publishedControllers = new Set(catalog.filter(c => c.status === "approved").map(c => c.intersectionId));
  for (const c of mapping.candidates) counts.set(c.mapping.intersectionId, (counts.get(c.mapping.intersectionId) || 0) + 1);
  const rows = mapping.candidates.map(c => {
    const events = history.get(c.facilityId) || [], active = events.filter(e => e.compatible && e.intersectionId === c.mapping.intersectionId).at(-1);
    const check = latest.get(c.mapping.intersectionId), provided = fields.filter(f => check?.directions?.[f]?.available === true);
    const standaloneField = provided.length === 1 ? provided[0] : null;
    const single = { candidateFacilityCount: counts.get(c.mapping.intersectionId), candidateIntersectionCount: c.intersections.length,
      centerDistanceMeters: c.intersections[0].distanceMeters, providedDirections: provided,
      originalSuggestedDirection: c.mapping.suggestedSignalDirection, originalReasons: c.mapping.reasons };
    const standaloneAllowed = validStandaloneEvidence(single, standaloneField);
    const defaultKind = c.mapping.reasons.length === 0 ? "general" : standaloneAllowed ? "standalone" : null;
    const kind = active?.action === "approve-map" ? active.kind || "general" : defaultKind;
    const signalDirection = kind === "standalone" ? active?.signalDirection || standaloneField : c.mapping.suggestedSignalDirection;
    const routeAllowed = kind === "standalone" ? validStandaloneEvidence(single, signalDirection) : kind === "general" && c.mapping.reasons.length === 0;
    const observation = observationFor(check, signalDirection, now);
    const geometry = active?.action === "approve-map" ? "approved" : active?.action === "hold" ? "held" : "pending";
    const blockers = [...(!routeAllowed ? ["현행 가져오기 조건에 맞는 매핑 근거 필요"] : []),
      ...(publishedControllers.has(c.mapping.intersectionId) && !published.has(c.facilityId) ? ["기존 교차로 묶음과 합치는 별도 검토 필요"] : [])];
    let status = published.has(c.facilityId) ? "published" : geometry === "held" ? "held" : blockers.length ? "geometry-warning"
      : geometry === "approved" ? "needs-refresh" : ["available", "stale-available"].includes(observation.state) ? "geometry-review"
      : observation.state === "unobserved" ? "needs-signal-check" : observation.state === "missing" ? "signal-missing" : "invalid-observation";
    // Only the unchanged production importer can declare a reviewed candidate ready.
    let importError = null;
    if (geometry === "approved" && status !== "published" && !blockers.length) {
      try {
        importReviewedCrosswalks(mapping, { mappingSources: mapping.mappingSources, checkedOn: active.checkedOn,
          checkedBy: active.checkedBy, reference: active.reference, intersections: [reviewEntry(c, { kind, signalDirection, active })] }, [check].filter(Boolean), catalog, now);
        status = "ready";
      } catch (error) { importError = error.message; }
    }
    return { ...c, intersectionId: c.mapping.intersectionId, name: c.intersections[0].name, kind, signalDirection, geometry, observation,
      status, blockers, routeAllowed, history: events, active: active || null, importError, published: published.has(c.facilityId) };
  });
  const order = ["ready", "geometry-review", "needs-refresh", "needs-signal-check", "signal-missing", "invalid-observation", "geometry-warning", "held", "published"];
  rows.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status) || a.district.localeCompare(b.district, "ko")
    || Number(a.intersectionId) - Number(b.intersectionId) || a.facilityId.localeCompare(b.facilityId));
  const statusCounts = Object.fromEntries(Object.keys(queueLabels).map(s => [s, 0])), reasonCounts = {}, observationCounts = {}, holdReasonCounts = {};
  for (const row of rows) {
    statusCounts[row.status]++;
    observationCounts[row.observation.state] = (observationCounts[row.observation.state] || 0) + 1;
    if (row.geometry === "held" && !row.published) holdReasonCounts[row.active.reason || "legacy"] = (holdReasonCounts[row.active.reason || "legacy"] || 0) + 1;
    for (const reason of row.mapping.reasons) reasonCounts[reason] = (reasonCounts[reason] || 0) + 1;
  }
  return { generatedAt: new Date(now).toISOString(), mappingSources: mapping.mappingSources, revision: state.revision,
    summary: { candidateFacilities: rows.length, publishedCatalogRecords: catalog.filter(c => c.status === "approved").length,
      statusCounts, reasonCounts, observationCounts, holdReasonCounts, reviewedFacilities: rows.filter(r => r.history.length).length }, rows };
}

function reviewEntry(c, { kind, signalDirection, active }) {
  return { intersectionId: c.mapping.intersectionId, status: "approved", mapStatus: "approved", mapCheckedOn: active.checkedOn,
    roadReview: `${c.facilityId}: ${active.note}`, facilityIds: [c.facilityId], mapApprovedFacilityIds: [c.facilityId],
    ...(kind === "standalone" ? { kind, standaloneSignalDirection: signalDirection } : {}) };
}

export function recordReviewDecision(inputs, decision, now = Date.now()) {
  const state = inputs.state || emptyReviewState(inputs.mapping);
  if (decision.expectedRevision !== state.revision) throw Error("다른 창에서 검토가 변경됐습니다. 목록을 새로고침하세요.");
  const row = buildCandidateQueue({ ...inputs, state, now }).rows.find(r => r.facilityId === decision.facilityId);
  if (!row || row.published || !["approve-map", "hold", "reopen"].includes(decision.action)) throw Error("검토 대상·동작을 확인하세요.");
  if (typeof decision.note !== "string" || !decision.note.trim() || decision.note.length > 4000
    || typeof decision.checkedBy !== "string" || !decision.checkedBy.trim() || decision.checkedBy.length > 100)
    throw Error("검토 주체와 실제 확인한 근거·보류 사유를 입력하세요.");
  if (decision.action === "approve-map" && (!row.routeAllowed || row.geometry === "held" || row.blockers.length))
    throw Error("보류 해제 또는 매핑 근거 보완이 먼저 필요합니다. 계산 경고를 우회할 수 없습니다.");
  if (decision.action === "hold" && !Object.hasOwn(holdLabels, decision.reason)) throw Error("보류 사유 분류가 필요합니다.");
  if (decision.action === "approve-map" && !/^https:\/\/github\.com\/[^\s]+$/.test(decision.reference || "")) throw Error("지도 검토의 GitHub 작업 이슈 URL이 필요합니다.");
  const event = { revision: state.revision + 1, facilityId: row.facilityId, intersectionId: row.intersectionId,
    action: decision.action, note: decision.note.trim(), checkedBy: decision.checkedBy.trim(), recordedAt: new Date(now).toISOString(),
    ...(decision.action === "approve-map" ? { kind: row.kind, signalDirection: row.signalDirection, reference: decision.reference } : {}),
    ...(decision.action === "hold" ? { reason: decision.reason } : {}) };
  return { ...state, revision: event.revision, events: [...state.events, event] };
}

export function exportReviewBatch(inputs, facilityIds, metadata, now = Date.now()) {
  if (!Array.isArray(facilityIds) || !facilityIds.length || facilityIds.length > 200 || new Set(facilityIds).size !== facilityIds.length)
    throw Error("서로 다른 후보 1~200곳을 선택하세요.");
  if (!metadata.checkedBy?.trim() || !/^https:\/\/github\.com\/[^\s]+$/.test(metadata.reference || "")) throw Error("검토 주체와 GitHub 작업 이슈 URL이 필요합니다.");
  const queue = buildCandidateQueue({ ...inputs, now }), byId = new Map(queue.rows.map(r => [r.facilityId, r])), grouped = new Map();
  for (const id of facilityIds) {
    const row = byId.get(id);
    if (!row || row.published || row.geometry !== "approved" || !row.routeAllowed || row.blockers.length)
      throw Error("지도 검토 완료 후보만 내보낼 수 있습니다: " + id);
    const entry = reviewEntry(row, row);
    if (!grouped.has(row.intersectionId)) grouped.set(row.intersectionId, entry);
    else {
      const group = grouped.get(row.intersectionId);
      if (group.kind || entry.kind || group.mapCheckedOn !== entry.mapCheckedOn) throw Error("유형·지도 검토 날짜가 다른 묶음을 분리하세요.");
      group.facilityIds.push(id); group.mapApprovedFacilityIds.push(id); group.roadReview += "\n" + entry.roadReview;
    }
  }
  const review = { checkedOn: koreanDate(now), checkedBy: metadata.checkedBy.trim(), reference: metadata.reference,
    facilityReviews: facilityIds.map(id => { const r = byId.get(id); return { facilityId: id, checkedBy: r.active.checkedBy,
      checkedOn: r.active.checkedOn, reference: r.active.reference, source: r.active.source }; }),
    mappingSources: inputs.mapping.mappingSources, intersections: [...grouped.values()] };
  const importErrors = [];
  try { importReviewedCrosswalks(inputs.mapping, review, inputs.checks, inputs.catalog, now); }
  catch (error) { importErrors.push(error.message); }
  return { review, validation: { importReady: !importErrors.length, importErrors,
    notice: "지도 검토 기록입니다. 최신 관측·기존 가져오기 검증·PR 승인을 거쳐야 운영에 반영됩니다." } };
}

export async function loadReviewInputs(mappingPath, dataRoot, reviewsRoot, catalog, state) {
  const mapping = JSON.parse(await readFile(mappingPath, "utf8")), checks = [], manifests = [];
  for (const file of (await readdir(dataRoot)).filter(f => /^signal-\d+\.json$/.test(f)).sort()) {
    const check = JSON.parse(await readFile(resolve(dataRoot, file), "utf8"));
    if (`signal-${check.intersectionId}.json` !== file) throw Error("관측 파일명과 교차로 ID가 다릅니다: " + file);
    checks.push(check);
  }
  for (const file of (await readdir(reviewsRoot)).filter(f => f.endsWith(".json")).sort())
    manifests.push({ file, review: JSON.parse(await readFile(resolve(reviewsRoot, file), "utf8")) });
  return { mapping, checks, manifests, catalog, state: state || emptyReviewState(mapping) };
}
