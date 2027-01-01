const $ = id => document.getElementById(id);
const text = (tag, value) => { const el = document.createElement(tag); el.textContent = value; return el; };
let config, report, map, filtered = [], currentId = null, busy = false;
const batch = new Set();
async function json(url, data) {
  const response = await fetch(url, data ? { method: "POST", headers: { "Content-Type": "application/json", "X-Review-Token": config.token }, body: JSON.stringify(data) } : {});
  const value = await response.json(); if (!response.ok) throw Error(value.error || "요청 실패"); return value;
}
function message(value) { $("message").textContent = value; }
const current = () => report?.rows.find(r => r.facilityId === currentId);
const canExport = row => row && !row.published && row.geometry === "approved" && row.routeAllowed && !row.blockers.length;
function buttons() {
  const row = current(), index = filtered.findIndex(r => r.facilityId === currentId);
  $("prev").disabled = busy || index <= 0; $("next").disabled = busy || index < 0 || index === filtered.length - 1;
  $("map-confirmed").disabled = busy || !map || !row || row.published || !row.routeAllowed || row.geometry === "held" || !!row.blockers.length;
  $("approve").disabled = $("map-confirmed").disabled || !$("map-confirmed").checked;
  $("hold").disabled = busy || !row || row.published;
  $("reopen").disabled = busy || !row || row.published || row.geometry !== "held";
  $("add").disabled = busy || !canExport(row) || batch.has(currentId) || batch.size >= 200;
  $("remove").disabled = busy || !batch.has(currentId);
  $("add-reviewed").disabled = busy || !filtered.some(canExport);
  $("export").disabled = busy || !batch.size;
  $("refresh").disabled = busy;
}
function showBatch() {
  $("batch-count").textContent = `${batch.size}곳 선택 · 화면 필터를 바꿔도 선택은 유지됩니다.`;
  $("batch-list").replaceChildren(...[...batch].map(id => text("li", `${report.rows.find(r => r.facilityId === id)?.name || "대상 없음"} · ${id}`)));
  buttons();
}
function show() {
  const row = current(); $("detail").replaceChildren(); $("history").replaceChildren();
  $("map-confirmed").checked = false; $("note").value = "";
  if (map) map.clear();
  if (!row) { $("detail").append(text("p", "해당 후보가 없습니다. 다른 상태를 선택하세요.")); buttons(); return; }
  $("choice").value = row.facilityId;
  $("detail").append(text("h2", row.name), text("p", row.address || row.district));
  const dl = text("dl", "");
  const observations = { available: "24시간 이내 제공", "stale-available": "과거 제공 · 24시간 만료", missing: "선택 필드 미제공", unobserved: "관측 없음", invalid: "관측 오류" };
  for (const [key, value] of [["작업 상태", config.queueLabels[row.status]], ["시설", row.facilityId], ["교차로", row.intersectionId],
    ["선택 필드", `${row.signalDirection || "미정"} · ${row.kind === "standalone" ? "단일 시설 경로" : "일반 규칙 경로"}`],
    ["계산 제안", row.mapping.suggestedSignalDirection], ["중심 거리", `${row.intersections[0].distanceMeters}m`],
    ["추정 진입각", `${row.mapping.inferredIngressBearingDegrees.toFixed(1)}°`],
    ["지도 검토", { approved: "검토 완료", held: "보류", pending: "미검토" }[row.geometry]],
    ["저장 관측", observations[row.observation.state]], ["관측 시각", row.observation.checkedAt || "없음"],
    ["제공 필드", row.observation.availableFields.join(", ") || "없음"]]) dl.append(text("dt", key), text("dd", value));
  $("detail").append(dl);
  if (row.geometry === "held") $("detail").append(text("p", `보류 분류: ${config.holdLabels[row.active.reason] || "기존 보류 · 원문 사유 확인"}`));
  for (const warning of [...row.mapping.reasons.map(r => config.reviewReasons[r] || r), ...row.blockers, row.observation.reason, row.importError].filter(Boolean)) {
    const p = text("p", warning); p.className = "warning"; $("detail").append(p);
  }
  for (const event of row.history) $("history").append(text("li", `${event.checkedOn || event.recordedAt} · ${event.checkedBy || "주체 미기록"} · ${event.action}\n${event.note || "근거 미기록"}\n출처: ${event.source}${event.compatible ? "" : " (원본 해시 불일치: 승인 재사용 안 함)"}`));
  if (!row.history.length) $("history").append(text("li", "이전 검토 기록 없음"));
  if (map) {
    try { map.review(row, row.intersections, report.rows.filter(r => r.facilityId !== row.facilityId && Math.abs(r.latitude - row.latitude) <= .001 && Math.abs(r.longitude - row.longitude) <= .0015)); }
    catch { map = null; $("map-status").textContent = "지도 표시 실패 · 지도 일치 저장을 잠갔습니다. 새로고침해 주세요."; }
  }
  buttons();
}
function filter(preferredId = currentId) {
  const query = $("search").value.trim().toLowerCase(), status = $("status").value, observation = $("observation").value, reason = $("reason").value, holdReason = $("hold-filter").value;
  filtered = report.rows.filter(row => (status === "all" || (status === "recommended" ? ["ready", "geometry-review", "needs-refresh"].includes(row.status) : row.status === status))
    && (observation === "all" || row.observation.state === observation)
    && (reason === "all" || (reason === "none" ? !row.mapping.reasons.length : row.mapping.reasons.includes(reason)))
    && (holdReason === "all" || (row.geometry === "held" && (row.active.reason || "legacy") === holdReason))
    && [row.facilityId, row.address, row.district, ...row.intersections.map(i => `${i.intersectionId} ${i.name}`)].join(" ").toLowerCase().includes(query));
  currentId = filtered.some(r => r.facilityId === preferredId) ? preferredId : filtered[0]?.facilityId || null;
  $("report-count").textContent = `${filtered.length.toLocaleString()}곳 · 우선순위 → 구 → 교차로 순`;
  $("choice").replaceChildren(...filtered.map(row => { const o = text("option", `${row.district} ${row.name} · ${row.signalDirection || "?"} · ${row.facilityId.slice(-4)} · ${config.queueLabels[row.status]}`); o.value = row.facilityId; return o; }));
  show(); showBatch();
}
async function refresh(preferredId = currentId) {
  report = await json("/report");
  $("summary").replaceChildren(...Object.entries(report.summary.statusCounts).map(([status, count]) => { const span = text("span", `${config.queueLabels[status]} ${count.toLocaleString()}`); span.className = "badge"; return span; }));
  const dl = text("dl", "");
  for (const [reason, count] of Object.entries(report.summary.reasonCounts)) dl.append(text("dt", config.reviewReasons[reason] || reason), text("dd", count));
  for (const [reason, count] of Object.entries(report.summary.holdReasonCounts)) dl.append(text("dt", `보류: ${config.holdLabels[reason] || "기존 원문 확인"}`), text("dd", count));
  $("overview").replaceChildren(text("p", `원천 후보 ${report.rows.length.toLocaleString()}곳 · 지원 목록 ${report.summary.publishedCatalogRecords.toLocaleString()}곳 · 검토 이력 ${report.summary.reviewedFacilities.toLocaleString()}곳 · 저장 버전 ${report.revision}`), dl);
  filter(preferredId);
}
async function decide(action) {
  if (busy || !current()) return;
  const row = current(), oldIndex = filtered.findIndex(r => r.facilityId === row.facilityId);
  const nextId = [...filtered.slice(oldIndex + 1), ...filtered.slice(0, oldIndex)].find(r => !r.published && r.geometry === "pending")?.facilityId || row.facilityId;
  busy = true; buttons();
  try {
    await json("/decision", { expectedRevision: report.revision, facilityId: row.facilityId, action,
      checkedBy: $("reviewer").value, note: $("note").value, reference: $("reference").value, reason: $("hold-reason").value, mapConfirmed: !!map && $("map-confirmed").checked });
    await refresh($("auto-next").checked ? nextId : row.facilityId);
    message("검토 이력을 로컬 파일에 저장했습니다. 운영 목록·신호 API는 변경하지 않았습니다.");
  } catch (error) { message(error.message); }
  finally { busy = false; buttons(); }
}
function addRows(rows) {
  for (const row of rows) if (canExport(row) && batch.size < 200) batch.add(row.facilityId);
  showBatch();
}
try {
  config = await json("/config");
  for (const [value, label] of Object.entries(config.queueLabels)) { const o = text("option", label); o.value = value; $("status").append(o); }
  for (const [value, label] of Object.entries(config.reviewReasons)) { const o = text("option", label); o.value = value; $("reason").append(o); }
  for (const [value, label] of Object.entries(config.holdLabels)) {
    for (const id of ["hold-reason", "hold-filter"]) { const o = text("option", label); o.value = value; $(id).append(o); }
  }
  await refresh();
  for (const id of ["status", "observation", "reason", "hold-filter"]) $(id).onchange = () => filter();
  $("search").oninput = () => filter();
  $("choice").onchange = () => { currentId = $("choice").value; show(); };
  for (const [id, delta] of [["prev", -1], ["next", 1]]) $(id).onclick = () => { currentId = filtered[filtered.findIndex(r => r.facilityId === currentId) + delta]?.facilityId; show(); };
  $("refresh").onclick = () => refresh().catch(error => message(error.message));
  $("map-confirmed").onchange = buttons;
  $("approve").onclick = () => decide("approve-map"); $("hold").onclick = () => decide("hold"); $("reopen").onclick = () => decide("reopen");
  $("add").onclick = () => addRows([current()]); $("add-reviewed").onclick = () => addRows(filtered);
  $("remove").onclick = () => { batch.delete(currentId); showBatch(); };
  $("export").onclick = async () => {
    busy = true; buttons();
    try {
      const result = await json("/export", { expectedRevision: report.revision, facilityIds: [...batch], checkedBy: $("reviewer").value, reference: $("reference").value });
      const url = URL.createObjectURL(new Blob([JSON.stringify(result.review, null, 2) + "\n"], { type: "application/json" }));
      const a = text("a", ""); a.href = url; a.download = "seoul-batch-map-review.json"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
      $("export-status").textContent = result.validation.importReady ? "기존 가져오기 검증 통과. PR 승인 전이며 운영에 반영되지 않았습니다." : `지도 검토 기록만 내보냈습니다. 운영 가져오기 차단: ${result.validation.importErrors.join(" / ")}`;
    } catch (error) { message(error.message); }
    finally { busy = false; buttons(); }
  };
  try {
    const maps = await window.PedestrianMap.load(config.kakaoMapJsKey);
    map = window.PedestrianMap.create(maps, $("map"));
    $("map-status").textContent = "배경지도 © Kakao · 실제 도로 진입·횡단 표시를 대조한 뒤 확인란을 선택하세요."; show();
  } catch (error) {
    $("map-status").textContent = `${error.message} 지도 일치 기록은 잠겨 있습니다. 보류·분류 조회는 계속 사용할 수 있습니다.`;
    map = null; buttons();
  }
} catch (error) { message(error.message); }
