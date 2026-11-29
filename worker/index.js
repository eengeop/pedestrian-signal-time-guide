import { authPage } from "./auth-page.js";
import { currentUser, handleAuth } from "./auth.js";
import { guidePage, handleGuidePopup } from "./guide.js";

const page = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#f2f6f1">
<meta name="description" content="보행자 신호등의 상태와 남은 시간을 확인하는 서비스">
<title>보행자 신호등 시간 안내</title>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<style>
:root{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#183427;background:#f2f6f1}*{box-sizing:border-box}body{margin:0;min-width:320px}button,input{font:inherit}.shell{max-width:760px;margin:auto;padding:25px 18px 70px}.top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:28px}.top form .clear{margin:0}.brand{font-size:21px;font-weight:850;letter-spacing:-.05em}.brand span{display:inline-grid;place-items:center;width:34px;height:34px;margin-right:8px;border-radius:11px;background:#214f33;color:white}.pill{font-size:11px;font-weight:750;padding:8px 11px;border:1px solid #d7e2d8;border-radius:99px;background:white;color:#587060}h1{font-size:clamp(32px,6vw,48px);line-height:1.12;letter-spacing:-.07em;margin:0 0 10px}.intro{margin:0 0 22px;color:#607968;font-size:14px;line-height:1.6}.route{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:14px;font-size:12px;font-weight:700;color:#526e59}.route b{color:#1b3c29}.route i{font-style:normal;color:#9aad9b}.mapwrap{height:300px;position:relative;border-radius:23px;overflow:hidden;border:1px solid #d6e3d5;background:#e4eede;box-shadow:0 12px 32px #25422b12}#map{height:100%}.mapnote{position:absolute;z-index:500;left:12px;bottom:12px;max-width:calc(100% - 24px);padding:8px 11px;border-radius:99px;background:#fffffff0;color:#4c6651;font-size:11px;font-weight:700}.heading{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:28px 0 11px}.heading h2{margin:0;font-size:20px;letter-spacing:-.05em}.heading small{color:#7e9282;font-size:11px}.card{padding:19px;margin-bottom:12px;border:1px solid #dce7db;border-radius:21px;background:white;box-shadow:0 7px 23px #26402b0a}.card.primary{border-color:#b9d6b7}.cardhead{display:flex;justify-content:space-between;align-items:start;gap:10px}.place{font-size:17px;letter-spacing:-.04em;font-weight:800;margin:0 0 5px}.sub{font-size:12px;color:#809283;margin:0}.tag{white-space:nowrap;font-size:11px;font-weight:800;border-radius:99px;padding:7px 10px;background:#edf1ec;color:#617666}.tag.red{background:#ffe7e0;color:#b3442d}.tag.green{background:#e0f5df;color:#287344}.tag.amber{background:#fff1d5;color:#946806}.signalrow{display:flex;align-items:center;gap:16px;padding:20px 0 7px}.light{flex:none;width:54px;height:54px;border-radius:17px;background:#e9eee8;display:grid;place-items:center}.light:after{content:"";width:27px;height:27px;border-radius:50%;background:#b4c1b6}.light.red{background:#fff0ec}.light.red:after{background:#ec5946;box-shadow:0 0 0 7px #f8d2ca}.light.green{background:#e8f8e6}.light.green:after{background:#36ac61;box-shadow:0 0 0 7px #ccefd4}.label{color:#728b79;font-size:12px;font-weight:800}.timer{font-size:clamp(29px,6vw,42px);font-weight:850;letter-spacing:-.06em;font-variant-numeric:tabular-nums;line-height:1.2}.timer.muted{font-size:22px;letter-spacing:-.04em;color:#6d8371}.detail{font-size:12px;color:#718774;line-height:1.5;margin-top:6px}.micro{font-size:11px;color:#8c9f90;margin:9px 0 0}.notice{display:flex;gap:10px;border-radius:15px;padding:13px 14px;background:#eaf3e7;color:#4e6953;font-size:12px;line-height:1.55;margin-top:15px}.notice b{font-size:18px;line-height:1}details{border-top:1px solid #dce5dc;margin-top:25px;padding-top:19px}summary{cursor:pointer;font-weight:800;font-size:15px}details p{font-size:12px;line-height:1.6;color:#667e6b}.keyrow{display:flex;gap:8px;margin-top:11px}.keyrow input{flex:1;min-width:0;border:1px solid #cbd9ca;border-radius:12px;padding:12px;background:white}.keyrow button{border:0;border-radius:12px;padding:12px 15px;background:#214f33;color:white;font-weight:800}.clear{margin-top:12px;border:0;border-radius:10px;padding:9px 11px;background:#e5eee4;color:#245635;font-size:12px;font-weight:750}.links{display:flex;gap:13px;flex-wrap:wrap;margin-top:12px}.links a{font-size:12px;color:#236c3d;font-weight:750}.foot{margin-top:25px;font-size:11px;color:#849887;line-height:1.6}.marker{display:grid;place-items:center;width:34px;height:34px;border:3px solid #22633d;border-radius:50%;background:white;color:#174c2d;font-weight:900;font-size:12px;box-shadow:0 3px 10px #0003}.marker.end{border-color:#d38337;color:#92510e}@media(max-width:520px){.shell{padding:20px 15px 60px}.mapwrap{height:270px}.card{padding:16px}.pill{font-size:10px}}
.choice{width:100%;text-align:left;cursor:pointer}.choice[aria-pressed="true"]{border-color:#2b7549;box-shadow:0 0 0 2px #b9dbc2}.choosehint{display:block;font-size:12px;color:#617666;margin:10px 0 0}.query{border:0;border-radius:13px;padding:13px 18px;background:#214f33;color:white;font-weight:800;cursor:pointer}.query:disabled{background:#c5d0c6;color:#526653;cursor:not-allowed}.queryrow{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:15px}.queryrow span{font-size:12px;color:#617666}.selected-marker{background:#214f33;color:white;box-shadow:0 0 0 5px #b8d8bd}
.guide-dialog{width:min(90vw,390px);border:1px solid #dce7db;border-radius:21px;padding:0;background:white;box-shadow:0 24px 60px #14271955}.guide-dialog::backdrop{background:#102b1b99}.guide-link{display:block;padding:27px 25px 22px;color:#183427;text-decoration:none}.guide-link:hover,.guide-link:focus-visible{background:#f2f6f1}.guide-link strong{display:block;font-size:22px;letter-spacing:-.05em}.guide-link span{display:block;margin-top:9px;font-size:13px;color:#617666}.guide-actions{display:flex;gap:8px;padding:0 25px 25px}.guide-actions button{flex:1;border:0;border-radius:11px;padding:11px 8px;font:inherit;font-size:13px;font-weight:750;cursor:pointer}.guide-actions button:first-child{background:#e9f1e7;color:#245635}.guide-actions button:last-child{background:#214f33;color:white}.guide-error{min-height:1em;margin:0 25px 18px;color:#a22d22;font-size:12px}
</style>
</head>
<body><main class="shell">
<div class="top"><div class="brand"><span>🚶</span>보행자 신호등 시간 안내</div><div class="pill">먹골역 시범 지역</div><form action="/api/auth/logout" method="post"><button class="clear" type="submit">로그아웃</button></form></div>
<h1>확인할 횡단보도를<br>골라주세요.</h1>
<p class="intro">지도나 목록에서 횡단보도를 선택한 뒤 신호 확인 버튼을 누르세요. 버튼을 누를 때만 서울시 데이터를 조회합니다.</p>
<div class="route"><b>현재 지원 지역</b><i>·</i>서울 먹골역 인근</div>
<div class="mapwrap"><div id="map" aria-label="먹골역 시범 지역의 횡단보도 위치 지도"></div><div class="mapnote">지원 위치 안내 · 실제 보행 경로는 현장에서 확인</div></div>
<div class="heading"><h2>지원하는 횡단보도</h2><small>실제 신호를 우선 확인</small></div>
<button class="card choice" type="button" data-signal="community" aria-pressed="false"><span class="cardhead"><span><strong class="place">묵2동 주민센터 앞</strong><span class="sub" style="display:block">첫 번째 횡단보도</span></span><span class="tag">데이터 미확인</span></span><span class="choosehint">위치는 확인됐지만 실시간 보행신호는 아직 연결되지 않았습니다.</span></button>
<button class="card choice" type="button" data-signal="mega" aria-pressed="false"><span class="cardhead"><span><strong class="place">메가MGC커피 먹골중앙점 앞</strong><span class="sub" style="display:block">빨간불이 긴 두 번째 횡단보도</span></span><span class="tag green">신호 조회 가능</span></span></button>
<section class="card primary" id="signal-panel"><div class="cardhead"><div><h2 class="place" id="selected-name">선택한 횡단보도</h2><p class="sub">선택한 위치의 신호만 조회합니다.</p></div><span class="tag amber" id="tag">확인 전</span></div><div class="signalrow"><span class="light" id="light"></span><div><div class="label" id="label">신호 정보</div><div class="timer muted" id="timer" aria-live="polite">신호 확인을 누르세요</div><div class="detail" id="detail">조회 결과는 참고용입니다.</div></div></div><div class="queryrow"><button class="query" id="check" type="button">신호 확인</button><span id="query-note">버튼을 누를 때 1회 조회</span></div><p class="micro" id="updated">최근 확인: —</p></section>
<div class="notice"><b>ⓘ</b><span>현장 신호와 데이터가 달랐던 사례가 있습니다. 표시된 시간은 출발 계획에만 참고하고, 횡단 전에는 반드시 실제 신호등을 확인하세요.</span></div>
<p class="foot">지도 © OpenStreetMap 기여자 · 신호 자료 © 서울특별시. 이 화면은 공식 교통안전 안내를 대신하지 않습니다.</p>
</main>
<dialog class="guide-dialog" id="guide-dialog" aria-labelledby="guide-title"><a class="guide-link" id="guide-link" href="/guide"><strong id="guide-title">서비스 이용 가이드</strong><span>눌러서 가이드 화면으로 이동</span></a><div class="guide-actions"><button id="guide-hide" type="button">오늘 하루 보지 않기</button><button id="guide-close" type="button">닫기</button></div><p class="guide-error" id="guide-error" role="alert" aria-live="polite"></p></dialog>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
(function(){
var catalog={community:{name:"묵2동 주민센터 앞",available:false},mega:{name:"메가MGC커피 먹골중앙점 앞",available:true}};
var selectionStore="pedestrian-selected-signal";
localStorage.removeItem("pedestrian-signal-api-key");
var timer=document.getElementById("timer"),tag=document.getElementById("tag"),light=document.getElementById("light"),label=document.getElementById("label"),detail=document.getElementById("detail"),updated=document.getElementById("updated"),check=document.getElementById("check");
var serverKey=false,selected=localStorage.getItem(selectionStore)||"mega",last=null,busy=false,markers={};
if(!catalog[selected])selected="mega";
function show(t,c,l,v,d){tag.textContent=t;tag.className="tag"+(c?" "+c:"");light.className="light"+(c==="red"||c==="green"?" "+c:"");label.textContent=l;timer.textContent=v;timer.className="timer"+(c==="red"||c==="green"?"":" muted");detail.textContent=d}
function selectSignal(id){if(!catalog[id])return;selected=id;localStorage.setItem(selectionStore,id);last=null;updated.textContent="최근 확인: —";document.getElementById("selected-name").textContent=catalog[id].name;document.querySelectorAll("[data-signal]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.signal===id))});Object.keys(markers).forEach(function(k){var el=markers[k].getElement();if(el){var badge=el.querySelector(".marker");if(badge)badge.classList.toggle("selected-marker",k===id)}});check.disabled=!catalog[id].available||!serverKey;document.getElementById("query-note").textContent=!serverKey?"운영자 신호 연결 대기 중":catalog[id].available?"버튼을 누를 때 1회 조회":"이 위치의 실시간 신호 데이터 미확인";if(catalog[id].available)show("확인 전","amber","신호 정보",serverKey?"신호 확인을 누르세요":"신호 연결 대기 중","조회 결과는 참고용입니다.");else show("데이터 미확인","amber","신호 정보","현장 확인 필요","이 횡단보도의 신호 연결을 확인한 뒤 조회를 제공하겠습니다.")}
document.querySelectorAll("[data-signal]").forEach(function(b){b.addEventListener("click",function(){selectSignal(b.dataset.signal)})});
if(window.L){var map=L.map("map",{zoomControl:false,scrollWheelZoom:false});L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap contributors"}).addTo(map);var points=[[37.60960412,127.0760103,"묵2동 주민센터 앞","1","community"],[37.6096353,127.0779762,"메가MGC커피 앞 신호 인근","2","mega"],[37.6093643524,127.0781824676,"먹골역4번출구 정류장 07426","B",null]];points.forEach(function(p){var icon=L.divIcon({className:"",html:'<div class="marker'+(p[4]===selected?' selected-marker':p[4]?'':' end')+'">'+p[3]+'</div>',iconSize:[34,34],iconAnchor:[17,17]});var marker=L.marker([p[0],p[1]],{icon:icon}).addTo(map).bindPopup(p[2]);if(p[4]){markers[p[4]]=marker;marker.on("click",function(){selectSignal(p[4])})}});map.fitBounds(L.latLngBounds(points.map(function(p){return p.slice(0,2)})).pad(.3))}else{document.getElementById("map").textContent="지도를 불러오지 못했습니다. 아래 목록에서 선택하세요."}
function clock(){if(!last)return;var age=(Date.now()-last.transmittedAt)/1000;if(age< -3||age>180){last=null;show("다시 확인","amber","신호 정보","신호 확인 필요","조회한 정보가 오래됐습니다. 버튼을 눌러 다시 확인하세요.");return}var sec=last.remainingTenths/10-Math.max(0,age),red=last.state==="stop-And-Remain",green=last.state==="protected-Movement-Allowed"||last.state==="permissive-Movement-Allowed";if(!red&&!green){show("확인 필요","amber","신호 정보","상태 확인 필요","신호 상태를 해석할 수 없습니다.");return}if(green){show("현장 확인","amber","신호 정보","현장 신호 확인","조회 당시 보행 허용 데이터가 수신됐습니다. 실제 신호와 달랐던 사례가 있어 초록 표시를 숨겼습니다.");return}if(sec<=0){last=null;show("다시 확인","amber","신호 정보","신호 확인 필요","예상 시간이 지났습니다. 현재 신호를 다시 조회하세요.");return}var n=Math.ceil(sec),str=Math.floor(n/60)+":"+String(n%60).padStart(2,"0");show("빨간불","red","초록불까지 예상",str,"한 번 조회한 값을 기준으로 계산 중입니다. 실제 신호와 다를 수 있습니다.")}
async function refresh(){if(busy||!catalog[selected].available||!serverKey)return;var requested=selected;busy=true;check.disabled=true;show("조회 중","amber","신호 정보","확인 중","서울시 데이터를 조회하고 있습니다.");try{var res=await fetch("/api/signal?signal="+encodeURIComponent(requested),{cache:"no-store"}),body=await res.json();if(!res.ok)throw Error(body.error||"신호 조회 실패");if(requested!==selected)return;last=body;updated.textContent="최근 확인: "+new Date().toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit",second:"2-digit"});clock()}catch(e){if(requested!==selected)return;last=null;show("조회 실패","amber","신호 정보","조회할 수 없음",e.message||"연결 상태를 확인하세요.")}finally{busy=false;check.disabled=!catalog[selected].available||!serverKey}}
check.addEventListener("click",refresh);
selectSignal(selected);setInterval(clock,250);fetch("/api/config").then(function(r){return r.json()}).then(function(c){serverKey=!!c.serverKeyConfigured;selectSignal(selected)}).catch(function(){});
})();
</script>
<script>
(function(){
var dialog=document.getElementById("guide-dialog"),previousFocus=null;
function close(){dialog.close()}
document.getElementById("guide-close").addEventListener("click",close);
dialog.addEventListener("close",function(){if(previousFocus&&previousFocus.focus)previousFocus.focus()});
document.getElementById("guide-hide").addEventListener("click",async function(){var button=this;button.disabled=true;try{var response=await fetch("/api/guide-popup",{method:"POST",cache:"no-store"});if(!response.ok)throw Error();close()}catch{document.getElementById("guide-error").textContent="설정을 저장하지 못했습니다. 다시 시도해 주세요."}finally{button.disabled=false}});
fetch("/api/guide-popup",{cache:"no-store"}).then(function(response){if(!response.ok)throw Error();return response.json()}).then(function(data){if(data.show){previousFocus=document.activeElement;dialog.showModal();document.getElementById("guide-link").focus()}}).catch(function(){});
})();
</script></body></html>`;

const sourceUrl="https://t-data.seoul.go.kr/apig/apiman-gateway/tapi/v2xSignalPhaseTimingFusionCurrentInfo/1.0";
function findRecord(v,depth=0){if(depth>8||v==null)return null;if(typeof v==="string"){try{return findRecord(JSON.parse(v),depth+1)}catch{return null}}if(Array.isArray(v)){for(const x of v){const r=findRecord(x,depth+1);if(r)return r}return null}if(typeof v==="object"){if("etPdsgStatNm" in v||"ET_PDSG_STAT_NM" in v)return v;for(const x of Object.values(v)){const r=findRecord(x,depth+1);if(r)return r}}return null}
const json=(v,status=200)=>Response.json(v,{status,headers:{"cache-control":"no-store"}});
export default {async fetch(request,env={}){
  const url=new URL(request.url),path=url.pathname;
  if(path.startsWith("/api/auth/"))return handleAuth(request,env);
  if(path!=="/"&&path!=="/guide"&&path!=="/api/config"&&path!=="/api/signal"&&path!=="/api/guide-popup")return new Response("Not found",{status:404});
  if(!env.DB)return new Response("회원 저장소가 연결되지 않았습니다.",{status:503,headers:{"cache-control":"no-store"}});
  const user=await currentUser(request,env.DB);
  if(!user){if(path==="/"||path==="/guide")return new Response(authPage,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});return json({error:"로그인이 필요합니다."},401)}
  if(path==="/")return new Response(page,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});
  if(path==="/guide")return new Response(guidePage,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});
  if(path==="/api/guide-popup")return handleGuidePopup(request,env.DB,user);
  if(path==="/api/config")return json({serverKeyConfigured:Boolean(env.SEOUL_API_KEY)});
  if(url.searchParams.get("signal")!=="mega")return json({error:"이 횡단보도의 실시간 신호 데이터는 아직 확인되지 않았습니다."},404);
  const key=env.SEOUL_API_KEY;
  if(!key||key.length>512)return json({error:"신호 데이터 연결이 설정되지 않았습니다."},503);
  const upstream=new URL(sourceUrl);
  upstream.searchParams.set("apikey",key);
  upstream.searchParams.set("itstId","20883");
  upstream.searchParams.set("type","json");
  upstream.searchParams.set("pageNo","1");
  upstream.searchParams.set("numOfRows","1");
  try{
    const response=await fetch(upstream,{signal:AbortSignal.timeout(8000),headers:{accept:"application/json"}});
    if(!response.ok)return json({error:response.status===401||response.status===403?"API 키가 승인되지 않았습니다.":"서울시 데이터 연결에 실패했습니다."},502);
    const payload=JSON.parse(await response.text()),record=findRecord(payload);
    if(!record)return json({error:"이 지점의 보행신호 데이터가 응답에 없습니다."},502);
    const state=record.etPdsgStatNm??record.ET_PDSG_STAT_NM,remainingTenths=Number(record.etPdsgRmdrCs??record.ET_PDSG_RMDR_CS),transmittedAt=Number(record.trsmUtcTime??record.TRSM_UTC_TIME);
    if(!state||!Number.isFinite(remainingTenths)||remainingTenths<0||!Number.isFinite(transmittedAt))return json({error:"신호 데이터 형식을 확인할 수 없습니다."},502);
    if(Date.now()-transmittedAt>7000||Date.now()-transmittedAt < -3000)return json({error:"서울시 신호 자료가 지연되어 시간을 숨겼습니다."},502);
    return json({state,remainingTenths,transmittedAt});
  }catch{return json({error:"서울시 신호 데이터에 연결할 수 없습니다."},502)}
}};
