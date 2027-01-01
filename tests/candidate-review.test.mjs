import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { buildCandidateQueue, emptyReviewState, recordReviewDecision, exportReviewBatch, validateReviewState } from "../scripts/candidate-review.mjs";
import { createReviewServer } from "../scripts/review-candidates.mjs";
import { reviewedSeoulBatches } from "../worker/catalog-reviewed-batches.js";
import { importReviewedCrosswalks } from "../scripts/import-reviewed-crosswalks.mjs";
import { planCandidateReview } from "../scripts/plan-candidate-review.mjs";

function fixture() {
  const b = structuredClone(reviewedSeoulBatches[0]), cross = b.crossings[0], field = cross.signalDirection;
  const mapping = { mappingSources: { candidatesSha256: "a".repeat(64), connectionsSha256: "b".repeat(64) },
    candidates: [{ ...cross, district: b.district, address: b.name, sourceDate: b.checkedOn,
      intersections: [{ intersectionId: b.intersectionId, name: b.name, latitude: cross.latitude, longitude: cross.longitude, distanceMeters: 30 }],
      mapping: { intersectionId: b.intersectionId, suggestedSignalDirection: field, reasons: [], inferredIngressBearingDegrees: 90 } }] };
  const check = { ...b.signalCheck, intersectionId: b.intersectionId, httpStatus: 200,
    directions: { [field]: { ...b.observedFields[field], available: true } } };
  return { mapping, checks: [check], manifests: [], catalog: [], state: emptyReviewState(mapping), now: Date.parse(check.checkedAt) + 1000, field, cross };
}
const decision = (f, action = "approve-map", patch = {}) => ({ expectedRevision: f.state.revision, facilityId: f.cross.facilityId,
  action, checkedBy: "합성 검증", reference: "https://github.com/example/repo/issues/1", note: "합성 지도 검수 근거입니다. 실제 현장 확인 아님.", reason: "geometry", ...patch });
const row = f => buildCandidateQueue(f).rows[0];
const metadata = { checkedBy: "합성 검증", reference: "https://github.com/example/repo/issues/1" };

test("제공·만료·미관측·필드 누락·특수 시간값을 다른 상태로 분류하고 운영 승인으로 승격하지 않음", () => {
  const f = fixture(); assert.equal(row(f).status, "geometry-review"); assert.equal(row(f).geometry, "pending");
  assert.equal(row({ ...f, now: f.now + 86400001 }).observation.state, "stale-available");
  assert.equal(row({ ...f, checks: [] }).status, "needs-signal-check");
  const missing = structuredClone(f); missing.checks[0].directions[f.field] = { available: false };
  assert.equal(row(missing).status, "signal-missing");
  for (const bad of [36001, 1.2, "", null]) {
    const invalid = structuredClone(f); invalid.checks[0].directions[f.field].remainingTenths = bad;
    assert.equal(row(invalid).status, "invalid-observation");
  }
  const delayed = structuredClone(f); delayed.checks[0].directions[f.field].transmittedAt -= 10000;
  assert.equal(row(delayed).status, "invalid-observation");
});

test("원본 경고는 유지하고 일반 경로 우회·기존 교차로 중복 묶음 추가를 막음", () => {
  const f = fixture(); f.mapping.candidates[0].mapping.reasons = ["no-straight-group"];
  assert.equal(row(f).status, "geometry-warning");
  assert.throws(() => recordReviewDecision(f, decision(f), f.now), /매핑 근거/);
  assert.deepEqual(f.mapping.candidates[0].mapping.reasons, ["no-straight-group"]);
  const merged = fixture(); merged.catalog = [{ status: "approved", intersectionId: merged.checks[0].intersectionId, facilityId: "06-9999999999" }];
  assert.equal(row(merged).status, "geometry-warning"); assert.throws(() => recordReviewDecision(merged, decision(merged), merged.now));
});

test("단일 시설의 유일 보행 필드도 기존 공통 검증 조건에 맞을 때만 제안", () => {
  const f = fixture(), c = f.mapping.candidates[0]; c.intersections[0].distanceMeters = 3; c.mapping.reasons = ["near-center", "no-straight-group"];
  assert.equal(row(f).kind, "standalone"); assert.equal(row(f).routeAllowed, true);
  c.mapping.reasons.push("shared-field"); assert.equal(row(f).routeAllowed, false);
  c.mapping.reasons = ["near-center"]; f.checks[0].directions.nt = { available: true }; f.checks[0].directions.et = { available: true };
  assert.equal(row(f).routeAllowed, false);
});

test("과거 보류·부분 제외를 숨기지 않고 시설별 근거를 보존하며 원본 불일치 승인을 재사용하지 않음", () => {
  const f = fixture(), id = f.cross.facilityId;
  f.manifests = [{ file: "old.json", review: { mappingSources: f.mapping.mappingSources, checkedOn: "2026-01-01", checkedBy: "이전 검토자",
    intersections: [{ intersectionId: f.checks[0].intersectionId, status: "approved", facilityIds: [], excludedWarningFacilityIds: [id], roadReview: "진입 방향 불명확" }] } }];
  assert.equal(row(f).status, "held"); assert.match(row(f).history[0].note, /방향/);
  assert.throws(() => recordReviewDecision(f, decision(f), f.now), /보류 해제/);
  const wrongHash = structuredClone(f); wrongHash.manifests[0].review.mappingSources = { ...wrongHash.mapping.mappingSources, candidatesSha256: "c".repeat(64) };
  assert.equal(row(wrongHash).geometry, "pending"); assert.equal(row(wrongHash).history.length, 1);
  assert.equal(row(wrongHash).history[0].compatible, false);
});

test("지도 완료·신호 누락으로 보류된 과거 기록은 지도 재검토 대신 관측 재확인으로 연결", () => {
  const f = fixture();
  f.manifests = [{ file: "old.json", review: { ...metadata, checkedOn: "2026-01-01", mappingSources: f.mapping.mappingSources,
    intersections: [{ intersectionId: f.checks[0].intersectionId, status: "held", mapStatus: "approved", mapApprovedFacilityIds: [f.cross.facilityId],
      facilityIds: [f.cross.facilityId], roadReview: "지도 대조 완료", signalHeldFacilities: [{ facilityId: f.cross.facilityId, reason: "미제공" }] }] } }];
  assert.equal(row(f).geometry, "approved"); assert.equal(row(f).status, "ready");
  f.now += 86400001; assert.equal(row(f).status, "needs-refresh");
});

test("보류 → 명시적 재개 → 지도 완료의 이력과 동시 수정 충돌을 보존", () => {
  const f = fixture(); f.state = recordReviewDecision(f, decision(f, "hold"), f.now);
  assert.equal(row(f).status, "held"); assert.equal(f.state.revision, 1);
  assert.throws(() => recordReviewDecision(f, decision(f, "approve-map"), f.now));
  assert.throws(() => recordReviewDecision(f, decision(f, "reopen", { expectedRevision: 0 }), f.now), /다른 창/);
  f.state = recordReviewDecision(f, decision(f, "reopen"), f.now + 1);
  f.state = recordReviewDecision(f, decision(f), f.now + 2);
  assert.deepEqual(f.state.events.map(e => e.action), ["hold", "reopen", "approve-map"]);
  assert.equal(row(f).status, "ready");
  assert.throws(() => recordReviewDecision(f, decision(f, "hold", { note: "" }), f.now));
  assert.throws(() => recordReviewDecision(f, decision(f, "hold", { reason: "unknown" }), f.now));
});

test("지원된 시설은 과거 보류와 무관하게 지원으로 표시하고 검토 변경 대상에서 제외", () => {
  const f = fixture(); f.state = recordReviewDecision(f, decision(f, "hold"), f.now);
  f.catalog = [{ ...f.cross, status: "approved", intersectionId: f.checks[0].intersectionId }];
  assert.equal(row(f).status, "published"); assert.equal(row(f).history.length, 1);
  assert.throws(() => recordReviewDecision(f, decision(f, "reopen"), f.now));
  const queue = buildCandidateQueue(f); assert.equal(Object.values(queue.summary.statusCounts).reduce((a, b) => a + b), 1);
});

test("미검토·보류는 내보내지 않고 지도 완료 묶음은 실제 가져오기와 동일하게 판정", () => {
  const f = fixture(); assert.throws(() => exportReviewBatch(f, [f.cross.facilityId], metadata, f.now));
  f.state = recordReviewDecision(f, decision(f), f.now);
  const result = exportReviewBatch(f, [f.cross.facilityId], metadata, f.now);
  assert.equal(result.validation.importReady, true);
  assert.equal(importReviewedCrosswalks(f.mapping, result.review, f.checks, [], f.now)[0].crossings.length, 1);
  const old = exportReviewBatch(f, [f.cross.facilityId], metadata, f.now + 86400001);
  assert.equal(old.validation.importReady, false); assert.match(old.validation.importErrors[0], /24시간/);
  assert.equal(old.review.intersections[0].mapCheckedOn, result.review.intersections[0].mapCheckedOn);
  assert.throws(() => exportReviewBatch(f, [f.cross.facilityId, f.cross.facilityId], metadata, f.now));
});

test("원본 해시·불완전 이력 불일치 시 저장 파일을 버리고 새로 시작하지 않음", () => {
  const f = fixture(); f.state.mappingSources = { ...f.state.mappingSources, candidatesSha256: "c".repeat(64) };
  assert.throws(() => validateReviewState(f.state, f.mapping), /덮어쓰지/);
  f.state = emptyReviewState(f.mapping); f.state.revision = 1;
  assert.throws(() => validateReviewState(f.state, f.mapping));
});

test("한 교차로의 여러 시설을 한 검토 묶음으로 내보내고 개별 검토 주체도 남김", () => {
  const f = fixture(), c = structuredClone(f.mapping.candidates[0]);
  const other = f.field === "nt" ? "et" : "nt"; c.facilityId = "06-9999999998"; c.mapping.suggestedSignalDirection = other;
  f.mapping.candidates.push(c); f.checks[0].directions[other] = structuredClone(f.checks[0].directions[f.field]);
  f.state = recordReviewDecision(f, decision(f), f.now);
  f.state = recordReviewDecision(f, decision(f, "approve-map", { facilityId: c.facilityId, checkedBy: "다른 검토자" }), f.now + 1);
  const result = exportReviewBatch(f, [f.cross.facilityId, c.facilityId], metadata, f.now + 2);
  assert.equal(result.validation.importReady, true); assert.equal(result.review.intersections.length, 1);
  assert.equal(result.review.intersections[0].facilityIds.length, 2);
  assert.deepEqual(result.review.facilityReviews.map(r => r.checkedBy), ["합성 검증", "다른 검토자"]);
});

test("오프라인 목록 생성으로 기본 검토 이력 파일을 덮어쓰지 못함", async () => {
  await assert.rejects(planCandidateReview("data-work/mapping.json", "data-work/candidate-review-state.json"), /덮어쓸/);
});

test("로컬 서버는 신호 호출 없이 파일 영속·재시작 복원·동시 탭 충돌·외부 쓰기 차단", async () => {
  const f = fixture(), root = await mkdtemp(resolve(tmpdir(), "signal-workbench-")), dataRoot = resolve(root, "data-work"), reviewsRoot = resolve(root, "reviews");
  const statePath = resolve(dataRoot, "state.json"), mappingPath = resolve(dataRoot, "mapping.json");
  await mkdir(dataRoot); await mkdir(reviewsRoot); await writeFile(mappingPath, JSON.stringify(f.mapping));
  await writeFile(resolve(dataRoot, `signal-${f.checks[0].intersectionId}.json`), JSON.stringify(f.checks[0]));
  const settings = { mappingPath, statePath, dataRoot, reviewsRoot, catalog: [] };
  let server;
  const start = async () => { server = await createReviewServer(settings); await new Promise(resolve => server.listen(0, "127.0.0.1", resolve)); return `http://127.0.0.1:${server.address().port}`; };
  const stop = () => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); });
  try {
    let base = await start(), config = await fetch(base + "/config").then(r => r.json());
    const post = (path, data, patch = {}) => fetch(base + path, { method: "POST", headers: { Origin: base, "X-Review-Token": config.token, "Content-Type": "application/json", ...patch }, body: JSON.stringify(data) });
    const request = decision(f, "hold", { note: "한글 근거를 파일로 보존" });
    assert.equal((await post("/decision", request, { Origin: "https://example.com" })).status, 403);
    assert.equal((await post("/decision", decision(f))).status, 400); // Map confirmation absent.
    assert.equal((await post("/decision", request)).status, 200);
    assert.equal((await post("/decision", request)).status, 409);
    assert.equal(JSON.parse(await readFile(statePath, "utf8")).events[0].note, request.note);
    assert.equal((await fetch(base + "/../package.json")).status, 404);
    await stop(); base = await start();
    const report = await fetch(base + "/report").then(r => r.json());
    assert.equal(report.revision, 1); assert.equal(report.rows[0].status, "held");
    assert.equal((await fetch(base + "/client.js")).status, 200);
  } finally { if (server?.listening) await stop(); await rm(root, { recursive: true, force: true }); }
});
