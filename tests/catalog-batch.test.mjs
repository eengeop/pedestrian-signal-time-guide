import test from "node:test";
import assert from "node:assert/strict";
import {reviewedSeoulBatches} from "../worker/catalog-reviewed-batches.js";
import {expandReviewedBatches} from "../worker/catalog-batch.js";
import {compileCatalog} from "../worker/catalog.js";
import {importReviewedCrosswalks} from "../scripts/import-reviewed-crosswalks.mjs";
import {readFile} from "node:fs/promises";
import {parseSeoulSignal} from "../worker/signal-response.js";

function fixture(){
  const batch=structuredClone(reviewedSeoulBatches[0]);
  const sources={candidatesSha256:"a".repeat(64),connectionsSha256:"b".repeat(64)};
  const mapping={mappingSources:sources,candidates:batch.crossings.map(c=>({...c,district:batch.district,
    intersections:[{intersectionId:batch.intersectionId,name:batch.name,latitude:c.latitude,longitude:c.longitude}],
    mapping:{intersectionId:batch.intersectionId,suggestedSignalDirection:c.signalDirection,reasons:[]}}))};
  const review={checkedOn:batch.checkedOn,checkedBy:batch.checkedBy,reference:batch.reference,mappingSources:sources,
    intersections:[{intersectionId:batch.intersectionId,status:"approved",roadReview:batch.roadReview,facilityIds:batch.crossings.map(c=>c.facilityId)}]};
  const check={...batch.signalCheck,intersectionId:batch.intersectionId,httpStatus:200,
    directions:Object.fromEntries(Object.entries(batch.observedFields).map(([key,value])=>[key,{...value,available:true}]))};
  return {batch,mapping,review,check,now:Date.parse(check.checkedAt)+1000};
}
test('새 가져오기는 기존 available 표시가 있어도 불명확한 시간값을 승인하지 않음',()=>{
  for(const value of [36000,36001,36002,1.5,NaN]){
    const f=fixture(),field=f.batch.crossings[0].signalDirection;
    f.check.directions[field].remainingTenths=value;
    assert.throws(()=>importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now));
  }
});
test('과거 시간값 이력과 등록 위치는 보존해도 실제 조회에 같은 값을 사용하지 않음',()=>{
  const f=fixture(),field=f.batch.crossings[0].signalDirection;
  f.batch.observedFields[field].remainingTenths=36001;
  const records=expandReviewedBatches([f.batch]),before=structuredClone(records);
  assert.equal(compileCatalog(records).length,records.length);assert.deepEqual(records,before);
  assert.throws(()=>parseSeoulSignal({itstId:f.batch.intersectionId,trsmUtcTime:f.now,[field+'PdsgStatNm']:'stop-And-Remain',[field+'PdsgRmdrCs']:36001},{intersectionId:f.batch.intersectionId,signalDirection:field},f.now));
});
test("검토 묶음은 439개 교차로·807개 시설을 고유 ID로 공개하며 보류 교차로·시설은 제외",()=>{
  const records=expandReviewedBatches(reviewedSeoulBatches),compiled=compileCatalog(records);
  assert.equal(reviewedSeoulBatches.length,439);assert.equal(compiled.length,807);
  assert.equal(new Set(records.map(c=>c.facilityId)).size,807);
  assert.ok(!records.some(c=>["216","2484","1071","3352","131"].includes(c.intersectionId)));
  assert.ok(!records.some(c=>c.facilityId==="06-0000012770"));
  assert.ok(compiled.every(c=>c.verificationMethod==="rule-map-review"));
});
test('일반 교차로의 한 시설 추가도 일반 검증·방위 이름을 유지하고 묶음별 지도 보류를 공개하지 않음',async()=>{
  for(const [file,count,heldCount,quotaStart] of [['2026-12-07-single-clean-general.json',25,11,60],['2026-12-07-single-clean-followup.json',31,9,85],['2026-12-07-single-clean-third.json',33,7,116],['2026-12-07-single-clean-fourth.json',33,7,149],['2026-12-07-single-clean-fifth.json',25,15,182],['2026-12-07-single-clean-sixth.json',30,10,207],['2026-12-07-single-clean-seventh.json',32,10,237]]){
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/'+file,import.meta.url),'utf8'));
  const batches=reviewedSeoulBatches.filter(b=>b.reference===review.reference);
  const records=expandReviewedBatches(batches),compiled=compileCatalog(records);
  assert.equal(batches.length,count);
  assert.deepEqual(records.map(c=>c.facilityId).sort(),review.intersections.filter(e=>e.status==='approved').flatMap(e=>e.facilityIds).sort());
  const held=review.intersections.filter(e=>e.status==='held');assert.equal(held.length,heldCount);
  assert.ok(!records.some(c=>held.some(e=>e.intersectionId===c.intersectionId)));
  assert.ok(batches.every(b=>b.kind===undefined&&b.standaloneEvidence===undefined&&b.crossings.length===1
    &&b.signalCheck.quotaDay==='2026-12-07'&&b.signalCheck.upstreamCalls===1));
  assert.deepEqual(batches.map(b=>b.signalCheck.quotaUsed),Array.from({length:count},(_,i)=>i+quotaStart));
  assert.ok(compiled.every(c=>c.verificationMethod==='rule-map-review'&&/(서측|북측|동측|남측) 횡단보도$/.test(c.name)));
  if(file==='2026-12-07-single-clean-general.json'){
    assert.equal(compiled.find(c=>c.intersectionId==='2104').name,'전자랜드 서측 횡단보도');
    assert.equal(compiled.find(c=>c.intersectionId==='2138').name,'문정역 동측 횡단보도');
  }else if(file==='2026-12-07-single-clean-followup.json'){
    assert.equal(compiled.find(c=>c.intersectionId==='896').name,'수락산역 서측 횡단보도');
    assert.equal(compiled.find(c=>c.intersectionId==='1224').name,'망우역 동측 횡단보도');
  }else if(file==='2026-12-07-single-clean-third.json'){
    assert.equal(compiled.find(c=>c.intersectionId==='2589').name,'숭실대정문 서측 횡단보도');
    assert.equal(compiled.find(c=>c.intersectionId==='3934').name,'대림우성2차아파트 북서측 횡단보도');
  }else if(file==='2026-12-07-single-clean-fourth.json'){
    assert.equal(compiled.find(c=>c.intersectionId==='3918').name,'서라벌고교 서측 횡단보도');
    assert.equal(compiled.find(c=>c.intersectionId==='477').name,'역촌사거리 북서측 횡단보도');
  }else if(file==='2026-12-07-single-clean-fifth.json'){
    assert.equal(compiled.find(c=>c.intersectionId==='49').name,'신사역 동측 횡단보도');
    assert.equal(compiled.find(c=>c.intersectionId==='424').name,'우이교 북동측 횡단보도');
  }else if(file==='2026-12-07-single-clean-sixth.json'){
    assert.equal(compiled.find(c=>c.intersectionId==='878').name,'면목4치안센터 동측 횡단보도');
    assert.equal(compiled.find(c=>c.intersectionId==='4089').name,'서울여대 북서측 횡단보도');
  }else{
    assert.equal(compiled.find(c=>c.intersectionId==='3843').name,'당인리발전소 남측 횡단보도');
    assert.equal(compiled.find(c=>c.intersectionId==='1676').name,'광장자이아파트 북서측 횡단보도');
  }
  }
});

test('부분 제공은 승인 시설만 공개하고 미제공·보류 시설과 복수 필드 일반 검토를 구분',async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-07-partial-fields.json',import.meta.url),'utf8'));
  const approved=review.intersections.filter(e=>e.status==='approved'),held=review.intersections.filter(e=>e.status==='held');
  const batches=reviewedSeoulBatches.filter(b=>b.reference===review.reference);
  const records=expandReviewedBatches(batches),compiled=compileCatalog(records);
  assert.equal(approved.length,8);assert.equal(held.length,8);assert.equal(records.length,11);
  assert.deepEqual(records.map(c=>c.facilityId).sort(),approved.flatMap(e=>e.facilityIds).sort());
  const excluded=new Set(review.intersections.flatMap(e=>[...(e.status==='held'?e.facilityIds:[]),...e.unavailableFacilityIds]));
  assert.ok(!records.some(c=>excluded.has(c.facilityId)));
  assert.deepEqual(batches.map(b=>b.signalCheck.quotaUsed),Array.from({length:8},(_,i)=>269+i));
  assert.ok(batches.every(b=>b.kind===undefined&&b.standaloneEvidence===undefined&&b.signalCheck.upstreamCalls===1&&b.signalCheck.quotaDay==='2026-12-07'));
  assert.deepEqual(batches.find(b=>b.intersectionId==='1175').crossings.map(c=>c.signalDirection).sort(),['et','st','wt']);
  assert.deepEqual(batches.find(b=>b.intersectionId==='823').crossings.map(c=>c.signalDirection).sort(),['et','wt']);
  for(const id of ['23299','551']){
    assert.equal(approved.find(e=>e.intersectionId===id).providedDirections.length,2);
    assert.equal(batches.find(b=>b.intersectionId===id).crossings[0].signalDirection,'wt');
    assert.equal(compiled.find(c=>c.intersectionId===id).verificationMethod,'rule-map-review');
    assert.match(compiled.find(c=>c.intersectionId===id).name,/남측 횡단보도$/);
  }
  for(const batch of batches){
    const provided=approved.find(e=>e.intersectionId===batch.intersectionId).providedDirections;
    assert.ok(batch.crossings.every(c=>provided.includes(c.signalDirection)));
  }
});

test('12월 6일 방향 묶음별 승인 시설과 공개 목록이 같고 보류 시설은 제외',async()=>{
  for(const [file,count,heldCount,quotaStart,facilitiesPerGroup,unavailableQuota] of [['2026-12-06-three-directions.json',21,9,74,3],['2026-12-06-three-directions-followup.json',36,24,95,3],['2026-12-06-two-directions.json',35,10,131,2],['2026-12-06-two-directions-followup.json',48,34,166,2,172]]){
    const review=JSON.parse(await readFile(new URL('../catalog-reviews/'+file,import.meta.url),'utf8'));
    const batches=reviewedSeoulBatches.filter(b=>b.reference===review.reference);
    const records=expandReviewedBatches(batches);
    assert.equal(batches.length,count);assert.equal(records.length,count*facilitiesPerGroup);
    assert.deepEqual(records.map(c=>c.facilityId).sort(),review.intersections.filter(e=>e.status==='approved').flatMap(e=>e.facilityIds).sort());
    const held=review.intersections.filter(e=>e.status==='held').flatMap(e=>e.facilityIds);
    assert.equal(held.length,heldCount);assert.ok(!records.some(c=>held.includes(c.facilityId)));
    assert.ok(batches.every(b=>b.crossings.length===facilitiesPerGroup&&b.signalCheck.quotaDay==='2026-12-06'&&b.signalCheck.upstreamCalls===1));
    assert.deepEqual(batches.map(b=>b.signalCheck.quotaUsed),Array.from({length:count+(unavailableQuota?1:0)},(_,i)=>i+quotaStart).filter(value=>value!==unavailableQuota));
  }
});
test('대각 방향 묶음별 승인 시설만 공개하고 보류 시설과 구분',async()=>{
  for(const [file,count,facilityCount,heldCount,quotaStart] of [['2026-12-07-diagonal-directions.json',17,48,31,1],['2026-12-07-diagonal-followup.json',13,26,30,19]]){
    const review=JSON.parse(await readFile(new URL('../catalog-reviews/'+file,import.meta.url),'utf8'));
    const batches=reviewedSeoulBatches.filter(b=>b.reference===review.reference);
    const records=expandReviewedBatches(batches);
    const approved=review.intersections.filter(e=>e.status==='approved').flatMap(e=>e.facilityIds).sort();
    const held=review.intersections.filter(e=>e.status==='held').flatMap(e=>e.facilityIds);
    assert.equal(batches.length,count);assert.equal(approved.length,facilityCount);assert.equal(held.length,heldCount);
    assert.deepEqual(records.map(c=>c.facilityId).sort(),approved);
    assert.ok(!records.some(c=>held.includes(c.facilityId)));
    assert.ok(batches.every(b=>b.signalCheck.quotaDay==='2026-12-07'&&b.signalCheck.upstreamCalls===1));
    assert.deepEqual(batches.map(b=>b.signalCheck.quotaUsed),Array.from({length:count},(_,i)=>i+quotaStart));
  }
  const lake=compileCatalog(expandReviewedBatches(reviewedSeoulBatches)).filter(c=>c.intersectionId==='2132');
  assert.deepEqual(new Set(lake.map(c=>c.signalDirection)),new Set(['nw','se','sw','ne']));
  assert.ok(lake.every(c=>c.verificationMethod==='rule-map-review'&&c.coordinatePrecision==='crosswalk'));
  assert.equal(lake.find(c=>c.signalDirection==='ne').name,'석촌호수 북서측 횡단보도');
});
test("묶음의 같은 시설·방향 중복과 미승인·근거 누락은 빌드 차단",()=>{
  const source=()=>structuredClone(reviewedSeoulBatches[0]);
  for(const patch of [{status:"held"},{roadReview:""},{observedFields:{}}])assert.throws(()=>expandReviewedBatches([{...source(),...patch}]));
  const duplicate=source();duplicate.crossings.push({...duplicate.crossings[0]});assert.throws(()=>expandReviewedBatches([duplicate]));
  const broken=source();broken.signalCheck.payloadSha256="";assert.throws(()=>compileCatalog(expandReviewedBatches([broken])));
});

test("12월 4일 지원 추가분은 명시적 지도 승인 72곳과 일치하고 보류 시설은 제외",async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-04.json',import.meta.url),'utf8'));
  const expected=review.intersections.filter(c=>c.status==='approved').flatMap(c=>c.facilityIds).sort();
  const batches=reviewedSeoulBatches.filter(b=>b.checkedOn==='2026-12-04');
  const records=expandReviewedBatches(batches);
  assert.equal(expected.length,72);
  assert.deepEqual(records.map(c=>c.facilityId).sort(),expected);
  const held=review.intersections.filter(c=>c.status==='held').flatMap(c=>c.facilityIds);
  assert.ok(!records.some(c=>held.includes(c.facilityId)));
  assert.ok(batches.every(b=>b.signalCheck.quotaDay==='2026-12-04'&&b.signalCheck.upstreamCalls===1));
  assert.equal(new Set(batches.map(b=>b.signalCheck.quotaUsed)).size,18);
});
test("오프라인 가져오기는 지도 검토와 원본 해시·API 제공 근거를 결합하고 보류는 출력하지 않음",()=>{
  const f=fixture();const result=importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now);
  assert.equal(result[0].crossings.length,4);
  assert.deepEqual(result[0].crossings.map(c=>c.facilityId),f.batch.crossings.map(c=>c.facilityId));
  f.review.intersections[0].status="held";
  assert.deepEqual(importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now),[]);
});
test("원본 변경·24시간 경과·보행 미제공·계산 경고·기존 시설 중복을 자동 공개하지 않음",()=>{
  for(const change of [
    f=>f.review.mappingSources={},
    f=>f.review.mappingSources={...f.review.mappingSources,candidatesSha256:"changed"},
    f=>f.now+=86400000,
    f=>f.check.directions[f.batch.crossings[0].signalDirection].available=false,
    f=>f.mapping.candidates[0].mapping.reasons=["sector-boundary"]
  ]){const f=fixture();change(f);assert.throws(()=>importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now));}
  const f=fixture();assert.throws(()=>importReviewedCrosswalks(f.mapping,f.review,[f.check],expandReviewedBatches([f.batch]),f.now));
});

test('과거 지연 후보는 지도 통과와 시간 재확인을 구분해 4개 교차로 5개 시설만 공개',async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-23-delayed-signals.json',import.meta.url),'utf8'));
  const b=reviewedSeoulBatches.filter(g=>g.reference===review.reference),records=expandReviewedBatches(b),s=review.survey;
  assert.equal(s.candidateIntersections,14);assert.equal(s.candidateFacilities,28);assert.equal(s.mapApprovedFacilities,23);assert.equal(s.mapHeldFacilities,5);
  assert.equal(s.upstreamCalls,12);assert.equal(s.publishedIntersections,4);assert.equal(s.publishedFacilities,5);assert.equal(s.signalHeldFacilities,18);assert.equal(s.automaticRetries,0);
  assert.equal(b.length,4);assert.equal(records.length,5);assert.equal(review.intersections.filter(e=>e.status==='held').length,10);
  assert.deepEqual(b.map(g=>g.intersectionId),['77','1194','1745','470']);
  assert.deepEqual(b.map(g=>g.signalCheck.quotaUsed),[133,136,137,142]);
  assert.ok(b.every(g=>g.signalCheck.quotaDay==='2026-12-23'&&g.signalCheck.upstreamCalls===1&&g.kind===undefined));
  assert.ok(b.every(g=>Object.values(g.observedFields).every(o=>Number.isInteger(o.remainingTenths)&&o.remainingTenths>=0&&o.remainingTenths<36000)));
  const excluded=new Set(review.intersections.flatMap(e=>[...e.heldFacilityIds,...e.excludedWarningFacilityIds,...(e.signalHeldFacilities||[]).map(x=>x.facilityId)]));
  assert.ok(!records.some(c=>excluded.has(c.facilityId)));
  assert.equal(review.intersections.flatMap(e=>e.signalHeldFacilities||[]).filter(x=>x.remainingTenths===36001).length,5);
  assert.deepEqual(compileCatalog(records).map(c=>c.verificationMethod),Array(5).fill('rule-map-review'));
});

test('과거 보행 누락은 영구 미지원으로 보지 않고 지도·최신 제공 통과 시설만 공개',async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-23-missing-fields.json',import.meta.url),'utf8'));
  const batches=reviewedSeoulBatches.filter(b=>b.reference===review.reference),records=expandReviewedBatches(batches),s=review.survey;
  assert.equal(s.candidateIntersections,20);assert.equal(s.candidateFacilities,38);
  assert.equal(s.mapApprovedIntersections,13);assert.equal(s.mapApprovedFacilities,26);assert.equal(s.mapHeldFacilities,12);
  assert.equal(s.upstreamCalls,13);assert.equal(s.publishedIntersections,6);assert.equal(s.publishedFacilities,13);assert.equal(s.signalHeldFacilities,13);assert.equal(s.automaticRetries,0);
  assert.deepEqual(batches.map(b=>b.intersectionId),['729','4039','2901','1370','1778','1598']);
  assert.deepEqual(batches.map(b=>b.signalCheck.quotaUsed),[145,147,148,151,152,155]);
  assert.ok(batches.every(b=>b.signalCheck.quotaDay==='2026-12-23'&&b.signalCheck.upstreamCalls===1&&b.kind===undefined));
  assert.equal(records.length,13);assert.ok(batches.every(b=>Object.values(b.observedFields).every(o=>Number.isInteger(o.remainingTenths)&&o.remainingTenths>=0&&o.remainingTenths<36000)));
  const approved=review.intersections.filter(e=>e.status==='approved').flatMap(e=>e.facilityIds).sort();
  const held=new Set(review.intersections.flatMap(e=>[...e.heldFacilityIds,...e.excludedWarningFacilityIds,...(e.signalHeldFacilities||[]).map(x=>x.facilityId)]));
  assert.deepEqual(records.map(c=>c.facilityId).sort(),approved);assert.ok(!records.some(c=>held.has(c.facilityId)));
  const bridge=records.filter(c=>c.intersectionId==='1778');assert.equal(bridge.length,1);assert.equal(bridge[0].facilityId,'06-0000017146');assert.equal(bridge[0].signalDirection,'wt');
  assert.ok(compileCatalog(records).every(c=>c.verificationMethod==='rule-map-review'));
});

test('보행 누락 후속 검토는 20곳 중 지도와 선택 필드를 모두 확인한 2곳만 공개',async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2027-01-01-missing-fields-followup.json',import.meta.url),'utf8'));
  const batches=reviewedSeoulBatches.filter(b=>b.reference===review.reference),records=expandReviewedBatches(batches),s=review.survey;
  assert.equal(s.candidateIntersections,20);assert.equal(s.candidateFacilities,20);assert.equal(s.mapApprovedFacilities,8);assert.equal(s.mapHeldFacilities,12);
  assert.equal(s.upstreamCalls,8);assert.equal(s.publishedFacilities,2);assert.equal(s.signalHeldFacilities,6);assert.equal(s.automaticRetries,0);
  assert.deepEqual(batches.map(b=>[b.intersectionId,b.signalCheck.quotaUsed]),[['21821',1],['492',5]]);
  assert.ok(batches.every(b=>b.signalCheck.quotaDay==='2027-01-01'&&b.signalCheck.upstreamCalls===1&&b.kind===undefined));
  assert.deepEqual(records.map(c=>[c.facilityId,c.signalDirection]),[['06-0000002124','wt'],['06-0000015467','sw']]);
  const held=new Set(review.intersections.flatMap(e=>[...e.heldFacilityIds,...e.excludedWarningFacilityIds,...(e.signalHeldFacilities||[]).map(x=>x.facilityId)]));
  assert.ok(!records.some(c=>held.has(c.facilityId)));
  assert.ok(batches.every(b=>Object.values(b.observedFields).every(o=>Number.isInteger(o.remainingTenths)&&o.remainingTenths>=0&&o.remainingTenths<36000)));
  assert.ok(compileCatalog(records).every(c=>c.verificationMethod==='rule-map-review'));
  const checked=review.intersections.filter(e=>e.signalCheck);assert.equal(checked.length,8);assert.deepEqual(checked.map(e=>e.signalCheck.quotaUsed),[1,2,3,4,5,6,7,8]);
  assert.equal(review.intersections.filter(e=>e.mapStatus==='held').length,12);assert.equal(review.intersections.filter(e=>e.mapStatus==='approved'&&e.status==='held').length,6);
});
