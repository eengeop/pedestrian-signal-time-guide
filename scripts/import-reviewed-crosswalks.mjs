// Offline import only. No API keys, network requests or production database access.
import {readFile,writeFile} from "node:fs/promises";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {expandReviewedBatches} from "../worker/catalog-batch.js";
import {compileCatalog} from "../worker/catalog.js";

export function importReviewedCrosswalks(mapping, review, checks, existing=[], now=Date.now()) {
  if (!/^[a-f0-9]{64}$/.test(review.mappingSources?.candidatesSha256||"")
    || !/^[a-f0-9]{64}$/.test(review.mappingSources?.connectionsSha256||"")
    || review.mappingSources?.candidatesSha256 !== mapping.mappingSources?.candidatesSha256
    || review.mappingSources?.connectionsSha256 !== mapping.mappingSources?.connectionsSha256)
    throw Error("검토 기록과 원본 매핑 해시가 다릅니다.");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(review.checkedOn||"") || !review.checkedBy?.trim()) throw Error("지도 검토 주체·날짜가 필요합니다.");
  const byFacility=new Map(mapping.candidates.map(c=>[c.facilityId,c])), byIntersection=new Map(checks.map(c=>[c.intersectionId,c]));
  const usedFacilities=new Set(existing.map(c=>c.facilityId).filter(Boolean)), usedIntersections=new Set(), batches=[];
  for(const entry of review.intersections) {
    if (!['approved','held'].includes(entry.status)) throw Error("검토 상태를 확인하세요.");
    if (entry.status === 'held') continue;
    if (entry.kind !== undefined && entry.kind !== 'standalone') throw Error("알 수 없는 시설 검토 유형입니다.");
    const check=byIntersection.get(entry.intersectionId), age=now-Date.parse(check?.checkedAt);
    if (!check || check.httpStatus!==200 || !Number.isFinite(age) || age<0 || age>86400000)
      throw Error("24시간 이내의 정상 API 제공 관측이 필요합니다: "+entry.intersectionId);
    if (usedIntersections.has(entry.intersectionId) || !entry.facilityIds?.length || !entry.roadReview?.trim()) throw Error("교차로 검토가 중복되거나 불완전합니다.");
    usedIntersections.add(entry.intersectionId);
    const crossings=[],observedFields={}; let center,name,district,standaloneEvidence;
    for(const id of entry.facilityIds) {
      const c=byFacility.get(id);
      const standalone=entry.kind==='standalone';
      const field=standalone?entry.standaloneSignalDirection:c?.mapping?.suggestedSignalDirection;
      const observation=check.directions?.[field];
      if (!c || c.mapping.intersectionId!==entry.intersectionId || usedFacilities.has(id)
        || (!standalone && c.mapping.reasons.length) || observation?.available!==true) throw Error("시설·매핑·제공 관측을 다시 확인하세요: "+id);
      if(standalone){
        const candidates=mapping.candidates.filter(candidate=>candidate.mapping.intersectionId===entry.intersectionId);
        const providedDirections=Object.keys(check.directions).filter(key=>check.directions[key].available===true);
        const distance=c.intersections[0]?.distanceMeters;
        if(entry.facilityIds.length!==1 || candidates.length!==1 || !Number.isFinite(distance) || distance<0 || distance>=10
          || providedDirections.length!==1 || providedDirections[0]!==field
          || !c.mapping.reasons.includes('near-center')
          || c.mapping.reasons.some(reason=>!['near-center','sector-boundary','no-straight-group'].includes(reason)))
          throw Error("단일 시설·근접 제어기·유일 보행 필드의 명시적 대조가 필요합니다: "+id);
        standaloneEvidence={candidateFacilityCount:candidates.length,centerDistanceMeters:distance,providedDirections,
          originalSuggestedDirection:c.mapping.suggestedSignalDirection,originalReasons:[...c.mapping.reasons]};
      }
      usedFacilities.add(id);center=c.intersections[0]; name=center.name; district=c.district;
      crossings.push({facilityId:id,latitude:c.latitude,longitude:c.longitude,signalDirection:field});
      observedFields[field]={state:observation.state,remainingTenths:observation.remainingTenths,transmittedAt:observation.transmittedAt};
    }
    batches.push({intersectionId:entry.intersectionId,name,district,status:"approved",checkedOn:entry.mapCheckedOn||review.checkedOn,
      ...(entry.kind?{kind:entry.kind,standaloneEvidence}:{}),
      checkedBy:review.checkedBy,reference:review.reference,
      mapSource:"https://map.kakao.com/link/map/"+encodeURIComponent(name)+","+center.latitude+","+center.longitude,
      roadReview:entry.roadReview,signalCheck:{checkedAt:check.checkedAt,payloadSha256:check.payloadSha256,
        quotaUsed:check.quotaUsed,quotaDay:check.quotaDay,upstreamCalls:check.upstreamCalls},observedFields,crossings});
  }
  // Reuse the production validator; a hash, state, time, direction or quota defect stops import.
  compileCatalog([...existing,...expandReviewedBatches(batches)]);
  return batches;
}
async function main(){
  const [mappingPath,reviewPath,outputPath]=process.argv.slice(2);
  if (!mappingPath||!reviewPath||!outputPath) throw Error("사용법: node scripts/import-reviewed-crosswalks.mjs <매핑.json> <검토.json> <data-work/출력.json>");
  const output=resolve(outputPath),root=resolve("data-work");
  if(!output.startsWith(root+"/")&&!output.startsWith(root+"\\"))throw Error("가져오기 결과는 Git 제외 data-work에 저장하세요.");
  if([mappingPath,reviewPath].some(path=>resolve(path)===output))throw Error("원본을 덮어쓸 수 없습니다.");
  const mapping=JSON.parse(await readFile(mappingPath,"utf8")),review=JSON.parse(await readFile(reviewPath,"utf8")),checks=[];
  for(const entry of review.intersections.filter(e=>e.status==='approved')){
    if(!/^\d{1,5}$/.test(entry.intersectionId||""))throw Error("교차로 ID 형식 오류");
    checks.push(JSON.parse(await readFile(resolve("data-work","signal-"+entry.intersectionId+".json"),"utf8")));
  }
  const {catalogRecords}=await import('../worker/catalog-data.js');
  const batches=importReviewedCrosswalks(mapping,review,checks,catalogRecords);
  await writeFile(output,JSON.stringify(batches,null,2)+"\n");
  console.log(JSON.stringify({intersections:batches.length,crosswalks:batches.reduce((sum,b)=>sum+b.crossings.length,0),heldIntersections:review.intersections.filter(e=>e.status==='held').length}));
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)await main();
