import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { mapClient } from "../worker/map-client.js";
import { appClient } from "../worker/app-client.js";
import worker from "../worker/index.js";

class Element {
  constructor(){ this.children=[]; this.dataset={}; this.attributes={}; this.events={}; this.disabled=false; this.classList={add:()=>{},toggle:()=>{}}; }
  append(...children){this.children.push(...children);}
  setAttribute(name,value){this.attributes[name]=value;}
  addEventListener(name,callback){this.events[name]=callback;}
  querySelectorAll(){return [];}
  remove(){this.removed=true;}
}
function document(){return {head:new Element(),createElement:()=>new Element()};}
function sdk(){
  const native=[], overlays=[], lines=[];
  class LatLng {constructor(lat,lng){this.lat=lat;this.lng=lng;}getLat(){return this.lat;}getLng(){return this.lng;}}
  class LatLngBounds {constructor(){this.points=[];}extend(point){this.points.push(point);}}
  const maps={LatLng,LatLngBounds,Map:class {
    constructor(container,options){this.center=options.center;this.level=options.level;native.push(this);}
    addControl(){}setKeyboardShortcuts(){}setZoomable(){}
    setLevel(value){this.level=value;}getLevel(){return this.level;}
    setCenter(value){this.center=value;}getCenter(){return this.center;}
    setBounds(bounds,...padding){this.fit={bounds,padding};this.level=1;}
    getBounds(){return {contain:p=>p.lat>=37&&p.lat<=38&&p.lng>=126&&p.lng<=128,getSouthWest:()=>new LatLng(37,126),getNorthEast:()=>new LatLng(38,128)};}
    getProjection(){return {containerPointFromCoords:p=>({x:(p.lng-126)*10000,y:(p.lat-37)*10000})};}
  },CustomOverlay:class{constructor(options){Object.assign(this,options);overlays.push(this);}setMap(map){this.map=map;}},
  Polyline:class{constructor(options){Object.assign(this,options);lines.push(this);}setMap(map){this.map=map;}},
  ZoomControl:class{},ControlPosition:{RIGHT:"right"},event:{addListener:(map,name,callback)=>{map[name]=callback;}}};
  return {maps,native,overlays,lines};
}
const item=(id,latitude=37.51,longitude=127.01)=>({id,name:id,latitude,longitude});
test("카카오 좌표·bbox 순서와 서울 밖 지도 이동을 유지",()=>{
  const context=vm.createContext({window:{},document:document()});vm.runInContext(mapClient,context);
  const fake=sdk(), map=context.window.PedestrianMap.create(fake.maps,new Element());
  assert.deepEqual(Array.from(map.bounds()),[37,126,38,128]);
  map.moveTo({latitude:35.1796,longitude:129.0756});
  assert.equal(fake.native[0].center.lat,35.1796);assert.equal(fake.native[0].center.lng,129.0756);
});
test("클러스터 한 번 클릭은 포함 좌표 전체에 맞춰 확대하고 개별 핀으로 분리",()=>{
  const context=vm.createContext({window:{},document:document()});vm.runInContext(mapClient,context);
  const fake=sdk(), map=context.window.PedestrianMap.create(fake.maps,new Element()), selected=[], expanded=[];
  const first=item("first"), second=item("second",37.5101,127.0101), outside=item("outside",35,129);
  const render=(items,active=null)=>map.renderPins(items,active,id=>selected.push(id),ids=>expanded.push(Array.from(ids)));
  render([first,second,outside]);assert.equal(fake.overlays.length,1);
  const cluster=fake.overlays[0].content;assert.equal(cluster.attributes["aria-label"],"2곳의 횡단보도");
  fake.native[0].level=14;cluster.events.click();
  assert.deepEqual(fake.native[0].fit.bounds.points.map(p=>[p.lat,p.lng]),[[37.51,127.01],[37.5101,127.0101]]);
  assert.deepEqual(Array.from(fake.native[0].fit.padding),[48,48,64,48]);assert.equal(expanded.length,0);
  render([first,second]);assert.equal(fake.overlays[0].map,null);
  assert.equal(fake.overlays.filter(pin=>pin.map).length,2);
  const pin=fake.overlays.at(-2).content;assert.equal(pin.type,"button");pin.events.click();
  assert.deepEqual(selected,["first"]);render([first],"first");
  assert.equal(fake.overlays.find(overlay=>overlay.map).content,pin);assert.equal(pin.attributes["aria-pressed"],"true");
});
test("서로 다른 좌표는 거리 배율에서 분리하고 동일 좌표는 위치를 바꾸지 않고 카드 제공",()=>{
  const context=vm.createContext({window:{},document:document()});vm.runInContext(mapClient,context);
  const fake=sdk(), map=context.window.PedestrianMap.create(fake.maps,new Element()), expanded=[];
  fake.native[0].level=2;
  map.renderPins([item("first"),item("near",37.51001,127.01001)],null,()=>{},()=>{});
  assert.equal(fake.overlays.filter(pin=>pin.map).length,2);
  map.renderPins([item("first"),item("same")],null,()=>{},ids=>expanded.push(Array.from(ids)));
  const cluster=fake.overlays.at(-1);cluster.content.events.click();
  assert.deepEqual(expanded,[["first","same"]]);assert.equal(fake.native[0].level,1);
  assert.equal(cluster.position.lat,37.51);assert.equal(cluster.position.lng,127.01);
});
test("검토 지도는 시설·교차로를 구분하고 다음 후보에서 이전 점·참고선을 제거",()=>{
  const context=vm.createContext({window:{},document:document()});vm.runInContext(mapClient,context);
  const fake=sdk(), map=context.window.PedestrianMap.create(fake.maps,new Element());
  map.review({...item("facility"),facilityId:"F"},[{...item("center"),intersectionId:"I",name:"교차로"}],[{...item("nearby"),facilityId:"N"}]);
  assert.deepEqual(fake.overlays.map(o=>o.content.className),["review-dot nearby","review-dot intersection","review-dot facility"]);
  assert.equal(fake.lines[0].strokeStyle,"dash");
  map.review({...item("next"),facilityId:"NEXT"},[],[]);
  assert.ok(fake.overlays.slice(0,3).every(o=>o.map===null));assert.equal(fake.lines[0].map,null);
});
test("내 위치 표시는 핀과 구분하고 새 위치 확인 시 이전 표시만 교체",()=>{
  const context=vm.createContext({window:{},document:document()});vm.runInContext(mapClient,context);
  const fake=sdk(), map=context.window.PedestrianMap.create(fake.maps,new Element());
  map.renderPins([item("crossing")],null,()=>{},()=>{});
  const pin=fake.overlays[0];
  map.showCurrentLocation({latitude:35.1796,longitude:129.0756});
  const first=fake.overlays.at(-1);
  assert.equal(first.content.className,"current-location-dot");
  assert.equal(first.content.attributes["aria-label"],"확인한 내 위치");
  assert.equal(fake.native[0].center.lat,35.1796);assert.equal(fake.native[0].center.lng,129.0756);
  map.showCurrentLocation({latitude:37.5,longitude:127.1});
  assert.equal(first.map,null);assert.ok(pin.map);assert.equal(fake.native[0].level,2);
  map.showCurrentLocation(null);assert.equal(fake.overlays.at(-1).map,null);assert.ok(pin.map);
});
test("SDK는 공식 HTTPS 주소로 한 번만 로드하고 키 누락·네트워크 실패는 재시도하지 않음",async()=>{
  const doc=document(), timers=[];
  const context=vm.createContext({window:{},document:doc,setTimeout:fn=>{timers.push(fn);return 1;},clearTimeout:()=>{}});
  vm.runInContext(mapClient,context);const load=context.window.PedestrianMap.load;
  await assert.rejects(load(null),/연결이 준비/);assert.equal(doc.head.children.length,0);
  const loading=load("a".repeat(32));assert.equal(load("a".repeat(32)),loading);
  const script=doc.head.children[0], url=new URL(script.src);
  assert.equal(url.origin,"https://dapi.kakao.com");assert.equal(url.searchParams.get("autoload"),"false");
  script.onerror();await assert.rejects(loading,/불러오지/);
  await assert.rejects(load("a".repeat(32)),/불러오지/);assert.equal(doc.head.children.length,1);
});
test("SDK 초기화 완료를 기다리고 무응답 제한 후 도착한 콜백은 무시",async()=>{
  for(const expires of [false,true]){
    const doc=document();let timeout,ready;
    const maps={Map:class{},load:fn=>{ready=fn;}};
    const context=vm.createContext({window:{kakao:{maps}},document:doc,setTimeout:fn=>{timeout=fn;return 1;},clearTimeout:()=>{}});
    vm.runInContext(mapClient,context);
    const pending=context.window.PedestrianMap.load("a".repeat(32));
    doc.head.children[0].onload();
    if(expires){timeout();await assert.rejects(pending,/불러오지/);ready();assert.equal(doc.head.children[0].removed,true);}
    else{ready();assert.equal(await pending,maps);timeout();assert.equal(doc.head.children[0].removed,undefined);}
  }
});

async function appHarness(mapAvailable,verificationMethod,locationOptions={}){
  const elements=new Map(), doc=document(), requests=[], callbacks={}, moves=[], locations=[], locationRequests=[];
  doc.getElementById=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id);};
  doc.getElementById("map-locate").disabled=true;
  const area=new Element();area.dataset={mapLat:"35.18",mapLon:"129.07"};area.disabled=true;
  doc.querySelectorAll=()=>[area];
  const crossing={...item("mega"),direction:"보행",coordinatePrecision:"facility",verificationMethod};
  const map={bounds:()=>[37,126,38,128],onIdle:fn=>{callbacks.idle=fn;},moveTo:(item,level)=>{moves.push({item,level});callbacks.idle();},showCurrentLocation:item=>{locations.push(item);if(item)map.moveTo(item,2);},renderPins:(items,selected,onSelect,onExpand)=>{callbacks.select=onSelect;callbacks.expand=onExpand;}};
  const geolocation={getCurrentPosition:(success,failure,options)=>{if(locationOptions.throws)throw Error("location failure");locationRequests.push({success,failure,options});}};
  const context=vm.createContext({document:doc,navigator:{geolocation:locationOptions.unsupported?undefined:geolocation},window:{isSecureContext:locationOptions.secure!==false,PedestrianMap:{load:async()=>{if(!mapAvailable)throw Error("지도 로딩 실패");return {};},create:()=>map}},
    localStorage:{removeItem(){}},setInterval(){},fetch:async(url,options)=>{
      requests.push({url,method:options?.method||"GET"});
      if(url==="/api/config")return Response.json({serverKeyConfigured:true,kakaoMapJsKey:"a".repeat(32)});
      if(url.startsWith("/api/signal"))return Response.json({state:"stop-And-Remain",remainingTenths:1000,transmittedAt:Date.now()});
      return Response.json({crosswalks:[crossing]});
    }});
  vm.runInContext(appClient,context);
  const flush=async()=>{for(let i=0;i<5;i++)await new Promise(resolve=>setImmediate(resolve));};
  await flush();return {elements,area,callbacks,requests,moves,locations,locationRequests,flush};
}

test("현재 위치는 버튼을 누를 때만 한 번 요청하고 위치 갱신·지도 이동은 신호를 조회하지 않음",async()=>{
  const app=await appHarness(true), button=app.elements.get("map-locate");
  assert.equal(app.locationRequests.length,0);assert.equal(button.disabled,false);
  button.events.click();button.events.click();assert.equal(app.locationRequests.length,1);
  assert.equal(button.disabled,true);assert.equal(button.attributes["aria-busy"],"true");
  assert.equal(button.attributes["aria-label"],"현재 위치 확인 중");
  assert.deepEqual(JSON.parse(JSON.stringify(app.locationRequests[0].options)),{enableHighAccuracy:true,timeout:10000,maximumAge:0});
  app.locationRequests[0].success({coords:{latitude:35.1796,longitude:129.0756,accuracy:24.6}});await app.flush();
  assert.equal(app.moves.at(-1).item.latitude,35.1796);assert.equal(app.moves.at(-1).item.longitude,129.0756);
  assert.equal(button.disabled,false);assert.equal(button.attributes["aria-busy"],"false");
  assert.equal(button.attributes["aria-label"],"현재 위치");assert.equal(button.title,"현재 위치");
  assert.match(app.elements.get("location-message").textContent,/파란 점.*25m.*다시 누르면/);
  button.events.click();assert.equal(app.locationRequests.length,2);assert.equal(app.locations.at(-1),null);
  app.locationRequests[1].success({coords:{latitude:37.5,longitude:127.1,accuracy:10}});await app.flush();
  assert.equal(app.moves.at(-1).item.latitude,37.5);
  assert.equal(app.requests.filter(r=>r.url.startsWith("/api/signal")).length,0);
  assert.ok(app.requests.every(r=>r.method==="GET"));
});

test("위치 거부·실패·시간 초과·잘못된 좌표는 안내 후 재시도할 수 있고 자동 재요청하지 않음",async()=>{
  for(const [code,message] of [[1,/권한/],[2,/위치 설정/],[3,/시간이 초과/],[0,/확인하지 못/]]){
    const app=await appHarness(true), button=app.elements.get("map-locate");
    button.events.click();app.locationRequests[0].failure({code});await app.flush();
    assert.equal(button.disabled,false);assert.match(app.elements.get("location-message").textContent,message);
    assert.equal(app.moves.length,0);assert.equal(app.locationRequests.length,1);
    button.events.click();assert.equal(app.locationRequests.length,2);
    app.locationRequests[1].success({coords:{latitude:NaN,longitude:181}});
    assert.equal(app.moves.length,0);assert.equal(button.disabled,false);
    assert.equal(app.requests.filter(r=>r.url.startsWith("/api/signal")).length,0);
  }
});

test("위치 미지원·보안 연결 없음·동기 예외·지도 실패도 사용할 수 있는 안내를 제공",async()=>{
  for(const [options,message] of [[{unsupported:true},/지원하지/],[{secure:false},/HTTPS/],[{throws:true},/확인하지 못/]]){
    const app=await appHarness(true,undefined,options), button=app.elements.get("map-locate");
    button.events.click();assert.match(app.elements.get("location-message").textContent,message);
    assert.equal(button.disabled,false);assert.equal(app.locationRequests.length,0);
  }
  const app=await appHarness(false);assert.equal(app.elements.get("map-locate").disabled,true);
  assert.match(app.elements.get("location-message").textContent,/지도가 준비되지/);
});
test("지도 이동·핀·클러스터·등록은 신호를 조회하지 않고 버튼 연속 클릭은 1회만 조회",async()=>{
  const app=await appHarness(true);
  const areaSelect=app.elements.get("map-area");
  areaSelect.selectedOptions=[{dataset:{mapLat:"37.60159",mapLon:"127.079458"}}];
  areaSelect.events.change();await app.flush();
  assert.equal(app.moves.at(-1).item.latitude,37.60159);
  app.area.events.click();app.callbacks.select("mega");app.callbacks.expand(["mega"]);await app.flush();
  assert.equal(app.moves.at(-1).item.id,"mega");assert.equal(app.moves.at(-1).level,1);
  const card=app.elements.get("crosswalk-cards").children[0], save=card.children[2].children[1];
  card.children[2].children[0].events.click();assert.equal(app.moves.at(-1).level,1);
  await save.events.click();assert.equal(app.requests.filter(r=>r.url.startsWith("/api/signal")).length,0);
  const check=app.elements.get("check");assert.equal(check.disabled,false);
  await Promise.all([check.events.click(),check.events.click()]);
  assert.equal(app.requests.filter(r=>r.url.startsWith("/api/signal")).length,1);
});
test("지도 로딩 실패 시에도 저장된 횡단보도 선택과 수동 신호 확인은 유지",async()=>{
  const app=await appHarness(false);
  assert.equal(app.elements.get("map").textContent,"지도 로딩 실패");assert.equal(app.area.disabled,true);
  const card=app.elements.get("crosswalk-cards").children[0];card.children[2].children[0].events.click();
  await app.elements.get("check").events.click();
  assert.equal(app.requests.filter(r=>r.url.startsWith("/api/signal")).length,1);
});
test("단일 시설 카드도 지도·제공 대조와 현장 육안 검증 전 안내를 표시",async()=>{
  const app=await appHarness(true,'single-map-review');
  const card=app.elements.get('crosswalk-cards').children[0];
  assert.match(card.children[1].textContent,/단일 시설·제어기 위치와 지도·데이터 제공 확인/);
  assert.match(card.children[1].textContent,/현장 육안 검증 전/);
  assert.equal(app.requests.filter(r=>r.url.startsWith('/api/signal')).length,0);
});
test("공개 지도 키만 설정에 반환하고 서울 키·인증 비밀값은 노출하지 않음",async()=>{
  const DB={prepare(){return {bind(){return {first:async()=>({id:"test-member"})};}};}};
  const request=path=>new Request("https://signals.example"+path,{headers:{cookie:"__Host-pedestrian_session="+"a".repeat(64)}});
  for(const key of [undefined,"invalid","a".repeat(32)]){
    const response=await worker.fetch(request("/api/config"),{DB,KAKAO_MAP_JS_KEY:key,SEOUL_API_KEY:"private-seoul",AUTH_PEPPER:"private-pepper"});
    assert.deepEqual(await response.json(),{serverKeyConfigured:true,kakaoMapJsKey:key?.length===32?key:null});
  }
  const loggedOut=await worker.fetch(new Request("https://signals.example/map.js"),{DB});assert.equal(loggedOut.status,401);
});
