import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {reviewedStandaloneBatches} from '../worker/catalog-reviewed-standalone.js';
import {expandReviewedBatches} from '../worker/catalog-batch.js';
import {compileCatalog} from '../worker/catalog.js';
import {importReviewedCrosswalks} from '../scripts/import-reviewed-crosswalks.mjs';

function fixture(){
  const batch=structuredClone(reviewedStandaloneBatches[0]), crossing=batch.crossings[0];
  const mappingSources={candidatesSha256:'a'.repeat(64),connectionsSha256:'b'.repeat(64)};
  const mapping={mappingSources,candidates:[{...crossing,district:batch.district,
    intersections:[{intersectionId:batch.intersectionId,name:batch.name,latitude:crossing.latitude,longitude:crossing.longitude,distanceMeters:3}],
    mapping:{intersectionId:batch.intersectionId,suggestedSignalDirection:'sw',reasons:['near-center','no-straight-group']}}]};
  const review={checkedOn:batch.checkedOn,checkedBy:batch.checkedBy,reference:batch.reference,mappingSources,
    intersections:[{intersectionId:batch.intersectionId,kind:'standalone',status:'approved',roadReview:batch.roadReview,
      facilityIds:[crossing.facilityId],standaloneSignalDirection:crossing.signalDirection}]};
  const check={...batch.signalCheck,intersectionId:batch.intersectionId,httpStatus:200,
    directions:{[crossing.signalDirection]:{available:true,...batch.observedFields[crossing.signalDirection]}}};
  return{batch,mapping,review,check,now:Date.parse(check.checkedAt)+1000};
}

test('단일 시설은 중심 방위 추정과 다른 명시적 보행 필드를 사용하고 가짜 교차로 방위 이름을 붙이지 않음',()=>{
  const f=fixture(), imported=importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now);
  assert.equal(imported[0].crossings[0].signalDirection,'wt');
  assert.equal(imported[0].standaloneEvidence.originalSuggestedDirection,'sw');
  const records=expandReviewedBatches(imported), published=compileCatalog(records);
  assert.equal(published[0].name,f.batch.name+' 횡단보도');
  assert.equal(published[0].verificationMethod,'single-map-review');
  assert.ok(!records[0].verification.roadReview.includes('직진 시 오른쪽'));
});

function noncentralFixture(){
  const f=fixture(), candidate=f.mapping.candidates[0];
  candidate.intersections[0].distanceMeters=15;
  candidate.mapping.reasons=[];
  candidate.mapping.suggestedSignalDirection=f.batch.crossings[0].signalDirection;
  return f;
}

test('중심 밖 단일 시설은 경고 없는 유일 후보·제안 일치·유일 제공 근거로만 가져오며 이름에 방위를 붙이지 않음',()=>{
  for(const distance of [10,60]){
    const f=noncentralFixture();f.mapping.candidates[0].intersections[0].distanceMeters=distance;
    const [batch]=importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now);
    const [published]=compileCatalog(expandReviewedBatches([batch]));
    assert.equal(batch.standaloneEvidence.candidateIntersectionCount,1);
    assert.deepEqual(batch.standaloneEvidence.originalReasons,[]);
    assert.equal(published.name,f.batch.name+' 횡단보도');
    assert.equal(published.verificationMethod,'single-map-review');
  }
});

test('중심 밖 단일 경로는 거리 초과·다른 제안·계산 경고·복수 교차로를 가져오기와 공개 단계에서 차단',()=>{
  for(const change of [
    f=>f.mapping.candidates[0].intersections[0].distanceMeters=60.1,
    f=>f.mapping.candidates[0].mapping.suggestedSignalDirection='et',
    f=>f.mapping.candidates[0].mapping.reasons=['sector-boundary'],
    f=>f.mapping.candidates[0].intersections.push({...f.mapping.candidates[0].intersections[0],intersectionId:'99999'}),
  ]){const f=noncentralFixture();change(f);assert.throws(()=>importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now));}
  const f=noncentralFixture(), [source]=importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now);
  for(const patch of [{centerDistanceMeters:60.1},{originalSuggestedDirection:'et'},{originalReasons:['shared-field']},{candidateIntersectionCount:2},{candidateIntersectionCount:undefined}]){
    const batch=structuredClone(source);Object.assign(batch.standaloneEvidence,patch);
    assert.throws(()=>compileCatalog(expandReviewedBatches([batch])));
  }
});

test('명시적 단일 검토가 없는 중심점·추정 방향을 일반 사거리 경로로 공개하지 않음',()=>{
  const f=fixture();delete f.review.intersections[0].kind;
  assert.throws(()=>importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now));
});

test('유일 보행 필드가 바뀌거나 늘고 시설·제어기가 경합하면 단일 경로도 거절',()=>{
  for(const change of [
    f=>f.review.intersections[0].standaloneSignalDirection='et',
    f=>f.check.directions.et={...f.check.directions.wt},
    f=>f.mapping.candidates.push({...f.mapping.candidates[0],facilityId:'06-0000099999'}),
    f=>f.mapping.candidates[0].intersections[0].distanceMeters=10,
    f=>f.mapping.candidates[0].mapping.reasons.push('competing-intersection'),
    f=>f.mapping.candidates[0].mapping.reasons.push('shared-field'),
    f=>f.now+=86400000,
    f=>f.review.mappingSources={...f.review.mappingSources,candidatesSha256:'c'.repeat(64)},
  ]){const f=fixture();change(f);assert.throws(()=>importReviewedCrosswalks(f.mapping,f.review,[f.check],[],f.now));}
});

test('커밋된 단일 소스에서도 보행·지도·독립 검토 근거가 빠지면 빌드 차단',()=>{
  for(const change of [
    b=>delete b.standaloneEvidence,
    b=>b.standaloneEvidence.providedDirections.push('et'),
    b=>b.standaloneEvidence.centerDistanceMeters=NaN,
    b=>b.standaloneEvidence.originalReasons.push('shared-field'),
    b=>b.roadReview='',
    b=>b.signalCheck.payloadSha256='',
  ]){const b=structuredClone(reviewedStandaloneBatches[0]);change(b);assert.throws(()=>compileCatalog(expandReviewedBatches([b])));}
});

test('단일 지원 시설은 묶음별 명시적 승인 목록과 같고 지도·제공 보류 시설은 제외',async()=>{
  for(const [file,count,held] of [['2026-12-06-standalone.json',45,3],['2026-12-06-standalone-followup.json',26,5],['2026-12-07-standalone-noncentral.json',27,5],['2026-12-21-unobserved-standalone.json',38,2],['2026-12-21-standalone-survey-followup.json',59,1],['2026-12-21-standalone-survey-third.json',59,1],['2026-12-21-standalone-survey-fourth.json',58,2],['2026-12-23-standalone-survey-fifth.json',59,1],['2026-12-23-standalone-survey-final.json',69,6]]){
    const review=JSON.parse(await readFile(new URL('../catalog-reviews/'+file,import.meta.url),'utf8'));
    const batches=reviewedStandaloneBatches.filter(b=>b.reference===review.reference);
    const records=expandReviewedBatches(batches);
    assert.equal(records.length,count);
    assert.equal(review.intersections.filter(e=>e.status==='held').length,held);
    assert.deepEqual(records.map(c=>c.facilityId).sort(),review.intersections.filter(e=>e.status==='approved').flatMap(e=>e.facilityIds).sort());
    assert.ok(!records.some(c=>review.intersections.some(e=>e.status==='held'&&e.intersectionId===c.intersectionId)));
    assert.ok(records.every(c=>c.verification.method==='single-map-review'));
    if(file==='2026-12-07-standalone-noncentral.json'){
      assert.ok(batches.every(b=>b.standaloneEvidence.centerDistanceMeters>=10&&b.standaloneEvidence.centerDistanceMeters<=60
        &&b.standaloneEvidence.candidateIntersectionCount===1&&b.standaloneEvidence.originalReasons.length===0
        &&b.standaloneEvidence.originalSuggestedDirection===b.crossings[0].signalDirection
        &&b.signalCheck.quotaDay==='2026-12-07'&&b.signalCheck.upstreamCalls===1));
      assert.deepEqual(batches.map(b=>b.signalCheck.quotaUsed),Array.from({length:28},(_,i)=>i+32).filter(q=>q!==55));
      assert.equal(review.intersections.find(e=>e.intersectionId==='3029').signalCheck.reason,'보행신호 데이터가 누락됐습니다.');
    }
  }
  assert.equal(reviewedStandaloneBatches.length,440);
});

test('미관측 제공 조사 409회와 지도 승인 38곳을 구분하고 미검토·복수·누락 후보는 공개하지 않음',async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-21-unobserved-standalone.json',import.meta.url),'utf8'));
  const {survey}=review, batches=reviewedStandaloneBatches.filter(b=>b.reference===review.reference);
  assert.equal(survey.candidateIntersections,409);assert.equal(survey.upstreamCalls,409);
  assert.equal(survey.quotaDay,'2026-12-21');assert.equal(survey.quotaTo-survey.quotaFrom+1,409);
  assert.equal(survey.uniquePedestrianField,355);assert.equal(survey.multiplePedestrianFields,10);assert.equal(survey.noValidPedestrianFields,44);
  assert.equal(survey.mapReviewed,40);assert.equal(survey.mapApproved,38);assert.equal(survey.mapHeld,2);assert.equal(survey.unreviewedUnique,315);
  assert.equal(survey.uniquePedestrianField,survey.mapReviewed+survey.unreviewedUnique);
  const {classification}=survey;
  assert.equal(classification.unreviewedUnique.length,315);assert.equal(classification.multipleFields.length,10);assert.equal(classification.unavailable.length,44);
  const untouched=Object.values(classification).flat(),reviewed=review.intersections.map(e=>e.intersectionId);
  assert.equal(new Set([...untouched,...reviewed]).size,409);
  assert.match(survey.observationSetSha256,/^[a-f0-9]{64}$/);
  assert.ok(!batches.some(b=>untouched.includes(b.intersectionId)));
  assert.deepEqual(review.intersections.filter(e=>e.status==='held').map(e=>e.intersectionId).sort(),['24994','3467']);
  assert.equal(new Set(batches.map(b=>b.signalCheck.quotaUsed)).size,38);
  assert.ok(batches.every(b=>b.standaloneEvidence.candidateFacilityCount===1&&b.standaloneEvidence.candidateIntersectionCount===1
    &&b.standaloneEvidence.centerDistanceMeters<10&&b.standaloneEvidence.originalReasons.includes('near-center')
    &&b.standaloneEvidence.providedDirections.length===1&&b.standaloneEvidence.providedDirections[0]===b.crossings[0].signalDirection
    &&b.signalCheck.quotaDay===survey.quotaDay&&b.signalCheck.upstreamCalls===1&&b.signalCheck.quotaUsed>=survey.quotaFrom&&b.signalCheck.quotaUsed<=survey.quotaTo));
});

test('후속 단일 59곳은 기존 조사 후보와 관측 예약만 재사용하고 보류·미검토를 제외',async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-21-standalone-survey-followup.json',import.meta.url),'utf8'));
  const initial=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-21-unobserved-standalone.json',import.meta.url),'utf8'));
  const reuse=review.observationReuse,batches=reviewedStandaloneBatches.filter(b=>b.reference===review.reference);
  assert.equal(reuse.sourceSurveyReference,initial.reference);assert.equal(reuse.sourceSurveyUpstreamCalls,409);
  assert.equal(reuse.sourceSurveyUnique,355);assert.equal(reuse.previousMapReviewed,40);
  assert.equal(reuse.mapReviewed,60);assert.equal(reuse.mapApproved,59);assert.equal(reuse.mapHeld,1);assert.equal(reuse.additionalUpstreamCalls,0);
  assert.equal(reuse.unreviewedUniqueAfter,255);assert.equal(reuse.unreviewedIntersectionIds.length,255);
  const selected=review.intersections.map(e=>e.intersectionId),unreviewed=reuse.unreviewedIntersectionIds;
  assert.deepEqual([...selected,...unreviewed].sort(),[...initial.survey.classification.unreviewedUnique].sort());
  assert.equal(new Set([...selected,...unreviewed]).size,315);
  assert.deepEqual(review.intersections.filter(e=>e.status==='held').map(e=>e.intersectionId),['271']);
  assert.ok(!batches.some(b=>unreviewed.includes(b.intersectionId)||b.intersectionId==='271'));
  assert.equal(new Set(batches.map(b=>b.signalCheck.quotaUsed)).size,59);
  assert.ok(batches.every(b=>b.standaloneEvidence.candidateFacilityCount===1&&b.standaloneEvidence.candidateIntersectionCount===1
    &&b.standaloneEvidence.centerDistanceMeters<10&&b.standaloneEvidence.originalReasons.includes('near-center')
    &&b.standaloneEvidence.providedDirections.length===1&&b.standaloneEvidence.providedDirections[0]===b.crossings[0].signalDirection
    &&b.signalCheck.quotaDay===initial.survey.quotaDay&&b.signalCheck.upstreamCalls===1&&b.signalCheck.quotaUsed>=1&&b.signalCheck.quotaUsed<=409));
});

test('세 번째 단일 검토는 부모 잔여 255곳을 추적하고 기존 관측으로 59곳만 공개',async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-21-standalone-survey-third.json',import.meta.url),'utf8'));
  const parent=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-21-standalone-survey-followup.json',import.meta.url),'utf8'));
  const reuse=review.observationReuse,batches=reviewedStandaloneBatches.filter(b=>b.reference===review.reference);
  assert.equal(reuse.previousReviewReference,parent.reference);assert.equal(reuse.sourceSurveyReference,parent.observationReuse.sourceSurveyReference);
  assert.equal(reuse.sourceSurveyUpstreamCalls,409);assert.equal(reuse.sourceSurveyUnique,355);assert.equal(reuse.previousMapReviewed,100);
  assert.equal(reuse.mapReviewed,60);assert.equal(reuse.mapApproved,59);assert.equal(reuse.mapHeld,1);assert.equal(reuse.additionalUpstreamCalls,0);
  assert.equal(reuse.unreviewedUniqueAfter,195);assert.equal(reuse.unreviewedIntersectionIds.length,195);
  const selected=review.intersections.map(e=>e.intersectionId),unreviewed=reuse.unreviewedIntersectionIds;
  assert.deepEqual([...selected,...unreviewed].sort(),[...parent.observationReuse.unreviewedIntersectionIds].sort());
  assert.equal(new Set([...selected,...unreviewed]).size,255);
  assert.deepEqual(review.intersections.filter(e=>e.status==='held').map(e=>e.intersectionId),['1637']);
  assert.ok(!batches.some(b=>unreviewed.includes(b.intersectionId)||b.intersectionId==='1637'));
  assert.equal(new Set(batches.map(b=>b.signalCheck.quotaUsed)).size,59);
  assert.ok(batches.every(b=>b.standaloneEvidence.candidateFacilityCount===1&&b.standaloneEvidence.candidateIntersectionCount===1
    &&b.standaloneEvidence.centerDistanceMeters<10&&b.standaloneEvidence.originalReasons.includes('near-center')
    &&b.standaloneEvidence.providedDirections.length===1&&b.standaloneEvidence.providedDirections[0]===b.crossings[0].signalDirection
    &&b.signalCheck.quotaDay==='2026-12-21'&&b.signalCheck.upstreamCalls===1&&b.signalCheck.quotaUsed>=1&&b.signalCheck.quotaUsed<=409));
});

test('네 번째 단일 검토는 부모 잔여 195곳을 추적하며 좌표 보류 두 곳을 공개하지 않음',async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-21-standalone-survey-fourth.json',import.meta.url),'utf8'));
  const parent=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-21-standalone-survey-third.json',import.meta.url),'utf8'));
  const reuse=review.observationReuse,batches=reviewedStandaloneBatches.filter(b=>b.reference===review.reference);
  assert.equal(reuse.previousReviewReference,parent.reference);assert.equal(reuse.sourceSurveyReference,parent.observationReuse.sourceSurveyReference);
  assert.equal(reuse.sourceSurveyUpstreamCalls,409);assert.equal(reuse.sourceSurveyUnique,355);assert.equal(reuse.previousMapReviewed,160);
  assert.equal(reuse.mapReviewed,60);assert.equal(reuse.mapApproved,58);assert.equal(reuse.mapHeld,2);assert.equal(reuse.additionalUpstreamCalls,0);
  assert.equal(reuse.unreviewedUniqueAfter,135);assert.equal(reuse.unreviewedIntersectionIds.length,135);
  const selected=review.intersections.map(e=>e.intersectionId),unreviewed=reuse.unreviewedIntersectionIds;
  assert.deepEqual([...selected,...unreviewed].sort(),[...parent.observationReuse.unreviewedIntersectionIds].sort());
  assert.equal(new Set([...selected,...unreviewed]).size,195);
  assert.deepEqual(review.intersections.filter(e=>e.status==='held').map(e=>e.intersectionId),['885','33988']);
  assert.ok(!batches.some(b=>unreviewed.includes(b.intersectionId)||['885','33988'].includes(b.intersectionId)));
  assert.equal(new Set(batches.map(b=>b.signalCheck.quotaUsed)).size,58);
  assert.ok(batches.every(b=>b.standaloneEvidence.candidateFacilityCount===1&&b.standaloneEvidence.candidateIntersectionCount===1
    &&b.standaloneEvidence.centerDistanceMeters<10&&b.standaloneEvidence.originalReasons.includes('near-center')
    &&b.standaloneEvidence.providedDirections.length===1&&b.standaloneEvidence.providedDirections[0]===b.crossings[0].signalDirection
    &&b.signalCheck.quotaDay==='2026-12-21'&&b.signalCheck.upstreamCalls===1&&b.signalCheck.quotaUsed>=1&&b.signalCheck.quotaUsed<=409));
});

test('다섯 번째 단일 검토는 잔여 135곳을 보존하며 지도 승인 59곳만 만료 후 재확인',async()=>{
  const read=async file=>JSON.parse(await readFile(new URL('../catalog-reviews/'+file,import.meta.url),'utf8'));
  const review=await read('2026-12-23-standalone-survey-fifth.json'),parent=await read('2026-12-21-standalone-survey-fourth.json');
  const reuse=review.observationReuse,batches=reviewedStandaloneBatches.filter(b=>b.reference===review.reference);
  assert.equal(reuse.previousReviewReference,parent.reference);assert.equal(reuse.sourceSurveyReference,parent.observationReuse.sourceSurveyReference);
  assert.equal(reuse.sourceSurveyUpstreamCalls,409);assert.equal(reuse.sourceSurveyUnique,355);assert.equal(reuse.previousMapReviewed,220);
  assert.equal(reuse.mapReviewed,60);assert.equal(reuse.mapApproved,59);assert.equal(reuse.mapHeld,1);assert.equal(reuse.additionalUpstreamCalls,59);
  assert.equal(reuse.unreviewedUniqueAfter,75);assert.equal(reuse.unreviewedIntersectionIds.length,75);
  const selected=review.intersections.map(e=>e.intersectionId),unreviewed=reuse.unreviewedIntersectionIds;
  assert.deepEqual([...selected,...unreviewed].sort(),[...parent.observationReuse.unreviewedIntersectionIds].sort());
  assert.equal(new Set([...selected,...unreviewed]).size,135);
  assert.deepEqual(review.intersections.filter(e=>e.status==='held').map(e=>e.intersectionId),['1971']);
  assert.ok(!batches.some(b=>unreviewed.includes(b.intersectionId)||b.intersectionId==='1971'));
  assert.deepEqual(reuse.refresh.excludedHeld,['1971']);assert.equal(reuse.refresh.automaticRetries,0);
  assert.equal(reuse.refresh.upstreamCalls,59);assert.equal(reuse.refresh.quotaDay,'2026-12-23');
  assert.deepEqual(batches.map(b=>b.signalCheck.quotaUsed).sort((a,b)=>a-b),Array.from({length:59},(_,i)=>i+1));
  assert.ok(review.intersections.every(e=>e.mapCheckedOn==='2026-12-21'));
  assert.ok(batches.every(b=>b.standaloneEvidence.candidateFacilityCount===1&&b.standaloneEvidence.candidateIntersectionCount===1
    &&b.standaloneEvidence.centerDistanceMeters<10&&b.standaloneEvidence.originalReasons.includes('near-center')
    &&b.standaloneEvidence.providedDirections.length===1&&b.standaloneEvidence.providedDirections[0]===b.crossings[0].signalDirection
    &&b.signalCheck.quotaDay==='2026-12-23'&&b.signalCheck.upstreamCalls===1));
});

test('최종 단일 검토는 잔여 75곳을 모두 분류하고 전체 355곳을 중복 없이 추적',async()=>{
  const read=async file=>JSON.parse(await readFile(new URL('../catalog-reviews/'+file,import.meta.url),'utf8'));
  const review=await read('2026-12-23-standalone-survey-final.json'),parent=await read('2026-12-23-standalone-survey-fifth.json');
  const reuse=review.observationReuse,batches=reviewedStandaloneBatches.filter(b=>b.reference===review.reference);
  assert.equal(reuse.previousReviewReference,parent.reference);assert.equal(reuse.previousMapReviewed,280);
  assert.equal(reuse.sourceSurveyUpstreamCalls,409);assert.equal(reuse.sourceSurveyUnique,355);
  assert.equal(reuse.mapReviewed,75);assert.equal(reuse.mapApproved,72);assert.equal(reuse.mapHeld,3);assert.equal(reuse.additionalUpstreamCalls,72);
  assert.equal(reuse.unreviewedUniqueAfter,0);assert.deepEqual(reuse.unreviewedIntersectionIds,[]);
  assert.deepEqual(review.intersections.map(e=>e.intersectionId).sort(),[...parent.observationReuse.unreviewedIntersectionIds].sort());
  const held=['4683','20101','20097','20047','20146','24032'];assert.deepEqual(review.intersections.filter(e=>e.status==='held').map(e=>e.intersectionId),held);
  assert.ok(!batches.some(b=>held.includes(b.intersectionId)));
  assert.deepEqual(reuse.refresh.excludedHeld,['4683','20146','24032']);assert.equal(reuse.refresh.automaticRetries,0);assert.equal(reuse.refresh.upstreamCalls,72);
  assert.deepEqual(batches.map(b=>b.signalCheck.quotaUsed).sort((a,b)=>a-b),Array.from({length:72},(_,i)=>i+60).filter(q=>![75,76,77].includes(q)));
  assert.ok(batches.every(b=>b.standaloneEvidence.candidateFacilityCount===1&&b.standaloneEvidence.candidateIntersectionCount===1
    &&b.standaloneEvidence.centerDistanceMeters<10&&b.standaloneEvidence.originalReasons.includes('near-center')
    &&b.standaloneEvidence.providedDirections.length===1&&b.standaloneEvidence.providedDirections[0]===b.crossings[0].signalDirection
    &&b.signalCheck.quotaDay==='2026-12-23'&&b.signalCheck.upstreamCalls===1));
  const files=['2026-12-21-unobserved-standalone.json','2026-12-21-standalone-survey-followup.json','2026-12-21-standalone-survey-third.json','2026-12-21-standalone-survey-fourth.json','2026-12-23-standalone-survey-fifth.json','2026-12-23-standalone-survey-final.json'];
  const all=(await Promise.all(files.map(read))).flatMap(r=>r.intersections),ids=all.map(e=>e.intersectionId);
  assert.equal(all.length,355);assert.equal(new Set(ids).size,355);
  assert.equal(all.filter(e=>e.status==='approved').length,342);assert.equal(all.filter(e=>e.status==='held').length,13);
  assert.equal(all.filter(e=>e.status==='approved'||e.mapStatus==='approved').length,345);
  assert.equal(reuse.publishedApproved,69);assert.equal(reuse.signalHeld,3);
  assert.deepEqual(review.intersections.filter(e=>e.mapStatus==='approved'&&e.status==='held').map(e=>e.intersectionId),['20101','20097','20047']);
  assert.ok(batches.every(b=>Object.values(b.observedFields).every(o=>o.remainingTenths<36000)));
  const initial=await read(files[0]);assert.equal(new Set([...ids,...initial.survey.classification.multipleFields,...initial.survey.classification.unavailable]).size,409);
  const refs=new Set((await Promise.all(files.map(read))).map(r=>r.reference));assert.equal(reviewedStandaloneBatches.filter(b=>refs.has(b.reference)).length,342);
  assert.deepEqual(reuse.completedSurveyMapReview,{mapReviewed:355,mapApproved:345,mapHeld:10,unreviewedUnique:0,publishedApproved:342,signalHeld:3});
});
