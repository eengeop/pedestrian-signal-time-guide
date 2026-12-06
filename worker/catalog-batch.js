const sides = {nt:"서측",et:"북측",st:"동측",wt:"남측",ne:"북서측",se:"북동측",sw:"남동측",nw:"남서측"};
const ingress = {nt:"북측",et:"동측",st:"남측",wt:"서측",ne:"북동측",se:"남동측",sw:"남서측",nw:"북서측"};

// The importer and production compiler use the same single-facility evidence rules.
export function validStandaloneEvidence(single, signalDirection) {
  if (!single || single.candidateFacilityCount!==1
    || !Number.isFinite(single.centerDistanceMeters) || single.centerDistanceMeters<0 || single.centerDistanceMeters>60
    || !Array.isArray(single.providedDirections) || single.providedDirections.length!==1 || single.providedDirections[0]!==signalDirection
    || !Object.hasOwn(ingress,signalDirection) || !Object.hasOwn(ingress,single.originalSuggestedDirection)
    || !Array.isArray(single.originalReasons)) return false;
  if(single.centerDistanceMeters<10) return single.originalReasons.includes('near-center')
    && single.originalReasons.every(reason=>['near-center','sector-boundary','no-straight-group'].includes(reason));
  return single.candidateIntersectionCount===1 && single.originalReasons.length===0
    && single.originalSuggestedDirection===signalDirection;
}

// This consumes reviewed source records only, never proximity candidates or live responses.
// compileCatalog subsequently validates every emitted position and historical signal observation.
export function expandReviewedBatches(batches) {
  if (!Array.isArray(batches)) throw Error("검토 묶음은 배열이어야 합니다.");
  const records = [], facilities = new Set(), intersections = new Set();
  for (const batch of batches) {
    const standalone=batch.kind==='standalone';
    if (batch.status !== "approved" || !batch.roadReview?.trim() || !batch.checkedBy?.trim()
      || !batch.mapSource || !batch.checkedOn || !batch.reference || !batch.signalCheck
      || (batch.kind!==undefined && !standalone) || (standalone && batch.crossings?.length!==1)
      || !Array.isArray(batch.crossings) || !batch.crossings.length || intersections.has(batch.intersectionId))
      throw Error("승인된 교차로 검토 근거가 불완전하거나 중복됩니다.");
    intersections.add(batch.intersectionId);
    const fields = new Set();
    for (const crossing of batch.crossings) {
      const {facilityId, latitude, longitude, signalDirection} = crossing;
      const observation = batch.observedFields?.[signalDirection];
      if (!/^\d{2}-\d{10}$/.test(facilityId) || facilities.has(facilityId) || fields.has(signalDirection)
        || !sides[signalDirection] || !observation) throw Error("중복 시설·방향 또는 제공 관측이 없는 횡단보도입니다.");
      facilities.add(facilityId); fields.add(signalDirection);
      records.push({id:"seoul-"+facilityId, name:batch.name+(standalone?"":" "+sides[signalDirection])+" 횡단보도",
        regionCode:"11",provider:"seoul",district:batch.district,facilityId,latitude,longitude,
        coordinatePrecision:"crosswalk",intersectionId:batch.intersectionId,
        direction:batch.name+(standalone?" 단일 횡단보도":" 교차로 "+sides[signalDirection]+" 횡단보도"),signalDirection,status:"approved",
        locationSource:"https://data.seoul.go.kr/dataList/OA-22906/S/1/datasetView.do",
        verification:{checkedOn:batch.checkedOn,checkedBy:batch.checkedBy,method:standalone?"single-map-review":"rule-map-review",
          ...(standalone?{standaloneEvidence:batch.standaloneEvidence}:{}),
          reference:batch.reference,mapSource:batch.mapSource,
          roadReview:batch.roadReview+(standalone?" 해당 단일 시설은 제어기의 유일한 보행 필드 "+signalDirection+"에 대응한다.":" 해당 시설은 "+ingress[signalDirection]+" 진입 차량 직진 시 오른쪽 횡단보도에 대응한다."),
          note:(standalone?"공식 시설·제어기 좌표와 지도상 횡단 구간, 유일한 보행 제공 필드를 대조함. 중심 방위 추정은 사용하지 않음.":"공식 시설 좌표·방향 규칙과 카카오맵 도로 구조를 대조하고 저장된 API 제공 관측을 재사용함.")+" 현장 육안·사진·횡단 양 끝점 측량 없음.",
          signalCheck:{...batch.signalCheck,...observation}}});
    }
  }
  return records;
}
