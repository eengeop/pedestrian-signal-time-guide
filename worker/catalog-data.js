// Only reviewed records belong here. Generated proximity candidates stay in data-work/.
export const catalogRecords = [
  {
    id: "mega", name: "메가MGC커피 먹골중앙점 앞", regionCode: "11", provider: "seoul",
    latitude: 37.6096353, longitude: 127.0779762, coordinatePrecision: "intersection",
    intersectionId: "20883", direction: "카페 앞 횡단보도", signalDirection: "et",
    status: "approved",
    locationSource: "https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=10144",
    verification: {
      checkedOn: "2026-12-01", checkedBy: "운영자(사용자)", method: "user-report",
      reference: "https://github.com/eengeop/pedestrian-signal-time-guide/issues/16",
      note: "사용자가 육안으로 실제 신호 대응을 확인했다고 보고함. 별도 사진·영상·측정 기록 없음. 좌표는 교차로 중심점이며 시설 관리번호 대응·횡단 구간 양 끝점은 아직 확정하지 않음.",
    },
  },
  {
    "id": "hakdong-north",
    "name": "학동역 북측 횡단보도",
    "regionCode": "11",
    "provider": "seoul",
    "facilityId": "06-0000007653",
    "latitude": 37.5141242,
    "longitude": 127.0306833,
    "coordinatePrecision": "crosswalk",
    "intersectionId": "2211",
    "direction": "논현로를 건너는 북측 횡단보도",
    "signalDirection": "et",
    "status": "approved",
    "locationSource": "https://data.seoul.go.kr/dataList/OA-22906/S/1/datasetView.do",
    "verification": {
      "checkedOn": "2026-12-02",
      "checkedBy": "개발 검토(에이전트)",
      "method": "rule-map-review",
      "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/28",
      "mapSource": "https://www.openstreetmap.org/#map=19/37.5141242/127.0306833",
      "roadReview": "동쪽 학동로에서 서쪽으로 직진하는 진입 차량의 오른쪽인 북측 시설에 그룹 20/et 적용.",
      "note": "공식 시설 좌표와 OSM 도로 구조를 대조하고 공식 오른쪽 보행 그룹 규칙 적용. 최신 API 보행 필드 제공 확인. 현장 육안·사진·횡단 양 끝점 측량 없음.",
      "signalCheck": {
        "checkedAt": "2026-12-01T19:22:33.986Z",
        "state": "stop-And-Remain",
        "remainingTenths": 49,
        "transmittedAt": 1796152950366,
        "payloadSha256": "0f9759efbbf8658a6a176b5441cedd473c0423e122c137397a9ff233e58bfee6",
        "quotaUsed": 2,
        "upstreamCalls": 1
      }
    }
  },
  {
    "id": "hakdong-east",
    "name": "학동역 동측 횡단보도",
    "regionCode": "11",
    "provider": "seoul",
    "facilityId": "06-0000007652",
    "latitude": 37.51399511,
    "longitude": 127.0309435,
    "coordinatePrecision": "crosswalk",
    "intersectionId": "2211",
    "direction": "학동로를 건너는 동측 횡단보도",
    "signalDirection": "st",
    "status": "approved",
    "locationSource": "https://data.seoul.go.kr/dataList/OA-22906/S/1/datasetView.do",
    "verification": {
      "checkedOn": "2026-12-02",
      "checkedBy": "개발 검토(에이전트)",
      "method": "rule-map-review",
      "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/28",
      "mapSource": "https://www.openstreetmap.org/#map=19/37.51399511/127.0309435",
      "roadReview": "남쪽 논현로에서 북쪽으로 직진하는 진입 차량의 오른쪽인 동측 시설에 그룹 30/st 적용.",
      "note": "공식 시설 좌표와 OSM 도로 구조를 대조하고 공식 오른쪽 보행 그룹 규칙 적용. 최신 API 보행 필드 제공 확인. 현장 육안·사진·횡단 양 끝점 측량 없음.",
      "signalCheck": {
        "checkedAt": "2026-12-01T19:22:33.986Z",
        "state": "stop-And-Remain",
        "remainingTenths": 639,
        "transmittedAt": 1796152950366,
        "payloadSha256": "0f9759efbbf8658a6a176b5441cedd473c0423e122c137397a9ff233e58bfee6",
        "quotaUsed": 2,
        "upstreamCalls": 1
      }
    }
  },
  {
    "id": "hakdong-south",
    "name": "학동역 남측 횡단보도",
    "regionCode": "11",
    "provider": "seoul",
    "facilityId": "06-0000007638",
    "latitude": 37.51373321,
    "longitude": 127.0308627,
    "coordinatePrecision": "crosswalk",
    "intersectionId": "2211",
    "direction": "논현로를 건너는 남측 횡단보도",
    "signalDirection": "wt",
    "status": "approved",
    "locationSource": "https://data.seoul.go.kr/dataList/OA-22906/S/1/datasetView.do",
    "verification": {
      "checkedOn": "2026-12-02",
      "checkedBy": "개발 검토(에이전트)",
      "method": "rule-map-review",
      "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/28",
      "mapSource": "https://www.openstreetmap.org/#map=19/37.51373321/127.0308627",
      "roadReview": "서쪽 학동로에서 동쪽으로 직진하는 진입 차량의 오른쪽인 남측 시설에 그룹 40/wt 적용.",
      "note": "공식 시설 좌표와 OSM 도로 구조를 대조하고 공식 오른쪽 보행 그룹 규칙 적용. 최신 API 보행 필드 제공 확인. 현장 육안·사진·횡단 양 끝점 측량 없음.",
      "signalCheck": {
        "checkedAt": "2026-12-01T19:22:33.986Z",
        "state": "stop-And-Remain",
        "remainingTenths": 49,
        "transmittedAt": 1796152950366,
        "payloadSha256": "0f9759efbbf8658a6a176b5441cedd473c0423e122c137397a9ff233e58bfee6",
        "quotaUsed": 2,
        "upstreamCalls": 1
      }
    }
  },
  {
    "id": "gwanghwamun-south",
    "name": "광화문 남측 횡단보도",
    "regionCode": "11",
    "provider": "seoul",
    "facilityId": "06-0000036383",
    "latitude": 37.57489704,
    "longitude": 126.9770836,
    "coordinatePrecision": "crosswalk",
    "intersectionId": "1813",
    "direction": "세종대로를 건너는 광화문 앞 남측 횡단보도",
    "signalDirection": "wt",
    "status": "approved",
    "locationSource": "https://data.seoul.go.kr/dataList/OA-22906/S/1/datasetView.do",
    "verification": {
      "checkedOn": "2026-12-02",
      "checkedBy": "개발 검토(에이전트)",
      "method": "rule-map-review",
      "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/28",
      "mapSource": "https://www.openstreetmap.org/#map=19/37.57489704/126.9770836",
      "roadReview": "서쪽 사직로에서 동쪽으로 직진하는 진입 차량의 오른쪽인 남측 시설에 그룹 40/wt 적용. 사직로8길 교차로와 구별.",
      "note": "공식 시설 좌표와 OSM 도로 구조를 대조하고 공식 오른쪽 보행 그룹 규칙 적용. 최신 API 보행 필드 제공 확인. 현장 육안·사진·횡단 양 끝점 측량 없음.",
      "signalCheck": {
        "checkedAt": "2026-12-01T19:22:38.323Z",
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 145,
        "transmittedAt": 1796152954419,
        "payloadSha256": "5cc9682d99b1836fc7863070b7635c45c63c2205b346d1657615f066ec8fb730",
        "quotaUsed": 3,
        "upstreamCalls": 1
      }
    }
  },
];
