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

test('45개 단일 지원 시설은 명시적 지도 승인 목록과 같고 보류 세 곳은 제외',async()=>{
  const review=JSON.parse(await readFile(new URL('../catalog-reviews/2026-12-06-standalone.json',import.meta.url),'utf8'));
  const records=expandReviewedBatches(reviewedStandaloneBatches);
  assert.equal(records.length,45);
  assert.deepEqual(records.map(c=>c.facilityId).sort(),review.intersections.filter(e=>e.status==='approved').flatMap(e=>e.facilityIds).sort());
  assert.ok(!records.some(c=>['2578','23124','20846'].includes(c.intersectionId)));
  assert.ok(records.every(c=>c.verification.method==='single-map-review'));
});
