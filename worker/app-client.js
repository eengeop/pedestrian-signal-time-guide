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
const locate = document.getElementById("map-locate");
const locationMessage = document.getElementById("location-message");
const catalog = new Map(), shown = new Set(), saved = new Set();
let selected = null, last = null, busy = false, serverKey = false, map = null, loadVersion = 0;
let locating = false;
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
  if (map) { map.moveTo(catalog.get(id), 1); renderMarkers(); }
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
  if (item.verificationMethod === "single-map-review") sub.textContent += " · 단일 시설·제어기 위치와 지도·데이터 제공 확인. 현장 육안 검증 전입니다.";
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
function renderMarkers(){
  if (!map) return;
  map.renderPins(catalog.values(), selected, id => {addCard(id);choose(id);}, ids => ids.forEach(addCard));
}
function locateMe(){
  if (!map || locating) return;
  if (window.isSecureContext === false) {
    locationMessage.textContent = "현재 위치는 HTTPS 보안 연결에서 사용할 수 있습니다.";
    return;
  }
  if (!navigator.geolocation) {
    locationMessage.textContent = "이 브라우저는 현재 위치를 지원하지 않습니다. 지도나 위치 목록을 이용해 주세요.";
    return;
  }
  locating = true; locate.disabled = true;
  locate.setAttribute("aria-label", "현재 위치 확인 중"); locate.title = "현재 위치 확인 중";
  locate.setAttribute("aria-busy", "true");
  map.showCurrentLocation(null);
  locationMessage.textContent = "현재 위치를 확인하고 있습니다. 위치 접근 요청이 표시되면 허용해 주세요.";
  function finish(message){
    locating = false; locate.disabled = false;
    locate.setAttribute("aria-label", "현재 위치"); locate.title = "현재 위치";
    locate.setAttribute("aria-busy", "false"); locationMessage.textContent = message;
  }
  function failed(error){
    const messages = {
      1:"위치 접근이 거부되었습니다. 브라우저의 사이트 설정에서 위치 권한을 허용한 뒤 다시 눌러 주세요.",
      2:"현재 위치를 확인할 수 없습니다. 기기의 위치 설정과 연결 상태를 확인한 뒤 다시 눌러 주세요.",
      3:"위치 확인 시간이 초과되었습니다. 다시 눌러 주세요."
    };
    finish(messages[error?.code] || "현재 위치를 확인하지 못했습니다. 잠시 후 다시 눌러 주세요.");
  }
  try {
    navigator.geolocation.getCurrentPosition(position => {
      const {latitude, longitude, accuracy} = position.coords || {};
      if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) { failed(); return; }
      map.showCurrentLocation({latitude, longitude});
      const precision = Number.isFinite(accuracy) && accuracy >= 0 ? "위치 오차 약 " + Math.max(1, Math.round(accuracy)).toLocaleString("ko-KR") + "m" : "위치 정확도 정보 없음";
      finish("파란 점이 확인한 내 위치입니다. " + precision + " · 다시 누르면 갱신됩니다.");
    }, failed, {enableHighAccuracy:true, timeout:10000, maximumAge:0});
  } catch { failed(); }
}
locate.addEventListener("click", locateMe);
async function loadViewport(){
  if (!map) return;
  const version = ++loadVersion, bbox = map.bounds().join(",");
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
  } catch { if (version === loadVersion) document.getElementById("map-note").textContent = "위치 목록을 불러오지 못했습니다. 지도를 다시 움직여 주세요."; }
}
async function loadSaved(){
  try {
    const response = await fetch("/api/my-crosswalks", { cache: "no-store" });
    if (!response.ok) throw Error();
    const data = await response.json();
    for (const item of data.crosswalks) { catalog.set(item.id, item); saved.add(item.id); addCard(item.id); }
    updateSaveButtons(); renderMarkers();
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
loadSaved();
fetch("/api/config", { cache: "no-store" }).then(response => { if(!response.ok)throw Error();return response.json(); }).then(async data => {
  serverKey = !!data.serverKeyConfigured; resetSignal();
  const maps = await window.PedestrianMap.load(data.kakaoMapJsKey);
  map = window.PedestrianMap.create(maps, document.getElementById("map"));
  locate.disabled = false;
  document.querySelectorAll("button[data-map-lat]").forEach(button => {button.disabled=false;button.addEventListener("click", () => {
    map.moveTo({latitude:Number(button.dataset.mapLat),longitude:Number(button.dataset.mapLon)});
  });});
  const areaSelect=document.getElementById("map-area"); areaSelect.disabled=false;
  areaSelect.addEventListener("change",()=>{
    const option=areaSelect.selectedOptions[0];
    if(option?.dataset.mapLat)map.moveTo({latitude:Number(option.dataset.mapLat),longitude:Number(option.dataset.mapLon)});
  });
  map.onIdle(loadViewport); loadViewport();
}).catch(error => {
  document.getElementById("map").textContent = error.message || "지도 설정을 불러오지 못했습니다. 잠시 후 새로고침해 주세요.";
  document.getElementById("map").classList.add("map-error");
  document.getElementById("map-note").hidden = true;
  locationMessage.textContent = "지도가 준비되지 않아 현재 위치로 이동할 수 없습니다.";
});
})();`;
