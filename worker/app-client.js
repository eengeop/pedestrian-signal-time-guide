export const appClient = String.raw`(function(){
const cards = document.getElementById("crosswalk-cards");
const empty = document.getElementById("crosswalk-empty");
const timer = document.getElementById("timer");
const tag = document.getElementById("tag");
const light = document.getElementById("light");
const label = document.getElementById("label");
const detail = document.getElementById("detail");
const updated = document.getElementById("updated");
const check = document.getElementById("check");
const catalog = new Map(), shown = new Set(), saved = new Set();
let selected = null, last = null, busy = false, serverKey = false, map = null, layer = null, loadVersion = 0;
localStorage.removeItem("pedestrian-signal-api-key");
localStorage.removeItem("pedestrian-selected-signal");

function show(title, color, caption, value, note){
  tag.textContent = title; tag.className = "tag" + (color ? " " + color : "");
  light.className = "light" + (color === "red" || color === "green" ? " " + color : "");
  label.textContent = caption; timer.textContent = value;
  timer.className = "timer" + (color === "red" || color === "green" ? "" : " muted");
  detail.textContent = note;
}
function resetSignal(){
  last = null; updated.textContent = "최근 확인: —";
  check.disabled = !selected || !serverKey || busy;
  document.getElementById("query-note").textContent = !selected ? "횡단보도를 먼저 선택하세요" : !serverKey ? "운영자 신호 연결 대기 중" : "버튼을 누를 때 1회 조회";
  show("확인 전", "amber", "신호 정보", selected && serverKey ? "신호 확인을 누르세요" : "확인할 횡단보도를 선택하세요", "조회 결과는 참고용입니다.");
}
function choose(id){
  if (!catalog.has(id)) return;
  selected = id;
  document.getElementById("selected-name").textContent = catalog.get(id).name;
  cards.querySelectorAll("[data-crosswalk-id]").forEach(card => card.classList.toggle("primary", card.dataset.crosswalkId === id));
  resetSignal();
  if (map) renderMarkers();
}
async function save(id, button){
  button.disabled = true;
  const method = saved.has(id) ? "DELETE" : "POST";
  try {
    const response = await fetch("/api/my-crosswalks", { method, headers: { "content-type": "application/json" }, body: JSON.stringify({ id }), cache: "no-store" });
    if (!response.ok) throw Error();
    if (method === "POST") saved.add(id); else saved.delete(id);
    button.textContent = saved.has(id) ? "등록 해제" : "내 횡단보도로 등록";
    button.setAttribute("aria-pressed", String(saved.has(id)));
    document.getElementById("crosswalk-message").textContent = saved.has(id) ? "내 횡단보도에 등록했습니다." : "등록을 해제했습니다.";
  } catch {
    document.getElementById("crosswalk-message").textContent = "저장하지 못했습니다. 다시 시도해 주세요.";
  } finally { button.disabled = false; }
}
function addCard(id){
  const item = catalog.get(id);
  if (!item || shown.has(id)) return;
  shown.add(id); empty.hidden = true;
  const card = document.createElement("article"); card.className = "card crosswalk-card"; card.dataset.crosswalkId = id;
  const head = document.createElement("div"); head.className = "cardhead";
  const title = document.createElement("h3"); title.className = "place"; title.textContent = item.name;
  const badge = document.createElement("span"); badge.className = "tag green"; badge.textContent = "신호 조회 가능";
  head.append(title, badge);
  const sub = document.createElement("p"); sub.className = "sub";
  sub.textContent = item.coordinatePrecision === "intersection"
    ? "서울시 실시간 신호 · 핀은 교차로 기준 위치입니다. 실제 횡단보도 위치를 확인하세요."
    : "서울시 실시간 신호 · " + item.direction;
  if (item.verificationMethod === "rule-map-review") sub.textContent += " · 공식 규칙·지도 대조 및 데이터 제공 확인. 현장 육안 검증 전입니다.";
  const actions = document.createElement("div"); actions.className = "crosswalk-actions";
  const chooseButton = document.createElement("button"); chooseButton.type = "button"; chooseButton.textContent = "이 횡단보도 선택"; chooseButton.addEventListener("click", () => choose(id));
  const saveButton = document.createElement("button"); saveButton.type = "button"; saveButton.textContent = saved.has(id) ? "등록 해제" : "내 횡단보도로 등록";
  saveButton.setAttribute("aria-pressed", String(saved.has(id)));
  saveButton.addEventListener("click", () => save(id, saveButton));
  actions.append(chooseButton, saveButton); card.append(head, sub, actions); cards.append(card);
}
function updateSaveButtons(){
  cards.querySelectorAll("[data-crosswalk-id]").forEach(card => {
    const button = card.querySelector(".crosswalk-actions button:last-child"), isSaved = saved.has(card.dataset.crosswalkId);
    button.textContent = isSaved ? "등록 해제" : "내 횡단보도로 등록";
    button.setAttribute("aria-pressed", String(isSaved));
  });
}
function markerIcon(label, clustered, active){
  const node = document.createElement("div"); node.className = "marker" + (clustered ? " cluster-marker" : active ? " selected-marker" : ""); node.textContent = label;
  return L.divIcon({ className: "", html: node.outerHTML, iconSize: [38,38], iconAnchor: [19,19] });
}
function renderMarkers(){
  if (!map || !layer) return;
  layer.clearLayers();
  const groups = new Map();
  for (const item of catalog.values()) {
    if (!map.getBounds().contains([item.latitude, item.longitude])) continue;
    const point = map.latLngToLayerPoint([item.latitude, item.longitude]);
    const key = Math.floor(point.x / 56) + ":" + Math.floor(point.y / 56);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  for (const group of groups.values()) {
    const first = group[0], clustered = group.length > 1;
    const marker = L.marker([first.latitude, first.longitude], { icon: markerIcon(clustered ? String(group.length) : "🚶", clustered, selected === first.id), keyboard: true });
    marker.bindTooltip(clustered ? group.length + "곳의 횡단보도" : first.name);
    marker.on("click", () => {
      if (!clustered) { addCard(first.id); choose(first.id); return; }
      if (map.getZoom() < 18) map.fitBounds(L.latLngBounds(group.map(item => [item.latitude, item.longitude])).pad(0.5), { maxZoom: Math.min(18, map.getZoom() + 2) });
      else group.forEach(item => addCard(item.id));
    });
    layer.addLayer(marker);
  }
}
async function loadViewport(){
  if (!map) return;
  const version = ++loadVersion, bounds = map.getBounds();
  const bbox = [bounds.getSouth(), bounds.getWest(), bounds.getNorth(), bounds.getEast()].join(",");
  try {
    const response = await fetch("/api/crosswalks?bbox=" + encodeURIComponent(bbox), { cache: "no-store" });
    if (!response.ok) throw Error();
    const data = await response.json();
    if (version !== loadVersion) return;
    for (const item of data.crosswalks) catalog.set(item.id, item);
    renderMarkers();
    document.getElementById("map-note").textContent = data.crosswalks.length
      ? "서울시 지원 횡단보도 " + data.crosswalks.length + "곳 · 핀을 눌러 선택하세요"
      : "현재 화면에 지원 횡단보도가 없습니다. 신호 조회는 서울시 내 지원 지점에서 제공됩니다.";
  } catch { document.getElementById("map-note").textContent = "위치 목록을 불러오지 못했습니다. 지도를 다시 움직여 주세요."; }
}
async function loadSaved(){
  try {
    const response = await fetch("/api/my-crosswalks", { cache: "no-store" });
    if (!response.ok) throw Error();
    const data = await response.json();
    for (const item of data.crosswalks) { catalog.set(item.id, item); saved.add(item.id); addCard(item.id); }
    updateSaveButtons();
  } catch { document.getElementById("crosswalk-message").textContent = "등록한 횡단보도를 불러오지 못했습니다."; }
}
function clock(){
  if (!last) return;
  const age = (Date.now() - last.transmittedAt) / 1000;
  if (age < -3 || age > 180) { last = null; show("다시 확인", "amber", "신호 정보", "신호 확인 필요", "조회한 정보가 오래됐습니다. 버튼을 눌러 다시 확인하세요."); return; }
  const sec = last.remainingTenths / 10 - Math.max(0, age);
  const red = last.state === "stop-And-Remain";
  const green = last.state === "protected-Movement-Allowed" || last.state === "permissive-Movement-Allowed";
  if (!red && !green) { show("확인 필요", "amber", "신호 정보", "상태 확인 필요", "신호 상태를 해석할 수 없습니다."); return; }
  if (green) { show("현장 확인", "amber", "신호 정보", "현장 신호 확인", "조회 당시 보행 허용 데이터가 수신됐습니다. 실제 신호와 달랐던 사례가 있어 초록 표시를 숨겼습니다."); return; }
  if (sec <= 0) { last = null; show("다시 확인", "amber", "신호 정보", "신호 확인 필요", "예상 시간이 지났습니다. 현재 신호를 다시 조회하세요."); return; }
  const n = Math.ceil(sec);
  show("빨간불", "red", "초록불까지 예상", Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"), "한 번 조회한 값을 기준으로 계산 중입니다. 실제 신호와 다를 수 있습니다.");
}
async function refresh(){
  if (busy || !selected || !serverKey) return;
  const requested = selected; busy = true; check.disabled = true;
  show("조회 중", "amber", "신호 정보", "확인 중", "서울시 데이터를 조회하고 있습니다.");
  try {
    const response = await fetch("/api/signal?signal=" + encodeURIComponent(requested), { cache: "no-store" });
    const body = await response.json();
    if (!response.ok) throw Error(body.error || "신호 조회 실패");
    if (requested !== selected) return;
    last = body;
    updated.textContent = "최근 확인: " + new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    clock();
  } catch (error) {
    if (requested !== selected) return;
    last = null; show("조회 실패", "amber", "신호 정보", "조회할 수 없음", error.message || "연결 상태를 확인하세요.");
  } finally { busy = false; check.disabled = !selected || !serverKey; }
}
check.addEventListener("click", refresh);
resetSignal(); setInterval(clock, 250);
fetch("/api/config", { cache: "no-store" }).then(response => response.json()).then(data => { serverKey = !!data.serverKeyConfigured; resetSignal(); }).catch(() => {});
loadSaved();
if (window.L) {
  map = L.map("map", { zoomControl: true, scrollWheelZoom: false }).setView([37.6096353,127.0779762], 16);
  document.querySelectorAll("[data-map-lat]").forEach(button => button.addEventListener("click", () => {
    map.setView([Number(button.dataset.mapLat), Number(button.dataset.mapLon)], 18);
  }));
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap contributors" }).addTo(map);
  layer = L.layerGroup().addTo(map); map.on("moveend", loadViewport); loadViewport();
} else document.getElementById("map").textContent = "지도를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
})();`;
