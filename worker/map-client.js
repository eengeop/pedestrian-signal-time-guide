// Shared by the service and the local review tool. Only the public JavaScript key belongs here.
export const mapClient = String.raw`(function(){
let loading;
function load(key){
  if (!/^[a-f0-9]{32}$/i.test(key || "")) return Promise.reject(Error("카카오맵 연결이 준비 중입니다. 등록한 횡단보도는 아래에서 사용할 수 있습니다."));
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    let finished = false;
    const finish = (error, maps) => {
      if (finished) return;
      finished = true; clearTimeout(timeout);
      if (error) { script.remove(); reject(error); } else resolve(maps);
    };
    const fail = () => finish(Error("카카오맵을 불러오지 못했습니다. 잠시 후 새로고침해 주세요."));
    const timeout = setTimeout(fail, 15000);
    script.src = "https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&appkey=" + encodeURIComponent(key);
    script.async = true;
    script.onerror = fail;
    script.onload = () => {
      try {
        if (!window.kakao?.maps?.load) { fail(); return; }
        window.kakao.maps.load(() => {
          if (!window.kakao.maps.Map) { fail(); return; }
          finish(null, window.kakao.maps);
        });
      } catch { fail(); }
    };
    document.head.append(script);
  });
  return loading;
}
function create(maps, container, options = {}){
  const position = item => new maps.LatLng(item.latitude, item.longitude);
  const map = new maps.Map(container, { center: position(options.center || {latitude:37.6096353,longitude:127.0779762}), level: options.level || 4 });
  map.addControl(new maps.ZoomControl(), maps.ControlPosition.RIGHT);
  map.setKeyboardShortcuts(true);
  if (options.scrollwheel === false) map.setZoomable(false);
  let overlays = [], pins = new Map(), currentLocation = null;
  function clear(){ overlays.forEach(overlay => overlay.setMap(null)); overlays = []; }
  function moveTo(item, level = 2){ map.setLevel(level); map.setCenter(position(item)); }
  function showCurrentLocation(item){
    if (currentLocation) currentLocation.setMap(null);
    currentLocation = null;
    if (!item) return;
    const dot = document.createElement("span");
    dot.className = "current-location-dot";
    dot.setAttribute("role", "img"); dot.setAttribute("aria-label", "확인한 내 위치");
    currentLocation = new maps.CustomOverlay({map, content:dot, position:position(item), xAnchor:.5, yAnchor:.5, zIndex:2});
    moveTo(item);
  }
  function fitCrosswalks(group){
    const bounds = new maps.LatLngBounds();
    group.forEach(item => bounds.extend(position(item)));
    map.setBounds(bounds, 48, 48, 64, 48);
  }
  function renderPins(items, selected, onSelect, onExpand){
    const bounds = map.getBounds(), projection = map.getProjection(), groups = new Map();
    for (const item of items) {
      const point = position(item);
      if (!bounds.contain(point)) continue;
      const pixel = projection.containerPointFromCoords(point);
      // At street level, preserve distinct crossing locations instead of grouping
      // non-overlapping pins merely because they land in the same grid cell.
      const key = map.getLevel() <= 2 ? item.latitude + ":" + item.longitude
        : Math.floor(pixel.x / 56) + ":" + Math.floor(pixel.y / 56);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    const next = new Map();
    for (const group of groups.values()) {
      const first = group[0], clustered = group.length > 1;
      const key = group.map(item => item.id).sort().join("|");
      let pin = pins.get(key);
      if (!pin) {
        const button = document.createElement("button"); button.type = "button";
        button.textContent = clustered ? String(group.length) : "🚶";
        button.title = clustered ? group.length + "곳의 횡단보도" : first.name;
        button.setAttribute("aria-label", button.title);
        button.addEventListener("click", () => {
          if (!clustered) { onSelect(first.id); return; }
          const samePosition = group.every(item => item.latitude === first.latitude && item.longitude === first.longitude);
          if (samePosition) { moveTo(first, 1); onExpand(group.map(item => item.id)); }
          else fitCrosswalks(group);
        });
        const overlay = new maps.CustomOverlay({map, content:button, position:position(first), xAnchor:.5, yAnchor:.5, clickable:true, zIndex:3});
        pin = {button, overlay};
      }
      pin.button.className = "marker" + (clustered ? " cluster-marker" : selected === first.id ? " selected-marker" : "");
      if (!clustered) pin.button.setAttribute("aria-pressed", String(selected === first.id));
      next.set(key, pin);
    }
    for (const [key,pin] of pins) if (!next.has(key)) pin.overlay.setMap(null);
    pins = next;
  }
  function review(point, centers, nearby){
    clear();
    function dot(item, kind, label){
      const node = document.createElement("span"); node.className = "review-dot " + kind;
      node.title = label; node.setAttribute("aria-label", label);
      overlays.push(new maps.CustomOverlay({map,position:position(item),content:node,xAnchor:.5,yAnchor:.5,zIndex:kind === "facility" ? 4 : 2}));
    }
    for (const item of nearby) dot(item,"nearby",item.facilityId);
    for (const item of centers) dot(item,"intersection",item.intersectionId + " " + item.name);
    if (centers.length) overlays.push(new maps.Polyline({map,path:[position(centers[0]),position(point)],strokeColor:"#145da0",strokeWeight:2,strokeStyle:"dash",zIndex:1}));
    dot(point,"facility",point.facilityId);
    moveTo(point);
  }
  // The SDK must be told when the mobile container changes size.
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(() => { const center = map.getCenter(); map.relayout(); map.setCenter(center); });
    observer.observe(container);
  }
  return {
    moveTo, showCurrentLocation, renderPins, review, clear,
    bounds(){ const bounds=map.getBounds(), sw=bounds.getSouthWest(), ne=bounds.getNorthEast(); return [sw.getLat(),sw.getLng(),ne.getLat(),ne.getLng()]; },
    onIdle(callback){ maps.event.addListener(map,"idle",callback); }
  };
}
window.PedestrianMap = {load, create};
})();`;
