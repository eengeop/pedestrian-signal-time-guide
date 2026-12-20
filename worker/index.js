import { authPage } from "./auth-page.js";
import { currentUser, handleAuth } from "./auth.js";
import { guidePage, handleGuidePopup } from "./guide.js";
import { handleCrosswalks, handleSavedCrosswalks } from "./crosswalks.js";
import { findSupportedCrosswalk, crosswalks } from "./catalog.js";
import { appClient } from "./app-client.js";
import { mapClient } from "./map-client.js";
import { reserveSeoulCall } from "./quota.js";
import { parseSeoulSignal } from "./signal-response.js";

const escapeHtml = value => value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const areas = [...new Map(crosswalks.map(item => [item.intersectionId, item])).values()];
const areaName = item => (item.district ? item.district+" · " : "") + item.name.replace(/ [북동서남]{1,2}측 횡단보도$/, "");
const areaButtons = areas.slice(0,5).map(item => `<button class="clear" type="button" disabled data-map-lat="${item.latitude}" data-map-lon="${item.longitude}">${escapeHtml(areaName(item))}</button>`).join(" ");
const areaOptions = areas.map(item => `<option value="${item.id}" data-map-lat="${item.latitude}" data-map-lon="${item.longitude}">${escapeHtml(areaName(item))}</option>`).join("");

const page = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#f2f6f1">
<meta name="description" content="보행자 신호등의 상태와 남은 시간을 확인하는 서비스">
<title>보행자 신호등 시간 안내</title>
<style>
:root{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#183427;background:#f2f6f1}*{box-sizing:border-box}body{margin:0;min-width:320px}button,input{font:inherit}.shell{max-width:760px;margin:auto;padding:25px 18px 70px}.top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:28px}.top form .clear{margin:0}.brand{font-size:21px;font-weight:850;letter-spacing:-.05em}.brand span{display:inline-grid;place-items:center;width:34px;height:34px;margin-right:8px;border-radius:11px;background:#214f33;color:white}.pill{font-size:11px;font-weight:750;padding:8px 11px;border:1px solid #d7e2d8;border-radius:99px;background:white;color:#587060}h1{font-size:clamp(32px,6vw,48px);line-height:1.12;letter-spacing:-.07em;margin:0 0 10px}.intro{margin:0 0 22px;color:#607968;font-size:14px;line-height:1.6}.route{display:flex;flex-wrap:wrap;gap:7px;align-items:center;margin-bottom:14px;font-size:12px;font-weight:700;color:#526e59}.route b{color:#1b3c29}.route i{font-style:normal;color:#9aad9b}.mapwrap{height:300px;position:relative;border-radius:23px;overflow:hidden;border:1px solid #d6e3d5;background:#e4eede;box-shadow:0 12px 32px #25422b12}#map{height:100%}.mapnote{position:absolute;z-index:500;left:12px;bottom:12px;max-width:calc(100% - 24px);padding:8px 11px;border-radius:99px;background:#fffffff0;color:#4c6651;font-size:11px;font-weight:700}.heading{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:28px 0 11px}.heading h2{margin:0;font-size:20px;letter-spacing:-.05em}.heading small{color:#7e9282;font-size:11px}.card{padding:19px;margin-bottom:12px;border:1px solid #dce7db;border-radius:21px;background:white;box-shadow:0 7px 23px #26402b0a}.card.primary{border-color:#b9d6b7}.cardhead{display:flex;justify-content:space-between;align-items:start;gap:10px}.place{font-size:17px;letter-spacing:-.04em;font-weight:800;margin:0 0 5px}.sub{font-size:12px;color:#809283;margin:0}.tag{white-space:nowrap;font-size:11px;font-weight:800;border-radius:99px;padding:7px 10px;background:#edf1ec;color:#617666}.tag.red{background:#ffe7e0;color:#b3442d}.tag.green{background:#e0f5df;color:#287344}.tag.amber{background:#fff1d5;color:#946806}.signalrow{display:flex;align-items:center;gap:16px;padding:20px 0 7px}.light{flex:none;width:54px;height:54px;border-radius:17px;background:#e9eee8;display:grid;place-items:center}.light:after{content:"";width:27px;height:27px;border-radius:50%;background:#b4c1b6}.light.red{background:#fff0ec}.light.red:after{background:#ec5946;box-shadow:0 0 0 7px #f8d2ca}.light.green{background:#e8f8e6}.light.green:after{background:#36ac61;box-shadow:0 0 0 7px #ccefd4}.label{color:#728b79;font-size:12px;font-weight:800}.timer{font-size:clamp(29px,6vw,42px);font-weight:850;letter-spacing:-.06em;font-variant-numeric:tabular-nums;line-height:1.2}.timer.muted{font-size:22px;letter-spacing:-.04em;color:#6d8371}.detail{font-size:12px;color:#718774;line-height:1.5;margin-top:6px}.micro{font-size:11px;color:#8c9f90;margin:9px 0 0}.notice{display:flex;gap:10px;border-radius:15px;padding:13px 14px;background:#eaf3e7;color:#4e6953;font-size:12px;line-height:1.55;margin-top:15px}.notice b{font-size:18px;line-height:1}details{border-top:1px solid #dce5dc;margin-top:25px;padding-top:19px}summary{cursor:pointer;font-weight:800;font-size:15px}details p{font-size:12px;line-height:1.6;color:#667e6b}.keyrow{display:flex;gap:8px;margin-top:11px}.keyrow input{flex:1;min-width:0;border:1px solid #cbd9ca;border-radius:12px;padding:12px;background:white}.keyrow button{border:0;border-radius:12px;padding:12px 15px;background:#214f33;color:white;font-weight:800}.clear{margin-top:12px;border:0;border-radius:10px;padding:9px 11px;background:#e5eee4;color:#245635;font-size:12px;font-weight:750}.links{display:flex;gap:13px;flex-wrap:wrap;margin-top:12px}.links a{font-size:12px;color:#236c3d;font-weight:750}.foot{margin-top:25px;font-size:11px;color:#849887;line-height:1.6}.marker{display:grid;place-items:center;width:34px;height:34px;border:3px solid #22633d;border-radius:50%;background:white;color:#174c2d;font-weight:900;font-size:12px;box-shadow:0 3px 10px #0003}.marker.end{border-color:#d38337;color:#92510e}@media(max-width:520px){.shell{padding:20px 15px 60px}.mapwrap{height:270px}.card{padding:16px}.pill{font-size:10px}}
.choice{width:100%;text-align:left;cursor:pointer}.choice[aria-pressed="true"]{border-color:#2b7549;box-shadow:0 0 0 2px #b9dbc2}.choosehint{display:block;font-size:12px;color:#617666;margin:10px 0 0}.query{border:0;border-radius:13px;padding:13px 18px;background:#214f33;color:white;font-weight:800;cursor:pointer}.query:disabled{background:#c5d0c6;color:#526653;cursor:not-allowed}.queryrow{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:15px}.queryrow span{font-size:12px;color:#617666}.selected-marker{background:#214f33;color:white;box-shadow:0 0 0 5px #b8d8bd}
.guide-dialog{width:min(90vw,390px);border:1px solid #dce7db;border-radius:21px;padding:0;background:white;box-shadow:0 24px 60px #14271955}.guide-dialog::backdrop{background:#102b1b99}.guide-link{display:block;padding:27px 25px 22px;color:#183427;text-decoration:none}.guide-link:hover,.guide-link:focus-visible{background:#f2f6f1}.guide-link strong{display:block;font-size:22px;letter-spacing:-.05em}.guide-link span{display:block;margin-top:9px;font-size:13px;color:#617666}.guide-actions{display:flex;gap:8px;padding:0 25px 25px}.guide-actions button{flex:1;border:0;border-radius:11px;padding:11px 8px;font:inherit;font-size:13px;font-weight:750;cursor:pointer}.guide-actions button:first-child{background:#e9f1e7;color:#245635}.guide-actions button:last-child{background:#214f33;color:white}.guide-error{min-height:1em;margin:0 25px 18px;color:#a22d22;font-size:12px}
.crosswalk-card{margin-bottom:12px}.crosswalk-card.primary{border-color:#2b7549}.crosswalk-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:15px}.crosswalk-actions button{border:0;border-radius:11px;padding:10px 12px;background:#e9f1e7;color:#245635;font-weight:750;cursor:pointer}.crosswalk-actions button:first-child{background:#214f33;color:white}.crosswalk-actions button:disabled{opacity:.6;cursor:wait}#crosswalk-message{min-height:1em;font-size:12px;color:#526e59}.cluster-marker{background:#214f33;color:white;min-width:38px;width:auto;padding:0 8px}
</style>
<style>.marker{width:40px;height:40px;padding:0;cursor:pointer;font-size:16px}.marker:focus-visible{outline:3px solid #e59d20;outline-offset:3px}.map-error{display:grid;place-items:center;padding:25px;text-align:center;font-size:15px;line-height:1.7}.mapnote{pointer-events:none;bottom:32px;border-radius:12px;font-size:12px}.clear:disabled{opacity:.5;cursor:wait}</style>
<style>
.map-locate{position:absolute;right:12px;bottom:24px;z-index:500;display:grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid #0003;border-radius:4px;background:white;color:#444;box-shadow:0 2px 5px #0002;cursor:pointer}.map-locate svg{width:24px;height:24px;pointer-events:none}.map-locate:hover:not(:disabled){background:#f7f7f7}.map-locate:disabled{opacity:.7;cursor:wait}.map-locate[aria-busy="true"]{color:#1768ce}.map-locate:focus-visible{outline:3px solid #e59d20;outline-offset:2px}.mapnote{max-width:calc(100% - 84px)}.location-message{margin:9px 2px 0;color:#526e59;font-size:12px;line-height:1.6}.current-location-dot{display:block;width:18px;height:18px;border:3px solid white;border-radius:50%;background:#1768ce;box-shadow:0 0 0 8px #1768ce33,0 2px 5px #0004;pointer-events:none}
</style>
</head>
<body><main class="shell">
<div class="top"><div class="brand"><span>🚶</span>보행자 신호등 시간 안내</div><div class="pill">서울 지원 지점 제공</div><form action="/api/auth/logout" method="post"><button class="clear" type="submit">로그아웃</button></form></div>
<h1>확인할 횡단보도를<br>골라주세요.</h1>
<p class="intro">지도나 목록에서 횡단보도를 선택한 뒤 신호 확인 버튼을 누르세요. 버튼을 누를 때만 서울시 데이터를 조회합니다.</p>
<div class="route"><b>현재 지원 범위</b><i>·</i>서울 내 지도에 표시된 횡단보도</div>
<nav aria-label="지원 위치로 이동" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">${areaButtons}</nav>
<label for="map-area" style="display:block;margin-bottom:12px;font-size:14px">지원 위치 찾기 <select id="map-area" disabled style="font:inherit;max-width:100%;padding:9px;border:1px solid #cbd9ca;border-radius:9px;background:white"><option value="">지역·교차로를 선택하세요</option>${areaOptions}</select></label>
<div class="mapwrap"><div id="map" aria-label="지원하는 횡단보도 위치 지도"></div><button class="map-locate" id="map-locate" type="button" disabled aria-label="현재 위치" title="현재 위치" aria-describedby="location-message"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg></button><div class="mapnote" id="map-note">지원 위치 안내 · 실제 보행 경로는 현장에서 확인</div></div>
<p class="location-message" id="location-message" role="status" aria-live="polite">현재 위치를 누르면 위치 접근 권한을 요청합니다.</p>
<div class="heading"><h2>선택한 횡단보도</h2><small>핀을 눌러 추가</small></div>
<p class="intro" id="crosswalk-empty">지도에서 핀을 누르면 횡단보도 카드가 여기에 표시됩니다.</p>
<div id="crosswalk-cards"></div><p id="crosswalk-message" role="status" aria-live="polite"></p>
<section class="card primary" id="signal-panel"><div class="cardhead"><div><h2 class="place" id="selected-name">횡단보도를 선택해 주세요</h2><p class="sub">선택한 위치의 신호만 조회합니다.</p></div><span class="tag amber" id="tag">확인 전</span></div><div class="signalrow"><span class="light" id="light"></span><div><div class="label" id="label">신호 정보</div><div class="timer muted" id="timer" aria-live="polite">신호 확인을 누르세요</div><div class="detail" id="detail">조회 결과는 참고용입니다.</div></div></div><div class="queryrow"><button class="query" id="check" type="button">신호 확인</button><span id="query-note">버튼을 누를 때 1회 조회</span></div><p class="micro" id="updated">최근 확인: —</p></section>
<div class="notice"><b>ⓘ</b><span>현장 신호와 데이터가 달랐던 사례가 있습니다. 표시된 시간은 출발 계획에만 참고하고, 횡단 전에는 반드시 실제 신호등을 확인하세요.</span></div>
<p class="foot">지도 © Kakao · 신호 자료 © 서울특별시. 이 화면은 공식 교통안전 안내를 대신하지 않습니다.</p>
</main>
<dialog class="guide-dialog" id="guide-dialog" aria-labelledby="guide-title"><a class="guide-link" id="guide-link" href="/guide"><strong id="guide-title">서비스 이용 가이드</strong><span>눌러서 가이드 화면으로 이동</span></a><div class="guide-actions"><button id="guide-hide" type="button">오늘 하루 보지 않기</button><button id="guide-close" type="button">닫기</button></div><p class="guide-error" id="guide-error" role="alert" aria-live="polite"></p></dialog>
<script src="/map.js"></script>
<script src="/app.js"></script>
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
const json=(v,status=200)=>Response.json(v,{status,headers:{"cache-control":"no-store"}});
export default {async fetch(request,env={}){
  const url=new URL(request.url),path=url.pathname;
  if(path.startsWith("/api/auth/"))return handleAuth(request,env);
  if(path!=="/"&&path!=="/guide"&&path!=="/api/config"&&path!=="/api/signal"&&path!=="/api/guide-popup"&&path!=="/api/crosswalks"&&path!=="/api/my-crosswalks"&&path!=="/app.js"&&path!=="/map.js")return new Response("Not found",{status:404});
  if(!env.DB)return new Response("회원 저장소가 연결되지 않았습니다.",{status:503,headers:{"cache-control":"no-store"}});
  const user=await currentUser(request,env.DB);
  if(!user){if(path==="/"||path==="/guide")return new Response(authPage,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});return json({error:"로그인이 필요합니다."},401)}
  if(path==="/app.js")return new Response(appClient,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
  if(path==="/map.js")return new Response(mapClient,{headers:{"content-type":"text/javascript; charset=utf-8","cache-control":"no-store"}});
  if(path==="/")return new Response(page,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});
  if(path==="/guide")return new Response(guidePage,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});
  if(path==="/api/guide-popup")return handleGuidePopup(request,env.DB,user);
  if(path==="/api/crosswalks")return handleCrosswalks(request);
  if(path==="/api/my-crosswalks")return handleSavedCrosswalks(request,env.DB,user);
  if(path==="/api/config")return json({serverKeyConfigured:Boolean(env.SEOUL_API_KEY),kakaoMapJsKey:/^[a-f0-9]{32}$/i.test(env.KAKAO_MAP_JS_KEY || "") ? env.KAKAO_MAP_JS_KEY : null});
  if(request.method!=="GET")return json({error:"허용되지 않은 요청입니다."},405);
  const crosswalk=findSupportedCrosswalk(url.searchParams.get("signal"));
  if(!crosswalk)return json({error:"이 횡단보도의 실시간 신호 데이터는 아직 확인되지 않았습니다."},404);
  const key=env.SEOUL_API_KEY;
  if(!key||key.length>512)return json({error:"신호 데이터 연결이 설정되지 않았습니다."},503);
  try{
    const quota=await reserveSeoulCall(env.DB);
    if(!quota.allowed)return json({error:"오늘의 신호 조회 가능 횟수에 도달했습니다. 내일 다시 확인해 주세요."},429);
  }catch{return json({error:"호출량을 확인할 수 없어 신호 조회를 잠시 중단했습니다."},503)}
  const upstream=new URL(sourceUrl);
  upstream.searchParams.set("apikey",key);
  upstream.searchParams.set("itstId",crosswalk.intersectionId);
  upstream.searchParams.set("type","json");
  upstream.searchParams.set("pageNo","1");
  upstream.searchParams.set("numOfRows","1");
  try{
    const response=await fetch(upstream,{signal:AbortSignal.timeout(8000),headers:{accept:"application/json"}});
    if(!response.ok)return json({error:response.status===401||response.status===403?"API 키가 승인되지 않았습니다.":"서울시 데이터 연결에 실패했습니다."},502);
    const payload=JSON.parse(await response.text());
    return json(parseSeoulSignal(payload,crosswalk));
  }catch{return json({error:"서울시 신호 데이터를 확인할 수 없어 시간을 숨겼습니다."},502)}
}};
