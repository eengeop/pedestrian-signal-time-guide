// Reviewed source records: catalog-reviews/2026-12-03.json (#37), 2026-12-04.json (#39), 2026-12-06-three-directions*.json (#45, #47), 2026-12-06-two-directions*.json (#49, #51), 2026-12-07-diagonal*.json (#55, #57), 2026-12-07-single-clean-general.json (#61), 2026-12-07-single-clean-followup.json (#63), 2026-12-07-single-clean-third.json (#65), 2026-12-07-single-clean-fourth.json (#67), 2026-12-07-single-clean-fifth.json (#69), 2026-12-07-single-clean-sixth.json (#71), 2026-12-07-single-clean-seventh.json (#73), 2026-12-07-partial-fields.json (#75).
// Coordinates and observed fields were checked before committing; no live API work occurs here.
// Delayed observation review: catalog-reviews/2026-12-23-delayed-signals.json (#93).
// Missing field review: catalog-reviews/2026-12-23-missing-fields.json (#97).
// Missing field follow-up: catalog-reviews/2027-01-01-missing-fields-followup.json (#99).
export const reviewedSeoulBatches = [
  {
    "intersectionId": "89",
    "name": "세곡동사거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B8%EA%B3%A1%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4647472,127.108267",
    "roadReview": "헌릉로 동서축과 밤고개로 남북축 사거리의 네 시설 위치를 카카오맵에서 대조했다. nt는 북측 밤고개로 진입 차량 오른쪽인 서측, et는 동측 헌릉로 진입의 북측, st는 남측 밤고개로 진입의 동측, wt는 서측 헌릉로 진입의 남측이다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:54:59.922Z",
      "payloadSha256": "380c0922a69eadb30f28210af1b33f25f9b155095e35f96521167de510b54633",
      "quotaUsed": 1,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 302,
        "transmittedAt": 1796309695328
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 302,
        "transmittedAt": 1796309695328
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 572,
        "transmittedAt": 1796309695328
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 572,
        "transmittedAt": 1796309695328
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037244",
        "latitude": 37.46470978,
        "longitude": 127.1079423,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000008163",
        "latitude": 37.46469622,
        "longitude": 127.1085886,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000008162",
        "latitude": 37.46442377,
        "longitude": 127.1082528,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000008164",
        "latitude": 37.46494945,
        "longitude": 127.1083292,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "76",
    "name": "동부기술교육원",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%B6%80%EA%B8%B0%EC%88%A0%EA%B5%90%EC%9C%A1%EC%9B%90,37.5547383,127.1444341",
    "roadReview": "고덕로 동서축, 남측 동남로와 북측 교육원 방향 연결도로의 네 횡단 구간을 대조했다. 굽은 남측 진입로와 교육원 출입부를 구별하고 북·동·남·서 진입의 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:54:59.932Z",
      "payloadSha256": "abf42897e4bf33dd27679a8c2fa87bd2b881eb8bc7521a3fd7723970664860d5",
      "quotaUsed": 2,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 85,
        "transmittedAt": 1796309695032
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 85,
        "transmittedAt": 1796309695032
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 495,
        "transmittedAt": 1796309695032
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 495,
        "transmittedAt": 1796309695032
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010089",
        "latitude": 37.55469868,
        "longitude": 127.1442315,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000010088",
        "latitude": 37.55469694,
        "longitude": 127.1446823,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000010087",
        "latitude": 37.55489097,
        "longitude": 127.144456,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000010090",
        "latitude": 37.55449619,
        "longitude": 127.1444185,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "414",
    "name": "수유사거리",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%9C%A0%EC%82%AC%EA%B1%B0%EB%A6%AC,37.6346845,127.0232934",
    "roadReview": "덕릉로 동서축과 도봉로 남북축의 수유사거리 네 횡단 구간을 대조했다. 북·동·남·서 진입의 오른쪽인 서·북·동·남 시설에 각각 nt·et·st·wt를 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:54:59.981Z",
      "payloadSha256": "a8ceb8ec11d23556d5f77d7813f9f6307175b355ed9ca0772d821620443ce3fc",
      "quotaUsed": 3,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1021,
        "transmittedAt": 1796309695458
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 371,
        "transmittedAt": 1796309695458
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 621,
        "transmittedAt": 1796309695458
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1021,
        "transmittedAt": 1796309695458
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035070",
        "latitude": 37.63466729,
        "longitude": 127.0235493,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000035069",
        "latitude": 37.63444438,
        "longitude": 127.0233071,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000035067",
        "latitude": 37.63484267,
        "longitude": 127.0232693,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000035068",
        "latitude": 37.63462835,
        "longitude": 127.0230331,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3399",
    "name": "마곡역",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%88%EA%B3%A1%EC%97%AD,37.5597333,126.8268832",
    "roadReview": "공항대로와 마곡역 동측 남북 연결도로의 사거리 네 시설을 대조했다. 역 중심이 아닌 3·4번 출구 측 교차로 위치임을 구별했다. 북·동·남·서 진입의 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.031Z",
      "payloadSha256": "f8f5a774b19fa513a3cbff7db63c53bc8328081e90cb8eed7a9483092fdfd7b0",
      "quotaUsed": 4,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 220,
        "transmittedAt": 1796309697502
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 220,
        "transmittedAt": 1796309697502
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 900,
        "transmittedAt": 1796309697502
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 900,
        "transmittedAt": 1796309697502
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031269",
        "latitude": 37.55971875,
        "longitude": 126.8266422,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000041363",
        "latitude": 37.5597195,
        "longitude": 126.827075,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000041370",
        "latitude": 37.55985825,
        "longitude": 126.826873,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000041369",
        "latitude": 37.55939812,
        "longitude": 126.8268107,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3134",
    "name": "원당초교입구",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%90%EB%8B%B9%EC%B4%88%EA%B5%90%EC%9E%85%EA%B5%AC,37.4801217,126.9558236",
    "roadReview": "남부순환로의 북서~남동으로 기운 동서축과 봉천로 남북축을 대조했다. 교차로부 동서 진입은 공식 et·wt 구간 안에 있으며, 북·남 진입은 nt·st 구간이다. 각 직진 차량의 오른쪽 시설을 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.081Z",
      "payloadSha256": "426b7f8a21f185d7c5b00c09faf12e4ccb0a81ff5623ddfd592cf755b2f7dc55",
      "quotaUsed": 5,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 854,
        "transmittedAt": 1796309697193
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 854,
        "transmittedAt": 1796309697193
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 54,
        "transmittedAt": 1796309697193
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 54,
        "transmittedAt": 1796309697193
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004719",
        "latitude": 37.480063,
        "longitude": 126.9556047,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000004721",
        "latitude": 37.4800611,
        "longitude": 126.9560328,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000004720",
        "latitude": 37.47984622,
        "longitude": 126.9558634,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000004717",
        "latitude": 37.48035378,
        "longitude": 126.9557909,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1682",
    "name": "자양사거리",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%90%EC%96%91%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5365645,127.0835634",
    "roadReview": "아차산로 동서축과 자양로 남북축의 네 횡단 구간을 대조했다. 남측 자양로가 굽지만 교차로부 진입은 남측 st 구간임을 확인하고 오른쪽 시설에 대응시켰다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.131Z",
      "payloadSha256": "d1060b1fcc95a237766007e4d3ef5f9f13b3d998be90ac5d26a8782e4a963100",
      "quotaUsed": 6,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 941,
        "transmittedAt": 1796309697525
      },
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 51,
        "transmittedAt": 1796309697525
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 121,
        "transmittedAt": 1796309697525
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 521,
        "transmittedAt": 1796309697525
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011214",
        "latitude": 37.53655118,
        "longitude": 127.0838215,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000011212",
        "latitude": 37.53653885,
        "longitude": 127.0833762,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000011210",
        "latitude": 37.53634699,
        "longitude": 127.0836745,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000011213",
        "latitude": 37.53670939,
        "longitude": 127.0835449,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3258",
    "name": "한일유엔아이아파트",
    "district": "금천구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%9D%BC%EC%9C%A0%EC%97%94%EC%95%84%EC%9D%B4%EC%95%84%ED%8C%8C%ED%8A%B8,37.4856259,126.8765055",
    "roadReview": "가마산로 동서축과 한일유엔아이아파트 쪽 북측 연결도로·남측 도로의 네 시설을 대조했다. 북측 접속부와 구로고가차도 방향의 별도 구조를 구별하고 공식 오른쪽 보행 규칙을 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.182Z",
      "payloadSha256": "6d05480836ddf674f66fde8469110181262e2e24872ecfc0a54e7ab5706b57d5",
      "quotaUsed": 7,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1058,
        "transmittedAt": 1796309697204
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 258,
        "transmittedAt": 1796309697204
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 638,
        "transmittedAt": 1796309697204
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 68,
        "transmittedAt": 1796309697204
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039072",
        "latitude": 37.48544869,
        "longitude": 126.8765793,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000039070",
        "latitude": 37.48568416,
        "longitude": 126.8767169,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000039069",
        "latitude": 37.48556797,
        "longitude": 126.8762637,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000039071",
        "latitude": 37.48578055,
        "longitude": 126.8764742,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2833",
    "name": "수락산입구",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EB%9D%BD%EC%82%B0%EC%9E%85%EA%B5%AC,37.6823693,127.0554519",
    "roadReview": "동일로 남북축과 동일로245길·250길의 동서 연결부 네 시설을 대조했다. 학교·아파트 입구와 교차로 횡단 구간을 구별하고 북·동·남·서 진입의 nt·et·st·wt 오른쪽 시설을 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.192Z",
      "payloadSha256": "cea146f25ff8f8611ebc8f4d562a90b60eff5742ab4e61be9ce9605057b1ddf3",
      "quotaUsed": 8,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 225,
        "transmittedAt": 1796309697842
      },
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 225,
        "transmittedAt": 1796309697842
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 565,
        "transmittedAt": 1796309697842
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 565,
        "transmittedAt": 1796309697842
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018749",
        "latitude": 37.6823312,
        "longitude": 127.0551946,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000018786",
        "latitude": 37.68232292,
        "longitude": 127.0556457,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000018750",
        "latitude": 37.68220359,
        "longitude": 127.0554163,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000018747",
        "latitude": 37.6824743,
        "longitude": 127.0554248,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2230",
    "name": "방학사거리",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%ED%95%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.6628359,127.0424394",
    "roadReview": "방학로 지하차도 상부의 지상 사거리와 남북 도로 접속부 네 시설을 대조했다. 지하차도 진행 구간 대신 지상 횡단시설을 대상으로 북·동·남·서 진입 오른쪽의 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.242Z",
      "payloadSha256": "dc6cd9babc789cb5fa1d7e9305539f544771491264fef00b035c1d4cf5ff32a5",
      "quotaUsed": 9,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 316,
        "transmittedAt": 1796309697156
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 316,
        "transmittedAt": 1796309697156
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 66,
        "transmittedAt": 1796309697156
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 666,
        "transmittedAt": 1796309697156
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038154",
        "latitude": 37.66278644,
        "longitude": 127.0426703,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000017409",
        "latitude": 37.66278285,
        "longitude": 127.0421893,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000017874",
        "latitude": 37.66295021,
        "longitude": 127.0424702,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017408",
        "latitude": 37.66263007,
        "longitude": 127.0424113,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1972",
    "name": "배봉초교",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%B0%EB%B4%89%EC%B4%88%EA%B5%90,37.5786639,127.0684224",
    "roadReview": "사가정로 동서축과 한천로 남북축의 배봉초교 교차로 네 시설을 대조했다. 남측 도로의 넓어진 접속부를 포함해 북·동·남·서 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.253Z",
      "payloadSha256": "277b3787a13ed7e3bf55d84fac434ce6100c7c59fecf5bcc1081ed602ab6770e",
      "quotaUsed": 10,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 505,
        "transmittedAt": 1796309697181
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 505,
        "transmittedAt": 1796309697181
      },
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 65,
        "transmittedAt": 1796309697181
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 65,
        "transmittedAt": 1796309697181
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014584",
        "latitude": 37.57845771,
        "longitude": 127.0683678,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000014582",
        "latitude": 37.57878298,
        "longitude": 127.0684333,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000014585",
        "latitude": 37.5786126,
        "longitude": 127.0681937,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000014583",
        "latitude": 37.57863372,
        "longitude": 127.0685976,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3250",
    "name": "대림사거리",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%A6%BC%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4888754,126.9063725",
    "roadReview": "북동~남서 간선도로와 북서~남동 연결도로가 만나는 대각 사거리를 대조했다. 북동 시설은 남동 진입 차량의 오른쪽 se, 남동 시설은 남서 진입 차량의 오른쪽 sw로 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.262Z",
      "payloadSha256": "178f0ba16df1af28d5cc530cf86f57e06baec6f13f5467f8d13f080b06354461",
      "quotaUsed": 11,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 381,
        "transmittedAt": 1796309697322
      },
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 751,
        "transmittedAt": 1796309697322
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004863",
        "latitude": 37.48898765,
        "longitude": 126.9065102,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000004865",
        "latitude": 37.48863299,
        "longitude": 126.9066901,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3658",
    "name": "창전사거리",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%B0%BD%EC%A0%84%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5474217,126.9325774",
    "roadReview": "독막로 동서축과 창전로 남북축의 네 시설을 대조했다. 광흥창역 출구가 모인 서측 교차로와 구별하고 창전사거리의 북·동·남·서 진입 오른쪽에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.272Z",
      "payloadSha256": "ed06c75db4578d5cc95d599bbffd55ed99a0c4a6250373e3d79a1fbe1a01a4dc",
      "quotaUsed": 12,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 441,
        "transmittedAt": 1796309697582
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 71,
        "transmittedAt": 1796309697582
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 71,
        "transmittedAt": 1796309697582
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 441,
        "transmittedAt": 1796309697582
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001320",
        "latitude": 37.54741277,
        "longitude": 126.9327871,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000001303",
        "latitude": 37.54762501,
        "longitude": 126.9326042,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000001333",
        "latitude": 37.54721789,
        "longitude": 126.9325372,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000001319",
        "latitude": 37.5474233,
        "longitude": 126.9323022,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "762",
    "name": "방배초교입구",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%EB%B0%B0%EC%B4%88%EA%B5%90%EC%9E%85%EA%B5%AC,37.4858007,126.9860021",
    "roadReview": "서초대로와 방배초교입구 남북 연결도로의 네 시설을 대조했다. 인근의 별도 교차로와 구별하고 북·동·남·서 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.322Z",
      "payloadSha256": "a8d059c2430528dd7ad78488417639625bd5d485f1e47400b77e7c4135fd218c",
      "quotaUsed": 13,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796309697153
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796309697153
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796309697153
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796309697153
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003339",
        "latitude": 37.48559276,
        "longitude": 126.9860185,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000003335",
        "latitude": 37.48577056,
        "longitude": 126.9858398,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000003337",
        "latitude": 37.48597425,
        "longitude": 126.9860229,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000003336",
        "latitude": 37.48580512,
        "longitude": 126.986152,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "795",
    "name": "뚝섬역",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EB%9A%9D%EC%84%AC%EC%97%AD,37.5481033,127.0444977",
    "roadReview": "왕십리로 남북축, 동측 아차산로와 서측 연결도로를 대조했다. 동측 아차산로는 멀리서 휘어지지만 교차로부는 동측 진입 구간이며, 네 진입 오른쪽 시설에 nt·et·st·wt를 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.333Z",
      "payloadSha256": "a7ff3cced4aaac9964748935efb9425d864d02c069f53609dd836bdaccb5407d",
      "quotaUsed": 14,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 734,
        "transmittedAt": 1796309697725
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 304,
        "transmittedAt": 1796309697725
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 184,
        "transmittedAt": 1796309697725
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 44,
        "transmittedAt": 1796309697725
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040153",
        "latitude": 37.54786502,
        "longitude": 127.0445118,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000012316",
        "latitude": 37.548077,
        "longitude": 127.0446733,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000012318",
        "latitude": 37.54807722,
        "longitude": 127.0443429,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000012315",
        "latitude": 37.54827225,
        "longitude": 127.0444976,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1704",
    "name": "배명사거리",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%B0%EB%AA%85%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5024655,127.0969526",
    "roadReview": "백제고분로 동서축과 삼학사로 남북축의 배명사거리 네 시설을 대조했다. 북·동·남·서 진입의 오른쪽인 서·북·동·남 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.383Z",
      "payloadSha256": "94ce970c4cb940658b409d14040d403cff8e05b76ed30494c308af7943556ed0",
      "quotaUsed": 15,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1042,
        "transmittedAt": 1796309697178
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 12,
        "transmittedAt": 1796309697178
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 182,
        "transmittedAt": 1796309697178
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 622,
        "transmittedAt": 1796309697178
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015540",
        "latitude": 37.50240676,
        "longitude": 127.0967318,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000009201",
        "latitude": 37.5026907,
        "longitude": 127.0970102,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000009093",
        "latitude": 37.50211748,
        "longitude": 127.0969573,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000009094",
        "latitude": 37.50242133,
        "longitude": 127.0971949,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "134",
    "name": "남부법원.검찰청",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EB%82%A8%EB%B6%80%EB%B2%95%EC%9B%90.%EA%B2%80%EC%B0%B0%EC%B2%AD,37.522482,126.8654334",
    "roadReview": "남북 목동동로, 서측 신월로와 북동측 목동동로8길의 접속부를 대조했다. 서측 시설은 북측 진입 nt, 동측 시설은 남측 진입 st, 남측 시설은 서측 진입 wt의 오른쪽이다. 제공 관측이 없는 다른 방향은 추가하지 않았다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.433Z",
      "payloadSha256": "56c26bae0284a0ccbf7f240fc1c3a1e7950107bc87d2b07d139d3591a7aba24c",
      "quotaUsed": 16,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 372,
        "transmittedAt": 1796309697947
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 372,
        "transmittedAt": 1796309697947
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 92,
        "transmittedAt": 1796309697947
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012077",
        "latitude": 37.52246974,
        "longitude": 126.8656692,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000012079",
        "latitude": 37.52244258,
        "longitude": 126.865101,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000012078",
        "latitude": 37.52227331,
        "longitude": 126.8654854,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3754",
    "name": "영등포전화국",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%93%B1%ED%8F%AC%EC%A0%84%ED%99%94%EA%B5%AD,37.5255548,126.9054431",
    "roadReview": "국회대로 동서축과 영중로 남북축의 영등포전화국 교차로 네 시설을 대조했다. 북·동·남·서 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.442Z",
      "payloadSha256": "fa77bdb03f510fcc0c510f26149ab9015f554bc8ed7cdff63751f70fa7955821",
      "quotaUsed": 17,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 66,
        "transmittedAt": 1796309696995
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 436,
        "transmittedAt": 1796309696995
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 436,
        "transmittedAt": 1796309696995
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 66,
        "transmittedAt": 1796309696995
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012662",
        "latitude": 37.52529523,
        "longitude": 126.9054245,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000013304",
        "latitude": 37.52548308,
        "longitude": 126.9057243,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000012663",
        "latitude": 37.52555023,
        "longitude": 126.9052233,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000012664",
        "latitude": 37.52573495,
        "longitude": 126.905465,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2075",
    "name": "삼각지역",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EA%B0%81%EC%A7%80%EC%97%AD,37.5356753,126.9740138",
    "roadReview": "한강대로 북측·남서측, 백범로 북서측과 이태원로 남동측의 접속부를 대조했다. 서측 시설 nt는 북측 한강대로 진입, 북동 시설 se는 남동 이태원로 진입, 남동 시설 sw는 남서 한강대로 진입의 오른쪽이다. 남서측 nw 제안은 백범로 진입 방향 경계 대조가 더 필요해 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.491Z",
      "payloadSha256": "d5685b25fef7577a7e7d97bf3f9a21902afcac6be0c53266e2c8d2efeee3d733",
      "quotaUsed": 18,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 422,
        "transmittedAt": 1796309697213
      },
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 232,
        "transmittedAt": 1796309697213
      },
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 422,
        "transmittedAt": 1796309697213
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012772",
        "latitude": 37.53569066,
        "longitude": 126.9736986,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000012775",
        "latitude": 37.53583674,
        "longitude": 126.9742732,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000012768",
        "latitude": 37.53539503,
        "longitude": 126.9743197,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2744",
    "name": "은평성모병원",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%ED%8F%89%EC%84%B1%EB%AA%A8%EB%B3%91%EC%9B%90,37.6344978,126.9170455",
    "roadReview": "은평성모병원 북측의 통일로 남북 간선과 동서 접속로 네 시설을 대조했다. 병원 별도 출입구 신호와 구별하고 북·동·남·서 진입 오른쪽에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.540Z",
      "payloadSha256": "40f6442e6d58886de6eec79173116ebcf01d639ac329fa26c34835480a5012d5",
      "quotaUsed": 19,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 539,
        "transmittedAt": 1796309697490
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 539,
        "transmittedAt": 1796309697490
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 159,
        "transmittedAt": 1796309697490
      },
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 159,
        "transmittedAt": 1796309697490
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040951",
        "latitude": 37.63465184,
        "longitude": 126.9170474,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000046894",
        "latitude": 37.6342677,
        "longitude": 126.9170687,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000030032",
        "latitude": 37.63449514,
        "longitude": 126.9173487,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000030033",
        "latitude": 37.63442225,
        "longitude": 126.9167778,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "151",
    "name": "이화사거리",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%B4%ED%99%94%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5761684,127.0022106",
    "roadReview": "율곡로 동서축과 대학로 남북축의 이화사거리 네 시설을 대조했다. 북동쪽 이화장길의 별도 접속부와 구별하고 북·동·남·서 진입 오른쪽에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:00.549Z",
      "payloadSha256": "9b80c225bb8cfc162ca41ed8cb018b30bf02ed0f53f8860b8b4497063e501675",
      "quotaUsed": 20,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 345,
        "transmittedAt": 1796309697420
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 655,
        "transmittedAt": 1796309697420
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 655,
        "transmittedAt": 1796309697420
      },
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 275,
        "transmittedAt": 1796309697420
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038140",
        "latitude": 37.57613009,
        "longitude": 127.0024776,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000038139",
        "latitude": 37.57633971,
        "longitude": 127.0022273,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000038141",
        "latitude": 37.57593889,
        "longitude": 127.0021535,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000038142",
        "latitude": 37.57610931,
        "longitude": 127.0019111,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2876",
    "name": "을지로2가",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%84%EC%A7%80%EB%A1%9C2%EA%B0%80,37.566153,126.9875388",
    "roadReview": "을지로 동서축과 삼일대로 남북축의 을지로2가 네 시설을 대조했다. 북·동·남·서 진입 오른쪽인 서·북·동·남 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:01.673Z",
      "payloadSha256": "e922e702ab3e130fc28b7af385968c881ffbde1d2c9c114ad3a666be5cffaf67",
      "quotaUsed": 21,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 179,
        "transmittedAt": 1796309697632
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 849,
        "transmittedAt": 1796309697632
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 849,
        "transmittedAt": 1796309697632
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 179,
        "transmittedAt": 1796309697632
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022079",
        "latitude": 37.56628636,
        "longitude": 126.9875469,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000022081",
        "latitude": 37.56610236,
        "longitude": 126.9878274,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000022080",
        "latitude": 37.56612071,
        "longitude": 126.9872932,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000038765",
        "latitude": 37.56595616,
        "longitude": 126.9876054,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1400",
    "name": "중화역",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-03",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/37",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%ED%99%94%EC%97%AD,37.6015902,127.0794582",
    "roadReview": "봉화산로 동서축과 동일로 남북축의 중화역 남측 사거리 네 시설을 대조했다. 서쪽 묵동 방향의 별도 교차로와 구별하고 북·동·남·서 진입 오른쪽에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T14:55:01.722Z",
      "payloadSha256": "94849f4983289f1fa0330020f1d0a200238097147a938da4c2161e2687652136",
      "quotaUsed": 22,
      "quotaDay": "2026-12-03",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 749,
        "transmittedAt": 1796309697891
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 279,
        "transmittedAt": 1796309697891
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 749,
        "transmittedAt": 1796309697891
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 339,
        "transmittedAt": 1796309697891
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016506",
        "latitude": 37.6015727,
        "longitude": 127.0797588,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000016504",
        "latitude": 37.60169387,
        "longitude": 127.0794692,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000016505",
        "latitude": 37.60157507,
        "longitude": 127.079249,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000016507",
        "latitude": 37.60143322,
        "longitude": 127.0795168,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "27",
    "name": "경기고교앞",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EA%B8%B0%EA%B3%A0%EA%B5%90%EC%95%9E,37.5200578,127.0570663",
    "roadReview": "영동대로의 북북서~남남동 축과 학동로 동서축을 대조했다. 경기고 전체 부지가 아닌 청담역 12~14번 출구 쪽 교차로의 네 시설이다. 교차로부 북·동·남·서 진입 오른쪽인 서·북·동·남 시설에 nt·et·st·wt를 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.260Z",
      "payloadSha256": "a6cedc8113e7e3e3b71f1acc3277f4ed36cf40807fda6d27ddde23973a90f3a9",
      "quotaUsed": 1,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 282,
        "transmittedAt": 1796310954089
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 522,
        "transmittedAt": 1796310954089
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 522,
        "transmittedAt": 1796310954089
      },
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 282,
        "transmittedAt": 1796310954089
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008195",
        "latitude": 37.52013314,
        "longitude": 127.057446,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000008193",
        "latitude": 37.5195438,
        "longitude": 127.0571522,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000008202",
        "latitude": 37.52056192,
        "longitude": 127.0569409,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000040586",
        "latitude": 37.51994711,
        "longitude": 127.0566587,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2684",
    "name": "한영중고교앞",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%98%81%EC%A4%91%EA%B3%A0%EA%B5%90%EC%95%9E,37.549198,127.1561748",
    "roadReview": "동남로 남북축과 구천면로 동서축의 한영중고교 앞 사거리 네 시설을 대조했다. 동쪽 구천면로가 북동으로 기울지만 교차로부 진입은 et 구간이다. 네 직진 진입의 오른쪽 시설에 nt·et·st·wt를 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.271Z",
      "payloadSha256": "a0e3be9e8cc6ae9d8dce5154cb8de3554558b7ff99762a908ba32d41fe2811d6",
      "quotaUsed": 2,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 357,
        "transmittedAt": 1796310953689
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1127,
        "transmittedAt": 1796310953689
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 277,
        "transmittedAt": 1796310953689
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 357,
        "transmittedAt": 1796310953689
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009941",
        "latitude": 37.54913719,
        "longitude": 127.1559465,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000051380",
        "latitude": 37.54930301,
        "longitude": 127.1562088,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000040373",
        "latitude": 37.54896123,
        "longitude": 127.1561843,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000009942",
        "latitude": 37.54915022,
        "longitude": 127.1564327,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4743",
    "name": "마곡센트럴타워",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%88%EA%B3%A1%EC%84%BC%ED%8A%B8%EB%9F%B4%ED%83%80%EC%9B%8C,37.5590849,126.8332524",
    "roadReview": "공항대로 동서축과 마곡동로 남북축의 마곡센트럴타워 앞 네 시설을 대조했다. 공항대로의 버스정류장과 교차로 횡단 시설을 구분하고 북·동·남·서 직진의 오른쪽에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.320Z",
      "payloadSha256": "d3c4de2d85d86a357860ffff0632e008f2dbe20d6c9b18ebf0a61e2885e3c521",
      "quotaUsed": 3,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 123,
        "transmittedAt": 1796310953337
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 763,
        "transmittedAt": 1796310953337
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 123,
        "transmittedAt": 1796310953337
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 763,
        "transmittedAt": 1796310953337
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049099",
        "latitude": 37.55911812,
        "longitude": 126.83306,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000049102",
        "latitude": 37.55880981,
        "longitude": 126.8332144,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000049106",
        "latitude": 37.5591399,
        "longitude": 126.8334703,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000049104",
        "latitude": 37.55925926,
        "longitude": 126.8332893,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "953",
    "name": "신방화역",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EB%B0%A9%ED%99%94%EC%97%AD,37.5675494,126.8166178",
    "roadReview": "방화대로 남북축과 마곡중앙5로 동서축, 신방화역 1~9번 출구 사이 교차로의 네 시설을 대조했다. 지하철 통로 표시와 지상 횡단 위치를 구분하고 북·동·남·서 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.330Z",
      "payloadSha256": "04eb00919a4992273521c7aca51d3245ad71c47ccd86686db5c3ff7479fc3b1f",
      "quotaUsed": 4,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 268,
        "transmittedAt": 1796310953771
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 328,
        "transmittedAt": 1796310953771
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 908,
        "transmittedAt": 1796310953771
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 328,
        "transmittedAt": 1796310953771
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011613",
        "latitude": 37.56765169,
        "longitude": 126.8165946,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000029733",
        "latitude": 37.56749956,
        "longitude": 126.8162787,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000029734",
        "latitude": 37.56728102,
        "longitude": 126.8165922,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000044814",
        "latitude": 37.56745636,
        "longitude": 126.8169699,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1741",
    "name": "온수골사거리",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%A8%EC%88%98%EA%B3%A8%EC%82%AC%EA%B1%B0%EB%A6%AC,37.6612274,127.0587312",
    "roadReview": "동일로 남북축과 노원로 동서축의 온수골사거리 네 시설을 대조했다. 남북축의 기울기와 주변 단지 출입구를 구분하고 네 직진 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.381Z",
      "payloadSha256": "181fcb76c5cafa1fdc6563f7214e8959046065477425666d84bb93a933ae5b94",
      "quotaUsed": 5,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 472,
        "transmittedAt": 1796310953851
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 182,
        "transmittedAt": 1796310953851
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 182,
        "transmittedAt": 1796310953851
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 472,
        "transmittedAt": 1796310953851
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018918",
        "latitude": 37.66114352,
        "longitude": 127.0590218,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000018923",
        "latitude": 37.66137096,
        "longitude": 127.0586632,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000018922",
        "latitude": 37.66094543,
        "longitude": 127.0587779,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000018921",
        "latitude": 37.66118285,
        "longitude": 127.0584562,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2220",
    "name": "상계11.13단지",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%8411.13%EB%8B%A8%EC%A7%80,37.6673249,127.0571024",
    "roadReview": "동일로 남북축과 상계11·13단지 동서 연결도로의 네 시설을 대조했다. 동쪽 동일로228길과 서쪽 단지 연결부는 교차로부에서 et·wt 진입 구간이며 북·남 동일로는 nt·st 구간이다. 각 진입 오른쪽 시설을 대응시켰다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.390Z",
      "payloadSha256": "45ff720f949cdb851661a35e104ff00c843a60de9000fb6d9857f2ae6a17b3ce",
      "quotaUsed": 6,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 478,
        "transmittedAt": 1796310953988
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 478,
        "transmittedAt": 1796310953988
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 98,
        "transmittedAt": 1796310953988
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 38,
        "transmittedAt": 1796310953988
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017999",
        "latitude": 37.66724609,
        "longitude": 127.0568476,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000018001",
        "latitude": 37.66733737,
        "longitude": 127.0574036,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000018002",
        "latitude": 37.66713371,
        "longitude": 127.0571582,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000018000",
        "latitude": 37.66747761,
        "longitude": 127.0570718,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2251",
    "name": "서울문화고교",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EB%AC%B8%ED%99%94%EA%B3%A0%EA%B5%90,37.6627132,127.0466201",
    "roadReview": "방학로 동서축과 도봉로150길 쪽 남북 연결도로의 네 시설을 대조했다. 서쪽 방학지하차도·철도 통과부를 이 교차로 중심과 구분했고 북·동·남·서 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.400Z",
      "payloadSha256": "9934ce298096dbe06b4c56b55441b4632fb95b906014cb0493a0341fe09b672b",
      "quotaUsed": 7,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 900,
        "transmittedAt": 1796310953784
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 630,
        "transmittedAt": 1796310953784
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 210,
        "transmittedAt": 1796310953784
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 310,
        "transmittedAt": 1796310953784
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004330",
        "latitude": 37.66251559,
        "longitude": 127.0466613,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000004331",
        "latitude": 37.66266013,
        "longitude": 127.0468484,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000020531",
        "latitude": 37.66284581,
        "longitude": 127.0466317,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000004322",
        "latitude": 37.66269655,
        "longitude": 127.0464464,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1344",
    "name": "방학신동아아파트",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%ED%95%99%EC%8B%A0%EB%8F%99%EC%95%84%EC%95%84%ED%8C%8C%ED%8A%B8,37.6617744,127.0275704",
    "roadReview": "방학로 동서축과 신동아아파트 서측 남북 연결도로를 대조했다. 북측 묘지 가장자리 연결도로와 남측 주거지 도로의 교차로부 진입은 nt·st 구간이다. 각 직진 차량 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.450Z",
      "payloadSha256": "3e94c50614688e9d936aed097df6613be488a1818842bc58bc82c7bd2481433e",
      "quotaUsed": 8,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 491,
        "transmittedAt": 1796310953138
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 121,
        "transmittedAt": 1796310953138
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 491,
        "transmittedAt": 1796310953138
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 151,
        "transmittedAt": 1796310953138
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017395",
        "latitude": 37.66158106,
        "longitude": 127.0276124,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000017393",
        "latitude": 37.66178964,
        "longitude": 127.0277722,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000017392",
        "latitude": 37.66194086,
        "longitude": 127.0275833,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017394",
        "latitude": 37.66173741,
        "longitude": 127.0274404,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2333",
    "name": "동대문구청",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%8C%80%EB%AC%B8%EA%B5%AC%EC%B2%AD,37.5740963,127.0380576",
    "roadReview": "고산자로 남북축과 천호대로 동서축의 동대문구청 앞 사거리 네 시설을 대조했다. 동쪽 천호대로가 남동으로 기울지만 교차로부 진입은 et 구간이고 서쪽은 wt 구간이다. 고산자로 nt·st를 포함해 각 오른쪽 시설을 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.460Z",
      "payloadSha256": "b61cd9eb4c406b09818b04dd79ed058a15bcd48ded485b56c4dacbb47326d430",
      "quotaUsed": 9,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 184,
        "transmittedAt": 1796310953994
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 184,
        "transmittedAt": 1796310953994
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 364,
        "transmittedAt": 1796310953994
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 364,
        "transmittedAt": 1796310953994
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024311",
        "latitude": 37.5738739,
        "longitude": 127.0380805,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000024315",
        "latitude": 37.57419712,
        "longitude": 127.0380939,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000040063",
        "latitude": 37.57405625,
        "longitude": 127.0378447,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000044687",
        "latitude": 37.57408417,
        "longitude": 127.0382812,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2423",
    "name": "경동시장",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EB%8F%99%EC%8B%9C%EC%9E%A5,37.5781778,127.0383275",
    "roadReview": "고산자로 남북축과 왕산로 동서축 경동시장 교차로를 대조했다. 왕산로 동쪽의 굽은 구간과 교차로부 동측 et 진입을 구분했다. 북·동·남·서 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.511Z",
      "payloadSha256": "19ebb1a3d457827408177bb66c4a0dd9964258b32deba19534edae33cccb6636",
      "quotaUsed": 10,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 147,
        "transmittedAt": 1796310953542
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 147,
        "transmittedAt": 1796310953542
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 647,
        "transmittedAt": 1796310953542
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1057,
        "transmittedAt": 1796310953542
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015757",
        "latitude": 37.57800473,
        "longitude": 127.0383461,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000040177",
        "latitude": 37.57833361,
        "longitude": 127.0383978,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000014060",
        "latitude": 37.57817889,
        "longitude": 127.0385307,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000037165",
        "latitude": 37.5781918,
        "longitude": 127.0381886,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2367",
    "name": "장안동사거리",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%95%88%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5723598,127.0716883",
    "roadReview": "답십리로 동서축과 장한로 남북축을 대조했다. 남측 장한로와 우회전 분리 연결부를 구별하고 교차로에 접속하는 주 진입 방향으로 판단했다. 네 직진 진입의 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.521Z",
      "payloadSha256": "8716846fe6848b0ce6decdd7f5227c6efcfa79fb8fcc24c40fb6b414cdff9d30",
      "quotaUsed": 11,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 482,
        "transmittedAt": 1796310953566
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 482,
        "transmittedAt": 1796310953566
      },
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 222,
        "transmittedAt": 1796310953566
      },
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 222,
        "transmittedAt": 1796310953566
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014337",
        "latitude": 37.57248099,
        "longitude": 127.0717514,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000014340",
        "latitude": 37.57215817,
        "longitude": 127.0716401,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000014342",
        "latitude": 37.57232401,
        "longitude": 127.0714248,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000036266",
        "latitude": 37.57227655,
        "longitude": 127.0719524,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3846",
    "name": "상수역",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EC%88%98%EC%97%AD,37.5477632,126.9229692",
    "roadReview": "독막로 동서축과 와우산로 남북축, 상수역 출구 사이 네 시설을 대조했다. 지하철 통로와 지상 횡단 위치를 구분하고 북·동·남·서 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.571Z",
      "payloadSha256": "62b9fcaf4519f73eec43b8b2256fef903a7c05587eb1620dd8438ee0d7d4d94f",
      "quotaUsed": 12,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 620,
        "transmittedAt": 1796310953973
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 150,
        "transmittedAt": 1796310953973
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 940,
        "transmittedAt": 1796310953973
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 270,
        "transmittedAt": 1796310953973
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001307",
        "latitude": 37.54769603,
        "longitude": 126.9226927,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000001301",
        "latitude": 37.54789915,
        "longitude": 126.9229815,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000001321",
        "latitude": 37.54743959,
        "longitude": 126.9229719,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000001308",
        "latitude": 37.54769894,
        "longitude": 126.9232209,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2139",
    "name": "건영아파트앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EA%B1%B4%EC%98%81%EC%95%84%ED%8C%8C%ED%8A%B8%EC%95%9E,37.482535,127.1242302",
    "roadReview": "송파대로의 북북서~남남동 축과 문정로·서측 연결도로의 동서축을 대조했다. 서쪽 도로의 먼 굽은 구간 대신 교차로 접속부를 기준으로 wt 구간임을 판단했다. 각 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.581Z",
      "payloadSha256": "44226b8869115bd699cfdfea76919d5cc5d141347c6d0c24dbb15c8b53fa63fb",
      "quotaUsed": 13,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 582,
        "transmittedAt": 1796310953790
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 292,
        "transmittedAt": 1796310953790
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 292,
        "transmittedAt": 1796310953790
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 582,
        "transmittedAt": 1796310953790
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000028508",
        "latitude": 37.48243762,
        "longitude": 127.1238788,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000047890",
        "latitude": 37.48281239,
        "longitude": 127.1241906,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000032262",
        "latitude": 37.48223764,
        "longitude": 127.1242411,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000003128",
        "latitude": 37.48256877,
        "longitude": 127.1245443,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1980",
    "name": "잠실새내역",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A4%EC%83%88%EB%82%B4%EC%97%AD,37.5116331,127.0855385",
    "roadReview": "올림픽로 동서축과 잠실새내역 남북 연결도로의 네 시설을 대조했다. 역 지하 통로와 지상 횡단 위치를 구별했다. 남측 도로가 남남동으로 기울지만 st 구간이며 나머지 nt·et·wt와 각 오른쪽 시설을 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.631Z",
      "payloadSha256": "1b338b7bf1b22930649e3225bb38ae4111d2780356a6813911e881dc86ded115",
      "quotaUsed": 14,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796310953939
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796310953939
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796310953939
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796310953939
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009270",
        "latitude": 37.51186353,
        "longitude": 127.0855276,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000029840",
        "latitude": 37.51161051,
        "longitude": 127.0853574,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000028013",
        "latitude": 37.51156402,
        "longitude": 127.0858759,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000019531",
        "latitude": 37.51131287,
        "longitude": 127.0857041,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3799",
    "name": "양평신동아아파트",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%ED%8F%89%EC%8B%A0%EB%8F%99%EC%95%84%EC%95%84%ED%8C%8C%ED%8A%B8,37.5229494,126.8855912",
    "roadReview": "영등포로 동서축과 신동아아파트 앞 남북 연결도로의 네 시설을 대조했다. 영등포로는 동남동·서북서로 기울지만 et·wt 구간이고 남북 연결도로는 nt·st 구간이다. 각 직진 진입의 오른쪽 시설을 연결했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.640Z",
      "payloadSha256": "2cb2330689fc0cb5a5149438d845762fc60c394f1699ddda1f80f73cdbbfc01e",
      "quotaUsed": 15,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 129,
        "transmittedAt": 1796310954113
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 729,
        "transmittedAt": 1796310954113
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 129,
        "transmittedAt": 1796310954113
      },
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 69,
        "transmittedAt": 1796310954113
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015684",
        "latitude": 37.5230614,
        "longitude": 126.885645,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000031198",
        "latitude": 37.52288362,
        "longitude": 126.8858073,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000012728",
        "latitude": 37.52270716,
        "longitude": 126.8855349,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000025412",
        "latitude": 37.52292885,
        "longitude": 126.8854209,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1822",
    "name": "통인교차로",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%ED%86%B5%EC%9D%B8%EA%B5%90%EC%B0%A8%EB%A1%9C,37.5794539,126.9713498",
    "roadReview": "자하문로 남북축과 통인교차로 동서 연결도로의 네 시설을 대조했다. 서쪽 옥인길의 멀리 굽은 구간 대신 교차로 접속부를 기준으로 wt를 판단했다. 북·동·남·서 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.649Z",
      "payloadSha256": "8752e38bb41246925fa4c8aa32331e25fe28d0b10905e36def91352e79e5068e",
      "quotaUsed": 16,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 127,
        "transmittedAt": 1796310953711
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 557,
        "transmittedAt": 1796310953711
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 127,
        "transmittedAt": 1796310953711
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 557,
        "transmittedAt": 1796310953711
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001908",
        "latitude": 37.5795612,
        "longitude": 126.9713545,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000001909",
        "latitude": 37.57945715,
        "longitude": 126.9715525,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000045508",
        "latitude": 37.57933953,
        "longitude": 126.9714052,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000001911",
        "latitude": 37.57943644,
        "longitude": 126.9711897,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2878",
    "name": "을지로1가",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%84%EC%A7%80%EB%A1%9C1%EA%B0%80,37.5660456,126.9826719",
    "roadReview": "남대문로 남북축과 을지로 동서축, 을지로입구역 출구 사이 사거리 네 시설을 대조했다. 역 지하 통로와 지상 횡단 위치를 구분하고 북·동·남·서 진입 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.698Z",
      "payloadSha256": "e1046b5eb7af320daa0135d647221e716a572cdd8ef1dd8d4a9b98ad6d5602e0",
      "quotaUsed": 17,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 883,
        "transmittedAt": 1796310953469
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 113,
        "transmittedAt": 1796310953469
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 113,
        "transmittedAt": 1796310953469
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 883,
        "transmittedAt": 1796310953469
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035632",
        "latitude": 37.56600129,
        "longitude": 126.9829395,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000035634",
        "latitude": 37.56581699,
        "longitude": 126.9826706,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000035558",
        "latitude": 37.56614845,
        "longitude": 126.982686,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000035633",
        "latitude": 37.56597795,
        "longitude": 126.9824155,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1327",
    "name": "태릉시장",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/39",
    "mapSource": "https://map.kakao.com/link/map/%ED%83%9C%EB%A6%89%EC%8B%9C%EC%9E%A5,37.5995615,127.0799044",
    "roadReview": "동일로 남북축과 태릉시장 앞 동서 연결도로의 네 시설을 대조했다. 서측 도로가 멀리 남서로 굽으므로 교차로에 접속하는 구간을 기준으로 wt를 판단했다. 북·동·남·서 직진 진입의 오른쪽 시설에 nt·et·st·wt를 적용했다.",
    "signalCheck": {
      "checkedAt": "2026-12-03T15:15:56.708Z",
      "payloadSha256": "e72440ca49f19637d2d7af09d0d141dac913d39966f27961c27aed8f0882ec9c",
      "quotaUsed": 18,
      "quotaDay": "2026-12-04",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1059,
        "transmittedAt": 1796310953671
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 669,
        "transmittedAt": 1796310953671
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 39,
        "transmittedAt": 1796310953671
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 39,
        "transmittedAt": 1796310953671
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000033609",
        "latitude": 37.59936741,
        "longitude": 127.0799107,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000016517",
        "latitude": 37.59966753,
        "longitude": 127.0798556,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000016518",
        "latitude": 37.59948599,
        "longitude": 127.0796112,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000016519",
        "latitude": 37.59955481,
        "longitude": 127.0801577,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1016",
    "name": "강동아트센터",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%8F%99%EC%95%84%ED%8A%B8%EC%84%BC%ED%84%B0,37.5517116,127.1563351",
    "roadReview": "동남로의 북·남측 주 도로 횡단 표시와 서측 동남로71길 횡단 표시를 구분했다. 세 진입 방향과 직진 시 오른쪽 횡단 규칙을 대조했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.047Z",
      "payloadSha256": "25c04dbdb379f074d372e742f2ad1bcbf21f85d4f2de4015aa406f6f8234125a",
      "quotaUsed": 74,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 547,
        "transmittedAt": 1796541326799
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 47,
        "transmittedAt": 1796541326799
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 47,
        "transmittedAt": 1796541326799
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009935",
        "latitude": 37.55168772,
        "longitude": 127.1560715,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000039185",
        "latitude": 37.55148963,
        "longitude": 127.1563591,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000039184",
        "latitude": 37.55186641,
        "longitude": 127.1563557,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1863",
    "name": "종로3가",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%85%EB%A1%9C3%EA%B0%80,37.5704205,126.9921386",
    "roadReview": "종로와 돈화문로 접속부에서 북측 돈화문로, 동측 종로, 남측 돈화문로 횡단 표시를 대조했다. 서측 종로의 별도 횡단 구간은 이번 세 시설에 포함하지 않았다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.099Z",
      "payloadSha256": "088dc681e1fd23b2d54f7ae14a5a9ceb1e6e3a6beb4337616908911de7266f68",
      "quotaUsed": 75,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 93,
        "transmittedAt": 1796541327634
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 793,
        "transmittedAt": 1796541327634
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 93,
        "transmittedAt": 1796541327634
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002049",
        "latitude": 37.57066446,
        "longitude": 126.9921083,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000011197",
        "latitude": 37.57042885,
        "longitude": 126.9923262,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000002111",
        "latitude": 37.5702166,
        "longitude": 126.9921681,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3737",
    "name": "당산동아아파트",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%B9%EC%82%B0%EB%8F%99%EC%95%84%EC%95%84%ED%8C%8C%ED%8A%B8,37.528414,126.9057801",
    "roadReview": "남북 주 도로의 북·남측 횡단 표시와 영중로41길 서측 횡단 표시를 대조했다. 대각 횡단 표시와 각 일반 횡단 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.109Z",
      "payloadSha256": "9de140891298156b98e0868948711e6a6527cb3c8913a3955052a3f8f7419a82",
      "quotaUsed": 76,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 166,
        "transmittedAt": 1796541327068
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 166,
        "transmittedAt": 1796541327068
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 166,
        "transmittedAt": 1796541327068
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035455",
        "latitude": 37.52821947,
        "longitude": 126.9057552,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000035456",
        "latitude": 37.52854524,
        "longitude": 126.9057777,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000012502",
        "latitude": 37.52839714,
        "longitude": 126.9055995,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "457",
    "name": "태릉가스충전소",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%ED%83%9C%EB%A6%89%EA%B0%80%EC%8A%A4%EC%B6%A9%EC%A0%84%EC%86%8C,37.6167212,127.0728864",
    "roadReview": "화랑로와 남북 접속 도로의 세 시설을 대조했다. 화랑로의 기울어진 도로축과 북·남 접속부를 구분해 진입 방향·오른쪽 횡단 규칙을 확인했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.119Z",
      "payloadSha256": "dca562d6dda8e4e58c3e874eeb27b64f2cb7c7f16d182ad569aaaf089fd027c3",
      "quotaUsed": 77,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1267,
        "transmittedAt": 1796541327125
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 147,
        "transmittedAt": 1796541327125
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 147,
        "transmittedAt": 1796541327125
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031919",
        "latitude": 37.61673151,
        "longitude": 127.073034,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000015972",
        "latitude": 37.61684722,
        "longitude": 127.0729008,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000016623",
        "latitude": 37.61654271,
        "longitude": 127.0729164,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "547",
    "name": "강서공고앞",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%84%9C%EA%B3%B5%EA%B3%A0%EC%95%9E,37.5761354,126.8168015",
    "roadReview": "방화대로 접속 교차로의 북·남·서측 횡단 표시를 대조했다. 동측 별도 횡단 표시와 이번 세 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.169Z",
      "payloadSha256": "398a718f8f446f12c5f21e007ccf0558a1abeb58f837079c61c2de55a7e09935",
      "quotaUsed": 78,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 577,
        "transmittedAt": 1796541327247
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 27,
        "transmittedAt": 1796541327247
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1097,
        "transmittedAt": 1796541327247
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013484",
        "latitude": 37.57594109,
        "longitude": 126.816775,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000013487",
        "latitude": 37.57626726,
        "longitude": 126.8167729,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000013488",
        "latitude": 37.57610508,
        "longitude": 126.8164741,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1179",
    "name": "우장산역",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%B0%EC%9E%A5%EC%82%B0%EC%97%AD,37.5479585,126.8363561",
    "roadReview": "강서로 우장산역 앞 북·남측 횡단 표시와 강서로45길 서측 횡단 표시를 대조했다. 동측 우현로 횡단 표시와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.179Z",
      "payloadSha256": "627bc24f824b92bb0a3dd38b153d7cecb67453055dcd6ec1633fffad48c3ae4a",
      "quotaUsed": 79,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 286,
        "transmittedAt": 1796541327486
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 876,
        "transmittedAt": 1796541327486
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 56,
        "transmittedAt": 1796541327486
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039370",
        "latitude": 37.54792909,
        "longitude": 126.8361428,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000039371",
        "latitude": 37.54772605,
        "longitude": 126.8363532,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000038500",
        "latitude": 37.54810165,
        "longitude": 126.8363539,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2956",
    "name": "양재전화국",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EC%9E%AC%EC%A0%84%ED%99%94%EA%B5%AD,37.4855842,127.0413532",
    "roadReview": "남부순환로와 논현로 접속부에서 북·남측 논현로 및 동측 남부순환로 횡단 표시를 대조했다. 서측 주 도로 별도 횡단 구간은 포함하지 않았다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.189Z",
      "payloadSha256": "b5d4afbee4c88962e0f614f46445c9baec5041b3bf0144cd87ee045181955adf",
      "quotaUsed": 80,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1227,
        "transmittedAt": 1796541327022
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 437,
        "transmittedAt": 1796541327022
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 437,
        "transmittedAt": 1796541327022
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007979",
        "latitude": 37.48556386,
        "longitude": 127.0417226,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000007978",
        "latitude": 37.48579882,
        "longitude": 127.0413306,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000007980",
        "latitude": 37.4852723,
        "longitude": 127.0414221,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "73",
    "name": "대명초교입구",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%AA%85%EC%B4%88%EA%B5%90%EC%9E%85%EA%B5%AC,37.5462097,127.1559503",
    "roadReview": "상암로와 상암로67길 접속부에서 서·동측 작은 횡단 구간 및 남측 상암로 횡단 표시를 대조했다. 북측 별도 주 도로 횡단 표시와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.238Z",
      "payloadSha256": "cede47f0e69eecd3cbd4419f9977f3868a4d11e8dba42bef1093b62ac585dfe1",
      "quotaUsed": 81,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 236,
        "transmittedAt": 1796541326964
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 616,
        "transmittedAt": 1796541326964
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 616,
        "transmittedAt": 1796541326964
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040736",
        "latitude": 37.54602964,
        "longitude": 127.1559283,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000009397",
        "latitude": 37.54619755,
        "longitude": 127.1557678,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000009394",
        "latitude": 37.54617591,
        "longitude": 127.1561845,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2190",
    "name": "상계14.16단지",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%8414.16%EB%8B%A8%EC%A7%80,37.6705256,127.0562523",
    "roadReview": "노원로와 수락산로 접속부에서 북·남측 주 도로와 서측 접속 도로 횡단 표시를 대조했다. 동측 학교 방향 횡단 표시와 이번 세 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.287Z",
      "payloadSha256": "659bca78d8594cbe0c26491e9af341ddac13f0da44af717f068318fb8c5582a2",
      "quotaUsed": 82,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 926,
        "transmittedAt": 1796541327404
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 566,
        "transmittedAt": 1796541327404
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1256,
        "transmittedAt": 1796541327404
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018681",
        "latitude": 37.67069391,
        "longitude": 127.0562248,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000018680",
        "latitude": 37.67029356,
        "longitude": 127.056306,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000018671",
        "latitude": 37.6704897,
        "longitude": 127.0559297,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "4045",
    "name": "법원검찰청",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EB%B2%95%EC%9B%90%EA%B2%80%EC%B0%B0%EC%B2%AD,37.4936793,127.0136964",
    "roadReview": "서초대로와 법원로 접속부에서 북·남측 법원로 및 동측 서초대로 주 횡단 구간을 대조했다. 삼각 교통섬의 우회전 연결 횡단 표시와 주 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.337Z",
      "payloadSha256": "cf5e2b7e79e27b3f95195ead524c4b53e68a5ab620881655a8909a969fe5abf8",
      "quotaUsed": 83,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 577,
        "transmittedAt": 1796541326928
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 37,
        "transmittedAt": 1796541326928
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 37,
        "transmittedAt": 1796541326928
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039345",
        "latitude": 37.49347138,
        "longitude": 127.0137504,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000039342",
        "latitude": 37.49369732,
        "longitude": 127.0138952,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000039340",
        "latitude": 37.49379983,
        "longitude": 127.0136849,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2781",
    "name": "강일5.7단지",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%9D%BC5.7%EB%8B%A8%EC%A7%80,37.5665628,127.1793868",
    "roadReview": "풍산로와 아리수로 접속부에서 북·남측 풍산로 및 동측 아리수로 횡단 표시를 대조했다. 서측 기울어진 도로의 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.386Z",
      "payloadSha256": "8135c2cd6eeeaf6daddd72747039f121da649277525c98cbd7ff1115e0145b34",
      "quotaUsed": 84,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1209,
        "transmittedAt": 1796541327262
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 219,
        "transmittedAt": 1796541327262
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 219,
        "transmittedAt": 1796541327262
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000027906",
        "latitude": 37.56653478,
        "longitude": 127.1795663,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000024176",
        "latitude": 37.56665491,
        "longitude": 127.1793624,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000024177",
        "latitude": 37.56635151,
        "longitude": 127.1793842,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "486",
    "name": "와산교",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%99%80%EC%82%B0%EA%B5%90,37.5887047,126.9130389",
    "roadReview": "증산로와 서측 접속 도로·와산교 접속부에서 북·남측 증산로와 서측 접속 도로 횡단 표시를 대조했다. 동측 교량 방향 구간은 이번 세 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.395Z",
      "payloadSha256": "7be9b279798a4dbebac98fa68a8450d512d57a4687c0eb3d42b661aff78e20f2",
      "quotaUsed": 85,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 234,
        "transmittedAt": 1796541327288
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 844,
        "transmittedAt": 1796541327288
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1144,
        "transmittedAt": 1796541327288
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000335",
        "latitude": 37.58867566,
        "longitude": 126.9128727,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000000334",
        "latitude": 37.58881292,
        "longitude": 126.91306,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000000339",
        "latitude": 37.5885129,
        "longitude": 126.9130059,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "917",
    "name": "조계사앞",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%A1%B0%EA%B3%84%EC%82%AC%EC%95%9E,37.5720298,126.9830373",
    "roadReview": "우정국로와 인사동5길 교차부의 북·서·동측 일반 횡단 표시를 대조했다. 대각 횡단 표시와 남측 별도 구간을 이번 세 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.404Z",
      "payloadSha256": "6bf627749841c79aa911a1444c52125ae53b71c7a2503bcfea903dd164eab3a7",
      "quotaUsed": 86,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 175,
        "transmittedAt": 1796541327429
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 175,
        "transmittedAt": 1796541327429
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 175,
        "transmittedAt": 1796541327429
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002749",
        "latitude": 37.57199494,
        "longitude": 126.9828387,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000002747",
        "latitude": 37.57213945,
        "longitude": 126.9830269,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000039143",
        "latitude": 37.57200153,
        "longitude": 126.9832012,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "45",
    "name": "학동",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%99%EB%8F%99,37.5231682,127.0391316",
    "roadReview": "도산대로와 선릉로 학동사거리에서 북·남측 선릉로 및 동측 도산대로 횡단 표시를 대조했다. 서측 별도 횡단 표시와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.413Z",
      "payloadSha256": "f7d548874690887d0c62d1d36217bff40981c0730459cd4cb4b3c04886928061",
      "quotaUsed": 87,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 255,
        "transmittedAt": 1796541327086
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1055,
        "transmittedAt": 1796541327086
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1055,
        "transmittedAt": 1796541327086
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039569",
        "latitude": 37.52318999,
        "longitude": 127.0394417,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000028811",
        "latitude": 37.52339709,
        "longitude": 127.0391964,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000019601",
        "latitude": 37.52286192,
        "longitude": 127.0391772,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "80",
    "name": "마곡SH빌딩",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%88%EA%B3%A1SH%EB%B9%8C%EB%94%A9,37.5593984,126.8299244",
    "roadReview": "동서 주 도로와 마곡중앙6남·북로 접속부에서 북·남측 작은 횡단 표시 및 서측 주 도로 횡단 표시를 대조했다. 동측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.462Z",
      "payloadSha256": "ccf85a3d622ced4dbca34e474afbeca24104aa2ac8069b0f19cb913c29b5efaa",
      "quotaUsed": 88,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 107,
        "transmittedAt": 1796541327389
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 277,
        "transmittedAt": 1796541327389
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 277,
        "transmittedAt": 1796541327389
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000054609",
        "latitude": 37.55935546,
        "longitude": 126.8296855,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000045717",
        "latitude": 37.55955264,
        "longitude": 126.8299413,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000048353",
        "latitude": 37.55912828,
        "longitude": 126.8298753,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2430",
    "name": "서울체육회",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EC%B2%B4%EC%9C%A1%ED%9A%8C,37.5931076,127.0727424",
    "roadReview": "망우로와 남북 접속 도로에서 북·남측 작은 횡단 표시 및 동측 망우로 횡단 표시를 대조했다. 서측 별도 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.472Z",
      "payloadSha256": "f1004b842561b6b395c91e3a48cec1c35efed742ac9cd3caf49e901279a21b9b",
      "quotaUsed": 89,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796541327230
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796541327230
      },
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796541327230
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015926",
        "latitude": 37.59287464,
        "longitude": 127.0727827,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000047161",
        "latitude": 37.5932505,
        "longitude": 127.0727002,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000023504",
        "latitude": 37.59310588,
        "longitude": 127.0729919,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1231",
    "name": "유수지주차장",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%9C%A0%EC%88%98%EC%A7%80%EC%A3%BC%EC%B0%A8%EC%9E%A5,37.5811365,127.0833663",
    "roadReview": "사가정로와 면목천로 접속부에서 동·서측 사가정로 및 남측 면목천로 횡단 표시를 대조했다. 남측 작은 교통섬과 북측 별도 횡단 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.481Z",
      "payloadSha256": "f167b7a80f54a9c88965aa3a361d351c824a52a7f24224a06b552503008eaea0",
      "quotaUsed": 90,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 705,
        "transmittedAt": 1796541327054
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 25,
        "transmittedAt": 1796541327054
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 705,
        "transmittedAt": 1796541327054
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016815",
        "latitude": 37.58108501,
        "longitude": 127.0836593,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000016817",
        "latitude": 37.58093325,
        "longitude": 127.0833079,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000040187",
        "latitude": 37.58110516,
        "longitude": 127.0831987,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3244",
    "name": "샘터근린공원",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%98%ED%84%B0%EA%B7%BC%EB%A6%B0%EA%B3%B5%EC%9B%90,37.563079,127.1569328",
    "roadReview": "고덕로와 고덕천길 접속부에서 북·남측 고덕천길 및 동측 고덕로 횡단 표시를 대조했다. 하천 교량과 서측 별도 횡단 표시를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.531Z",
      "payloadSha256": "06ebaf79c44d3fa55ab556ff4e1830348e2797fd781584853b215c42a53046fe",
      "quotaUsed": 91,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 459,
        "transmittedAt": 1796541327745
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1089,
        "transmittedAt": 1796541327745
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 209,
        "transmittedAt": 1796541327745
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000055317",
        "latitude": 37.56306739,
        "longitude": 127.1572031,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000055316",
        "latitude": 37.5628349,
        "longitude": 127.1569441,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000055318",
        "latitude": 37.56321804,
        "longitude": 127.1569745,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "821",
    "name": "성동교",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%8F%99%EA%B5%90,37.5514899,127.0441133",
    "roadReview": "성동교 남단과 뚝섬로 접속부에서 동·서측 뚝섬로 및 남측 주 도로 횡단 표시를 대조했다. 동남측 교통섬의 우회전 연결 구간과 주 횡단 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.581Z",
      "payloadSha256": "bd2d93133ed91ed75748bc4339acd5b7b970d93f17e5f9526d7f1d4850a8ccd8",
      "quotaUsed": 92,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1262,
        "transmittedAt": 1796541327507
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 852,
        "transmittedAt": 1796541327507
      },
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 282,
        "transmittedAt": 1796541327507
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019807",
        "latitude": 37.55145827,
        "longitude": 127.0443173,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000012321",
        "latitude": 37.55133543,
        "longitude": 127.0440669,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000012323",
        "latitude": 37.55154141,
        "longitude": 127.0437801,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2881",
    "name": "을지로3가",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%84%EC%A7%80%EB%A1%9C3%EA%B0%80,37.5663788,126.9926229",
    "roadReview": "을지로와 충무로 교차부에서 북·남측 충무로 및 동측 을지로 횡단 표시를 대조했다. 서측 별도 구간과 지하철 출입 통로 표시는 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:30.631Z",
      "payloadSha256": "e80259ffc544e3d09228fcb4d16907f0503409533a6c4055a043089000f5421f",
      "quotaUsed": 93,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 267,
        "transmittedAt": 1796541327463
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 807,
        "transmittedAt": 1796541327463
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 267,
        "transmittedAt": 1796541327463
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002396",
        "latitude": 37.56650924,
        "longitude": 126.9926212,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000044715",
        "latitude": 37.56634447,
        "longitude": 126.9927907,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000024616",
        "latitude": 37.56615555,
        "longitude": 126.9926634,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3379",
    "name": "양지근린공원",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/45",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EC%A7%80%EA%B7%BC%EB%A6%B0%EA%B3%B5%EC%9B%90,37.6477357,127.0765754",
    "roadReview": "노원로와 동서 접속 도로에서 북·남측 노원로 및 동측 접속 도로 횡단 표시를 대조했다. 서측 노원로22길의 별도 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:15:31.777Z",
      "payloadSha256": "2cc7cc7b871f335a2f0049769f5d287eed234e0f1570861533035752d03f3627",
      "quotaUsed": 94,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 606,
        "transmittedAt": 1796541329431
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 196,
        "transmittedAt": 1796541329431
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 256,
        "transmittedAt": 1796541329431
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017608",
        "latitude": 37.64776557,
        "longitude": 127.0768295,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000017153",
        "latitude": 37.64749435,
        "longitude": 127.0766108,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000017612",
        "latitude": 37.64789631,
        "longitude": 127.0766279,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "880",
    "name": "중랑전화국",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EB%9E%91%EC%A0%84%ED%99%94%EA%B5%AD,37.5913198,127.0801085",
    "roadReview": "동일로와 봉우재로 접속부에서 북·남측 동일로 및 동측 봉우재로 횡단 표시를 대조했다. 서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.563Z",
      "payloadSha256": "309fa6bad96cf5e566a2c978b4e4dccbb12a8d1272132781d0d85b2581a04c03",
      "quotaUsed": 95,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 617,
        "transmittedAt": 1796557025701
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 177,
        "transmittedAt": 1796557025701
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 307,
        "transmittedAt": 1796557025701
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000030647",
        "latitude": 37.59135499,
        "longitude": 127.0804208,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000016482",
        "latitude": 37.59109504,
        "longitude": 127.0801175,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000016481",
        "latitude": 37.59145354,
        "longitude": 127.0801522,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "32",
    "name": "서울세관",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EC%84%B8%EA%B4%80,37.5154125,127.0353462",
    "roadReview": "학동로와 언주로 접속부에서 북·남측 언주로 및 동측 학동로 횡단 표시를 대조했다. 도로축의 기울기와 서측 별도 횡단 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.573Z",
      "payloadSha256": "4c51c620996894cf39cf06978cbc8485f3c6a5bf94fb6d249dfda975edc005af",
      "quotaUsed": 96,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 537,
        "transmittedAt": 1796557026023
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 497,
        "transmittedAt": 1796557026023
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 27,
        "transmittedAt": 1796557026023
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008368",
        "latitude": 37.51517257,
        "longitude": 127.0354034,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000008350",
        "latitude": 37.51560839,
        "longitude": 127.0354113,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000008369",
        "latitude": 37.51545757,
        "longitude": 127.035658,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "95",
    "name": "대모산입구",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%AA%A8%EC%82%B0%EC%9E%85%EA%B5%AC,37.4826564,127.0799056",
    "roadReview": "광평로와 남북 접속 도로에서 북·남측 작은 횡단 표시 및 동측 광평로 횡단 표시를 대조했다. 서측 떨어진 별도 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.585Z",
      "payloadSha256": "3f0af1be688e7e7e32ae99abde7738d6c9b8101fcc53df9f1e4b6a5b80741021",
      "quotaUsed": 97,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796557025682
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796557025682
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796557025682
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008156",
        "latitude": 37.48277667,
        "longitude": 127.0798919,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000008599",
        "latitude": 37.48267206,
        "longitude": 127.0800354,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000008598",
        "latitude": 37.48250775,
        "longitude": 127.0799551,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2721",
    "name": "장안교",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%95%88%EA%B5%90,37.5814126,127.0796671",
    "roadReview": "사가정로와 동일로의 주 횡단 구간에서 북·남측 동일로 및 동측 사가정로 횡단 표시를 대조했다. 사방 우회전 교통섬의 작은 연결 횡단 표시와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.635Z",
      "payloadSha256": "de9d9acc103d5f92b6f92af88be69d74decf075bb2c280c33d3742272e3e3ea7",
      "quotaUsed": 98,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 412,
        "transmittedAt": 1796557025334
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 292,
        "transmittedAt": 1796557025334
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 52,
        "transmittedAt": 1796557025334
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040185",
        "latitude": 37.58135651,
        "longitude": 127.0799311,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000016631",
        "latitude": 37.58156502,
        "longitude": 127.0797049,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000016634",
        "latitude": 37.58115765,
        "longitude": 127.0796907,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1743",
    "name": "상계2.6단지",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%842.6%EB%8B%A8%EC%A7%80,37.651439,127.0613584",
    "roadReview": "동일로와 동일로216길 접속부에서 북·남측 동일로 및 동측 접속 도로 횡단 표시를 대조했다. 서측 동일로215길의 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.645Z",
      "payloadSha256": "53b8762974ddb6897af5cb76c7f2550a3e20e9a1729db833661dc0fa4ee7c5c1",
      "quotaUsed": 99,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 989,
        "transmittedAt": 1796557025872
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 619,
        "transmittedAt": 1796557025872
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 249,
        "transmittedAt": 1796557025872
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017260",
        "latitude": 37.65146763,
        "longitude": 127.061648,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000017849",
        "latitude": 37.65160275,
        "longitude": 127.0613278,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017850",
        "latitude": 37.65123558,
        "longitude": 127.0614285,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "877",
    "name": "장평교",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%ED%8F%89%EA%B5%90,37.5717043,127.0800721",
    "roadReview": "답십리로와 남북 주 도로 접속부에서 동·서측 답십리로 및 남측 주 도로 횡단 표시를 대조했다. 서남측 작은 교통섬과 북측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.655Z",
      "payloadSha256": "0c32324816bdc3c82449fcd27af6a49fe80fa6beaa337a81e3dc9b2254071e46",
      "quotaUsed": 100,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 6,
        "transmittedAt": 1796557025635
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 246,
        "transmittedAt": 1796557025635
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 246,
        "transmittedAt": 1796557025635
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024303",
        "latitude": 37.57154942,
        "longitude": 127.0800694,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000031238",
        "latitude": 37.57169236,
        "longitude": 127.0799015,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000014457",
        "latitude": 37.57164382,
        "longitude": 127.0803463,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "172",
    "name": "태릉입구역",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%ED%83%9C%EB%A6%89%EC%9E%85%EA%B5%AC%EC%97%AD,37.6176423,127.0756441",
    "roadReview": "화랑로와 동일로 태릉입구역 교차부에서 북·남측 동일로 및 동측 화랑로 횡단 표시를 대조했다. 지하철 출입 통로와 서측 별도 횡단 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.706Z",
      "payloadSha256": "e44cebeac59739bb2d7d63183b7553c8a926110592a1d5f7e93d0118711b5b86",
      "quotaUsed": 101,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 503,
        "transmittedAt": 1796557025601
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1243,
        "transmittedAt": 1796557025601
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1243,
        "transmittedAt": 1796557025601
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016619",
        "latitude": 37.61770118,
        "longitude": 127.0759041,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000017161",
        "latitude": 37.61781357,
        "longitude": 127.0755967,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000016618",
        "latitude": 37.61739789,
        "longitude": 127.0757242,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2207",
    "name": "국기원입구",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EA%B8%B0%EC%9B%90%EC%9E%85%EA%B5%AC,37.4990122,127.0310323",
    "roadReview": "테헤란로와 남북 접속 도로에서 북측 작은 횡단 표시 및 동·서측 테헤란로 횡단 표시를 대조했다. 남측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.756Z",
      "payloadSha256": "ff21606231bc1ebcb16cbad34b76bca1fa91a04201e2cf2d7fb4b9bb82a27744",
      "quotaUsed": 102,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 155,
        "transmittedAt": 1796557025945
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 155,
        "transmittedAt": 1796557025945
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 365,
        "transmittedAt": 1796557025945
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000054303",
        "latitude": 37.49900397,
        "longitude": 127.0308782,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000007555",
        "latitude": 37.49894972,
        "longitude": 127.0313183,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000007556",
        "latitude": 37.49913562,
        "longitude": 127.0309864,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "881",
    "name": "면목2동",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%A9%B4%EB%AA%A92%EB%8F%99,37.5866528,127.0798954",
    "roadReview": "동일로와 겸재로 접속부에서 북·남측 동일로 및 동측 겸재로 주 횡단 표시를 대조했다. 북동측 작은 교통섬 연결 구간과 서측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.766Z",
      "payloadSha256": "423ce0a778920e05de7b5d1517e4adf8209714175de75b918a270ef9c3b4ec49",
      "quotaUsed": 103,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 595,
        "transmittedAt": 1796557025162
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 265,
        "transmittedAt": 1796557025162
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 235,
        "transmittedAt": 1796557025162
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016691",
        "latitude": 37.58663797,
        "longitude": 127.0801385,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000016695",
        "latitude": 37.58674833,
        "longitude": 127.079931,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000041180",
        "latitude": 37.58641621,
        "longitude": 127.0799075,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1713",
    "name": "강일동입구",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%9D%BC%EB%8F%99%EC%9E%85%EA%B5%AC,37.5622027,127.1704096",
    "roadReview": "아리수로와 남북 접속 도로에서 동·서측 아리수로 및 남측 주 횡단 표시를 대조했다. 남측 양쪽 우회전 분리 구간과 작은 교통섬을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.776Z",
      "payloadSha256": "fe130bd24cd9a240e913112662c4e4b674afaf893fd1028d619346f2f860fda4",
      "quotaUsed": 104,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1083,
        "transmittedAt": 1796557025655
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 703,
        "transmittedAt": 1796557025655
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 243,
        "transmittedAt": 1796557025655
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000026919",
        "latitude": 37.56202281,
        "longitude": 127.170477,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000038027",
        "latitude": 37.56220412,
        "longitude": 127.1706281,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000037178",
        "latitude": 37.56222186,
        "longitude": 127.1702581,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2212",
    "name": "선릉역",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%A0%EB%A6%89%EC%97%AD,37.5044875,127.0490277",
    "roadReview": "테헤란로와 선릉로 교차부에서 동·서측 테헤란로 및 남측 선릉로 횡단 표시를 대조했다. 북측 별도 구간과 지하철 통로 표시를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.828Z",
      "payloadSha256": "96afb3633548a6a0b189083a74cd608c4c3f07dfea46b62b309494aeab18307e",
      "quotaUsed": 105,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 90,
        "transmittedAt": 1796557025370
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 150,
        "transmittedAt": 1796557025370
      },
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 90,
        "transmittedAt": 1796557025370
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000032553",
        "latitude": 37.50449585,
        "longitude": 127.0494676,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000037632",
        "latitude": 37.50423169,
        "longitude": 127.0491258,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000029960",
        "latitude": 37.50444358,
        "longitude": 127.0485591,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2219",
    "name": "르네상스호텔",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%A5%B4%EB%84%A4%EC%83%81%EC%8A%A4%ED%98%B8%ED%85%94,37.5026163,127.0427921",
    "roadReview": "테헤란로와 언주로 교차부에서 동·서측 테헤란로 및 남측 언주로 횡단 표시를 대조했다. 북측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.877Z",
      "payloadSha256": "d909e9a411dd2b4a387911896f6c1fec1661a51a68917bf9a17771a748d10cbd",
      "quotaUsed": 106,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 910,
        "transmittedAt": 1796557025599
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 910,
        "transmittedAt": 1796557025599
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 140,
        "transmittedAt": 1796557025599
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031302",
        "latitude": 37.50257216,
        "longitude": 127.0424766,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000031300",
        "latitude": 37.5025462,
        "longitude": 127.0430906,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000031304",
        "latitude": 37.50230492,
        "longitude": 127.0429116,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3778",
    "name": "양남사거리",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EB%82%A8%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5222694,126.8900215",
    "roadReview": "영등포로와 선유로 양남사거리에서 북·남측 선유로 및 서측 영등포로 주 횡단 표시를 대조했다. 네 귀퉁이의 우회전 교통섬 연결 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.888Z",
      "payloadSha256": "17d277a940f03b94dbedd6c7f0b3b7803658b405442e2e2e4a423d9f779d2d87",
      "quotaUsed": 107,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1135,
        "transmittedAt": 1796557025783
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 365,
        "transmittedAt": 1796557025783
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1135,
        "transmittedAt": 1796557025783
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036891",
        "latitude": 37.52237767,
        "longitude": 126.8900633,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000040315",
        "latitude": 37.52224526,
        "longitude": 126.8898755,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000012578",
        "latitude": 37.52206566,
        "longitude": 126.8899958,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4620",
    "name": "잠실리센츠",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A4%EB%A6%AC%EC%84%BC%EC%B8%A0,37.5140013,127.0849521",
    "roadReview": "잠실리센츠와 맞은편 단지 사이 남북 주 도로의 북·남측 횡단 표시 및 동측 단지 진입부 횡단 표시를 대조했다. 서측 버스 회차·별도 진입부 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.938Z",
      "payloadSha256": "cdb1abf9f3afe012c34be045f1aa156bf1493c289c32628487caaf43ea098a35",
      "quotaUsed": 108,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 297,
        "transmittedAt": 1796557025162
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 297,
        "transmittedAt": 1796557025162
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 817,
        "transmittedAt": 1796557025162
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000028927",
        "latitude": 37.51419376,
        "longitude": 127.0849562,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000028930",
        "latitude": 37.51371959,
        "longitude": 127.085061,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000028928",
        "latitude": 37.51396114,
        "longitude": 127.0851782,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1173",
    "name": "노원구청",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%EC%9B%90%EA%B5%AC%EC%B2%AD,37.6536533,127.0576018",
    "roadReview": "노해로와 노원구청 남북 접속 도로에서 북측 청사 진입부·남측 작은 횡단 표시 및 동측 노해로 횡단 표시를 대조했다. 서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:09.991Z",
      "payloadSha256": "6dd4b8eac998b3e1aa5f722e039a8d4c1a66c1c678d0191c7490e391e000eace",
      "quotaUsed": 109,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 138,
        "transmittedAt": 1796557025523
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 778,
        "transmittedAt": 1796557025523
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 188,
        "transmittedAt": 1796557025523
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003068",
        "latitude": 37.65378416,
        "longitude": 127.0575508,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017116",
        "latitude": 37.65364078,
        "longitude": 127.0577872,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000017115",
        "latitude": 37.65346521,
        "longitude": 127.0576621,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1014",
    "name": "선사사거리",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%A0%EC%82%AC%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5547665,127.1291998",
    "roadReview": "고덕로와 올림픽로 선사사거리에서 동·서측 고덕로 및 남측 올림픽로 횡단 표시를 대조했다. 북측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:10.042Z",
      "payloadSha256": "b4b95f5bc25fd111a18d3ad4be3cd3bf9a03996977898525967da4bea353d09b",
      "quotaUsed": 110,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 0,
        "transmittedAt": 1796557025613
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 505,
        "transmittedAt": 1796557025613
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 945,
        "transmittedAt": 1796557025613
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037129",
        "latitude": 37.5545922,
        "longitude": 127.1291684,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000037128",
        "latitude": 37.55472248,
        "longitude": 127.1290203,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000010330",
        "latitude": 37.55473795,
        "longitude": 127.1294548,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4069",
    "name": "상계주공4단지",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%84%EC%A3%BC%EA%B3%B54%EB%8B%A8%EC%A7%80,37.6528721,127.0678409",
    "roadReview": "노원로와 동일로216길 접속부에서 북·남측 노원로 및 서측 접속 도로 횡단 표시를 대조했다. 동측 학교 방향 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:10.053Z",
      "payloadSha256": "d4043ff18524f8dab3292e9bfd00a9038dccba8d24e173cf07cb2f3351480837",
      "quotaUsed": 111,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 299,
        "transmittedAt": 1796557026071
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 249,
        "transmittedAt": 1796557026071
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 659,
        "transmittedAt": 1796557026071
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000023395",
        "latitude": 37.6526235,
        "longitude": 127.067939,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000017310",
        "latitude": 37.65300494,
        "longitude": 127.0678206,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017311",
        "latitude": 37.65283878,
        "longitude": 127.0676563,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "132",
    "name": "목동7단지",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%A9%EB%8F%997%EB%8B%A8%EC%A7%80,37.5277056,126.8641695",
    "roadReview": "목동동로와 목동로25길 접속부에서 북·남측 목동동로 및 서측 작은 횡단 표시를 대조했다. 동측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:10.103Z",
      "payloadSha256": "7835c5c7625928b1ea0219476163eb2c5bea5ad591bb313bdc52faa9faf65793",
      "quotaUsed": 112,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 90,
        "transmittedAt": 1796557027646
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 90,
        "transmittedAt": 1796557027646
      },
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 10,
        "transmittedAt": 1796557027646
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003557",
        "latitude": 37.52782444,
        "longitude": 126.8641217,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000052706",
        "latitude": 37.52747073,
        "longitude": 126.864157,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000011920",
        "latitude": 37.52767018,
        "longitude": 126.8639719,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2822",
    "name": "광희동사거리",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%91%ED%9D%AC%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5642275,127.007184",
    "roadReview": "퇴계로와 장충단로 접속부에서 북·남측 장충단로 및 동측 퇴계로 주 횡단 표시를 대조했다. 북동측 교통섬 연결 표시와 광희문 방향 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:10.115Z",
      "payloadSha256": "067718cfadd55071ad8b73dc5f03c24075ecc90493d7a38c7c15265039b5ab9c",
      "quotaUsed": 113,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 155,
        "transmittedAt": 1796557025453
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 675,
        "transmittedAt": 1796557025453
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 675,
        "transmittedAt": 1796557025453
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000029347",
        "latitude": 37.56416202,
        "longitude": 127.0074371,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000029344",
        "latitude": 37.56431611,
        "longitude": 127.0072132,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000029348",
        "latitude": 37.56396831,
        "longitude": 127.0071534,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3176",
    "name": "천동초교입구",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%9C%EB%8F%99%EC%B4%88%EA%B5%90%EC%9E%85%EA%B5%AC,37.5409755,127.1411647",
    "roadReview": "양재대로와 천중로 접속부에서 동·서측 천중로 및 남측 양재대로 횡단 표시를 대조했다. 북측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:10.165Z",
      "payloadSha256": "a0fb6e4d06882f4314ddbad90c2b46e3a3b74ebe6c24bbc869e6ec74d14951e8",
      "quotaUsed": 114,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 131,
        "transmittedAt": 1796557025676
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 811,
        "transmittedAt": 1796557025676
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 811,
        "transmittedAt": 1796557025676
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011360",
        "latitude": 37.54075503,
        "longitude": 127.1411502,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000011361",
        "latitude": 37.54091415,
        "longitude": 127.1414017,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000011363",
        "latitude": 37.54094366,
        "longitude": 127.1409764,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2259",
    "name": "신수천주교회",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%88%98%EC%B2%9C%EC%A3%BC%EA%B5%90%ED%9A%8C,37.5474106,126.9343399",
    "roadReview": "독막로와 신수로 접속부에서 북측 신수로 및 동·서측 독막로 일반 횡단 표시를 대조했다. 대각 횡단 표시와 남측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.357Z",
      "payloadSha256": "1759a3cc53ec40798e1b242e808c374fcec0b0195dd53a0741dda144623ec91e",
      "quotaUsed": 115,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 330,
        "transmittedAt": 1796557027058
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 790,
        "transmittedAt": 1796557027058
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 790,
        "transmittedAt": 1796557027058
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000020551",
        "latitude": 37.54749961,
        "longitude": 126.9343176,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000053956",
        "latitude": 37.54736995,
        "longitude": 126.9341311,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000001322",
        "latitude": 37.54736279,
        "longitude": 126.934517,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "46",
    "name": "도산공원",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EC%82%B0%EA%B3%B5%EC%9B%90,37.5215493,127.0338285",
    "roadReview": "도산대로와 언주로 교차부에서 북·남측 언주로 및 동측 도산대로 일반 횡단 표시를 대조했다. 대각 횡단 표시와 서측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.413Z",
      "payloadSha256": "a3498e2cb698ac171ae5d0ba40dc0a5a95dbc49ebb879709e005290eeb8c4548",
      "quotaUsed": 116,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 862,
        "transmittedAt": 1796557027487
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 862,
        "transmittedAt": 1796557027487
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 102,
        "transmittedAt": 1796557027487
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008425",
        "latitude": 37.52129437,
        "longitude": 127.0339401,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000008422",
        "latitude": 37.5216837,
        "longitude": 127.0337784,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000008426",
        "latitude": 37.52154782,
        "longitude": 127.0340582,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "440",
    "name": "신도봉사거리",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EB%8F%84%EB%B4%89%EC%82%AC%EA%B1%B0%EB%A6%AC,37.6712681,127.043892",
    "roadReview": "도봉로와 시루봉로·동측 접속 도로 교차부에서 북·남측 도봉로 및 동측 작은 횡단 표시를 대조했다. 서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.471Z",
      "payloadSha256": "2fa596c39569007a3c54d3feb32fe1b46b0b1687384cd0d6965e21371c7932d8",
      "quotaUsed": 117,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 503,
        "transmittedAt": 1796557027479
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 883,
        "transmittedAt": 1796557027479
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 113,
        "transmittedAt": 1796557027479
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031346",
        "latitude": 37.6713928,
        "longitude": 127.0439481,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017739",
        "latitude": 37.67121801,
        "longitude": 127.0441133,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000017740",
        "latitude": 37.6710721,
        "longitude": 127.0438902,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1017",
    "name": "명일여고앞",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%85%EC%9D%BC%EC%97%AC%EA%B3%A0%EC%95%9E,37.5491714,127.1493232",
    "roadReview": "명일로와 구천면로 접속부에서 동·서측 구천면로 및 남측 명일로 일반 횡단 표시를 대조했다. 대각 횡단 표시와 북측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.529Z",
      "payloadSha256": "321cb0ac9d8271ca9271cca545733a4ec62e47278a2177a02cc814016691ff59",
      "quotaUsed": 118,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 803,
        "transmittedAt": 1796557027560
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 803,
        "transmittedAt": 1796557027560
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 803,
        "transmittedAt": 1796557027560
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009904",
        "latitude": 37.54897353,
        "longitude": 127.1493607,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000009903",
        "latitude": 37.54911323,
        "longitude": 127.1495589,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000009905",
        "latitude": 37.54913609,
        "longitude": 127.1491986,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2140",
    "name": "장지교",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%A7%80%EA%B5%90,37.4759038,127.1270737",
    "roadReview": "장지교 남단 송파대로와 동서 접속 도로에서 북측 교량 쪽 횡단 표시 및 동·서측 지상 주 횡단 표시를 대조했다. 동측 지하차도·하천 보행로 표시와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.549Z",
      "payloadSha256": "26becf1bcd143657a49b522702cc0b0ec237d892c8970253335d3a3d837e0227",
      "quotaUsed": 119,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 245,
        "transmittedAt": 1796557027675
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 245,
        "transmittedAt": 1796557027675
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1435,
        "transmittedAt": 1796557027675
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009015",
        "latitude": 37.47580076,
        "longitude": 127.1274353,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000032258",
        "latitude": 37.47584023,
        "longitude": 127.1266536,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000009014",
        "latitude": 37.47607496,
        "longitude": 127.1270877,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3199",
    "name": "선정릉역사거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%A0%EC%A0%95%EB%A6%89%EC%97%AD%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5102876,127.0438705",
    "roadReview": "봉은사로와 선릉로 교차부에서 북·남측 선릉로 및 동측 봉은사로 횡단 표시를 대조했다. 서측 별도 구간과 지하철 출입 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.607Z",
      "payloadSha256": "6683923fa48e59949ea3095ca4ca7a3c85baabedf957b90fadbc9ccb18db59e0",
      "quotaUsed": 120,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 117,
        "transmittedAt": 1796557027614
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 117,
        "transmittedAt": 1796557027614
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 707,
        "transmittedAt": 1796557027614
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039327",
        "latitude": 37.51040766,
        "longitude": 127.0438134,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000039330",
        "latitude": 37.51001165,
        "longitude": 127.0439555,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000039329",
        "latitude": 37.51030113,
        "longitude": 127.044096,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1167",
    "name": "우리은행태릉역지점",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%B0%EB%A6%AC%EC%9D%80%ED%96%89%ED%83%9C%EB%A6%89%EC%97%AD%EC%A7%80%EC%A0%90,37.6155455,127.0763599",
    "roadReview": "동일로와 중랑역로 접속부에서 북·남측 동일로 및 동측 중랑역로 작은 횡단 표시를 대조했다. 서측 어긋난 별도 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.628Z",
      "payloadSha256": "4d02b6aa02c4590c968c9680b5bf1f452542c3305e629fbdf8f88e0c9dd1e3ad",
      "quotaUsed": 121,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1186,
        "transmittedAt": 1796557027719
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 186,
        "transmittedAt": 1796557027719
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 186,
        "transmittedAt": 1796557027719
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016550",
        "latitude": 37.6156634,
        "longitude": 127.0763035,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000016548",
        "latitude": 37.61531463,
        "longitude": 127.07642,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000016549",
        "latitude": 37.61558517,
        "longitude": 127.07659,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4065",
    "name": "중계1공단",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EA%B3%841%EA%B3%B5%EB%8B%A8,37.6453083,127.0707475",
    "roadReview": "노원로와 노원로20길 접속부에서 북·남측 노원로 및 동측 작은 횡단 표시를 대조했다. 서측 도로의 떨어진 별도 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.647Z",
      "payloadSha256": "3a8754ced14a35cb9979dfcf3d8914f496d903f22c4f5f9cc9e8f475c7f2f678",
      "quotaUsed": 122,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 54,
        "transmittedAt": 1796557027252
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 594,
        "transmittedAt": 1796557027252
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 74,
        "transmittedAt": 1796557027252
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017250",
        "latitude": 37.64512457,
        "longitude": 127.0708355,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000017246",
        "latitude": 37.64534121,
        "longitude": 127.0709626,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000017243",
        "latitude": 37.64540912,
        "longitude": 127.0707263,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "248",
    "name": "도선사거리",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EC%84%A0%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5660623,127.0365221",
    "roadReview": "왕십리로와 마장로 접속부에서 동·서측 마장로 및 남측 왕십리로 주 횡단 표시를 대조했다. 서남측 작은 교통섬 연결 구간과 지하차도 표시는 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.668Z",
      "payloadSha256": "62b5d7fc1889f9e1e542eaec413104257b3ced08f31ca678a5a7b45a2ab36d21",
      "quotaUsed": 123,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1080,
        "transmittedAt": 1796557027482
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 650,
        "transmittedAt": 1796557027482
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 170,
        "transmittedAt": 1796557027482
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040363",
        "latitude": 37.5659823,
        "longitude": 127.0367841,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000013738",
        "latitude": 37.56603086,
        "longitude": 127.036334,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000040362",
        "latitude": 37.56588541,
        "longitude": 127.0365219,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1795",
    "name": "길동사거리",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EA%B8%B8%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5339461,127.1385557",
    "roadReview": "천호대로와 양재대로 길동사거리에서 동·서측 천호대로 및 남측 양재대로 주 횡단 표시를 대조했다. 사방 우회전 교통섬 연결 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.726Z",
      "payloadSha256": "152de14a0dc12ddffa0ae36a24f734a7f3bcc4e807d969ad52f52b864b546d20",
      "quotaUsed": 124,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1042,
        "transmittedAt": 1796557027872
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1042,
        "transmittedAt": 1796557027872
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 322,
        "transmittedAt": 1796557027872
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036973",
        "latitude": 37.53384698,
        "longitude": 127.13888,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000036972",
        "latitude": 37.53399055,
        "longitude": 127.1383246,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000036974",
        "latitude": 37.53368496,
        "longitude": 127.1385117,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2380",
    "name": "동대문경찰서",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%8C%80%EB%AC%B8%EA%B2%BD%EC%B0%B0%EC%84%9C,37.583135,127.0442696",
    "roadReview": "약령시로와 남북 접속 도로에서 북측 작은 횡단 표시 및 동·서측 약령시로 횡단 표시를 대조했다. 남측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.745Z",
      "payloadSha256": "f95f7d8729092b79ac72ac04b27b8abc27a9c6e92d57bd57e966fdcd9c8827c6",
      "quotaUsed": 125,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796557027301
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796557027301
      },
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796557027301
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014181",
        "latitude": 37.58308753,
        "longitude": 127.0440453,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000014182",
        "latitude": 37.58323724,
        "longitude": 127.0442192,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000014180",
        "latitude": 37.58311383,
        "longitude": 127.0444652,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "899",
    "name": "상계백병원",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%84%EB%B0%B1%EB%B3%91%EC%9B%90,37.648984,127.0621377",
    "roadReview": "동일로와 동일로214길 접속부에서 북·남측 동일로 및 동측 작은 횡단 표시를 대조했다. 병원 출입부와 서측 어긋난 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.765Z",
      "payloadSha256": "cacc105c2b6ab79bd66507e49dc3cd4c9be76dfd3d856921a26eab9bbfb538ce",
      "quotaUsed": 126,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 647,
        "transmittedAt": 1796557027351
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 257,
        "transmittedAt": 1796557027351
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1007,
        "transmittedAt": 1796557027351
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017461",
        "latitude": 37.64912488,
        "longitude": 127.062069,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017462",
        "latitude": 37.64880354,
        "longitude": 127.0622288,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000018704",
        "latitude": 37.64900628,
        "longitude": 127.0624253,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2217",
    "name": "역삼역",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%82%BC%EC%97%AD,37.500825,127.0369311",
    "roadReview": "테헤란로와 논현로 역삼역 교차부에서 동·서측 테헤란로 및 남측 논현로 횡단 표시를 대조했다. 북측 별도 구간과 지하철 출입 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.823Z",
      "payloadSha256": "fdf43ed27081e822406fe06ace29a6818d2add62a3f659b25c2ab735db6d767f",
      "quotaUsed": 127,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 548,
        "transmittedAt": 1796557027226
      },
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 308,
        "transmittedAt": 1796557027226
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 308,
        "transmittedAt": 1796557027226
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036074",
        "latitude": 37.50049872,
        "longitude": 127.0370471,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000032530",
        "latitude": 37.50078732,
        "longitude": 127.0366761,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000032534",
        "latitude": 37.50073888,
        "longitude": 127.0372025,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1819",
    "name": "종로1가",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%85%EB%A1%9C1%EA%B0%80,37.5702264,126.9829758",
    "roadReview": "종로와 우정국로 접속부에서 북측 우정국로 및 동·서측 종로 주 횡단 표시를 대조했다. 남측 별도 구간·교통섬 연결 표시·지하철 출입 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.884Z",
      "payloadSha256": "052f32729aa54ef2351836e6a04647f01a16222dbe6e4337431699ea526c9bda",
      "quotaUsed": 128,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 209,
        "transmittedAt": 1796557027522
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 309,
        "transmittedAt": 1796557027522
      },
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 209,
        "transmittedAt": 1796557027522
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036535",
        "latitude": 37.57016815,
        "longitude": 126.9831586,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000044681",
        "latitude": 37.57034399,
        "longitude": 126.9830196,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000031139",
        "latitude": 37.57016669,
        "longitude": 126.9827711,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "443",
    "name": "도봉역",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EB%B4%89%EC%97%AD,37.6806069,127.04548",
    "roadReview": "도봉교 남단 도봉로와 동서 접속 도로에서 동·서측 작은 횡단 표시 및 남측 도봉로 횡단 표시를 대조했다. 서측의 떨어진 별도 구간과 도봉역 출입 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.903Z",
      "payloadSha256": "2eb8fbd1ac5a8d62286a9aa497164db831629e5f5407c6ea563fbac2f2be6e19",
      "quotaUsed": 129,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 874,
        "transmittedAt": 1796557027296
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 304,
        "transmittedAt": 1796557027296
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 874,
        "transmittedAt": 1796557027296
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018028",
        "latitude": 37.68063641,
        "longitude": 127.0453264,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000045032",
        "latitude": 37.68041033,
        "longitude": 127.0454825,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000017721",
        "latitude": 37.68052219,
        "longitude": 127.0457399,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4833",
    "name": "사이언스파크1차",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/47",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%AC%EC%9D%B4%EC%96%B8%EC%8A%A4%ED%8C%8C%ED%81%AC1%EC%B0%A8,37.5637652,126.8340088",
    "roadReview": "마곡중앙10로와 남북 접속 도로에서 동·서측 주 횡단 표시 및 남측 작은 횡단 표시를 대조했다. 서남측 교통섬 연결 구간과 북측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:37:11.960Z",
      "payloadSha256": "95dc9910748483bfa825d9289984f156fb452bf93c3d475f2ab87a685a7d2481",
      "quotaUsed": 130,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 570,
        "transmittedAt": 1796557027444
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 320,
        "transmittedAt": 1796557027444
      },
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 570,
        "transmittedAt": 1796557027444
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049559",
        "latitude": 37.56373619,
        "longitude": 126.8337822,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000049560",
        "latitude": 37.56362134,
        "longitude": 126.8339562,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000049561",
        "latitude": 37.56371471,
        "longitude": 126.834163,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "699",
    "name": "가락시장남2문",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%80%EB%9D%BD%EC%8B%9C%EC%9E%A5%EB%82%A82%EB%AC%B8,37.4904158,127.1115806",
    "roadReview": "중대로와 가락시장 남문 접속부에서 동측 중대로 주 횡단 표시 및 북측 주 출입 도로 횡단 표시를 대조했다. 북측 삼각섬의 작은 연결 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:28.746Z",
      "payloadSha256": "a42bb605a84a48a53a87116f47b2c95e444b21302e89de1a1125a7dd6fff89fc",
      "quotaUsed": 131,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 254,
        "transmittedAt": 1796557885016
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 634,
        "transmittedAt": 1796557885016
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009147",
        "latitude": 37.49041877,
        "longitude": 127.111795,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000009148",
        "latitude": 37.49053465,
        "longitude": 127.1115826,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2003",
    "name": "석촌호",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9D%EC%B4%8C%ED%98%B8,37.5065529,127.0973009",
    "roadReview": "석촌호수로와 남북 접속 도로에서 북측 호수 옆 작은 횡단 표시 및 남측 삼학사로 횡단 표시를 대조했다. 동·서측 주 도로 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:28.758Z",
      "payloadSha256": "238f24f6243be9ca34c0ef53bce916a0dd7e8dccfb91c6773388c8d6275b3916",
      "quotaUsed": 132,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 417,
        "transmittedAt": 1796557885090
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 417,
        "transmittedAt": 1796557885090
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009266",
        "latitude": 37.50629105,
        "longitude": 127.0973117,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000009264",
        "latitude": 37.50671442,
        "longitude": 127.0972899,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3204",
    "name": "상일여고입구",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EC%9D%BC%EC%97%AC%EA%B3%A0%EC%9E%85%EA%B5%AC,37.5490915,127.1731894",
    "roadReview": "상일로와 해맞이교 접속부에서 북측 상일로 횡단 표시 및 동측 교량 진입부 횡단 표시를 대조했다. 하천 보행로·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:28.769Z",
      "payloadSha256": "1c795383c4fb00b0effdf6467eeaa7d903f028d8fc6dafad38c0a2779b116a98",
      "quotaUsed": 133,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 811,
        "transmittedAt": 1796557884535
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1301,
        "transmittedAt": 1796557884535
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038000",
        "latitude": 37.5491891,
        "longitude": 127.1731824,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000036006",
        "latitude": 37.54908652,
        "longitude": 127.1734104,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "130",
    "name": "목동사거리",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%A9%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5324079,126.8637392",
    "roadReview": "목동중앙서로와 남북 주 도로 접속부에서 동측 작은 횡단 표시 및 남측 주 도로 횡단 표시를 대조했다. 북·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:28.818Z",
      "payloadSha256": "8ad17f8960f25345a97ad709cae1bd17edf9f666426f4b39ba5815c048bbf7db",
      "quotaUsed": 134,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1206,
        "transmittedAt": 1796557884666
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 376,
        "transmittedAt": 1796557884666
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012945",
        "latitude": 37.53222646,
        "longitude": 126.8637506,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000013372",
        "latitude": 37.53239436,
        "longitude": 126.8640068,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1820",
    "name": "종로2가",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%85%EB%A1%9C2%EA%B0%80,37.5702056,126.9876851",
    "roadReview": "종로와 삼일대로 접속부에서 북측 삼일대로 횡단 표시 및 동측 종로 횡단 표시를 대조했다. 남·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:28.872Z",
      "payloadSha256": "69635baff1c0f9382d986121e5a01c18eae446b7cecbdd38e6d6378a1febcb74",
      "quotaUsed": 135,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 887,
        "transmittedAt": 1796557884631
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 137,
        "transmittedAt": 1796557884631
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000033",
        "latitude": 37.57042653,
        "longitude": 126.9876809,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000036415",
        "latitude": 37.57018118,
        "longitude": 126.9881569,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "126",
    "name": "종합운동장",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%85%ED%95%A9%EC%9A%B4%EB%8F%99%EC%9E%A5,37.5118557,127.0783248",
    "roadReview": "올림픽로와 남북 접속 도로에서 북측 주 도로 및 서측 올림픽로 주 횡단 구간을 대조했다. 북서측·남서측 교통섬의 작은 연결 구간과 운동장 내부 출입부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:28.882Z",
      "payloadSha256": "586e192d27fa97170a1f51be1e1610713c819138b5b6e0257de0bb71a867f8c2",
      "quotaUsed": 136,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 140,
        "transmittedAt": 1796557884664
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1090,
        "transmittedAt": 1796557884664
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000033338",
        "latitude": 37.51183966,
        "longitude": 127.0777608,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000033392",
        "latitude": 37.51206483,
        "longitude": 127.0783443,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "147",
    "name": "창4동주민센터",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%B0%BD4%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0,37.652399,127.0511283",
    "roadReview": "노해로와 창동 주민센터 앞 남북 접속 도로에서 북측 작은 횡단 표시 및 동측 노해로 횡단 표시를 대조했다. 남·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:28.933Z",
      "payloadSha256": "02c28d79be4979d12e8c5fb95405e1a7eadf1689697a1509f7fcb2068f1b8a09",
      "quotaUsed": 137,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 191,
        "transmittedAt": 1796557885453
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 461,
        "transmittedAt": 1796557885453
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017775",
        "latitude": 37.65254139,
        "longitude": 127.0511137,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017776",
        "latitude": 37.65241973,
        "longitude": 127.0514477,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4031",
    "name": "강남터미널고가밑",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%ED%84%B0%EB%AF%B8%EB%84%90%EA%B3%A0%EA%B0%80%EB%B0%91,37.5049976,127.001109",
    "roadReview": "신반포로와 남북 주 도로 교차부에서 북·남측 주 횡단 표시를 대조했다. 고가 도로 표시와 교통섬의 우회전 연결 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:28.943Z",
      "payloadSha256": "21f9c195431998a0102b2509ca30f3d3827552c1eeaf5948d0d6c4e3effddb99",
      "quotaUsed": 138,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 63,
        "transmittedAt": 1796557884897
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 103,
        "transmittedAt": 1796557884897
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000054705",
        "latitude": 37.50471649,
        "longitude": 127.0010807,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000031542",
        "latitude": 37.50511146,
        "longitude": 127.0011215,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2270",
    "name": "강남을지병원",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%EC%9D%84%EC%A7%80%EB%B3%91%EC%9B%90,37.5197164,127.0281168",
    "roadReview": "도산대로와 논현로 접속부에서 북측 논현로 주 횡단 표시 및 동측 도산대로 횡단 표시를 대조했다. 북서측 우회전 교통섬의 작은 연결 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:28.992Z",
      "payloadSha256": "74159cfe290978844d3006893921755d4c59cec87c53141e978a874a461a9922",
      "quotaUsed": 139,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 227,
        "transmittedAt": 1796557885206
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 887,
        "transmittedAt": 1796557885206
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008978",
        "latitude": 37.51971177,
        "longitude": 127.0283264,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000008982",
        "latitude": 37.51986542,
        "longitude": 127.0281,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2372",
    "name": "제기사거리",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%9C%EA%B8%B0%EC%82%AC%EA%B1%B0%EB%A6%AC,37.582939,127.0386335",
    "roadReview": "고산자로와 약령시로 접속부에서 북측 고산자로 및 동측 약령시로 횡단 표시를 대조했다. 남·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.042Z",
      "payloadSha256": "c795d5b2946e3d4621e9bb62aea541ce38ec861406708a968e40c5189009f139",
      "quotaUsed": 140,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 291,
        "transmittedAt": 1796557885433
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 221,
        "transmittedAt": 1796557885433
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014792",
        "latitude": 37.58292161,
        "longitude": 127.0388389,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000014675",
        "latitude": 37.58308306,
        "longitude": 127.0386327,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2591",
    "name": "시립동부병원앞",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%9C%EB%A6%BD%EB%8F%99%EB%B6%80%EB%B3%91%EC%9B%90%EC%95%9E,37.5739298,127.03065",
    "roadReview": "천호대로와 남북 접속 도로에서 동측 천호대로 주 횡단 표시 및 남측 작은 횡단 표시를 대조했다. 교통섬의 작은 연결 표시와 도로 중앙부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.094Z",
      "payloadSha256": "8fc993d4a29e3ac3917312f31238e9322780e353c7820bf1f3b6470052143738",
      "quotaUsed": 141,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1130,
        "transmittedAt": 1796557884534
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 540,
        "transmittedAt": 1796557884534
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019454",
        "latitude": 37.57393986,
        "longitude": 127.0308128,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000023473",
        "latitude": 37.57375883,
        "longitude": 127.030675,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "694",
    "name": "GS마트입구",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/GS%EB%A7%88%ED%8A%B8%EC%9E%85%EA%B5%AC,37.4919588,127.1165941",
    "roadReview": "중대로 가락시장 남문 접속부에서 북측 출입 도로 횡단 표시 및 동측 중대로 횡단 표시를 대조했다. 서·남측 별도 구간과 지하철 출입 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.144Z",
      "payloadSha256": "73fb4335663274705a94c334a7eaf01b4b60f901e64dd00556b84d7db8e928d2",
      "quotaUsed": 142,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 232,
        "transmittedAt": 1796557885438
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 672,
        "transmittedAt": 1796557885438
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044382",
        "latitude": 37.49197512,
        "longitude": 127.116934,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000008685",
        "latitude": 37.49210601,
        "longitude": 127.1166205,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "65",
    "name": "사당역",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%AC%EB%8B%B9%EC%97%AD,37.4765512,126.9816565",
    "roadReview": "남부순환로와 동작대로·과천대로 사당역 교차부의 북·남측 지상 주 횡단 구간을 대조했다. 고가 도로·삼각 교통섬의 작은 우회전 구간·지하철 통로 표시와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.193Z",
      "payloadSha256": "dc97b3027f89d2d2083e7380a69eec0ca217fe171ab7aadececb5af88d6a6cf3",
      "quotaUsed": 143,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 192,
        "transmittedAt": 1796557885059
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 192,
        "transmittedAt": 1796557885059
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037442",
        "latitude": 37.47627022,
        "longitude": 126.981675,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000037118",
        "latitude": 37.47674683,
        "longitude": 126.9816941,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2195",
    "name": "대방천사거리",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%B0%A9%EC%B2%9C%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4985026,126.9202368",
    "roadReview": "여의대방로와 대방천로 접속부에서 북측 여의대방로 및 서측 대방천로 횡단 표시를 대조했다. 남·동측 별도 구간과 북서측 청사 출입부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.243Z",
      "payloadSha256": "912b4a0f840964881bedbb2f644b78d4b39a0a164875e361c416a64c43587ecb",
      "quotaUsed": 144,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 202,
        "transmittedAt": 1796557884895
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1322,
        "transmittedAt": 1796557884895
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002952",
        "latitude": 37.49853705,
        "longitude": 126.9199508,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000002071",
        "latitude": 37.4986928,
        "longitude": 126.9201992,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "705",
    "name": "영파여중고앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%ED%8C%8C%EC%97%AC%EC%A4%91%EA%B3%A0%EC%95%9E,37.5330736,127.1213956",
    "roadReview": "올림픽로와 풍성로 접속부에서 서측 풍성로 및 남측 올림픽로 횡단 표시를 대조했다. 북·동측 별도 구간과 학교 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.253Z",
      "payloadSha256": "71dac83f4f649884ab532f63dbf882c0985b14a6bea9187a0347146d2aaef7fc",
      "quotaUsed": 145,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 928,
        "transmittedAt": 1796557885064
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 118,
        "transmittedAt": 1796557885064
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040928",
        "latitude": 37.53292005,
        "longitude": 127.1214023,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000003727",
        "latitude": 37.53309972,
        "longitude": 127.1211927,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "772",
    "name": "평화약국",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%ED%8F%89%ED%99%94%EC%95%BD%EA%B5%AD,37.4766374,126.9776033",
    "roadReview": "남부순환로와 남북 접속 도로에서 북측 작은 횡단 표시 및 남측 작은 횡단 표시를 대조했다. 두 접속부가 어긋난 위치와 서측 주 도로 횡단 표시를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.265Z",
      "payloadSha256": "c099d73cb12d6a0c2705bafd2adb1aa1701b2998b110655764693bf683fb9e44",
      "quotaUsed": 146,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 2525,
        "transmittedAt": 1796557885174
      },
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 2525,
        "transmittedAt": 1796557885174
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004072",
        "latitude": 37.476419,
        "longitude": 126.9776381,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000004071",
        "latitude": 37.47674848,
        "longitude": 126.9776263,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3758",
    "name": "영등포청과시장",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%93%B1%ED%8F%AC%EC%B2%AD%EA%B3%BC%EC%8B%9C%EC%9E%A5,37.5205779,126.9010352",
    "roadReview": "영등포로와 남북 접속 도로에서 서측 영등포로 및 남측 주 횡단 표시를 대조했다. 대각 횡단 표시와 북·동측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.276Z",
      "payloadSha256": "e98d6c62da759be635ffd6bd04ea5d3bdd991ecba7304645d3d32f0ceb388d59",
      "quotaUsed": 147,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 29,
        "transmittedAt": 1796557885129
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 399,
        "transmittedAt": 1796557885129
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038281",
        "latitude": 37.52055965,
        "longitude": 126.900898,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000038283",
        "latitude": 37.52039781,
        "longitude": 126.9010217,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1123",
    "name": "대치삼성아파트앞",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%B9%98%EC%82%BC%EC%84%B1%EC%95%84%ED%8C%8C%ED%8A%B8%EC%95%9E,37.4982423,127.0588972",
    "roadReview": "도곡로와 남북 접속 도로에서 동측 도곡로 횡단 표시 및 남측 작은 횡단 표시를 대조했다. 북·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.325Z",
      "payloadSha256": "e02bdeaf5ad85116894e502b0ed577f12dd7b301cca95092c1441cdfa1407e31",
      "quotaUsed": 148,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 511,
        "transmittedAt": 1796557884668
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 981,
        "transmittedAt": 1796557884668
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008788",
        "latitude": 37.49823857,
        "longitude": 127.0590535,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000008789",
        "latitude": 37.49804993,
        "longitude": 127.0589379,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1069",
    "name": "동일로지하차도",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EC%9D%BC%EB%A1%9C%EC%A7%80%ED%95%98%EC%B0%A8%EB%8F%84,37.5950098,127.0803091",
    "roadReview": "동일로와 동서 주 도로 교차부에서 북·남측 지상 횡단 표시를 대조했다. 지하차도·도로 중앙부 표시와 동·서측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.336Z",
      "payloadSha256": "2b16dfb44586e3f6fe89d8a6e56c7388eab450a80389b10545883d59d0cc8485",
      "quotaUsed": 149,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 325,
        "transmittedAt": 1796557885440
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 325,
        "transmittedAt": 1796557885440
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016602",
        "latitude": 37.59480346,
        "longitude": 127.0802779,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000016609",
        "latitude": 37.59511584,
        "longitude": 127.0802865,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2614",
    "name": "경동초등학교입구",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EB%8F%99%EC%B4%88%EB%93%B1%ED%95%99%EA%B5%90%EC%9E%85%EA%B5%AC,37.5462853,127.0503385",
    "roadReview": "아차산로와 성수일로 접속부에서 서측 아차산로 및 남측 성수일로 횡단 표시를 대조했다. 북·동측 별도 구간과 지하철 표시를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:29.387Z",
      "payloadSha256": "3026d48fc6af7d9c90ca3dad3514971b3fb8e36187afe0e1316f5c60deec4be0",
      "quotaUsed": 150,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 95,
        "transmittedAt": 1796557885100
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 115,
        "transmittedAt": 1796557885100
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040416",
        "latitude": 37.54629401,
        "longitude": 127.0501437,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000011770",
        "latitude": 37.54604844,
        "longitude": 127.0502869,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2507",
    "name": "디지털3단지파출소",
    "district": "금천구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EB%94%94%EC%A7%80%ED%84%B83%EB%8B%A8%EC%A7%80%ED%8C%8C%EC%B6%9C%EC%86%8C,37.4765548,126.8832912",
    "roadReview": "가산디지털2로와 수출의다리 접속부에서 동·서측 주 도로 횡단 표시를 대조했다. 교량·북·남측 별도 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.605Z",
      "payloadSha256": "b8c29abcd33635c0c9c4deb87bc5cfe407a32f4895a8dd96b63ce325e72e2940",
      "quotaUsed": 151,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 538,
        "transmittedAt": 1796557887020
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 538,
        "transmittedAt": 1796557887020
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004548",
        "latitude": 37.47653427,
        "longitude": 126.8834406,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000004547",
        "latitude": 37.4765277,
        "longitude": 126.8830821,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "97",
    "name": "대왕중교",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%99%95%EC%A4%91%EA%B5%90,37.4836585,127.086647",
    "roadReview": "광평로와 광평로19길·학교 방향 접속부에서 북측 작은 횡단 표시 및 동측 광평로 횡단 표시를 대조했다. 남측 학교 진입부와 서측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.655Z",
      "payloadSha256": "cb21614d910bea2ae786e385535da8f49b835493d194d5856d6170e7f2ec2976",
      "quotaUsed": 152,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796557887075
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796557887075
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009118",
        "latitude": 37.48375928,
        "longitude": 127.0866309,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000009115",
        "latitude": 37.48364151,
        "longitude": 127.0867694,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "728",
    "name": "녹천역입구",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B9%EC%B2%9C%EC%97%AD%EC%9E%85%EA%B5%AC,37.6461024,127.0528823",
    "roadReview": "덕릉로 녹천지하차도 동측 접속부에서 북·남측 작은 횡단 표시를 대조했다. 지하차도·동측 주 도로 횡단 표시·학교 내부 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.666Z",
      "payloadSha256": "ebc48af90535bc2f6e814357aa5a1b91fc8128549ccb71f0bcbeb459c067dc0b",
      "quotaUsed": 153,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 46,
        "transmittedAt": 1796557887338
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1016,
        "transmittedAt": 1796557887338
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000025353",
        "latitude": 37.64629524,
        "longitude": 127.0529096,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017764",
        "latitude": 37.64583992,
        "longitude": 127.0528235,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3850",
    "name": "홍익지구대",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%8D%EC%9D%B5%EC%A7%80%EA%B5%AC%EB%8C%80,37.5518662,126.9124874",
    "roadReview": "월드컵로와 월드컵로5길 접속부에서 동측 작은 횡단 표시 및 남측 월드컵로 횡단 표시를 대조했다. 북·서측 별도 구간과 지구대·공원 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.717Z",
      "payloadSha256": "68da9ab0fd9cfa251e8b35115afdec2f1c8af0aa8a291122ba1c39689d910e57",
      "quotaUsed": 154,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 513,
        "transmittedAt": 1796557886689
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 83,
        "transmittedAt": 1796557886689
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041784",
        "latitude": 37.55169217,
        "longitude": 126.9125166,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000018870",
        "latitude": 37.55183861,
        "longitude": 126.9126798,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2580",
    "name": "기독회관",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EA%B8%B0%EB%8F%85%ED%9A%8C%EA%B4%80,37.5732926,127.0020232",
    "roadReview": "김상옥로와 남북 접속 도로에서 북·남측 일반 횡단 표시를 대조했다. 대각 횡단 표시와 서측 떨어진 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.727Z",
      "payloadSha256": "127d98e8f256356854fcfc440c7279b66d8aedf5ef98a577b5a360b0cffcd331",
      "quotaUsed": 155,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 95,
        "transmittedAt": 1796557887438
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 95,
        "transmittedAt": 1796557887438
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000029291",
        "latitude": 37.57307818,
        "longitude": 127.0020321,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000030657",
        "latitude": 37.57342836,
        "longitude": 127.0020546,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3194",
    "name": "고덕아르테온301동앞",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EB%8D%95%EC%95%84%EB%A5%B4%ED%85%8C%EC%98%A8301%EB%8F%99%EC%95%9E,37.5537447,127.1722036",
    "roadReview": "상일로와 강명교 접속부에서 동측 교량 진입부 및 남측 상일로 횡단 표시를 대조했다. 하천 통로·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.737Z",
      "payloadSha256": "f3b7c5a64c7cced963219f6df7e2a7ad955da89e78f95a000051eb753259e272",
      "quotaUsed": 156,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 288,
        "transmittedAt": 1796557886602
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 738,
        "transmittedAt": 1796557886602
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038032",
        "latitude": 37.55352634,
        "longitude": 127.1722558,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000037055",
        "latitude": 37.55371126,
        "longitude": 127.172452,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2949",
    "name": "학여울역",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%99%EC%97%AC%EC%9A%B8%EC%97%AD,37.4965127,127.0699454",
    "roadReview": "남부순환로와 영동대로 학여울역 교차부에서 동측 남부순환로 및 남측 영동대로 주 횡단 표시를 대조했다. 교통섬의 작은 연결 표시와 지하철 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.788Z",
      "payloadSha256": "93428c7bd6b19a7525d124bbd4b5f3d0b2eeaec03a0d953b6f4a406e6824895e",
      "quotaUsed": 157,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 419,
        "transmittedAt": 1796557886909
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 79,
        "transmittedAt": 1796557886909
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008076",
        "latitude": 37.49653748,
        "longitude": 127.070209,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000008081",
        "latitude": 37.49626559,
        "longitude": 127.0700078,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "676",
    "name": "장승배기",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%8A%B9%EB%B0%B0%EA%B8%B0,37.5050207,126.9393658",
    "roadReview": "상도로와 장승배기 남북 접속 도로에서 북측 주 횡단 표시 및 동측 상도로 주 횡단 표시를 대조했다. 서측 비스듬한 도로·남측 별도 구간·우회전 교통섬 연결 표시를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.797Z",
      "payloadSha256": "55b98782cec662a47a255808e2b61918cc22a9723c77836ed27e76f3f9a4ecb1",
      "quotaUsed": 158,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 274,
        "transmittedAt": 1796557886657
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 364,
        "transmittedAt": 1796557886657
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006512",
        "latitude": 37.50502922,
        "longitude": 126.9396352,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000039473",
        "latitude": 37.50525775,
        "longitude": 126.9394265,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1793",
    "name": "강동성심병원",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%8F%99%EC%84%B1%EC%8B%AC%EB%B3%91%EC%9B%90,37.5352957,127.1343085",
    "roadReview": "천호대로와 성안로 접속부에서 서측 천호대로 및 남측 성안로 횡단 표시를 대조했다. 북·동측 별도 구간과 지하철 표시를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.808Z",
      "payloadSha256": "9db9ce7822696bc8fb3fdeedc0529a4e1c0500cbc5e925efd1bfb94c2fbfc59f",
      "quotaUsed": 159,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1126,
        "transmittedAt": 1796557886942
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 296,
        "transmittedAt": 1796557886942
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011392",
        "latitude": 37.53503603,
        "longitude": 127.1342418,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000036969",
        "latitude": 37.53530899,
        "longitude": 127.1340923,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3775",
    "name": "영등포유통상가",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%93%B1%ED%8F%AC%EC%9C%A0%ED%86%B5%EC%83%81%EA%B0%80,37.5214251,126.8955817",
    "roadReview": "영등포로와 당산로 접속부에서 서측 영등포로 및 남측 당산로 횡단 표시를 대조했다. 북·동측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.863Z",
      "payloadSha256": "8481c49117caafcd41f88475e320659dc7e8737851be9338915e71b02f09b081",
      "quotaUsed": 160,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 551,
        "transmittedAt": 1796557886893
      },
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 91,
        "transmittedAt": 1796557886893
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012508",
        "latitude": 37.52118019,
        "longitude": 126.895551,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000040318",
        "latitude": 37.52139392,
        "longitude": 126.8953892,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1259",
    "name": "공항빗물펌프장",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%B5%ED%95%AD%EB%B9%97%EB%AC%BC%ED%8E%8C%ED%94%84%EC%9E%A5,37.5564198,126.8163959",
    "roadReview": "방화대로와 동서 접속 도로에서 동측 주 횡단 표시 및 남측 방화대로 횡단 표시를 대조했다. 서측 어긋난 접속 도로·북측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.915Z",
      "payloadSha256": "bcafc6d3b1614086b3de4cfe432d91b512797dd10cf57a179b86bd2bf14a8d15",
      "quotaUsed": 161,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 99,
        "transmittedAt": 1796557887463
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 149,
        "transmittedAt": 1796557887463
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024490",
        "latitude": 37.55640848,
        "longitude": 126.8166337,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000013104",
        "latitude": 37.55625953,
        "longitude": 126.8163541,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1680",
    "name": "자양삼거리",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%90%EC%96%91%EC%82%BC%EA%B1%B0%EB%A6%AC,37.5380546,127.077099",
    "roadReview": "아차산로와 자양번영로 접속부에서 동측 아차산로 및 남측 자양번영로 횡단 표시를 대조했다. 북·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.966Z",
      "payloadSha256": "97fea5e073cbb1d4250d9dd47ddf000acb9d07ba0690756abf235461fe2a4951",
      "quotaUsed": 162,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 615,
        "transmittedAt": 1796557886795
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 155,
        "transmittedAt": 1796557886795
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002355",
        "latitude": 37.53788132,
        "longitude": 127.0771125,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000002354",
        "latitude": 37.53801905,
        "longitude": 127.0773137,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "239",
    "name": "노원롯데백화점",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%EC%9B%90%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90,37.6543054,127.0605998",
    "roadReview": "노해로와 동일로 노원역 교차부에서 북·남측 동일로 횡단 표시를 대조했다. 동·서측 노해로 별도 구간과 지하철 출입 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:30.976Z",
      "payloadSha256": "5c2c5b98ee2fdc5793154bf69444b6211fb73068f0b6a13e0302efc8366bcbca",
      "quotaUsed": 163,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1230,
        "transmittedAt": 1796557886539
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 290,
        "transmittedAt": 1796557886539
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017528",
        "latitude": 37.65451223,
        "longitude": 127.0605447,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017536",
        "latitude": 37.65402245,
        "longitude": 127.0606676,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1059",
    "name": "구의사거리",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AC%EC%9D%98%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5450815,127.085301",
    "roadReview": "광나루로와 자양로 접속부에서 동측 광나루로 및 남측 자양로 횡단 표시를 대조했다. 북측 비스듬한 접속 도로와 서측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:31.028Z",
      "payloadSha256": "f1198bf5cba68e8816064cfa665753071d957d53cecc06d06613b826d6f0eae7",
      "quotaUsed": 164,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 513,
        "transmittedAt": 1796557886598
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1213,
        "transmittedAt": 1796557886598
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011195",
        "latitude": 37.54485549,
        "longitude": 127.0852357,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000010756",
        "latitude": 37.54502277,
        "longitude": 127.085677,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "540",
    "name": "대한교회",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/49",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%ED%95%9C%EA%B5%90%ED%9A%8C,37.5218932,126.8596999",
    "roadReview": "신월로와 은행정로 접속부에서 동측 신월로 및 남측 은행정로 횡단 표시를 대조했다. 북·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T11:51:31.078Z",
      "payloadSha256": "13e2f2b1f12ff14df5871e98eab6eb98e47f7947af4de735beb72bf08aff933e",
      "quotaUsed": 165,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 864,
        "transmittedAt": 1796557887269
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 214,
        "transmittedAt": 1796557887269
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002994",
        "latitude": 37.52186511,
        "longitude": 126.8598544,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000002995",
        "latitude": 37.5217255,
        "longitude": 126.8596924,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3076",
    "name": "송파구청",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%86%A1%ED%8C%8C%EA%B5%AC%EC%B2%AD,37.5154604,127.1067047",
    "roadReview": "올림픽로와 송파구청 앞 남북 접속 도로에서 동측 올림픽로 및 남측 주 횡단 표시를 대조했다. 북측 작은 접속부와 서측 별도 횡단 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.068Z",
      "payloadSha256": "130e1762e9d257952bd85e4942e0cea5a52e6add353c4d2cbbb0d99b8ec445ae",
      "quotaUsed": 166,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 142,
        "transmittedAt": 1796559019792
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 852,
        "transmittedAt": 1796559019792
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003279",
        "latitude": 37.51551053,
        "longitude": 127.1069584,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000022527",
        "latitude": 37.51519847,
        "longitude": 127.1067573,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1744",
    "name": "중계근린공원",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EA%B3%84%EA%B7%BC%EB%A6%B0%EA%B3%B5%EC%9B%90,37.6411226,127.0659296",
    "roadReview": "동일로와 동일로206길 접속부에서 동측 작은 횡단 표시 및 남측 동일로 횡단 표시를 대조했다. 서측 어긋난 접속부와 공원 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.122Z",
      "payloadSha256": "4954c8429ab35fe8ad6e629d0dcca41724568821a564ebc7446170a69e0920b9",
      "quotaUsed": 167,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 766,
        "transmittedAt": 1796559019148
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 136,
        "transmittedAt": 1796559019148
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016997",
        "latitude": 37.64091253,
        "longitude": 127.0659958,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000016996",
        "latitude": 37.64117413,
        "longitude": 127.0661858,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2946",
    "name": "강남세브란스",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%EC%84%B8%EB%B8%8C%EB%9E%80%EC%8A%A4,37.4941996,127.0467436",
    "roadReview": "도곡로와 남북 주 도로 접속부에서 동측 도곡로 및 남측 주 횡단 표시를 대조했다. 북·서측 별도 구간과 공원 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.135Z",
      "payloadSha256": "25ea2993d643a0d1b3d17e3e2333328d4becba4cdc865f36c83da2341bf3ae33",
      "quotaUsed": 168,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 92,
        "transmittedAt": 1796559019574
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 312,
        "transmittedAt": 1796559019574
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009057",
        "latitude": 37.49388974,
        "longitude": 127.0468433,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000009059",
        "latitude": 37.49425767,
        "longitude": 127.0470765,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1797",
    "name": "마들역",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%88%EB%93%A4%EC%97%AD,37.664543,127.0578264",
    "roadReview": "동일로와 한글비석로 마들역 교차부에서 북·남측 동일로 횡단 표시를 대조했다. 동·서측 별도 구간과 지하철 출입 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.145Z",
      "payloadSha256": "d0ed2bb8fe8c7a52d56d06e80d04a41f89f6d497b6745a24db38ecef94a7d19c",
      "quotaUsed": 169,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 973,
        "transmittedAt": 1796559019761
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 693,
        "transmittedAt": 1796559019761
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000023867",
        "latitude": 37.66463215,
        "longitude": 127.0578108,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000018003",
        "latitude": 37.66434944,
        "longitude": 127.0578896,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2201",
    "name": "성수대교남단",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EC%88%98%EB%8C%80%EA%B5%90%EB%82%A8%EB%8B%A8,37.5291757,127.0337776",
    "roadReview": "압구정로와 성수대교 남단 남북 주 도로 교차부에서 북·남측 주 횡단 표시를 대조했다. 동·서측 압구정로 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.196Z",
      "payloadSha256": "e6cd7a5e14e709765ca918d9372e97b4b99c2a259f96fe3b8f43c0c25f9f68b2",
      "quotaUsed": 170,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 125,
        "transmittedAt": 1796559019902
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 125,
        "transmittedAt": 1796559019902
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007583",
        "latitude": 37.52882499,
        "longitude": 127.0337533,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000007581",
        "latitude": 37.5293741,
        "longitude": 127.0338434,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2130",
    "name": "잠실역",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A4%EC%97%AD,37.5132353,127.1000922",
    "roadReview": "올림픽로와 송파대로 잠실역 교차부의 북·남측 주 횡단 구간을 대조했다. 도로 중앙섬·우회전 연결 구간·지하철 통로 표시와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.246Z",
      "payloadSha256": "4d7d839dcd809764d07862e702dd166f90e45ae26116e4055da49c9cc514bd44",
      "quotaUsed": 171,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 763,
        "transmittedAt": 1796559019515
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 173,
        "transmittedAt": 1796559019515
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000028568",
        "latitude": 37.51350642,
        "longitude": 127.1000644,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000031391",
        "latitude": 37.51295062,
        "longitude": 127.1001887,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "458",
    "name": "명보사거리",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%85%EB%B3%B4%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5643692,126.9928597",
    "roadReview": "충무로와 마른내로 명보사거리에서 동측 마른내로 및 남측 충무로 횡단 표시를 대조했다. 북·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.264Z",
      "payloadSha256": "f751e811a5282fbbb0f4745ef5714fb36952768896f21f7df022f037f577206a",
      "quotaUsed": 173,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 465,
        "transmittedAt": 1796559019508
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 465,
        "transmittedAt": 1796559019508
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002464",
        "latitude": 37.56433601,
        "longitude": 126.9930458,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000002475",
        "latitude": 37.56421272,
        "longitude": 126.9929131,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2179",
    "name": "신정이펜하우스3단지",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%A0%95%EC%9D%B4%ED%8E%9C%ED%95%98%EC%9A%B0%EC%8A%A43%EB%8B%A8%EC%A7%80,37.5138982,126.828698",
    "roadReview": "신월로와 신정이펜하우스 접속 도로에서 동측 신월로 및 남측 작은 횡단 표시를 대조했다. 북측 어긋난 접속부·공원 보행로·서측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.275Z",
      "payloadSha256": "f7ffa6012348fc517cdf26780f24edbcecc7d1475a7cf9a79641284f2be4eade",
      "quotaUsed": 174,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559019773
      },
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796559019773
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035774",
        "latitude": 37.51367034,
        "longitude": 126.8287563,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000035761",
        "latitude": 37.51394474,
        "longitude": 126.8289136,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4061",
    "name": "상계8단지",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%848%EB%8B%A8%EC%A7%80,37.6608656,127.0617251",
    "roadReview": "노원로와 상계8단지 남북 접속 도로에서 동·서측 노원로 횡단 표시를 대조했다. 북·남측 작은 별도 구간과 시설 진입부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.324Z",
      "payloadSha256": "9e4cea1b0a4b82f309bff159897b42537c43c634517154e527d5d5673e612f7e",
      "quotaUsed": 175,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 648,
        "transmittedAt": 1796559019105
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 648,
        "transmittedAt": 1796559019105
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018931",
        "latitude": 37.66087043,
        "longitude": 127.0615011,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000018933",
        "latitude": 37.66080601,
        "longitude": 127.0619965,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1066",
    "name": "우리은행중화",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%B0%EB%A6%AC%EC%9D%80%ED%96%89%EC%A4%91%ED%99%94,37.6053721,127.0787309",
    "roadReview": "동일로와 동일로144길 접속부에서 동측 작은 횡단 표시 및 남측 동일로 횡단 표시를 대조했다. 서측 어긋난 접속부와 북측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.374Z",
      "payloadSha256": "9e7f881d58bbf797dc1d469e3b894ecb3328e2a2f69d8c744dfec8a67794ffce",
      "quotaUsed": 176,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 789,
        "transmittedAt": 1796559021300
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 420,
        "transmittedAt": 1796559021300
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015417",
        "latitude": 37.60537352,
        "longitude": 127.0790385,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000016030",
        "latitude": 37.60518409,
        "longitude": 127.0787989,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2094",
    "name": "숙대입구역",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%99%EB%8C%80%EC%9E%85%EA%B5%AC%EC%97%AD,37.5451102,126.9720052",
    "roadReview": "한강대로와 두텁바위로 접속부에서 북·남측 한강대로 주 횡단 표시를 대조했다. 서측 갈월지하차도·동측 작은 횡단 구간·지하철 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.385Z",
      "payloadSha256": "5f33f37aa52bb02a22635eecc42cfa52ed107bc7ce23114e80164a4061108387",
      "quotaUsed": 177,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 578,
        "transmittedAt": 1796559021532
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 18,
        "transmittedAt": 1796559021532
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039366",
        "latitude": 37.5451971,
        "longitude": 126.9719737,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000047224",
        "latitude": 37.54483967,
        "longitude": 126.9720658,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3751",
    "name": "영등포시장",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%93%B1%ED%8F%AC%EC%8B%9C%EC%9E%A5,37.5199822,126.9048439",
    "roadReview": "영등포로와 영중로 접속부에서 서측 영등포로 및 남측 영중로 주 횡단 표시를 대조했다. 남측 교통섬의 우회전 연결 구간과 북·동측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.452Z",
      "payloadSha256": "5e84f6f2bdaeacd287113a1a76cc74baba701fa10610daabf2708a95f9af8086",
      "quotaUsed": 178,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 404,
        "transmittedAt": 1796559019949
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 794,
        "transmittedAt": 1796559019949
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012621",
        "latitude": 37.5197718,
        "longitude": 126.9049215,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000012613",
        "latitude": 37.52000115,
        "longitude": 126.9046255,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3032",
    "name": "영동5교",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%8F%995%EA%B5%90,37.4891406,127.0660514",
    "roadReview": "영동5교 남단과 개포로 접속부에서 동측 개포로 및 남측 주 횡단 표시를 대조했다. 하천 보행로·교통섬·지하철 출입 통로와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.512Z",
      "payloadSha256": "01bec167837d5b6a08cfc9ba5f6a750261a204f48fc47a8ca59f44ac1a4bc424",
      "quotaUsed": 179,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 266,
        "transmittedAt": 1796559021457
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 956,
        "transmittedAt": 1796559021457
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019647",
        "latitude": 37.48912178,
        "longitude": 127.0664077,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000019646",
        "latitude": 37.48887176,
        "longitude": 127.0661507,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1411",
    "name": "발산역",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%9C%EC%82%B0%EC%97%AD,37.5585656,126.8382311",
    "roadReview": "공항대로와 강서로 발산역 교차부에서 서측 공항대로 및 남측 강서로 주 횡단 표시를 대조했다. 작은 우회전 연결 구간·지하철 통로·북동측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.528Z",
      "payloadSha256": "f6153f0f1321cf5d233deb87aecccaafb0f051531ac551a36ca8337e3b59669a",
      "quotaUsed": 180,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 993,
        "transmittedAt": 1796559021335
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 233,
        "transmittedAt": 1796559021335
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012143",
        "latitude": 37.55860746,
        "longitude": 126.838052,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000012148",
        "latitude": 37.5583267,
        "longitude": 126.838179,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2875",
    "name": "명동성당",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%85%EB%8F%99%EC%84%B1%EB%8B%B9,37.5645462,126.9876948",
    "roadReview": "삼일대로와 마른내로 접속부에서 동측 마른내로 및 서측 작은 횡단 표시를 대조했다. 남측 주 도로의 굽은 구간과 북측 별도 횡단 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.585Z",
      "payloadSha256": "624d2a317df03cfd4f018b4e910bca2021811d45fa502bc38bf34401457d97f4",
      "quotaUsed": 181,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 33,
        "transmittedAt": 1796559022038
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 33,
        "transmittedAt": 1796559022038
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002453",
        "latitude": 37.56454514,
        "longitude": 126.9880126,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000002444",
        "latitude": 37.56460482,
        "longitude": 126.9874456,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2148",
    "name": "신정3동우체국",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%A0%953%EB%8F%99%EC%9A%B0%EC%B2%B4%EA%B5%AD,37.5128637,126.8535417",
    "roadReview": "신정로와 신정로2길 접속부에서 동측 신정로 및 남측 작은 횡단 표시를 대조했다. 북·서측 별도 구간과 단지 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.602Z",
      "payloadSha256": "7f26f7d217eb9a3348c077c40666bbcbb62a0c967197dde11cab7bc75aea43ae",
      "quotaUsed": 182,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021894
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021894
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005717",
        "latitude": 37.51265199,
        "longitude": 126.8536212,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000015704",
        "latitude": 37.51287508,
        "longitude": 126.853729,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4079",
    "name": "원광초교",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%90%EA%B4%91%EC%B4%88%EA%B5%90,37.6546832,127.074232",
    "roadReview": "덕릉로와 덕릉로76길 접속부에서 북측 덕릉로 및 동측 작은 횡단 표시를 대조했다. 서측 어긋난 도로·남측 별도 구간·학교 내부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.661Z",
      "payloadSha256": "8e7ddbbb6c84b89748f0c9738dc0118c152101761bd92a99d07021ea55c71d26",
      "quotaUsed": 183,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 860,
        "transmittedAt": 1796559021191
      },
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 290,
        "transmittedAt": 1796559021191
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000020730",
        "latitude": 37.65485066,
        "longitude": 127.0742952,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000020732",
        "latitude": 37.65462968,
        "longitude": 127.0744764,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3009",
    "name": "도성초교사거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EC%84%B1%EC%B4%88%EA%B5%90%EC%82%AC%EA%B1%B0%EB%A6%AC,37.500556,127.0508639",
    "roadReview": "선릉로와 역삼로 도성초교사거리에서 동측 역삼로 및 남측 선릉로 횡단 표시를 대조했다. 북·서측 별도 구간과 학교 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.673Z",
      "payloadSha256": "8572c937b932e046afbbdcdbb72ca50c41593c9eba87524a36b75e526b085755",
      "quotaUsed": 184,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 474,
        "transmittedAt": 1796559020199
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 104,
        "transmittedAt": 1796559020199
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008804",
        "latitude": 37.50058869,
        "longitude": 127.0511269,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000008805",
        "latitude": 37.50031285,
        "longitude": 127.0509558,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1671",
    "name": "화양시장",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%94%EC%96%91%EC%8B%9C%EC%9E%A5,37.548019,127.0704906",
    "roadReview": "광나루로와 남북 접속 도로 화양시장 앞에서 북측 작은 횡단 표시 및 동측 광나루로 횡단 표시를 대조했다. 남·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:24.725Z",
      "payloadSha256": "6eb3befb717dee9a86029dcaf5d3d0be3984709d0b60300af3effb042e035bcc",
      "quotaUsed": 185,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021596
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021596
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035479",
        "latitude": 37.54798147,
        "longitude": 127.0706435,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000010623",
        "latitude": 37.54814786,
        "longitude": 127.0705282,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1709",
    "name": "상계교",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%84%EA%B5%90,37.6617107,127.0524475",
    "roadReview": "상계교와 동부간선도로 접속부에서 북·남측 지상 주 횡단 구간을 대조했다. 고속화 도로·램프·하천 보행로 표시와 동측 별도 횡단 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:25.850Z",
      "payloadSha256": "3252df95c3ebe1b30dc9c711349d0c8e30f2824a13bd81db5951592e2bca5faf",
      "quotaUsed": 186,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 564,
        "transmittedAt": 1796559020688
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 564,
        "transmittedAt": 1796559020688
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018476",
        "latitude": 37.66152113,
        "longitude": 127.0525217,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000018475",
        "latitude": 37.66185344,
        "longitude": 127.0524501,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3211",
    "name": "차병원",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%B0%A8%EB%B3%91%EC%9B%90,37.5073293,127.0338894",
    "roadReview": "봉은사로와 논현로 차병원 교차부에서 동측 봉은사로 및 남측 논현로 횡단 표시를 대조했다. 북·서측 별도 구간과 지하철 출입 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:25.900Z",
      "payloadSha256": "5657d109445e26fdf6f9a6a58c2c3f2215b293747c28afbcf3a8c0bcc6ccccff",
      "quotaUsed": 187,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 411,
        "transmittedAt": 1796559021507
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 21,
        "transmittedAt": 1796559021507
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008000",
        "latitude": 37.50733711,
        "longitude": 127.0341537,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000037568",
        "latitude": 37.50707294,
        "longitude": 127.0339925,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4024",
    "name": "궁전가든",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B6%81%EC%A0%84%EA%B0%80%EB%93%A0,37.5026091,127.0114913",
    "roadReview": "남북 주 도로와 고무래로 접속부에서 북측 주 횡단 표시 및 서측 고무래로 작은 횡단 표시를 대조했다. 동측 어긋난 접속부와 남측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:25.952Z",
      "payloadSha256": "18b4088a4b2e08c5dae00201da1f8ebb300af87b6ad2b80e38f147bba0347626",
      "quotaUsed": 188,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021114
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021114
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007021",
        "latitude": 37.50281175,
        "longitude": 127.0114091,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000019018",
        "latitude": 37.50260176,
        "longitude": 127.011307,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3011",
    "name": "진선여고",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%A7%84%EC%84%A0%EC%97%AC%EA%B3%A0,37.5029642,127.0497345",
    "roadReview": "선릉로와 진선여고 앞 동서 접속 도로에서 동측 작은 횡단 표시 및 남측 선릉로 횡단 표시를 대조했다. 서측 어긋난 접속부와 학교 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.003Z",
      "payloadSha256": "bf1f4fe43838f31798877e9bba22d2a70f5e5a5cc3eaa9a06c9768ae8c02878e",
      "quotaUsed": 189,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021381
      },
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021381
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019614",
        "latitude": 37.50276491,
        "longitude": 127.0498157,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000008643",
        "latitude": 37.50295094,
        "longitude": 127.0498974,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3022",
    "name": "은마아파트입구",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%EB%A7%88%EC%95%84%ED%8C%8C%ED%8A%B8%EC%9E%85%EA%B5%AC,37.498875,127.0609312",
    "roadReview": "도곡로와 삼성로 은마아파트입구 교차부에서 동측 도곡로 및 남측 삼성로 횡단 표시를 대조했다. 북·서측 별도 구간과 단지 출입부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.013Z",
      "payloadSha256": "5d7f63e6be866d0d201de2ba2989e0f323ffa63374201c2d0cca4434d076886c",
      "quotaUsed": 190,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 820,
        "transmittedAt": 1796559021516
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 150,
        "transmittedAt": 1796559021516
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036862",
        "latitude": 37.49866016,
        "longitude": 127.0610191,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000008797",
        "latitude": 37.49891501,
        "longitude": 127.0611593,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "938",
    "name": "오장동사거리",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%A4%EC%9E%A5%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5646379,127.0024376",
    "roadReview": "마른내로와 남북 주 도로 오장동사거리에서 서측 마른내로 및 남측 주 횡단 표시를 대조했다. 북·동측 별도 구간과 지하철 표시를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.061Z",
      "payloadSha256": "e5c91c3d17b0655abd5cd294c746014c3f2d9f6f08bf01b0cdc2490cb547de97",
      "quotaUsed": 191,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 317,
        "transmittedAt": 1796559022036
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 577,
        "transmittedAt": 1796559022036
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002460",
        "latitude": 37.56443417,
        "longitude": 127.0024921,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000002452",
        "latitude": 37.56456624,
        "longitude": 127.0021607,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3019",
    "name": "도곡1동주민센타",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EA%B3%A11%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%83%80,37.4923958,127.0408962",
    "roadReview": "도곡로와 논현로 도곡1동주민센터 교차부에서 동측 도곡로 및 남측 논현로 횡단 표시를 대조했다. 북·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.111Z",
      "payloadSha256": "6bc37da8df6e4ea86b44dcbaef61d8997f37a6e5dc1469af67f05fb9d599a3ee",
      "quotaUsed": 192,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 704,
        "transmittedAt": 1796559021210
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 54,
        "transmittedAt": 1796559021210
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035191",
        "latitude": 37.49216278,
        "longitude": 127.0409925,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000019257",
        "latitude": 37.49242445,
        "longitude": 127.0411472,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "459",
    "name": "경원한의원",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EC%9B%90%ED%95%9C%EC%9D%98%EC%9B%90,37.6186797,127.0785538",
    "roadReview": "화랑로와 남북 접속 도로에서 북측 작은 횡단 표시 및 동측 화랑로 횡단 표시를 대조했다. 남측 교량 접속부·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.164Z",
      "payloadSha256": "405c8c8bbd591a7a691a3d37b4920b7ab58c94f2ef29979f097e5e2dd3f04c3c",
      "quotaUsed": 193,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1144,
        "transmittedAt": 1796559021505
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 94,
        "transmittedAt": 1796559021505
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017336",
        "latitude": 37.6186928,
        "longitude": 127.0787301,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000017335",
        "latitude": 37.61880238,
        "longitude": 127.0785029,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1424",
    "name": "교보타워사거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%90%EB%B3%B4%ED%83%80%EC%9B%8C%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5045213,127.0244864",
    "roadReview": "사평대로와 강남대로 신논현역 교차부에서 동측 사평대로 및 남측 강남대로 횡단 표시를 대조했다. 북·서측 별도 구간과 지하철 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.215Z",
      "payloadSha256": "1026caebf0b54995589d8b38ff9145e7a04bfd8062d9f0b70aab38d081e6d71b",
      "quotaUsed": 194,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 63,
        "transmittedAt": 1796559021645
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 323,
        "transmittedAt": 1796559021645
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015450",
        "latitude": 37.50455092,
        "longitude": 127.0248781,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000037667",
        "latitude": 37.50423355,
        "longitude": 127.0246065,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1674",
    "name": "구의시장",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AC%EC%9D%98%EC%8B%9C%EC%9E%A5,37.5446658,127.0906412",
    "roadReview": "광나루로와 구의시장 남북 접속 도로에서 동측 광나루로 및 남측 작은 횡단 표시를 대조했다. 북측 비스듬한 도로·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.265Z",
      "payloadSha256": "83d1abc6345eb4a05f48910a894e0f3026f6a509401810fb5bbb6d87c4502a94",
      "quotaUsed": 195,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 71,
        "transmittedAt": 1796559021909
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 431,
        "transmittedAt": 1796559021909
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047767",
        "latitude": 37.54459347,
        "longitude": 127.0909153,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000036864",
        "latitude": 37.54449098,
        "longitude": 127.0906526,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1073",
    "name": "서울과학기술대입구",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EA%B3%BC%ED%95%99%EA%B8%B0%EC%88%A0%EB%8C%80%EC%9E%85%EA%B5%AC,37.6289119,127.0713419",
    "roadReview": "동일로와 동일로198길 접속부에서 북측 동일로 및 동측 작은 횡단 표시를 대조했다. 서측 어긋난 도로와 남측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.315Z",
      "payloadSha256": "e0b4ead174b35470d19bae74da7d9ca40041e13a7e41f250c7e9fe4042a4055d",
      "quotaUsed": 196,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796559023460
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559023460
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003096",
        "latitude": 37.62906764,
        "longitude": 127.0712756,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000016999",
        "latitude": 37.62892372,
        "longitude": 127.0716301,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2779",
    "name": "강일4.5.7단지",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%9D%BC4.5.7%EB%8B%A8%EC%A7%80,37.5660045,127.1775912",
    "roadReview": "아리수로와 아리수로99길 접속부에서 동측 아리수로 및 남측 작은 횡단 표시를 대조했다. 북·서측 별도 구간과 단지 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.370Z",
      "payloadSha256": "1690d583f4d4cf0d7ecb6db3dc6c9e5eb42ec1225ea1b974a8655fdff0f2cd10",
      "quotaUsed": 197,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 393,
        "transmittedAt": 1796559021281
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 733,
        "transmittedAt": 1796559021281
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022867",
        "latitude": 37.56603626,
        "longitude": 127.1778393,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000031966",
        "latitude": 37.56578357,
        "longitude": 127.1776866,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2968",
    "name": "우성아파트앞사거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%B0%EC%84%B1%EC%95%84%ED%8C%8C%ED%8A%B8%EC%95%9E%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4930481,127.0299687",
    "roadReview": "강남대로와 사임당로 접속부에서 동측 주 도로 및 남측 강남대로 횡단 표시를 대조했다. 북·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.380Z",
      "payloadSha256": "cbda61cab587253a59c82662fe4ca0d3e9e46a750b2ca5c5219ac6911d0dc6fa",
      "quotaUsed": 198,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 233,
        "transmittedAt": 1796559022070
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 303,
        "transmittedAt": 1796559022070
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034359",
        "latitude": 37.49278808,
        "longitude": 127.030081,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000007477",
        "latitude": 37.49307458,
        "longitude": 127.0303029,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2610",
    "name": "경문고교",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EB%AC%B8%EA%B3%A0%EA%B5%90,37.4908946,126.9826324",
    "roadReview": "동작대로와 동광로 접속부에서 북측 동작대로 주 횡단 표시 및 동측 동광로 작은 횡단 표시를 대조했다. 북서측 교통섬·남측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.391Z",
      "payloadSha256": "a6ef14183be906e19802154863adbbd8bf5e903fffdeddbd1ef2ac807b81cd16",
      "quotaUsed": 199,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559023462
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559023462
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004060",
        "latitude": 37.49085385,
        "longitude": 126.9829056,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000031450",
        "latitude": 37.49116946,
        "longitude": 126.9827527,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "96",
    "name": "일원역",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%BC%EC%9B%90%EC%97%AD,37.4832492,127.0838181",
    "roadReview": "광평로와 일원로 일원역 교차부에서 북·남측 일원로 일반 횡단 표시를 대조했다. 대각 횡단 표시와 지하철 통로·동서측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.441Z",
      "payloadSha256": "5dad5303058e78cca906c766c64aef7b1252d19c9d154b306a2e99d32b4e6ce4",
      "quotaUsed": 200,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021186
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796559021186
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009112",
        "latitude": 37.48338311,
        "longitude": 127.0838455,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000009114",
        "latitude": 37.48308075,
        "longitude": 127.0838929,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "883",
    "name": "묵2동",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EB%AC%B52%EB%8F%99,37.6082348,127.0782138",
    "roadReview": "동일로와 동일로151길·동측 접속 골목에서 동·서측 작은 횡단 표시를 대조했다. 북측 동일로 주 횡단 표시와 분리했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.498Z",
      "payloadSha256": "b6d83a12c5317196a47d395b08c9f061c2a04ed03e95017e79f0c0b015563e09",
      "quotaUsed": 201,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 195,
        "transmittedAt": 1796559021630
      },
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 195,
        "transmittedAt": 1796559021630
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016068",
        "latitude": 37.60818398,
        "longitude": 127.0783953,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000016086",
        "latitude": 37.60818943,
        "longitude": 127.0779919,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "698",
    "name": "가락시장입구",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%80%EB%9D%BD%EC%8B%9C%EC%9E%A5%EC%9E%85%EA%B5%AC,37.4958296,127.108988",
    "roadReview": "가락시장 북문과 동서 주 도로 접속부에서 북측 작은 횡단 표시 및 남측 시장 출입 도로 횡단 표시를 대조했다. 주 도로의 분리 차도·별도 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.549Z",
      "payloadSha256": "93ff265c034aa86f72a79f888f016704b3766a665a2f44b038af1aa2be9f7df0",
      "quotaUsed": 202,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 414,
        "transmittedAt": 1796559021155
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 304,
        "transmittedAt": 1796559021155
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047581",
        "latitude": 37.4960392,
        "longitude": 127.1089857,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000015531",
        "latitude": 37.49551523,
        "longitude": 127.1091286,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1607",
    "name": "당곡사거리",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%B9%EA%B3%A1%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4893893,126.927906",
    "roadReview": "봉천로와 남북 주 도로 당곡사거리에서 북측 주 횡단 표시 및 동측 봉천로 횡단 표시를 대조했다. 남·서측 별도 구간과 지하철 표시를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.601Z",
      "payloadSha256": "71ca3835b9ad49a464ada87f02126f2d114bd7d193d9a0d60a2005fb9f6a03db",
      "quotaUsed": 203,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1220,
        "transmittedAt": 1796559023929
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 440,
        "transmittedAt": 1796559023929
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000029621",
        "latitude": 37.48966383,
        "longitude": 126.927782,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000004153",
        "latitude": 37.48929878,
        "longitude": 126.9282242,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3872",
    "name": "갤러리아압구정",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%A4%EB%9F%AC%EB%A6%AC%EC%95%84%EC%95%95%EA%B5%AC%EC%A0%95,37.5278509,127.0407123",
    "roadReview": "압구정로와 선릉로 갤러리아 앞 교차부에서 북·남측 선릉로 횡단 표시를 대조했다. 동·서측 압구정로 별도 구간과 지하철 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.653Z",
      "payloadSha256": "2d6ceee8784d265f01b4f1a31dab8e53be6c20a13b0d97eee795862de187060d",
      "quotaUsed": 204,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1073,
        "transmittedAt": 1796559023668
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1073,
        "transmittedAt": 1796559023668
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039336",
        "latitude": 37.52802106,
        "longitude": 127.0407896,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000039338",
        "latitude": 37.52750017,
        "longitude": 127.0406173,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1300",
    "name": "신트리공원앞",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%ED%8A%B8%EB%A6%AC%EA%B3%B5%EC%9B%90%EC%95%9E,37.5136696,126.8558703",
    "roadReview": "목동동로와 신정로 신트리공원 접속부에서 동측 신정로 및 남측 목동동로 횡단 표시를 대조했다. 북·서측 별도 구간과 공원 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:26.703Z",
      "payloadSha256": "bc45dd8a75a1d6aa2893336839ce16d35e45205b64331d316384bd5075fa91b7",
      "quotaUsed": 205,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 301,
        "transmittedAt": 1796559023463
      },
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 11,
        "transmittedAt": 1796559023463
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012844",
        "latitude": 37.51370445,
        "longitude": 126.8561091,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000012845",
        "latitude": 37.51340415,
        "longitude": 126.8559916,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3849",
    "name": "성산초교앞",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EC%82%B0%EC%B4%88%EA%B5%90%EC%95%9E,37.5542351,126.9116469",
    "roadReview": "월드컵로와 동교로 성산초교 앞에서 북측 월드컵로 및 동측 동교로 횡단 표시를 대조했다. 서측 어긋난 접속부·남측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:27.839Z",
      "payloadSha256": "5806bdc9c58a9a468f4ec9408df701d93a1f712e38df5535436478357dbb6827",
      "quotaUsed": 206,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 768,
        "transmittedAt": 1796559024064
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 78,
        "transmittedAt": 1796559024064
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001149",
        "latitude": 37.55427498,
        "longitude": 126.911926,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000001148",
        "latitude": 37.55440529,
        "longitude": 126.9115669,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "521",
    "name": "이마트창동점",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%B4%EB%A7%88%ED%8A%B8%EC%B0%BD%EB%8F%99%EC%A0%90,37.6513302,127.046673",
    "roadReview": "노해로와 노해로65길·남측 접속 도로에서 북·남측 작은 횡단 표시를 대조했다. 창동지하차도·서측 주 도로 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:27.891Z",
      "payloadSha256": "5db97d5f13741b392c958ab588840fa6ea5ee728f939ed0bd194c88d6e962580",
      "quotaUsed": 207,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 363,
        "transmittedAt": 1796559023562
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 363,
        "transmittedAt": 1796559023562
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017916",
        "latitude": 37.65150769,
        "longitude": 127.0465882,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017763",
        "latitude": 37.65106603,
        "longitude": 127.0467258,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2391",
    "name": "홍파초교",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%8D%ED%8C%8C%EC%B4%88%EA%B5%90,37.5865952,127.0383755",
    "roadReview": "제기로와 홍파초교 앞 남북 접속 도로에서 동측 제기로 및 남측 작은 횡단 표시를 대조했다. 북·서측 별도 구간과 학교 내부 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:27.941Z",
      "payloadSha256": "4e217d00cf79b9afa42374920d821b27458776520b9689a750c9c292fdbc3d40",
      "quotaUsed": 208,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559023091
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559023091
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014777",
        "latitude": 37.58653618,
        "longitude": 127.0386804,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000014785",
        "latitude": 37.5863713,
        "longitude": 127.0384828,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3314",
    "name": "강남구청역",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%EA%B5%AC%EC%B2%AD%EC%97%AD,37.5172169,127.0412908",
    "roadReview": "학동로와 선릉로 강남구청역 교차부에서 북측 선릉로 및 동측 학동로 횡단 표시를 대조했다. 남·서측 별도 구간과 지하철 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:27.952Z",
      "payloadSha256": "732b299c37a80bd6bffb5b0d81e60a435e0f794250e03b0058d4da9757eaaaf1",
      "quotaUsed": 209,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 120,
        "transmittedAt": 1796559023216
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 550,
        "transmittedAt": 1796559023216
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008047",
        "latitude": 37.51720495,
        "longitude": 127.041503,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000039658",
        "latitude": 37.51736337,
        "longitude": 127.0412196,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3974",
    "name": "서초3동사거리",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%883%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.484083,127.0114394",
    "roadReview": "효령로와 서초3동 남북 주 도로 접속부에서 동측 효령로 및 남측 주 횡단 표시를 대조했다. 북·서측 별도 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:27.962Z",
      "payloadSha256": "2ecfe5da003e66dc84e4ecf3796e2f687eb667f719afa342ee4a7d837f7ab1cf",
      "quotaUsed": 210,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796559023670
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796559023670
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035529",
        "latitude": 37.48406024,
        "longitude": 127.0117087,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000003940",
        "latitude": 37.4837789,
        "longitude": 127.0115878,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1077",
    "name": "중계역",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EA%B3%84%EC%97%AD,37.6455616,127.0638932",
    "roadReview": "동일로와 덕릉로 중계역 교차부에서 동측 덕릉로 및 남측 동일로 횡단 표시를 대조했다. 북·서측 별도 구간과 지하철 통로·공원 내부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:28.011Z",
      "payloadSha256": "4d211acc234dbabf52e8498a7519d88f5d2ee87b625930d087c2868c961d8cf0",
      "quotaUsed": 211,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 697,
        "transmittedAt": 1796559023078
      },
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 307,
        "transmittedAt": 1796559023078
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017503",
        "latitude": 37.64528956,
        "longitude": 127.0640278,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000056072",
        "latitude": 37.64560207,
        "longitude": 127.0642084,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3002",
    "name": "삼성중앙역",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%EC%A4%91%EC%95%99%EC%97%AD,37.5130439,127.0533321",
    "roadReview": "봉은사로와 삼성로 삼성중앙역 교차부에서 동측 봉은사로 및 남측 삼성로 횡단 표시를 대조했다. 북·서측 별도 구간과 지하철 출입 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:28.021Z",
      "payloadSha256": "f77df4759a9dd00007fb0f34c9705f3b59e43f361f6df8622a462bc0a7e41993",
      "quotaUsed": 212,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 256,
        "transmittedAt": 1796559023769
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 646,
        "transmittedAt": 1796559023769
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008627",
        "latitude": 37.51276018,
        "longitude": 127.0534727,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000038727",
        "latitude": 37.51304104,
        "longitude": 127.0535869,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "902",
    "name": "중랑구청사거리",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EB%9E%91%EA%B5%AC%EC%B2%AD%EC%82%AC%EA%B1%B0%EB%A6%AC,37.6068846,127.0952588",
    "roadReview": "봉화산로와 신내로 중랑구청 교차부에서 동측 봉화산로 및 남측 신내로 횡단 표시를 대조했다. 북측 별도 구간·서측 어긋난 접속부·도로 중앙부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:28.032Z",
      "payloadSha256": "cb990f3f0b3e9e4054554ec151c4121b413964af52132d882478b670b88c1a1f",
      "quotaUsed": 213,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 258,
        "transmittedAt": 1796559023407
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 998,
        "transmittedAt": 1796559023407
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016671",
        "latitude": 37.60695147,
        "longitude": 127.0954732,
        "signalDirection": "st"
      },
      {
        "facilityId": "06-0000016673",
        "latitude": 37.60668514,
        "longitude": 127.0953075,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2317",
    "name": "용두동사거리",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/51",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%A9%EB%91%90%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5777652,127.0304887",
    "roadReview": "왕산로와 고산자로 용두동 교차부에서 서측 왕산로 및 남측 고산자로 주 횡단 표시를 대조했다. 교통섬의 작은 연결 구간과 북·동측 별도 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T12:10:28.083Z",
      "payloadSha256": "70b98377f9d03bf21226553b1f6cd96e89bb38f8dce19610e70e46dfba1f78cf",
      "quotaUsed": 214,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 763,
        "transmittedAt": 1796559023621
      },
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 233,
        "transmittedAt": 1796559023621
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037160",
        "latitude": 37.57770274,
        "longitude": 127.0302941,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000014965",
        "latitude": 37.57754224,
        "longitude": 127.030472,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2132",
    "name": "석촌호수",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9D%EC%B4%8C%ED%98%B8%EC%88%98,37.5087225,127.1039715",
    "roadReview": "송파대로와 석촌호수로의 비스듬한 정형 교차부에서 네 주 횡단 표시를 대조했다. 북서·남동 방향 송파대로와 북동·남서 방향 석촌호수로의 진입축을 공식 구간에 대조해 nw·se·sw·ne 필드를 확인했으며 지하철 출입 통로와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.216Z",
      "payloadSha256": "1359d470e8a54a261241a869ebb4c9a8fdc3c4c281e488d106f07077bb3682ec",
      "quotaUsed": 1,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 172,
        "transmittedAt": 1796576884993
      },
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 172,
        "transmittedAt": 1796576884993
      },
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 502,
        "transmittedAt": 1796576884993
      },
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 992,
        "transmittedAt": 1796576884993
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002889",
        "latitude": 37.50847326,
        "longitude": 127.1037357,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000008579",
        "latitude": 37.50889369,
        "longitude": 127.104245,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000002841",
        "latitude": 37.50847281,
        "longitude": 127.1041997,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000008578",
        "latitude": 37.50886212,
        "longitude": 127.1038464,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "454",
    "name": "장위사거리",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%9C%84%EC%82%AC%EA%B1%B0%EB%A6%AC,37.6128468,127.0607109",
    "roadReview": "한천로와 화랑로의 비스듬한 교차부에서 북서·남서·남동측 주 횡단 표시를 대조했다. 북동·북서·남서 진입축의 ne·nw·sw 그룹과 대응하며 남측 어긋난 출입부를 별도 시설로 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.228Z",
      "payloadSha256": "4f196d7ffa8ef6450c6c14161d5f49cccec35dda0a1bbf8b8b49ffec3fe54a06",
      "quotaUsed": 2,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 533,
        "transmittedAt": 1796576884296
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 143,
        "transmittedAt": 1796576884296
      },
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 43,
        "transmittedAt": 1796576884296
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015799",
        "latitude": 37.6126585,
        "longitude": 127.0609002,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000015798",
        "latitude": 37.612687,
        "longitude": 127.0604987,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000016403",
        "latitude": 37.61297899,
        "longitude": 127.0605526,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3602",
    "name": "월드컵파크4단지",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EB%93%9C%EC%BB%B5%ED%8C%8C%ED%81%AC4%EB%8B%A8%EC%A7%80,37.5760153,126.8883805",
    "roadReview": "월드컵북로와 상암산로1길의 비스듬한 교차부에서 북동·남서·남동측 주 횡단 표시를 대조했다. 남동·북서·남서 진입축의 se·nw·sw 그룹에 대응하며 단지 내부 통로와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.238Z",
      "payloadSha256": "e80b62f67a6524fe9931e0a7da0f618d55a88b5d67ba14dccbe77a30523f3fc4",
      "quotaUsed": 3,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 167,
        "transmittedAt": 1796576884642
      },
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 17,
        "transmittedAt": 1796576884642
      },
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 367,
        "transmittedAt": 1796576884642
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024974",
        "latitude": 37.57578528,
        "longitude": 126.8881657,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000018854",
        "latitude": 37.57615583,
        "longitude": 126.8885376,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000024947",
        "latitude": 37.57581167,
        "longitude": 126.8885939,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3599",
    "name": "월드컵파크5단지",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EB%93%9C%EC%BB%B5%ED%8C%8C%ED%81%AC5%EB%8B%A8%EC%A7%80,37.5798174,126.8878838",
    "roadReview": "월드컵북로와 월드컵북로54길의 비스듬한 교차부에서 북동·남동·남서측 주 횡단 표시를 대조했다. 남동·남서·북서 진입축의 se·sw·nw 그룹에 대응하며 단지 출입부와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.247Z",
      "payloadSha256": "4ec98cbe7b4fcca5996e2b014a3db191de8900a0173b7c5c7e4f82f0507ba82b",
      "quotaUsed": 4,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 471,
        "transmittedAt": 1796576884431
      },
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 341,
        "transmittedAt": 1796576884431
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 471,
        "transmittedAt": 1796576884431
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024990",
        "latitude": 37.58001326,
        "longitude": 126.8880982,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000024978",
        "latitude": 37.57963182,
        "longitude": 126.8881186,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000024908",
        "latitude": 37.57954587,
        "longitude": 126.8876323,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3641",
    "name": "청기와예식장",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EA%B8%B0%EC%99%80%EC%98%88%EC%8B%9D%EC%9E%A5,37.5575423,126.9187651",
    "roadReview": "월드컵북로와 월드컵북로5길의 비스듬한 교차부에서 북서·남서·남동측 주 횡단 표시를 대조했다. 북동·북서·남서 진입축의 ne·nw·sw 그룹과 대응하며 보도·별도 골목 출입부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.256Z",
      "payloadSha256": "9ee2f38fa01ecf5a2e066f785d760e8c0d7d0ed9b94b6e492f01f25da8ee1fa8",
      "quotaUsed": 5,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 408,
        "transmittedAt": 1796576884775
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 408,
        "transmittedAt": 1796576884775
      },
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 408,
        "transmittedAt": 1796576884775
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001044",
        "latitude": 37.55737872,
        "longitude": 126.9189096,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000001046",
        "latitude": 37.55738972,
        "longitude": 126.9185792,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000001039",
        "latitude": 37.55763593,
        "longitude": 126.9186467,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1537",
    "name": "정동",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%95%EB%8F%99,37.5683276,126.9691612",
    "roadReview": "새문안로·송월길·정동길 접속부에서 북동·남서·남동측 주 횡단 표시를 대조했다. 남동·북서·남서 진입축의 se·nw·sw 그룹과 대응하며 남동측 작은 분리 출입 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.266Z",
      "payloadSha256": "2e174d54f5088c94a8a6f81701604be6ce4ee0acd017d34001ea123abb2cf2e7",
      "quotaUsed": 6,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 883,
        "transmittedAt": 1796576884427
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 883,
        "transmittedAt": 1796576884427
      },
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 353,
        "transmittedAt": 1796576884427
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002153",
        "latitude": 37.56853118,
        "longitude": 126.9695026,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000001687",
        "latitude": 37.56802137,
        "longitude": 126.9688911,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000001686",
        "latitude": 37.5681318,
        "longitude": 126.9694183,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "991",
    "name": "도레이첨단소재",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EB%A0%88%EC%9D%B4%EC%B2%A8%EB%8B%A8%EC%86%8C%EC%9E%AC,37.5703981,126.8376845",
    "roadReview": "양천로와 마곡동로·양천로47길 접속부에서 북서·남서·남동측 주 횡단 표시를 대조했다. 북측 접속로의 nt와 북서·남서 진입축의 nw·sw를 각각 대조했으며 북동측 꺾인 골목·별도 출입부와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.274Z",
      "payloadSha256": "d896347bcb5b03ea507af894820ba3f4616480815b475b5a45a7f7dd6a84092e",
      "quotaUsed": 7,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 454,
        "transmittedAt": 1796576884637
      },
      "nw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 124,
        "transmittedAt": 1796576884637
      },
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 894,
        "transmittedAt": 1796576884637
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013747",
        "latitude": 37.57024781,
        "longitude": 126.8378149,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000049449",
        "latitude": 37.5701947,
        "longitude": 126.8374796,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000049448",
        "latitude": 37.57046587,
        "longitude": 126.8374146,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1089",
    "name": "노해근린공원",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%ED%95%B4%EA%B7%BC%EB%A6%B0%EA%B3%B5%EC%9B%90,37.6491922,127.0695663",
    "roadReview": "중계동 노해근린공원 앞 덕릉로와 북서·남동 도로의 교차부에서 북서·남서·남동측 주 횡단 표시를 대조했다. 북동·북서·남서 진입축의 ne·nw·sw 그룹에 대응하며 공원 통로·곡선 접속부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.284Z",
      "payloadSha256": "2974e28daffc1127baf7c76186fe4e01cb07b65fc56aa24a54296240692e751c",
      "quotaUsed": 8,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 64,
        "transmittedAt": 1796576885003
      },
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 64,
        "transmittedAt": 1796576885003
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 704,
        "transmittedAt": 1796576885003
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017196",
        "latitude": 37.64932464,
        "longitude": 127.0694445,
        "signalDirection": "ne"
      },
      {
        "facilityId": "06-0000017194",
        "latitude": 37.64898348,
        "longitude": 127.0697469,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000017184",
        "latitude": 37.64903833,
        "longitude": 127.0694098,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3595",
    "name": "월드컵파크6단지",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EB%93%9C%EC%BB%B5%ED%8C%8C%ED%81%AC6%EB%8B%A8%EC%A7%80,37.5815441,126.8849495",
    "roadReview": "월드컵북로와 월드컵북로60길의 비스듬한 교차부에서 북동·남동·남서측 주 횡단 표시를 대조했다. 남동·남서·북서 진입축의 se·sw·nw 그룹에 대응하며 학교·단지 출입부와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.293Z",
      "payloadSha256": "407a8bff9beb3fa65df4d87743b8cbee1a35b8560fbfac1cac0b5b955f5d50e6",
      "quotaUsed": 9,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 395,
        "transmittedAt": 1796576884435
      },
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 305,
        "transmittedAt": 1796576884435
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 395,
        "transmittedAt": 1796576884435
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031818",
        "latitude": 37.58173255,
        "longitude": 126.8851853,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000023812",
        "latitude": 37.58132195,
        "longitude": 126.8852354,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000023811",
        "latitude": 37.58126308,
        "longitude": 126.8847087,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3600",
    "name": "디지털미디어시티",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EB%94%94%EC%A7%80%ED%84%B8%EB%AF%B8%EB%94%94%EC%96%B4%EC%8B%9C%ED%8B%B0,37.5782252,126.8905927",
    "roadReview": "월드컵북로와 상암산로 접속부에서 북동·남동·남서측 주 횡단 표시를 대조했다. 북서·남동으로 기울어진 주 도로와 남서 접속로의 nw·se·sw 구간을 확인하고 건물 출입부와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.303Z",
      "payloadSha256": "6dc9478249af5396a2c445288e86d10b9762ec67e445670e4a65b50985ee2a07",
      "quotaUsed": 10,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 533,
        "transmittedAt": 1796576884636
      },
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 283,
        "transmittedAt": 1796576884636
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 533,
        "transmittedAt": 1796576884636
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024970",
        "latitude": 37.57840533,
        "longitude": 126.8908238,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000024965",
        "latitude": 37.57800303,
        "longitude": 126.8908472,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000024969",
        "latitude": 37.57792778,
        "longitude": 126.8903381,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3138",
    "name": "아차산역사거리",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%95%84%EC%B0%A8%EC%82%B0%EC%97%AD%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5500856,127.0908677",
    "roadReview": "천호대로와 자양로 아차산역 교차부에서 북서·북동·남동측 일반 횡단 표시를 대조했다. 북동·남동·남서 진입축의 ne·se·sw 그룹에 대응하며 지하철 통로·어긋난 골목 출입부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.311Z",
      "payloadSha256": "71422234e34857844fd87b37596e19e6a043fd1ccb0be69d9df9b0ab72840e2f",
      "quotaUsed": 11,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 225,
        "transmittedAt": 1796576884209
      },
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 885,
        "transmittedAt": 1796576884209
      },
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 295,
        "transmittedAt": 1796576884209
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012359",
        "latitude": 37.54994754,
        "longitude": 127.0910279,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000047239",
        "latitude": 37.55019418,
        "longitude": 127.0907226,
        "signalDirection": "ne"
      },
      {
        "facilityId": "06-0000037172",
        "latitude": 37.55028109,
        "longitude": 127.0910337,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "3603",
    "name": "월드컵경기장사거리",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EB%93%9C%EC%BB%B5%EA%B2%BD%EA%B8%B0%EC%9E%A5%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5676804,126.8936262",
    "roadReview": "월드컵북로와 월드컵로·지하차도 상부의 비스듬한 교차부에서 북동·남서·남동측 지상 횡단 표시를 대조했다. 남동·북서·남서 진입축의 se·nw·sw 그룹에 대응하며 지하차도 선형·경기장 내부 통로와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.320Z",
      "payloadSha256": "219e88ff3daaefe21251d40dbcb637a39090f8fd4966a33cddbc6787259ea7e8",
      "quotaUsed": 12,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 593,
        "transmittedAt": 1796576884425
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 593,
        "transmittedAt": 1796576884425
      },
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 43,
        "transmittedAt": 1796576884425
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001919",
        "latitude": 37.56782799,
        "longitude": 126.8937608,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000001924",
        "latitude": 37.56741738,
        "longitude": 126.8934077,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000001926",
        "latitude": 37.56745021,
        "longitude": 126.8938198,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3617",
    "name": "상암사거리",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EC%95%94%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5733958,126.898846",
    "roadReview": "월드컵북로와 증산로 상암사거리에서 북동·남서·남동측 지상 주 횡단 표시를 대조했다. 남동·북서·남서 진입축의 se·nw·sw 그룹에 대응하며 교통섬의 짧은 우회 연결 구간을 주 횡단 표시와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.330Z",
      "payloadSha256": "9bd785a1e86b694cad52235964b5061daf5cc4f35ed3e009ead081314c32672b",
      "quotaUsed": 13,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 229,
        "transmittedAt": 1796576884483
      },
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 579,
        "transmittedAt": 1796576884483
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 789,
        "transmittedAt": 1796576884483
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019400",
        "latitude": 37.57323759,
        "longitude": 126.8990367,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000019286",
        "latitude": 37.57346748,
        "longitude": 126.8989685,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000019399",
        "latitude": 37.57322526,
        "longitude": 126.8987056,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3852",
    "name": "합정역",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%A9%EC%A0%95%EC%97%AD,37.5492487,126.9133996",
    "roadReview": "합정역 양화로·월드컵로 접속부에서 서측 양화로 주 횡단 표시와 북서측 월드컵로 횡단 표시를 대조했다. 북측 월드컵로 진입 nt와 북동측 양화로 진입 ne의 오른쪽 구간에 대응하며 동측 독막로·지하철 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.341Z",
      "payloadSha256": "ed0587c9741333f361d7a54cdb0c23d79a3f0486e45d046abc1c596ea220e791",
      "quotaUsed": 14,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796576884432
      },
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796576884432
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041187",
        "latitude": 37.54931798,
        "longitude": 126.9129705,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000001264",
        "latitude": 37.54936167,
        "longitude": 126.9132419,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3823",
    "name": "MBC앞",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/MBC%EC%95%9E,37.524347,126.9285213",
    "roadReview": "국제금융로와 여의나루로 접속부에서 북서·남서측 주 횡단 표시를 대조했다. 북동측 여의나루로 진입 ne와 북서측 국제금융로 진입 nw의 오른쪽 구간에 대응하며 교통섬의 짧은 우회 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.350Z",
      "payloadSha256": "af1b60837233167b5c029965c679d92e7ffc33176a833a21133cb91f12260740",
      "quotaUsed": 15,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 605,
        "transmittedAt": 1796576884445
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 285,
        "transmittedAt": 1796576884445
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004900",
        "latitude": 37.52442893,
        "longitude": 126.9284056,
        "signalDirection": "ne"
      },
      {
        "facilityId": "06-0000004898",
        "latitude": 37.52420865,
        "longitude": 126.9283403,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3644",
    "name": "경성고교입구",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EC%84%B1%EA%B3%A0%EA%B5%90%EC%9E%85%EA%B5%AC,37.5603006,126.9162955",
    "roadReview": "월드컵북로와 성미산로 경성고교입구에서 북서·남서측 주 횡단 표시를 대조했다. 북동측 성미산로 진입 ne와 북서측 월드컵북로 진입 nw에 대응하며 주변 골목과 건물 출입부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.361Z",
      "payloadSha256": "ad8814b10ad794eb32594b5227e5c16614b4b27e9570c64445b81cc353ccee0c",
      "quotaUsed": 16,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 515,
        "transmittedAt": 1796576884765
      },
      "nw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 75,
        "transmittedAt": 1796576884765
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000999",
        "latitude": 37.56041817,
        "longitude": 126.9161506,
        "signalDirection": "ne"
      },
      {
        "facilityId": "06-0000029505",
        "latitude": 37.56013055,
        "longitude": 126.9161079,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3590",
    "name": "월드컵파크7단지",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/55",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EB%93%9C%EC%BB%B5%ED%8C%8C%ED%81%AC7%EB%8B%A8%EC%A7%80,37.5832774,126.8820502",
    "roadReview": "월드컵북로와 가양대로 월드컵파크7단지 교차부에서 남동·남서측 주 횡단 표시를 대조했다. 남서측 가양대로 진입 sw와 북서측 월드컵북로 진입 nw에 대응하며 교통섬의 짧은 우회 횡단 표시와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T17:08:08.411Z",
      "payloadSha256": "32c494f52fad6f315e6d17495176919e972eac3ae9ad036c4522360807f1d4a3",
      "quotaUsed": 17,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 675,
        "transmittedAt": 1796576884651
      },
      "nw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 415,
        "transmittedAt": 1796576884651
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024899",
        "latitude": 37.58311914,
        "longitude": 126.8822134,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000026100",
        "latitude": 37.58313647,
        "longitude": 126.8818718,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "417",
    "name": "수유역",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%9C%A0%EC%97%AD,37.6379827,127.0256118",
    "roadReview": "도봉로와 노해로·오패산로 수유역 교차부에서 남동·남서측 주 횡단 표시를 대조했다. 남서측 도봉로 진입 sw와 북서측 노해로 진입 nw에 대응하며 중앙 버스 정류장·지하철 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.181Z",
      "payloadSha256": "dda78225f472b98465cbf403703d23263cd9f49ab8ebf2ed3f6af4a8e5c1e86e",
      "quotaUsed": 19,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 313,
        "transmittedAt": 1796582079483
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 313,
        "transmittedAt": 1796582079483
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036039",
        "latitude": 37.63783671,
        "longitude": 127.0257549,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000022391",
        "latitude": 37.63780785,
        "longitude": 127.0253925,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "2989",
    "name": "염곡사거리",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%BC%EA%B3%A1%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4657019,127.0429768",
    "roadReview": "강남대로·양재대로 염곡사거리의 북서·남동측 지상 주 횡단 표시를 대조했다. 북동·남서측 강남대로 진입 ne·sw에 대응하며 지하차도·교통섬의 짧은 우회 연결 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.232Z",
      "payloadSha256": "d0c6356764086db3a18a86a8d83e3f35a7e0039463463054cdd4b9c0b4980591",
      "quotaUsed": 20,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 151,
        "transmittedAt": 1796582079437
      },
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 151,
        "transmittedAt": 1796582079437
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000023033",
        "latitude": 37.46578888,
        "longitude": 127.0428347,
        "signalDirection": "ne"
      },
      {
        "facilityId": "06-0000049096",
        "latitude": 37.46542727,
        "longitude": 127.0432426,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3038",
    "name": "국악고교앞",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EC%95%85%EA%B3%A0%EA%B5%90%EC%95%9E,37.4737153,127.0486889",
    "roadReview": "논현로와 논현로10길·11길 국악고교 앞 접속부에서 북서·남동측 주 횡단 표시를 대조했다. 북동·남서측 접속로 진입 ne·sw의 오른쪽 구간에 대응하며 어긋난 주변 골목을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.281Z",
      "payloadSha256": "f892419d471e0b42569ccc927386d530d9617dda15c571af05c6fcba18201e7e",
      "quotaUsed": 21,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 243,
        "transmittedAt": 1796582079017
      },
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 1003,
        "transmittedAt": 1796582079017
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000054877",
        "latitude": 37.47381604,
        "longitude": 127.0485676,
        "signalDirection": "ne"
      },
      {
        "facilityId": "06-0000008312",
        "latitude": 37.4735163,
        "longitude": 127.0488801,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "107",
    "name": "래미안파크팰리스",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EB%9E%98%EB%AF%B8%EC%95%88%ED%8C%8C%ED%81%AC%ED%8C%B0%EB%A6%AC%EC%8A%A4,37.4971179,127.1325641",
    "roadReview": "동남로와 동남로20길 래미안파크팰리스 앞에서 북동·남동측 주 횡단 표시를 대조했다. 남동측 접속로 진입 se와 남서측 동남로 진입 sw에 대응하며 단지 출입 통로와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.331Z",
      "payloadSha256": "d5a3f273e1b7dc878c4abb6d6f41c7e8cba4cbec8d320783f86a5d8638caad8f",
      "quotaUsed": 22,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 1353,
        "transmittedAt": 1796582078823
      },
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 33,
        "transmittedAt": 1796582078823
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003606",
        "latitude": 37.49721221,
        "longitude": 127.1327202,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000039052",
        "latitude": 37.49697587,
        "longitude": 127.1327042,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3820",
    "name": "여의도역",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AC%EC%9D%98%EB%8F%84%EC%97%AD,37.5216713,126.9241884",
    "roadReview": "의사당대로와 여의나루로 여의도역 교차부에서 남서·북동측 주 횡단 표시를 대조했다. 북서·남동측 의사당대로 진입 nw·se의 오른쪽 구간에 대응하며 지하철·GTX 표기와 지상 횡단 표시를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.382Z",
      "payloadSha256": "3282bbbad6ede0d20759135d409f4762c0a5f9bac710d288d0b2dc43a29d5a7f",
      "quotaUsed": 23,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 365,
        "transmittedAt": 1796582079424
      },
      "se": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 275,
        "transmittedAt": 1796582079424
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004697",
        "latitude": 37.52129866,
        "longitude": 126.9237092,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000004944",
        "latitude": 37.52194184,
        "longitude": 126.9246468,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "3837",
    "name": "한양아파트앞",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%96%91%EC%95%84%ED%8C%8C%ED%8A%B8%EC%95%9E,37.5198646,126.932903",
    "roadReview": "여의대방로와 국제금융로 한양아파트 앞에서 북서·남서측 주 횡단 표시를 대조했다. 북동측 여의대방로 진입 ne와 북서측 국제금융로 진입 nw에 대응하며 교통섬의 짧은 우회 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.432Z",
      "payloadSha256": "df64099347ba8b259a70c33554e2a2fdd55bf63ce618e4d8fe6ab0a09cb13432",
      "quotaUsed": 24,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 479,
        "transmittedAt": 1796582079449
      },
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 859,
        "transmittedAt": 1796582079449
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000030733",
        "latitude": 37.51974252,
        "longitude": 126.9327722,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000030734",
        "latitude": 37.51992605,
        "longitude": 126.932798,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3015",
    "name": "영광빌딩",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EA%B4%91%EB%B9%8C%EB%94%A9,37.4758137,127.0465668",
    "roadReview": "논현로와 인근 동서 접속로의 영광빌딩 앞에서 북동·남서측 주 횡단 표시를 대조했다. 남동·북서측 논현로 진입 se·nw에 대응하며 어긋난 작은 골목을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.482Z",
      "payloadSha256": "b8f0437cf3d8c2fa5579a2ac40d87979aaa8c3bb879fd140ffee0abcf9bfcf93",
      "quotaUsed": 25,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 237,
        "transmittedAt": 1796582079234
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 237,
        "transmittedAt": 1796582079234
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034594",
        "latitude": 37.47592266,
        "longitude": 127.046753,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000051770",
        "latitude": 37.47570415,
        "longitude": 127.0464187,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "420",
    "name": "강북구청",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%B6%81%EA%B5%AC%EC%B2%AD,37.6396325,127.027392",
    "roadReview": "도봉로와 한천로 강북구청 교차부에서 북동·남동측 주 횡단 표시를 대조했다. 남동측 한천로 진입 se와 남서측 도봉로 진입 sw에 대응하며 지하철 표기·건물 출입부와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.491Z",
      "payloadSha256": "d369545880d12ec6e22534a54e4f1de6344b401f6aa5af63538af1d5a7e8f559",
      "quotaUsed": 26,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 781,
        "transmittedAt": 1796582079434
      },
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 221,
        "transmittedAt": 1796582079434
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018269",
        "latitude": 37.63971718,
        "longitude": 127.0275213,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000018267",
        "latitude": 37.63944787,
        "longitude": 127.0275622,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "4081",
    "name": "청암고교",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EC%95%94%EA%B3%A0%EA%B5%90,37.6515011,127.0729516",
    "roadReview": "덕릉로와 중계로 청암고교 앞에서 남서·남동측 주 횡단 표시를 대조했다. 북서측 중계로 진입 nw와 남서측 덕릉로 진입 sw에 대응하며 학교 내부 출입부·작은 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.541Z",
      "payloadSha256": "3f535b90997d5147f295b14526563e009515b061d43272445ea83ea2d2b6460a",
      "quotaUsed": 27,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 103,
        "transmittedAt": 1796582079220
      },
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 103,
        "transmittedAt": 1796582079220
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017162",
        "latitude": 37.65134111,
        "longitude": 127.0728063,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000017580",
        "latitude": 37.65133975,
        "longitude": 127.073104,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "755",
    "name": "상도역",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EB%8F%84%EC%97%AD,37.5031754,126.9476941",
    "roadReview": "상도로와 양녕로 상도역 교차부에서 남서·남동측 주 횡단 표시를 대조했다. 북서측 양녕로 진입 nw와 남서측 상도로 진입 sw에 대응하며 동측 교통섬의 짧은 연결 구간·지하철 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.592Z",
      "payloadSha256": "76e4af91d3f7401895b490fb23b6529a68306bd348dcae09e74332704f8e0978",
      "quotaUsed": 28,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 670,
        "transmittedAt": 1796582079322
      },
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 190,
        "transmittedAt": 1796582079322
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006166",
        "latitude": 37.50298994,
        "longitude": 126.947443,
        "signalDirection": "nw"
      },
      {
        "facilityId": "06-0000025075",
        "latitude": 37.50296027,
        "longitude": 126.9478858,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3610",
    "name": "상암초교",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EC%95%94%EC%B4%88%EA%B5%90,37.577168,126.892362",
    "roadReview": "월드컵북로와 매봉산로 상암초교 접속부에서 남동·남서측 주 횡단 표시를 대조했다. 남서측 매봉산로 진입 sw와 북서측 월드컵북로 진입 nw에 대응하며 단지 출입부·작은 통로를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.643Z",
      "payloadSha256": "9acd4894982857387c53b0f2a4040fedc5369335cdf6053b387c1e4a825f334c",
      "quotaUsed": 29,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 277,
        "transmittedAt": 1796582079617
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 507,
        "transmittedAt": 1796582079617
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018866",
        "latitude": 37.57696036,
        "longitude": 126.8926056,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000018867",
        "latitude": 37.57688508,
        "longitude": 126.8921231,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "2229",
    "name": "서교동사거리",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EA%B5%90%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5527275,126.9182087",
    "roadReview": "양화로와 잔다리로 서교동사거리에서 남동·남서측 주 횡단 표시를 대조했다. 남서측 양화로 진입 sw와 북서측 잔다리로 진입 nw에 대응하며 지하철 선형·건물 출입부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.694Z",
      "payloadSha256": "8278869688403d04e56067406c2256050c9b9718e9ef143bc9340bb458076ccd",
      "quotaUsed": 30,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 470,
        "transmittedAt": 1796582079629
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 0,
        "transmittedAt": 1796582079629
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001202",
        "latitude": 37.55248891,
        "longitude": 126.9184075,
        "signalDirection": "sw"
      },
      {
        "facilityId": "06-0000001198",
        "latitude": 37.55254074,
        "longitude": 126.9180253,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3882",
    "name": "대한지적공사",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/57",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%ED%95%9C%EC%A7%80%EC%A0%81%EA%B3%B5%EC%82%AC,37.5193518,126.9264553",
    "roadReview": "여의동로와 국제금융로3길 대한지적공사 앞 교차부에서 북동·남서측 주 횡단 표시를 대조했다. 남동·북서측 여의동로 진입 se·nw에 대응하며 주변 건물 출입부를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:34:42.744Z",
      "payloadSha256": "a5ec92f081f2a48cdce6f6c1d974d318329ebbac637f35583908847f3015ef05",
      "quotaUsed": 31,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 925,
        "transmittedAt": 1796582079038
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 925,
        "transmittedAt": 1796582079038
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004969",
        "latitude": 37.51944559,
        "longitude": 126.9266398,
        "signalDirection": "se"
      },
      {
        "facilityId": "06-0000004970",
        "latitude": 37.51915841,
        "longitude": 126.9261934,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "2104",
    "name": "전자랜드",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%84%EC%9E%90%EB%9E%9C%EB%93%9C,37.5331201,126.9615924",
    "roadReview": "청파로 서측 주 횡단 표시와 전자랜드 교차로 중심을 대조했다. 청파로 북측 진입 차량의 직진 오른쪽 서측 횡단 구간을 nt에 연결한다. 남측 wt 공유 후보와 동측 별도 시설은 이번 선택에 포함하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.222Z",
      "payloadSha256": "89478c28536af9f91736fc76a44b7c5146762af893eb977e295e2ca9927a836f",
      "quotaUsed": 60,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 505,
        "transmittedAt": 1796584613076
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011626",
        "latitude": 37.53311967,
        "longitude": 126.9613365,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "4469",
    "name": "서초해링턴플레이스",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%ED%95%B4%EB%A7%81%ED%84%B4%ED%94%8C%EB%A0%88%EC%9D%B4%EC%8A%A4,37.4854592,127.0182855",
    "roadReview": "효령로와 남측 효령로50길 접속부를 대조했다. 효령로 서측 진입 차량의 직진 오른쪽인 남측 접속로 횡단 표시를 wt에 연결하고 주 도로의 별도 sw 중심 근처 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.234Z",
      "payloadSha256": "54e0199b58a828e344c0f9c0beb23ce77f796d56de7873243cb6c71e470aa0ad",
      "quotaUsed": 61,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 142,
        "transmittedAt": 1796584612621
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005643",
        "latitude": 37.48529136,
        "longitude": 127.0182869,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2960",
    "name": "영동1교",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%8F%991%EA%B5%90,37.4737657,127.0386623",
    "roadReview": "강남대로·마방로와 서측 진출입로20의 네 갈래를 대조했다. 서측 진입 차량의 직진 오른쪽인 강남대로 남측 주 횡단 구간을 wt에 연결하고 서측 nw·동측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.284Z",
      "payloadSha256": "a15a04e2bb0b32011b1c69d3953ea31143929ba213700dddefafc506164bb491",
      "quotaUsed": 62,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 195,
        "transmittedAt": 1796584612729
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007469",
        "latitude": 37.47343795,
        "longitude": 127.0386659,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4986",
    "name": "중앙보훈병원정문",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EC%95%99%EB%B3%B4%ED%9B%88%EB%B3%91%EC%9B%90%EC%A0%95%EB%AC%B8,37.5300286,127.1490868",
    "roadReview": "중앙보훈병원 정문과 진황도로 서측 출입부의 횡단 표시를 대조했다. 진황도로 북측 진입 차량의 직진 오른쪽인 서측 병원 진입 구간을 nt에 연결하고 남측 주 도로 wt 후보는 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.336Z",
      "payloadSha256": "5b40ce662e1a1529baa9b3bea2a52f3c909103d714ec455ce194b79afc00c370",
      "quotaUsed": 63,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 45,
        "transmittedAt": 1796584612853
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034964",
        "latitude": 37.53002718,
        "longitude": 127.1489057,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "479",
    "name": "은평구청입구",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%ED%8F%89%EA%B5%AC%EC%B2%AD%EC%9E%85%EA%B5%AC,37.6014796,126.9271264",
    "roadReview": "은평로·응암로·연서로의 굽은 접속부를 대조했다. 남측 연서로 진입 차량의 직진 오른쪽인 동측 은평로 횡단 표시를 st에 연결한다. 북서측·남측 공유·교통섬 분리 구간은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.388Z",
      "payloadSha256": "0b309e89e29f8385e1f7f80de9c64505a5339d0bdedf1984a825cae93e260283",
      "quotaUsed": 64,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 388,
        "transmittedAt": 1796584613092
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000194",
        "latitude": 37.60148113,
        "longitude": 126.9273148,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "29",
    "name": "청담공원앞",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EB%8B%B4%EA%B3%B5%EC%9B%90%EC%95%9E,37.5188225,127.0502181",
    "roadReview": "영동대로와 학동로의 도로축·실제 진입 방향을 대조했다. 영동대로 남측 진입 차량의 직진 오른쪽인 동측 학동로 횡단 구간을 st에 연결하고 다른 방향의 경계 후보는 포함하지 않았다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.399Z",
      "payloadSha256": "f841d083d05eaf16807d9b28cb7183752a07c5c578a82e1cefec5e05a2f1c83a",
      "quotaUsed": 65,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 111,
        "transmittedAt": 1796584612862
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008934",
        "latitude": 37.51882612,
        "longitude": 127.0505016,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4623",
    "name": "마천터널",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%88%EC%B2%9C%ED%84%B0%EB%84%90,37.5039902,127.150504",
    "roadReview": "마천터널 교차로의 강일IC 쪽 서측 도로와 구마로 남서측 횡단 표시를 대조했다. 서측 진입 차량의 직진 오른쪽인 구마로 주 횡단 구간을 wt에 연결하고 교통섬 우회 구간과 북측·동측 경고 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.450Z",
      "payloadSha256": "92d89969cbf46c28746c11b4a666f201e7af1266e1ecba852b81c4ca52722ee8",
      "quotaUsed": 66,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 72,
        "transmittedAt": 1796584613247
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000051250",
        "latitude": 37.50375216,
        "longitude": 127.1505091,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2961",
    "name": "대모산입구역",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%AA%A8%EC%82%B0%EC%9E%85%EA%B5%AC%EC%97%AD,37.491418,127.0727197",
    "roadReview": "대모산입구역의 영동대로와 개포로 도로축을 대조했다. 영동대로 남측 진입 차량의 직진 오른쪽인 동측 개포로 횡단 표시를 st에 연결하고 교통섬 우회 통로와 경계·중심 근처 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.501Z",
      "payloadSha256": "de869b37f847012562a90475957d0b83ef2a5ea14a39d1640d2848d2799e8795",
      "quotaUsed": 67,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 96,
        "transmittedAt": 1796584613213
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019633",
        "latitude": 37.49141314,
        "longitude": 127.0730037,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2951",
    "name": "대치역",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%B9%98%EC%97%AD,37.4945283,127.0632415",
    "roadReview": "대치역의 삼성로와 남부순환로 도로축을 대조했다. 삼성로 남측 진입 차량의 직진 오른쪽인 동측 남부순환로 주 횡단 표시를 st에 연결하고 다른 방향의 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.511Z",
      "payloadSha256": "350bff295b7bfef7516044291b597c482162c11304aed329cbcef64d71c9f8a8",
      "quotaUsed": 68,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 891,
        "transmittedAt": 1796584613366
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000032257",
        "latitude": 37.4945241,
        "longitude": 127.0634619,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "22269",
    "name": "유통상가정문(연등)",
    "district": "금천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%9C%A0%ED%86%B5%EC%83%81%EA%B0%80%EC%A0%95%EB%AC%B8(%EC%97%B0%EB%93%B1),37.4426047,126.9036351",
    "roadReview": "시흥대로 유통상가정문 서측 출입부와 횡단 표시를 대조했다. 시흥대로 북측 진입 차량의 직진 오른쪽인 서측 출입부 횡단 구간을 nt에 연결하고 남측 주 도로 횡단 구간은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.562Z",
      "payloadSha256": "369d3224dfdc6ec2ebe7d9a96331cc4fafa2dd8e0ef23d3b07e07d2dba7df091",
      "quotaUsed": 69,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 728,
        "transmittedAt": 1796584613362
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004603",
        "latitude": 37.44261071,
        "longitude": 126.9033558,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3667",
    "name": "신촌기차역입구",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%B4%8C%EA%B8%B0%EC%B0%A8%EC%97%AD%EC%9E%85%EA%B5%AC,37.5566192,126.9428851",
    "roadReview": "신촌로와 남측 좁은 접속부의 횡단 표시를 대조했다. 신촌로 서측 진입 차량의 직진 오른쪽 남측 접속로 구간을 wt에 연결한다. 주 도로 서측·동측 시설과 북측 별도 시설은 이번 선택에 포함하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.612Z",
      "payloadSha256": "d3e77cc04b7c6fb0b4dea28592b39ede528d10b5fefa042386470908f7d38bc5",
      "quotaUsed": 70,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1045,
        "transmittedAt": 1796584612621
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001083",
        "latitude": 37.55634252,
        "longitude": 126.9428952,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "894",
    "name": "방학성원아파트",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%ED%95%99%EC%84%B1%EC%9B%90%EC%95%84%ED%8C%8C%ED%8A%B8,37.6625597,127.0347302",
    "roadReview": "방학로와 도당로의 네 갈래 도로축을 대조했다. 방학로 동측 진입 차량의 직진 오른쪽인 북측 도당로 횡단 표시를 et에 연결하고 나머지 근접 교차로 후보가 있는 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.622Z",
      "payloadSha256": "9fb074d2fb5be7d2a8d247757b1786b46d0024c8f937bfac981b0e669d2acfb0",
      "quotaUsed": 71,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 686,
        "transmittedAt": 1796584612895
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017427",
        "latitude": 37.66271881,
        "longitude": 127.0347242,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2043",
    "name": "등촌아이파크아파트",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EB%93%B1%EC%B4%8C%EC%95%84%EC%9D%B4%ED%8C%8C%ED%81%AC%EC%95%84%ED%8C%8C%ED%8A%B8,37.5439455,126.8621637",
    "roadReview": "등촌로와 등촌아이파크아파트 서측 접속부의 횡단 표시를 대조했다. 등촌로 북측 진입 차량의 직진 오른쪽인 서측 접속로 구간을 nt에 연결하고 남측 주 도로 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.672Z",
      "payloadSha256": "775c8f8a4719261dc7a5bff813d98d7cbe25c82f7ddfde0da5d7927f44d9a298",
      "quotaUsed": 72,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 100,
        "transmittedAt": 1796584612567
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034372",
        "latitude": 37.54393969,
        "longitude": 126.8619667,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "388",
    "name": "고려대역",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EB%A0%A4%EB%8C%80%EC%97%AD,37.5911611,127.036389",
    "roadReview": "종암로와 종암로8길 동측 접속부의 횡단 표시를 대조했다. 종암로 남측 진입 차량의 직진 오른쪽인 동측 골목 횡단 구간을 st에 연결하고 북측 주 도로·곡선 접속부의 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.722Z",
      "payloadSha256": "e8c622b7eec9bf7c83fc54184889208db65ec76099895d6b2c49be5a46406652",
      "quotaUsed": 73,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 117,
        "transmittedAt": 1796584612623
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015061",
        "latitude": 37.59116794,
        "longitude": 127.0366187,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2138",
    "name": "문정역",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EB%AC%B8%EC%A0%95%EC%97%AD,37.4860714,127.1224164",
    "roadReview": "송파대로와 문정로 접속부의 도로축·횡단 표시를 대조했다. 송파대로 남측 진입 차량의 직진 오른쪽인 동측 문정로 횡단 구간을 st에 연결하고 북측·남측 주 도로 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.772Z",
      "payloadSha256": "0f7cab939decd3e97ac8b8259121ef7619affbdbf98012f358020b69573db835",
      "quotaUsed": 74,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 94,
        "transmittedAt": 1796584613347
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003125",
        "latitude": 37.48605944,
        "longitude": 127.1228092,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2869",
    "name": "퇴계로5가",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%ED%87%B4%EA%B3%84%EB%A1%9C5%EA%B0%80,37.5632267,127.0025693",
    "roadReview": "퇴계로5가의 동호로와 퇴계로 도로축을 대조했다. 동호로 남측 진입 차량의 직진 오른쪽인 동측 퇴계로 횡단 표시를 st에 연결하고 서측 교통섬 우회 구간과 다른 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.822Z",
      "payloadSha256": "dce993bc0137dd7b69947d400c6337fb6bce73c7adacc4c601031c6589ab7045",
      "quotaUsed": 75,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 683,
        "transmittedAt": 1796584613037
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002487",
        "latitude": 37.56321771,
        "longitude": 127.0028425,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "761",
    "name": "정금마을",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%95%EA%B8%88%EB%A7%88%EC%9D%84,37.4937778,126.9827302",
    "roadReview": "동작대로 정금마을의 서측 좁은 접속부와 횡단 표시를 대조했다. 동작대로 북측 진입 차량의 직진 오른쪽 서측 구간을 nt에 연결하고 중앙분리대로 나뉜 북측·남측 주 도로 횡단 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.872Z",
      "payloadSha256": "beaa155666fbecb7a1c6a10b1d073c77647223096d7f46523f9f4feeca17eba0",
      "quotaUsed": 76,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 178,
        "transmittedAt": 1796584612966
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039258",
        "latitude": 37.49376881,
        "longitude": 126.9824795,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "890",
    "name": "어린이교통공원",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%B4%EB%A6%B0%EC%9D%B4%EA%B5%90%ED%86%B5%EA%B3%B5%EC%9B%90,37.6449006,127.0616496",
    "roadReview": "당현3교와 섬밭로의 접속부를 대조했다. 교량 서측 진입 차량의 직진 오른쪽인 남측 섬밭로 횡단 표시를 wt에 연결하고 동측 주 도로의 별도 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.924Z",
      "payloadSha256": "a98a61535784f9049c4a279fbe18283061baf61cdf3611ea7d46727500c1d7e4",
      "quotaUsed": 77,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 144,
        "transmittedAt": 1796584612743
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017570",
        "latitude": 37.64468464,
        "longitude": 127.0616371,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1900",
    "name": "중계9단지",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EA%B3%849%EB%8B%A8%EC%A7%80,37.6411938,127.0763343",
    "roadReview": "한글비석로와 중계9단지 양측 출입부를 대조했다. 서측 출입로 진입 차량의 직진 오른쪽인 한글비석로 남측 주 횡단 표시를 wt에 연결하고 중심 근처의 북측 et 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:56.974Z",
      "payloadSha256": "eb247e699899ad2c924d573d5c83f803e958f03e541283f833d32dac9aae9bc1",
      "quotaUsed": 78,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796584613340
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041848",
        "latitude": 37.64091429,
        "longitude": 127.0763181,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2374",
    "name": "용두교앞",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%A9%EB%91%90%EA%B5%90%EC%95%9E,37.5781716,127.0349488",
    "roadReview": "천호대로 용두교 동측과 남측 접속부를 대조했다. 천호대로 서측 진입 차량의 직진 오른쪽 남측 접속로 횡단 표시를 wt에 연결하고 내부순환로 고가·동측 분리 st 공유 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:57.024Z",
      "payloadSha256": "7ca4fba86470b54100264fdbd79a5d986e261489c4154462062a6facea2c57ab",
      "quotaUsed": 79,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 0,
        "transmittedAt": 1796584613428
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015100",
        "latitude": 37.57797622,
        "longitude": 127.0349604,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "179",
    "name": "길동생태공원",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EA%B8%B8%EB%8F%99%EC%83%9D%ED%83%9C%EA%B3%B5%EC%9B%90,37.5402838,127.1532805",
    "roadReview": "천호대로와 서측 청호로의 접속부를 대조했다. 천호대로 북측 진입 차량의 직진 오른쪽인 서측 청호로 횡단 표시를 nt에 연결하고 북측 주 도로의 경계 후보와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:58.224Z",
      "payloadSha256": "2bdc3d0022f4d4af9223204a8fdba4f7f1d87247d816cfcff8fc5dd72d584e94",
      "quotaUsed": 80,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 111,
        "transmittedAt": 1796584614458
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003322",
        "latitude": 37.54026727,
        "longitude": 127.1528572,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "805",
    "name": "구반포삼거리",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AC%EB%B0%98%ED%8F%AC%EC%82%BC%EA%B1%B0%EB%A6%AC,37.5012788,126.9866977",
    "roadReview": "신반포로 구반포삼거리의 동측 도로축과 북측 도로 횡단 표시를 대조했다. 동측 진입 차량의 직진 오른쪽인 북측 횡단 구간을 et에 연결하고 남측 곡선·동측 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:58.276Z",
      "payloadSha256": "1d91d6c71e013ac89b84adaff940e7da2bcb79424a827a5ab5368bd47ab2c215",
      "quotaUsed": 81,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1016,
        "transmittedAt": 1796584615114
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004745",
        "latitude": 37.50142186,
        "longitude": 126.9867066,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1190",
    "name": "방화사거리",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%ED%99%94%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5734357,126.8114452",
    "roadReview": "양천로와 금낭화로 방화사거리의 도로축을 대조했다. 양천로 동측 진입 차량의 직진 오른쪽인 북측 금낭화로 주 횡단 표시를 et에 연결하고 동측 분리·서측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:58.286Z",
      "payloadSha256": "cd37f206a4c67be4f8f521093cc61660898bdc6b950bb576e59899c6c6d3854e",
      "quotaUsed": 82,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1419,
        "transmittedAt": 1796584615286
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013645",
        "latitude": 37.57363825,
        "longitude": 126.8114585,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "93",
    "name": "자곡사거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%90%EA%B3%A1%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4755584,127.1062862",
    "roadReview": "고개로와 자곡로의 도로축·횡단 표시를 대조했다. 고개로 남측 진입 차량의 직진 오른쪽인 동측 자곡로 주 횡단 구간을 st에 연결하고 서측 작은 접속로·다른 근접 후보 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:58.297Z",
      "payloadSha256": "0c67fc967dd055dd7df851250d8ce2bf3bde5ec5cc6000f8b8c147bacec4d124",
      "quotaUsed": 83,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796584614542
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037137",
        "latitude": 37.47557268,
        "longitude": 127.1066029,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1376",
    "name": "서초보금자리삼거리",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/61",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%EB%B3%B4%EA%B8%88%EC%9E%90%EB%A6%AC%EC%82%BC%EA%B1%B0%EB%A6%AC,37.4574587,127.015052",
    "roadReview": "중앙로와 남측 좁은 접속로의 횡단 표시를 대조했다. 중앙로 서측 진입 차량의 직진 오른쪽인 남측 접속부 횡단 구간을 wt에 연결하고 본선 서측·동측 횡단 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:16:58.349Z",
      "payloadSha256": "a3b7bbeb62178ebf66b0ca5890d82201d4f586eb50ce8171abe5f536b7760935",
      "quotaUsed": 84,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 40,
        "transmittedAt": 1796584615252
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046179",
        "latitude": 37.45714534,
        "longitude": 127.0150755,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2242",
    "name": "과학수사연구소",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%BC%ED%95%99%EC%88%98%EC%82%AC%EC%97%B0%EA%B5%AC%EC%86%8C,37.5209746,126.837666",
    "roadReview": "과학수사연구소입구의 남북 주 도로와 동측 도로 횡단 표시를 대조했다. 남측 진입 차량의 직진 오른쪽인 동측 주 횡단 구간을 st에 연결하고 서측·북측 경계 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:53.885Z",
      "payloadSha256": "aef42d2e1157225990a716e9dfe56bf5447e02b4f407bb7fc1559215b59d1010",
      "quotaUsed": 85,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 166,
        "transmittedAt": 1796585450274
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013453",
        "latitude": 37.52098844,
        "longitude": 126.8379474,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "896",
    "name": "수락산역",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EB%9D%BD%EC%82%B0%EC%97%AD,37.6783107,127.0553244",
    "roadReview": "동일로와 동일로243길의 접속부를 대조했다. 동일로 북측 진입 차량의 직진 오른쪽인 서측 접속로 횡단 표시를 nt에 연결하고 북측·남측 본선 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:53.897Z",
      "payloadSha256": "8e8134fe56f9f7a3a38c3ca7961b805bdda0fd51512d316a60b4eab4c223afad",
      "quotaUsed": 86,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 311,
        "transmittedAt": 1796585450346
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018762",
        "latitude": 37.67829829,
        "longitude": 127.055079,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3001",
    "name": "삼정호텔정문",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%A0%95%ED%98%B8%ED%85%94%EC%A0%95%EB%AC%B8,37.5066024,127.0315063",
    "roadReview": "봉은사로와 남측 봉은사로22길 접속부를 대조했다. 봉은사로 서측 진입 차량의 직진 오른쪽 남측 접속로 횡단 표시를 wt에 연결하고 중심 근처·주 도로의 다른 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:53.907Z",
      "payloadSha256": "b8aec568d05d24cc7277ae8ef2334db72253046276b6a831a5cb7f9ffa9718aa",
      "quotaUsed": 87,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 25,
        "transmittedAt": 1796585449936
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049112",
        "latitude": 37.5064177,
        "longitude": 127.0314914,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3509",
    "name": "신정숲속마을",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%A0%95%EC%88%B2%EC%86%8D%EB%A7%88%EC%9D%84,37.5065979,126.8347999",
    "roadReview": "신정로와 신정숲속마을 남측 출입부를 대조했다. 신정로 서측 진입 차량의 직진 오른쪽인 남측 접속부 횡단 표시를 wt에 연결하고 주 도로의 동측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:53.957Z",
      "payloadSha256": "eada641f7939a02738dfb5d63781d027996dab61e9db4f10ba25530a6cbc93bb",
      "quotaUsed": 88,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 101,
        "transmittedAt": 1796585449941
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000042059",
        "latitude": 37.50638762,
        "longitude": 126.8347824,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1692",
    "name": "치과의사회관앞",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%B9%98%EA%B3%BC%EC%9D%98%EC%82%AC%ED%9A%8C%EA%B4%80%EC%95%9E,37.5487476,127.0583016",
    "roadReview": "광나루로와 치과의사회관 남측 접속부를 대조했다. 광나루로 서측 진입 차량의 직진 오른쪽 남측 횡단 구간을 wt에 연결하고 본선의 동측 경계 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.008Z",
      "payloadSha256": "555ad5a3d9c36da9360f4b8c364022a1757f684f825c9d69a46147c3ceb664ab",
      "quotaUsed": 89,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 166,
        "transmittedAt": 1796585450073
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019751",
        "latitude": 37.54857172,
        "longitude": 127.0582867,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4811",
    "name": "송파푸르지오103동앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%86%A1%ED%8C%8C%ED%91%B8%EB%A5%B4%EC%A7%80%EC%98%A4103%EB%8F%99%EC%95%9E,37.4827317,127.1400903",
    "roadReview": "성내천로와 송파푸르지오 서측 출입부의 횡단 표시를 대조했다. 성내천로 북측 진입 차량의 직진 오른쪽 서측 접속부 구간을 nt에 연결하고 중심 근처의 주 도로 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.059Z",
      "payloadSha256": "06dd25bfe2f50d116588705a8d3d7a44d4c7a8bcbe863830b40ca76dfb5131d3",
      "quotaUsed": 90,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 615,
        "transmittedAt": 1796585449905
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047958",
        "latitude": 37.48272,
        "longitude": 127.1398735,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1839",
    "name": "종로5가",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%85%EB%A1%9C5%EA%B0%80,37.5710013,127.0019255",
    "roadReview": "종로5가의 종로와 북측 대학로 횡단 표시를 대조했다. 종로 동측 진입 차량의 직진 오른쪽인 북측 횡단 구간을 et에 연결하고 남측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.071Z",
      "payloadSha256": "0fdb14ef8e40a885d33f1dfef09dfb35958c341e744fd1140cd09c05a9242c6a",
      "quotaUsed": 91,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 370,
        "transmittedAt": 1796585449439
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000027570",
        "latitude": 37.57124987,
        "longitude": 127.0019473,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3099",
    "name": "관악우체국",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%80%EC%95%85%EC%9A%B0%EC%B2%B4%EA%B5%AD,37.4848126,126.9341987",
    "roadReview": "남부순환로와 남부순환로191길의 북측 접속부를 대조했다. 남부순환로 동측 진입 차량의 직진 오른쪽인 북측 접속로 횡단 표시를 et에 연결하고 주 도로의 중심 근처·경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.081Z",
      "payloadSha256": "d8b5e09c92f7e4eec1b1dfca7c5b6e8a7abead86479d53d1cce3177b62671173",
      "quotaUsed": 92,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 11,
        "transmittedAt": 1796585449663
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004343",
        "latitude": 37.48494153,
        "longitude": 126.9342115,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3200",
    "name": "둔촌동역",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EB%91%94%EC%B4%8C%EB%8F%99%EC%97%AD,37.5288108,127.1366233",
    "roadReview": "양재대로와 풍성로 둔촌동역 접속부의 도로축을 대조했다. 풍성로 서측 진입 차량의 직진 오른쪽인 양재대로 남측 주 횡단 구간을 wt에 연결하고 동측·북측 별도 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.093Z",
      "payloadSha256": "ca53aec7995cf6b44b518a02478366b74a0e1135226972467dd32a091c62308e",
      "quotaUsed": 93,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 391,
        "transmittedAt": 1796585449404
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036595",
        "latitude": 37.52850593,
        "longitude": 127.1365925,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2862",
    "name": "중구청",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EA%B5%AC%EC%B2%AD,37.56435,126.9983457",
    "roadReview": "마른내로와 창경궁로의 접속부를 대조했다. 마른내로 서측 진입 차량의 직진 오른쪽인 창경궁로 남측 횡단 표시를 wt에 연결하고 서측 공유·중심 근처·동측 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.103Z",
      "payloadSha256": "f51993e36e44aedc1b62d77adeeb22ba79772b09d1460e755beee2c8ae9dab00",
      "quotaUsed": 94,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 95,
        "transmittedAt": 1796585449437
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002480",
        "latitude": 37.56418479,
        "longitude": 126.9983285,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1226",
    "name": "상봉지하차도",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EB%B4%89%EC%A7%80%ED%95%98%EC%B0%A8%EB%8F%84,37.5970829,127.0880897",
    "roadReview": "망우로와 상봉동지하차도 북측 도로의 지상 접속부를 대조했다. 망우로 동측 진입 차량의 직진 오른쪽인 북측 지상 횡단 표시를 et에 연결하고 더 북쪽의 지하차도 구간 및 서측·동측 본선 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.153Z",
      "payloadSha256": "a16242e455ef2dc76a373415e8d5847a4cf7b7a3c82f048402d83d3b6bea4600",
      "quotaUsed": 95,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 639,
        "transmittedAt": 1796585449636
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016149",
        "latitude": 37.59718777,
        "longitude": 127.0881007,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "20429",
    "name": "정의여중입구(연등)",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%95%EC%9D%98%EC%97%AC%EC%A4%91%EC%9E%85%EA%B5%AC(%EC%97%B0%EB%93%B1),37.6514208,127.0377203",
    "roadReview": "도봉로와 정의여중입구 남측 좁은 접속부를 대조했다. 도봉로 서측 진입 차량의 직진 오른쪽인 남측 접속로 횡단 표시를 wt에 연결하고 동측 본선의 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.164Z",
      "payloadSha256": "fafc3c93d32da601e0b0120550f7ae05d2962fa1cb5bc7f2c1fa9c7e5a7e1c7a",
      "quotaUsed": 96,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 430,
        "transmittedAt": 1796585449436
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018093",
        "latitude": 37.651239,
        "longitude": 127.0377004,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1301",
    "name": "신사동주민센터앞",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%82%AC%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0%EC%95%9E,37.4848622,126.9139674",
    "roadReview": "조원로·난곡로 신사동주민센터앞의 도로축을 대조했다. 조원로 서측 진입 차량의 직진 오른쪽인 난곡로 남측 횡단 표시를 wt에 연결하고 중심 근처·공유·경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.175Z",
      "payloadSha256": "599e9d494b9495075ac4af699d0a66a07a3ec515ff251e3eac775034a3f2faa5",
      "quotaUsed": 97,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 210,
        "transmittedAt": 1796585449863
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004997",
        "latitude": 37.48470491,
        "longitude": 126.9139847,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1224",
    "name": "망우역",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%9D%EC%9A%B0%EC%97%AD,37.5981879,127.0928062",
    "roadReview": "망우로와 상봉로 망우역 접속부의 도로축을 대조했다. 상봉로 남측 진입 차량의 직진 오른쪽인 동측 망우로 주 횡단 표시를 st에 연결하고 북측 경계·남측 공유 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.227Z",
      "payloadSha256": "cca50ba4ad32b44b66f57a660ddc41b8ab7bde1abfb05c9047866df447e58e2b",
      "quotaUsed": 98,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 301,
        "transmittedAt": 1796585449530
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016699",
        "latitude": 37.59820791,
        "longitude": 127.093085,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1552",
    "name": "이수역",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%B4%EC%88%98%EC%97%AD,37.4853994,126.9821635",
    "roadReview": "사당로와 동작대로 이수역 교차로의 도로축을 대조했다. 사당로 서측 진입 차량의 직진 오른쪽인 동작대로 남측 주 횡단 표시를 wt에 연결하고 교통섬 우회 통로와 다른 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.277Z",
      "payloadSha256": "82eeba6b122e1a6f5f12a6cd3a4c8bd2697fdc24bf2d4cc34f94c79eaecf34b3",
      "quotaUsed": 99,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 947,
        "transmittedAt": 1796585450086
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039061",
        "latitude": 37.48512936,
        "longitude": 126.982131,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4972",
    "name": "새마을금고서일대점",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%88%EB%A7%88%EC%9D%84%EA%B8%88%EA%B3%A0%EC%84%9C%EC%9D%BC%EB%8C%80%EC%A0%90,37.5893977,127.0967856",
    "roadReview": "용마산로와 서측 용마산로93길 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 용마산로 남측 주 횡단 표시를 wt에 연결하고 중심 근처·동측 골목·멀리 떨어진 공유 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.288Z",
      "payloadSha256": "bccf19002b38e7a4fed7c0621a42cba9ed10df41a9a38dacd553c92d2e678a77",
      "quotaUsed": 100,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 509,
        "transmittedAt": 1796585449615
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016475",
        "latitude": 37.58926677,
        "longitude": 127.0967697,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4635",
    "name": "잠실1단지서문",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A41%EB%8B%A8%EC%A7%80%EC%84%9C%EB%AC%B8,37.5140184,127.077848",
    "roadReview": "잠실1단지 서문과 남북 주 도로의 동측 출입부 횡단 표시를 대조했다. 주 도로 남측 진입 차량의 직진 오른쪽인 동측 아파트 진입 구간을 st에 연결하고 남측 본선 횡단 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.297Z",
      "payloadSha256": "bc9715479c5e42b3a8406f3e15345c21e5c94c0338f5265af6cab3817821a2c5",
      "quotaUsed": 101,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 160,
        "transmittedAt": 1796585450078
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000029839",
        "latitude": 37.51403534,
        "longitude": 127.0780661,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "170",
    "name": "공무원아파트",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%B5%EB%AC%B4%EC%9B%90%EC%95%84%ED%8C%8C%ED%8A%B8,37.5575715,127.1567067",
    "roadReview": "공무원아파트 서측 출입부와 남북 주 도로의 횡단 표시를 대조했다. 주 도로 북측 진입 차량의 직진 오른쪽인 서측 접속로 구간을 nt에 연결하고 남측 본선·공영 부지의 별도 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.307Z",
      "payloadSha256": "cd0fdcb26ac88d7c6c6d728cd2b821be767e5fb3f6466e1ef0d2ef59694a2eba",
      "quotaUsed": 102,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 333,
        "transmittedAt": 1796585450042
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010161",
        "latitude": 37.55755634,
        "longitude": 127.1565139,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2590",
    "name": "숭실대후문",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%AD%EC%8B%A4%EB%8C%80%ED%9B%84%EB%AC%B8,37.4950192,126.9589124",
    "roadReview": "사당로와 숭실대 후문·남측 도로의 접속부를 대조했다. 학교 쪽 북측 진입 차량의 직진 오른쪽인 사당로 서측 주 횡단 표시를 nt에 연결하고 동측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.317Z",
      "payloadSha256": "0e5c3f979e6f9877dfd25052e1ffdaf2cabeb9478de233d98ae31a6cda32295e",
      "quotaUsed": 103,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 63,
        "transmittedAt": 1796585450090
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019354",
        "latitude": 37.49499667,
        "longitude": 126.958627,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1855",
    "name": "팔판동",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%ED%8C%94%ED%8C%90%EB%8F%99,37.5810688,126.980253",
    "roadReview": "삼청로와 팔판동 동측 골목의 접속부를 대조했다. 삼청로 남측 진입 차량의 직진 오른쪽인 동측 골목 횡단 표시를 st에 연결하고 북측 본선과 멀리 떨어진 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:54.326Z",
      "payloadSha256": "1f7e5d18621ef263f1e68362d9894a7bf7d12aa0f06718c4b63c6f6aa2ad1fa6",
      "quotaUsed": 104,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 205,
        "transmittedAt": 1796585449610
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001892",
        "latitude": 37.58108849,
        "longitude": 126.9804999,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1817",
    "name": "종로구청입구",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%85%EB%A1%9C%EA%B5%AC%EC%B2%AD%EC%9E%85%EA%B5%AC,37.5702029,126.9793148",
    "roadReview": "종로와 종로구청입구 북측 도로의 횡단 표시를 대조했다. 종로 동측 진입 차량의 직진 오른쪽인 북측 수평 횡단 구간을 et에 연결하고 교차로 내부 대각 횡단 표시·남측 공유 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.457Z",
      "payloadSha256": "565cc52421add7e71227eab194989bf557fc8ccfff573e888085b6db49f116aa",
      "quotaUsed": 105,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796585451819
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002093",
        "latitude": 37.57043744,
        "longitude": 126.979345,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3082",
    "name": "노량진대성주유소",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%EB%9F%89%EC%A7%84%EB%8C%80%EC%84%B1%EC%A3%BC%EC%9C%A0%EC%86%8C,37.5137627,126.9442697",
    "roadReview": "노량진로와 만양로 노량진대성주유소 접속부를 대조했다. 노량진로 서측 진입 차량의 직진 오른쪽인 남측 만양로 횡단 표시를 wt에 연결하고 동측 분리 공유·서측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.507Z",
      "payloadSha256": "5ba88c1adc9c7b90840f97aed63209e188528740544c2deb9e92aeb7e19f87bc",
      "quotaUsed": 106,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36,
        "transmittedAt": 1796585451831
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035580",
        "latitude": 37.51354369,
        "longitude": 126.9442986,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3124",
    "name": "한양대앞",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%96%91%EB%8C%80%EC%95%9E,37.5577193,127.0407592",
    "roadReview": "마조로와 왕십리로 한양대앞 접속부를 대조했다. 마조로 북측 진입 차량의 직진 오른쪽인 왕십리로 서측 주 횡단 구간을 nt에 연결하고 끝부분 교통섬 우회 통로·남측 공유·동측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.519Z",
      "payloadSha256": "6eb1a4587f0ca822506d51cf57537057533a2a53b6986d0373178c361b5d9e8b",
      "quotaUsed": 107,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 226,
        "transmittedAt": 1796585452056
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000029712",
        "latitude": 37.55770371,
        "longitude": 127.0405722,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2583",
    "name": "노량진삼거리",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%EB%9F%89%EC%A7%84%EC%82%BC%EA%B1%B0%EB%A6%AC,37.5135632,126.9402359",
    "roadReview": "노량진로 노량진삼거리의 서측 도로축과 남측 접속부를 대조했다. 노량진로 서측 진입 차량의 직진 오른쪽인 남측 주 횡단 표시를 wt에 연결하고 교통섬 양측의 우회 구간·경고 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.529Z",
      "payloadSha256": "b32c3f135c3fe2649999cd625bbfacc9c25240baeefbc18915effb2f5588c890",
      "quotaUsed": 108,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 48,
        "transmittedAt": 1796585451382
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031619",
        "latitude": 37.51333547,
        "longitude": 126.9402054,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1137",
    "name": "서울시설공단남단",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EC%8B%9C%EC%84%A4%EA%B3%B5%EB%8B%A8%EB%82%A8%EB%8B%A8,37.5717896,127.0379466",
    "roadReview": "서울시설공단남단의 네 갈래 도로와 남측 주 횡단 표시를 대조했다. 서측 진입 차량의 직진 오른쪽인 남측 구간을 wt에 연결하고 북쪽 고가 도로·서측과 동측 교통섬 우회 구간·중심 근처 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.540Z",
      "payloadSha256": "bbb02008c340cc66e99a8f567890c12f9c005cea02207322f9bab56d31cea442",
      "quotaUsed": 109,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 85,
        "transmittedAt": 1796585452034
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000023967",
        "latitude": 37.57162555,
        "longitude": 127.0379242,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4041",
    "name": "교대입구",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%90%EB%8C%80%EC%9E%85%EA%B5%AC,37.486995,127.0100275",
    "roadReview": "반포대로와 교대입구 동측 접속부의 도로축을 대조했다. 반포대로 남측 진입 차량의 직진 오른쪽인 동측 횡단 표시를 st에 연결하고 북측 중심 근처·남측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.592Z",
      "payloadSha256": "98b2894905ad44e700176d46327c5a5ef4e92db6755b6457e3b67345a94cfc98",
      "quotaUsed": 110,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 752,
        "transmittedAt": 1796585451479
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003935",
        "latitude": 37.48702043,
        "longitude": 127.0103142,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2366",
    "name": "장한평역",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%ED%95%9C%ED%8F%89%EC%97%AD,37.5614856,127.0646214",
    "roadReview": "천호대로와 장한로 장한평역 교차로를 대조했다. 장한로 북측 진입 차량의 직진 오른쪽인 천호대로 서측 주 횡단 구간을 nt에 연결하고 교통섬 바깥 우회 통로·남측 공유 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.608Z",
      "payloadSha256": "aa6f6c2217def69a1ee2fd41fb45f4216a2c2cdbb38f03f91658a05cde8b1e29",
      "quotaUsed": 111,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 68,
        "transmittedAt": 1796585451796
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000026348",
        "latitude": 37.56146859,
        "longitude": 127.06443,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "389",
    "name": "사대부고앞",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%AC%EB%8C%80%EB%B6%80%EA%B3%A0%EC%95%9E,37.5930725,127.0363023",
    "roadReview": "종암로와 월곡로 사대부고앞 접속부의 도로축을 대조했다. 종암로 남측 진입 차량의 직진 오른쪽인 동측 월곡로 횡단 표시를 st에 연결하고 북측 주 도로의 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.658Z",
      "payloadSha256": "0e9a272906adf36de0efc70f6da027773e24f2c3ac06c85c906ba816ad8e773d",
      "quotaUsed": 112,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 51,
        "transmittedAt": 1796585451691
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015328",
        "latitude": 37.59309157,
        "longitude": 127.0365144,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "44",
    "name": "청담사거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EB%8B%B4%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5242099,127.0473411",
    "roadReview": "삼성로와 도산대로 청담사거리의 도로축을 대조했다. 삼성로 남측 진입 차량의 직진 오른쪽인 도산대로 동측 주 횡단 표시를 st에 연결하고 다른 방향의 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.710Z",
      "payloadSha256": "7bceab4eb4f9feabd457e0254a2bf9eb907ee048882594a32264a421e280cfe2",
      "quotaUsed": 113,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 229,
        "transmittedAt": 1796585452096
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008548",
        "latitude": 37.52418575,
        "longitude": 127.0476075,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3072",
    "name": "수녀원",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EB%85%80%EC%9B%90,37.5038312,126.9101542",
    "roadReview": "신길로와 신길로29길 수녀원 인근 접속부를 대조했다. 신길로 북측 진입 차량의 직진 오른쪽인 서측 접속로 횡단 표시를 nt에 연결하고 남측 본선 횡단 구간과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.719Z",
      "payloadSha256": "4c3ecb9b3445f8df195938cd10a554f69817cda957765f331126baec50d62054",
      "quotaUsed": 114,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 237,
        "transmittedAt": 1796585452346
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000028907",
        "latitude": 37.50381579,
        "longitude": 126.90999,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3450",
    "name": "답십리래미안위브106동앞",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/63",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%B5%EC%8B%AD%EB%A6%AC%EB%9E%98%EB%AF%B8%EC%95%88%EC%9C%84%EB%B8%8C106%EB%8F%99%EC%95%9E,37.5728536,127.054182",
    "roadReview": "답십리로와 답십리래미안위브106동 앞 남측 접속부를 대조했다. 답십리로 서측 진입 차량의 직진 오른쪽인 남측 접속로 횡단 표시를 wt에 연결하고 동측 본선 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T19:30:55.771Z",
      "payloadSha256": "b29e6894c48a84917e16cc179181964891ccf227af82d28e9eab017be9fab5da",
      "quotaUsed": 115,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 30,
        "transmittedAt": 1796585452149
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036594",
        "latitude": 37.57263406,
        "longitude": 127.0542149,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1317",
    "name": "경남교수아파트",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EB%82%A8%EA%B5%90%EC%88%98%EC%95%84%ED%8C%8C%ED%8A%B8,37.4965942,126.9142821",
    "roadReview": "여의대방로와 남측 여의대방로22길 접속부를 대조했다. 여의대방로 서측 진입 차량의 직진 오른쪽인 남측 접속로 횡단 표시를 wt에 연결하고 본선 서측 경계 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:36.689Z",
      "payloadSha256": "41a894cf7fc7e0595d6371a548a12843942fdbd67fc4372ce5ffa7e97b08076d",
      "quotaUsed": 116,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 387,
        "transmittedAt": 1796610692183
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005961",
        "latitude": 37.49640661,
        "longitude": 126.9143107,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2589",
    "name": "숭실대정문",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%AD%EC%8B%A4%EB%8C%80%EC%A0%95%EB%AC%B8,37.4953501,126.9566382",
    "roadReview": "사당로와 숭실대 정문·남측 도로 접속부를 대조했다. 학교 쪽 북측 진입 차량의 직진 오른쪽인 사당로 서측 주 횡단 표시를 nt에 연결하고 동측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:36.701Z",
      "payloadSha256": "f12dbecc56f3fdba1a56621541102139220233729fcc11aa67205de824969dcd",
      "quotaUsed": 117,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 325,
        "transmittedAt": 1796610692503
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006275",
        "latitude": 37.49532674,
        "longitude": 126.9563965,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1656",
    "name": "수락산역남측",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EB%9D%BD%EC%82%B0%EC%97%AD%EB%82%A8%EC%B8%A1,37.6760556,127.0552833",
    "roadReview": "동일로 수락산역남측의 엇갈린 양측 접속로와 주 횡단 표시를 대조했다. 동측 진입 차량의 직진 오른쪽인 동일로 북측 횡단 구간을 et에 연결하고 서측·동측 작은 접속로 및 남측 주 횡단 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:36.712Z",
      "payloadSha256": "8a139e95104daca1cdd3293550bd9e3245d8d5e97abaa669e09893bdbbe9738e",
      "quotaUsed": 118,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 44,
        "transmittedAt": 1796610692854
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000042052",
        "latitude": 37.67638927,
        "longitude": 127.0553357,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3621",
    "name": "월드컵공원관리사무소",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EB%93%9C%EC%BB%B5%EA%B3%B5%EC%9B%90%EA%B4%80%EB%A6%AC%EC%82%AC%EB%AC%B4%EC%86%8C,37.564,126.8991",
    "roadReview": "월드컵로와 월드컵공원관리사무소 서측 출입부를 대조했다. 월드컵로 북측 진입 차량의 직진 오른쪽인 서측 접속부 횡단 표시를 nt에 연결하고 남측 본선 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:36.763Z",
      "payloadSha256": "4f8e6657910a00a85af3a3b7fca5428827aeccb7d57b7412e83f50e34d337e64",
      "quotaUsed": 119,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 651,
        "transmittedAt": 1796610693115
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000965",
        "latitude": 37.56401218,
        "longitude": 126.8989768,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1658",
    "name": "상원삼거리",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EC%9B%90%EC%82%BC%EA%B1%B0%EB%A6%AC,37.5508627,127.0521265",
    "roadReview": "광나루로와 상원삼거리 남측 접속로의 도로축을 대조했다. 광나루로 서측 진입 차량의 직진 오른쪽인 남측 횡단 표시를 wt에 연결하고 본선 동측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:36.813Z",
      "payloadSha256": "4e1d86ee77bea01a4c44560939e5c525f9a2de26260a5b0688d4e22ef85e5a3a",
      "quotaUsed": 120,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 356,
        "transmittedAt": 1796610692875
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010219",
        "latitude": 37.55068037,
        "longitude": 127.0520974,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1661",
    "name": "노일초교",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%EC%9D%BC%EC%B4%88%EA%B5%90,37.673971,127.0554039",
    "roadReview": "동일로와 노일초교 인근 동측 골목 접속부를 대조했다. 동일로 남측 진입 차량의 직진 오른쪽인 동측 횡단 구간을 st에 연결하고 북측 중심 근처·서측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:36.864Z",
      "payloadSha256": "c5534e762584a9933d02d74626958b819e85d93ad086e957f5f693f242aae478",
      "quotaUsed": 121,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 202,
        "transmittedAt": 1796610692794
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018367",
        "latitude": 37.67395268,
        "longitude": 127.0555831,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4094",
    "name": "태릉우방아파트",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%ED%83%9C%EB%A6%89%EC%9A%B0%EB%B0%A9%EC%95%84%ED%8C%8C%ED%8A%B8,37.62678,127.0856822",
    "roadReview": "공릉로와 태릉우방아파트 동측 출입부를 대조했다. 공릉로 남측 진입 차량의 직진 오른쪽인 동측 접속부 횡단 표시를 st에 연결하고 남측 주 도로 횡단 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:36.914Z",
      "payloadSha256": "59e1f94238746c5fb6ed0fd8df6dbdc9ef4bd98e99535b45da2a653491bbe361",
      "quotaUsed": 122,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 164,
        "transmittedAt": 1796610693075
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017677",
        "latitude": 37.6267641,
        "longitude": 127.0858359,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4958",
    "name": "래미안솔베뉴후문(111동)",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EB%9E%98%EB%AF%B8%EC%95%88%EC%86%94%EB%B2%A0%EB%89%B4%ED%9B%84%EB%AC%B8(111%EB%8F%99),37.550462,127.1459194",
    "roadReview": "구천면로와 고덕로46길의 접속부를 대조했다. 고덕로46길 북측 진입 차량의 직진 오른쪽인 구천면로 서측 주 횡단 표시를 nt에 연결하고 북측 공유·동측 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:36.925Z",
      "payloadSha256": "016a444d2ef649b917d856330e0bddf03a4af3b919851d10ec69fc6a8518e7e2",
      "quotaUsed": 123,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 600,
        "transmittedAt": 1796610692391
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010071",
        "latitude": 37.55044934,
        "longitude": 127.1457994,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "298",
    "name": "고덕센트럴아이파크정문",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EB%8D%95%EC%84%BC%ED%8A%B8%EB%9F%B4%EC%95%84%EC%9D%B4%ED%8C%8C%ED%81%AC%EC%A0%95%EB%AC%B8,37.5504537,127.1667911",
    "roadReview": "구천면로와 고덕센트럴아이파크 남측 정문 출입부를 대조했다. 구천면로 서측 진입 차량의 직진 오른쪽인 남측 횡단 표시를 wt에 연결하고 북측 중심 근처·서측 공유·동측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:36.976Z",
      "payloadSha256": "c2f85bd774d5089a2d62815b95956236d067a0237ff624c48cf4ea6744fec5db",
      "quotaUsed": 124,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 782,
        "transmittedAt": 1796610692266
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009403",
        "latitude": 37.55028983,
        "longitude": 127.1667635,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1807",
    "name": "삼성해청아파트",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%ED%95%B4%EC%B2%AD%EC%95%84%ED%8C%8C%ED%8A%B8,37.5176783,127.0437584",
    "roadReview": "학동로와 남측 학동로60길 접속부를 대조했다. 학동로 서측 진입 차량의 직진 오른쪽인 남측 골목 횡단 표시를 wt에 연결하고 북측 중심 근처·동측 본선 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.026Z",
      "payloadSha256": "9e68328a57d5faffd3d76adff6063ae462f6654f526297eb460eec26dee02667",
      "quotaUsed": 125,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 92,
        "transmittedAt": 1796610692805
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007637",
        "latitude": 37.51747112,
        "longitude": 127.043796,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "758",
    "name": "구로전화국",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AC%EB%A1%9C%EC%A0%84%ED%99%94%EA%B5%AD,37.4798988,126.9039863",
    "roadReview": "남부순환로 구로전화국 교차로의 남측 도로와 동측 주 횡단 표시를 대조했다. 남측 진입 차량의 직진 오른쪽인 동측 남부순환로 구간을 st에 연결하고 북측 경계·서측·남측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.077Z",
      "payloadSha256": "623b36ec59c4d7cf5f496d1d19af1fcb2831043d8a17cfb025cdde6070f0bd4b",
      "quotaUsed": 126,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 409,
        "transmittedAt": 1796610692778
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004561",
        "latitude": 37.47987386,
        "longitude": 126.9042009,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1999",
    "name": "원남동사거리",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%90%EB%82%A8%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5759134,126.9973494",
    "roadReview": "율곡로와 창경궁로 원남동사거리 도로축을 대조했다. 창경궁로 북측 진입 차량의 직진 오른쪽인 율곡로 서측 주 횡단 표시를 nt에 연결하고 북서쪽 경합 교차로·다른 방향의 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.087Z",
      "payloadSha256": "8235f5b2a79a7cb234de3ae6527493c79096d4f62868449cfd46ef153c248de5",
      "quotaUsed": 127,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 779,
        "transmittedAt": 1796610692644
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013789",
        "latitude": 37.57588474,
        "longitude": 126.997129,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2460",
    "name": "연희지하차도",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%B0%ED%9D%AC%EC%A7%80%ED%95%98%EC%B0%A8%EB%8F%84,37.5763964,126.9354951",
    "roadReview": "연희로와 가좌로 연희지하차도 인근 지상 접속부를 대조했다. 연희로 북측 진입 차량의 직진 오른쪽인 서측 가좌로 횡단 표시를 nt에 연결하고 더 떨어진 남측 지하차도·공유 후보 및 북측 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.097Z",
      "payloadSha256": "e60d8191653bfa08ca1852d811849f8e714cc8aea4002a607bf0f52b72dd8016",
      "quotaUsed": 128,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 456,
        "transmittedAt": 1796610692695
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001612",
        "latitude": 37.57637161,
        "longitude": 126.9353047,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1197",
    "name": "신도고교",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EB%8F%84%EA%B3%A0%EA%B5%90,37.6304785,126.9192546",
    "roadReview": "통일로와 진관1로 신도고교 접속부의 도로축을 대조했다. 통일로 남측 진입 차량의 직진 오른쪽인 동측 진관1로 횡단 표시를 st에 연결하고 본선의 분리·공유 구간은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.148Z",
      "payloadSha256": "b8567f397ba345a80fb75cd62afd44ac6089244908b166c97ee9a518b42af4f8",
      "quotaUsed": 129,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 243,
        "transmittedAt": 1796610692318
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000030018",
        "latitude": 37.63044834,
        "longitude": 126.9194841,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2584",
    "name": "해군회관앞",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%B4%EA%B5%B0%ED%9A%8C%EA%B4%80%EC%95%9E,37.5041392,126.9219432",
    "roadReview": "여의대방로와 가마산로 해군회관앞의 도로축을 대조했다. 여의대방로 북측 진입 차량의 직진 오른쪽인 가마산로 서측 주 횡단 구간을 nt에 연결하고 끝부분 교통섬 우회 통로·남측 공유 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.198Z",
      "payloadSha256": "c773da95e9ec308b177d89d6a4d04756edcde76979a5f68614a95352cf9e4e22",
      "quotaUsed": 130,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 685,
        "transmittedAt": 1796610693061
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005931",
        "latitude": 37.5041074,
        "longitude": 126.9217029,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "4092",
    "name": "공릉2치안센터",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%B5%EB%A6%892%EC%B9%98%EC%95%88%EC%84%BC%ED%84%B0,37.6225303,127.0869408",
    "roadReview": "노원로 공릉2치안센터 인근 양측 접속부의 도로축을 대조했다. 동측 진입 차량의 직진 오른쪽인 노원로 북측 주 횡단 표시를 et에 연결하고 동측 별도 시설·서측 경고·공유 후보는 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.248Z",
      "payloadSha256": "ed89478255dfbf0b92f4c037b7fbadd3b41df70314dd42ae6d1ca39b0b81aded",
      "quotaUsed": 131,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 956,
        "transmittedAt": 1796610692230
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017384",
        "latitude": 37.62265102,
        "longitude": 127.0869147,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2671",
    "name": "삼전동주민센터",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%A0%84%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0,37.5030885,127.0924578",
    "roadReview": "백제고분로와 삼전로 삼전동주민센터 교차로를 대조했다. 백제고분로 서측 진입 차량의 직진 오른쪽인 삼전로 남측 횡단 표시를 wt에 연결하고 중심 근처·동측 공유·북측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.297Z",
      "payloadSha256": "e2111223b3cef3c33b6a15bf667b00b8aa6a107eb9b6461a0184f227d2291185",
      "quotaUsed": 132,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 65,
        "transmittedAt": 1796610692604
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011401",
        "latitude": 37.50291301,
        "longitude": 127.0924199,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3013",
    "name": "싸리고개공원",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%B8%EB%A6%AC%EA%B3%A0%EA%B0%9C%EA%B3%B5%EC%9B%90,37.4906295,127.0350837",
    "roadReview": "도곡로 싸리고개공원 교차로의 서측 도로축과 남측 접속로를 대조했다. 도곡로 서측 진입 차량의 직진 오른쪽인 남측 횡단 표시를 wt에 연결하고 본선 서측·동측·북측 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.347Z",
      "payloadSha256": "41aa6fca08d8b5de7dbe604cd5e5f464dda73f801df09115029f88337475f800",
      "quotaUsed": 133,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 272,
        "transmittedAt": 1796610693119
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015471",
        "latitude": 37.49044931,
        "longitude": 127.0351227,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1865",
    "name": "동묘앞역",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%AC%98%EC%95%9E%EC%97%AD,37.5730228,127.0156343",
    "roadReview": "종로와 지봉로 동묘앞역 교차로의 도로축을 대조했다. 지봉로 남측 진입 차량의 직진 오른쪽인 종로 동측 주 횡단 표시를 st에 연결하고 서측 교통섬 우회 구간과 다른 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.398Z",
      "payloadSha256": "cea52181db293d8e40b870a695437fc63ca9146c665c69d4167856f0f225bde7",
      "quotaUsed": 134,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1203,
        "transmittedAt": 1796610692419
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014321",
        "latitude": 37.57305356,
        "longitude": 127.01586,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "335",
    "name": "위례서로(3.4공구)",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%9C%84%EB%A1%80%EC%84%9C%EB%A1%9C(3.4%EA%B3%B5%EA%B5%AC),37.485198,127.1411401",
    "roadReview": "위례서로와 위례송파로의 네 갈래 도로축을 대조했다. 위례서로 북측 진입 차량의 직진 오른쪽인 위례송파로 서측 횡단 표시를 nt에 연결하고 동측 공유 시설·교통섬 우회 구간은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:37.408Z",
      "payloadSha256": "3cc4f1a82ce6c440f48f22a21c99e59a5d08876f2a683cf418154c876a90d11a",
      "quotaUsed": 135,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1089,
        "transmittedAt": 1796610692956
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047937",
        "latitude": 37.48516786,
        "longitude": 127.1409224,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2154",
    "name": "강북구민운동장",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%B6%81%EA%B5%AC%EB%AF%BC%EC%9A%B4%EB%8F%99%EC%9E%A5,37.6306592,127.0415525",
    "roadReview": "한천로와 오현로 강북구민운동장 교차로의 회전된 도로축을 대조했다. 오현로 남서측 진입 차량의 직진 오른쪽인 한천로 남동측 횡단 표시를 sw에 연결하고 북측·남서측 경고 및 멀리 떨어진 공유 시설은 제외했다. 대각 횡단 구간을 뜻하는 필드로 간주하지 않았다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.524Z",
      "payloadSha256": "63eb4015103ea1a63cef09dddef2744d5854ef8addde339d33e08a13024472d4",
      "quotaUsed": 136,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 222,
        "transmittedAt": 1796610695189
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017947",
        "latitude": 37.63050828,
        "longitude": 127.0417434,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2511",
    "name": "강서구청별관입구",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%84%9C%EA%B5%AC%EC%B2%AD%EB%B3%84%EA%B4%80%EC%9E%85%EA%B5%AC,37.5594977,126.8581031",
    "roadReview": "양천로와 강서구청별관입구의 회전된 네 갈래를 대조했다. 남서측 접속로 진입 차량의 직진 오른쪽인 양천로 남동측 횡단 표시를 sw에 연결하고 다른 방향의 경고 시설은 제외했다. 교차로 내부 대각선이 아닌 주 도로 횡단 구간이다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.573Z",
      "payloadSha256": "bfcfe10d3b052d63a149899806e62ae5baa79bad4b6fb81e09f3f124412b503e",
      "quotaUsed": 137,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 1026,
        "transmittedAt": 1796610694215
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036917",
        "latitude": 37.55935307,
        "longitude": 126.8582862,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3863",
    "name": "망원2주민센터입구",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%9D%EC%9B%902%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0%EC%9E%85%EA%B5%AC,37.5611938,126.9054551",
    "roadReview": "월드컵로와 방울내로 망원2주민센터입구의 회전된 도로축을 대조했다. 월드컵로 북서측 진입 차량의 직진 오른쪽인 방울내로 남서측 횡단 표시를 nw에 연결하고 동측·남동측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.624Z",
      "payloadSha256": "ba725dc3febb6d865b4d08df8fa0517163b8e7994f2c1a5e0b61f4358fe021d7",
      "quotaUsed": 138,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 153,
        "transmittedAt": 1796610694514
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018727",
        "latitude": 37.56107714,
        "longitude": 126.9053085,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1129",
    "name": "광진교북단삼거리",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%91%EC%A7%84%EA%B5%90%EB%B6%81%EB%8B%A8%EC%82%BC%EA%B1%B0%EB%A6%AC,37.5468186,127.1058991",
    "roadReview": "아차산로와 광진교북단삼거리의 회전된 접속부를 대조했다. 아차산로 남서측 진입 차량의 직진 오른쪽인 남동측 교량 진입 도로 횡단 표시를 sw에 연결하고 북측 중심 근처·멀리 떨어진 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.676Z",
      "payloadSha256": "454148c3005819fd4e6a16ca58531a628de84655832ea71f3ba9fa456f2a603f",
      "quotaUsed": 139,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 219,
        "transmittedAt": 1796610694919
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037991",
        "latitude": 37.54663937,
        "longitude": 127.1061276,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3273",
    "name": "성동구치소",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%8F%99%EA%B5%AC%EC%B9%98%EC%86%8C,37.4993568,127.1261478",
    "roadReview": "오금로와 성동구치소 인근 남동측 도로의 회전된 도로축을 대조했다. 남동측 진입 차량의 직진 오른쪽인 오금로 북동측 주 횡단 표시를 se에 연결하고 다른 방향의 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.727Z",
      "payloadSha256": "76d21b8f8425970496ec9071de043de4f4677fcf4f979daadfeb8786bfcbc364",
      "quotaUsed": 140,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 1107,
        "transmittedAt": 1796610694705
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003327",
        "latitude": 37.49946565,
        "longitude": 127.1262833,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2627",
    "name": "관악노인복지관",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%80%EC%95%85%EB%85%B8%EC%9D%B8%EB%B3%B5%EC%A7%80%EA%B4%80,37.4924829,126.9267925",
    "roadReview": "보라매로와 관악노인복지관 서측 접속부의 도로축을 대조했다. 보라매로 북측 진입 차량의 직진 오른쪽인 서측 주 횡단 표시를 nt에 연결하고 교통섬 우회 통로·남측·북서측 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.778Z",
      "payloadSha256": "7851a7467a7bfe1b92d5578b68d5a2131c2b488f47c5bfeca5be3f10ea69fde2",
      "quotaUsed": 141,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 263,
        "transmittedAt": 1796610694985
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003860",
        "latitude": 37.49245512,
        "longitude": 126.9266014,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "31174",
    "name": "창원초교(연등)2",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%B0%BD%EC%9B%90%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1)2,37.6513773,127.043885",
    "roadReview": "노해로와 창원초교 인근 북측 도로의 접속부를 대조했다. 노해로 동측 진입 차량의 직진 오른쪽인 북측 횡단 표시를 et에 연결하고 본선 동측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.827Z",
      "payloadSha256": "01304a1da165c878dccabc2ea93be890c0d6fe5790e45c3ee737ab8d33a5e1ad",
      "quotaUsed": 142,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1240,
        "transmittedAt": 1796610694218
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017919",
        "latitude": 37.65149648,
        "longitude": 127.0439126,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2967",
    "name": "개나리아파트",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%9C%EB%82%98%EB%A6%AC%EC%95%84%ED%8C%8C%ED%8A%B8,37.4985434,127.0447139",
    "roadReview": "선릉로와 역삼로 개나리아파트의 도로축을 대조했다. 선릉로 남측 진입 차량의 직진 오른쪽인 역삼로 동측 주 횡단 표시를 st에 연결하고 다른 방향의 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.879Z",
      "payloadSha256": "6fffb22eaf459d3a2c3786ce60acecfce60c7e2258b811f27420f704ad05a79b",
      "quotaUsed": 143,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 547,
        "transmittedAt": 1796610694781
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037980",
        "latitude": 37.49859138,
        "longitude": 127.0450419,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3275",
    "name": "체육대",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%B4%EC%9C%A1%EB%8C%80,37.5174443,127.1317733",
    "roadReview": "오륜로와 체육대 동측 출입부의 회전된 도로축을 대조했다. 오륜로 남서측 진입 차량의 직진 오른쪽인 남동측 출입부 횡단 표시를 sw에 연결하고 북측 중심 근처·서측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.889Z",
      "payloadSha256": "e0d897af50c5ba991090fda25c9086bbeb505e5c6d925f1b50075d1c630c7630",
      "quotaUsed": 144,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 282,
        "transmittedAt": 1796610694207
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009081",
        "latitude": 37.51727088,
        "longitude": 127.1319955,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "1596",
    "name": "월계건강관리센터",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EA%B3%84%EA%B1%B4%EA%B0%95%EA%B4%80%EB%A6%AC%EC%84%BC%ED%84%B0,37.6314925,127.0610488",
    "roadReview": "월계로와 월계건강관리센터 남동측 접속로의 회전된 도로축을 대조했다. 월계로 남서측 진입 차량의 직진 오른쪽인 남동측 접속로 횡단 표시를 sw에 연결하고 북서측 공유·북동측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.940Z",
      "payloadSha256": "75723539fa1c114b348aaee3900d2eff182f838d2a1027e70924ac718a47103e",
      "quotaUsed": 145,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796610694266
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016954",
        "latitude": 37.63132285,
        "longitude": 127.061259,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2086",
    "name": "효창공원앞역",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%ED%9A%A8%EC%B0%BD%EA%B3%B5%EC%9B%90%EC%95%9E%EC%97%AD,37.539299,126.961377",
    "roadReview": "백범로와 효창공원앞역 남측 도로의 접속부를 대조했다. 백범로 서측 진입 차량의 직진 오른쪽인 남측 횡단 표시를 wt에 연결하고 본선 서측·북측 경계·동측 골목 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.950Z",
      "payloadSha256": "44266c71e8d68a4122a55b22f2543f22e117786ae9ae2f4cdc9ee3369e5c01aa",
      "quotaUsed": 146,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 552,
        "transmittedAt": 1796610694793
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012199",
        "latitude": 37.53908407,
        "longitude": 126.9613253,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4916",
    "name": "서리풀터널앞",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EB%A6%AC%ED%92%80%ED%84%B0%EB%84%90%EC%95%9E,37.4907988,127.0043729",
    "roadReview": "서초대로 서리풀터널앞의 지상 교차로와 남측 도로를 대조했다. 서초대로 서측 진입 차량의 직진 오른쪽인 남측 주 횡단 표시를 wt에 연결하고 북측 경계 시설·동측 별도 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.958Z",
      "payloadSha256": "0fa5861e887249a16096c99efeec1f30addf6fd5789b95a9f814b33c94e9ef5c",
      "quotaUsed": 147,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 33,
        "transmittedAt": 1796610694737
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000053560",
        "latitude": 37.49057506,
        "longitude": 127.0044273,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3934",
    "name": "대림우성2차아파트",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/65",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%A6%BC%EC%9A%B0%EC%84%B12%EC%B0%A8%EC%95%84%ED%8C%8C%ED%8A%B8,37.4948442,126.8999415",
    "roadReview": "도림로와 대림로 대림우성2차아파트의 회전된 도로축을 대조했다. 도림로 북동측 진입 차량의 직진 오른쪽인 대림로 북서측 주 횡단 표시를 ne에 연결하고 교통섬 우회 구간·다른 방향의 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:31:38.968Z",
      "payloadSha256": "ff2bacd0dd37b294a6e54982a897adb0fcb60c51a60e1acf0d8de7d647595c04",
      "quotaUsed": 148,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 1164,
        "transmittedAt": 1796610695101
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006028",
        "latitude": 37.49492792,
        "longitude": 126.8998395,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2456",
    "name": "연남동",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%B0%EB%82%A8%EB%8F%99,37.5621209,126.9273916",
    "roadReview": "연희로와 연남동 양측 접속로의 회전된 도로축을 대조했다. 남동측 진입 차량의 직진 오른쪽인 연희로 북동측 주 횡단 표시를 se에 연결하고 북서측 경계·남측 공유 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.180Z",
      "payloadSha256": "d7ded7f5289a9171ef4ea893b37ef7ea448252531211dc1c750e271544435d7c",
      "quotaUsed": 149,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 35,
        "transmittedAt": 1796611576225
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000054766",
        "latitude": 37.56220217,
        "longitude": 126.9274981,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2437",
    "name": "디지털2단지",
    "district": "금천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EB%94%94%EC%A7%80%ED%84%B82%EB%8B%A8%EC%A7%80,37.4779234,126.888051",
    "roadReview": "디지털로와 디지털2단지 북서측 접속로의 도로축을 대조했다. 북서측 진입 차량의 직진 오른쪽인 디지털로 남서측 주 횡단 표시를 nw에 연결하고 북서측 공유·남동측 경계·동측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.233Z",
      "payloadSha256": "e466c6b2011078a77a974c50b99243f064aaa5037371f1eeb66c62062f4b062a",
      "quotaUsed": 150,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 812,
        "transmittedAt": 1796611575918
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005269",
        "latitude": 37.47780346,
        "longitude": 126.8879057,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3914",
    "name": "도림사거리",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EB%A6%BC%EC%82%AC%EA%B1%B0%EB%A6%AC,37.506751,126.9013854",
    "roadReview": "도림사거리의 도신로와 신길로 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 북서측 주 횡단 표시를 ne에 연결하고 남서측·남측·동측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.284Z",
      "payloadSha256": "20d94b53287c649ade06a5cf8ea9cf761cf5a017b621d2f034284a4e7a070f51",
      "quotaUsed": 151,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 921,
        "transmittedAt": 1796611576181
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005910",
        "latitude": 37.50685663,
        "longitude": 126.9012575,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "209",
    "name": "수색교",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%83%89%EA%B5%90,37.5870096,126.8872464",
    "roadReview": "수색로와 수색교의 회전된 도로축을 대조했다. 수색로 북서측 진입 차량의 직진 오른쪽인 수색교 남서측 횡단 표시를 nw에 연결하고 북서측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.296Z",
      "payloadSha256": "7f4306b21941ca36627aaa484eb5963dcb091d2655f0196c1487b32c658189bc",
      "quotaUsed": 152,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796611576248
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019102",
        "latitude": 37.5868345,
        "longitude": 126.8870163,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "812",
    "name": "신한은행방학",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%ED%95%9C%EC%9D%80%ED%96%89%EB%B0%A9%ED%95%99,37.662863,127.0373728",
    "roadReview": "신한은행방학 인근의 주 도로와 남측 좁은 접속로를 대조했다. 남측 진입 차량의 직진 오른쪽인 동측 주 횡단 표시를 st에 연결하고 북측 공유·서측 경고·남측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.307Z",
      "payloadSha256": "cf38f2838220a5c8fe0626e520cc04f0be3ec3fad3b23cc754980ca972329762",
      "quotaUsed": 153,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 945,
        "transmittedAt": 1796611576049
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018043",
        "latitude": 37.66282907,
        "longitude": 127.0375898,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "30",
    "name": "강남세무서",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%EC%84%B8%EB%AC%B4%EC%84%9C,37.5181509,127.0464201",
    "roadReview": "학동로와 강남세무서 인근 양측 접속부를 대조했다. 남측 진입 차량의 직진 오른쪽인 학동로 동측 주 횡단 표시를 st에 연결하고 남측 접속로의 별도 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.317Z",
      "payloadSha256": "809202f0569ada651995183a98d7585744b7759bbb4a09dd50bedd45058917f5",
      "quotaUsed": 154,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 390,
        "transmittedAt": 1796611576381
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000029172",
        "latitude": 37.5181281,
        "longitude": 127.046565,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2483",
    "name": "홍남교",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%8D%EB%82%A8%EA%B5%90,37.5757805,126.9261452",
    "roadReview": "증가로와 홍남교 접속부의 회전된 도로축을 대조했다. 증가로 북서측 진입 차량의 직진 오른쪽인 남서측 주 횡단 표시를 nw에 연결하고 남쪽 고가·교량 진입부 및 다른 공유 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.328Z",
      "payloadSha256": "7030449efc3a1af22e7dfc6e3062d92aef2b51f0460e03090257d4c2feac2a16",
      "quotaUsed": 155,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 206,
        "transmittedAt": 1796611575799
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000827",
        "latitude": 37.57563505,
        "longitude": 126.9259695,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3020",
    "name": "역삼삼익아파트",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%82%BC%EC%82%BC%EC%9D%B5%EC%95%84%ED%8C%8C%ED%8A%B8,37.489594,127.04154",
    "roadReview": "논현로와 논현로51길 역삼삼익아파트 접속부를 대조했다. 논현로 북측 진입 차량의 직진 오른쪽인 서측 골목 횡단 표시를 nt에 연결하고 남측 본선 횡단 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.339Z",
      "payloadSha256": "20bb797f9223215ceec6e988a3969d015090029ed1fe08c08a1aee7ccf6e47b2",
      "quotaUsed": 156,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 296,
        "transmittedAt": 1796611575722
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035554",
        "latitude": 37.48961663,
        "longitude": 127.0413968,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2269",
    "name": "유통상가정문",
    "district": "금천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%9C%A0%ED%86%B5%EC%83%81%EA%B0%80%EC%A0%95%EB%AC%B8,37.4437887,126.9037745",
    "roadReview": "시흥대로와 유통상가정문 서측 출입부를 대조했다. 시흥대로 북측 진입 차량의 직진 오른쪽인 서측 출입부 횡단 표시를 nt에 연결하고 남측 주 도로 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.392Z",
      "payloadSha256": "951032ec582153e5e6ba2c3333445c3c9114b246334c0aed8e2cee10fd4f564e",
      "quotaUsed": 157,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 110,
        "transmittedAt": 1796611576229
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004434",
        "latitude": 37.44374403,
        "longitude": 126.9034926,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "675",
    "name": "성대시장",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%8C%80%EC%8B%9C%EC%9E%A5,37.5004512,126.9318875",
    "roadReview": "상도로와 성대시장 남동측 접속로의 회전된 도로축을 대조했다. 상도로 남서측 진입 차량의 직진 오른쪽인 남동측 골목 횡단 표시를 sw에 연결하고 남서측 본선 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.403Z",
      "payloadSha256": "6279dffbf9f9a9d143a3e1b08804728265a4b417cc2815d826dd8ecfb7625306",
      "quotaUsed": 158,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 97,
        "transmittedAt": 1796611575841
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006454",
        "latitude": 37.50034495,
        "longitude": 126.9320289,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3918",
    "name": "서라벌고교",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EB%9D%BC%EB%B2%8C%EA%B3%A0%EA%B5%90,37.6444531,127.076442",
    "roadReview": "한글비석로와 한글비석로5길 서라벌고교 접속부를 대조했다. 한글비석로 북측 진입 차량의 직진 오른쪽인 서측 도로 횡단 표시를 nt에 연결하고 북측 중심 근처·남측 본선 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.415Z",
      "payloadSha256": "99f4c8b4b81dd5d80263a5c4fbb0f007b2066c05307b215c08e77a56903890c5",
      "quotaUsed": 159,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 312,
        "transmittedAt": 1796611575860
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017168",
        "latitude": 37.64442399,
        "longitude": 127.0762622,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3455",
    "name": "암사정수센터",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%95%94%EC%82%AC%EC%A0%95%EC%88%98%EC%84%BC%ED%84%B0,37.558855,127.1440079",
    "roadReview": "양재대로와 고덕로 암사정수센터의 회전된 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 북서측 주 횡단 표시를 ne에 연결하고 남측 교통섬 우회 구간·다른 경고 및 경합 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.427Z",
      "payloadSha256": "1709dfc602d2aa02b46ea454088f3c171d5eb9b9b5d089ea3b742a4d0389628f",
      "quotaUsed": 160,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 484,
        "transmittedAt": 1796611575893
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046851",
        "latitude": 37.55896364,
        "longitude": 127.1438783,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2331",
    "name": "서울교통공사",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EA%B5%90%ED%86%B5%EA%B3%B5%EC%82%AC,37.5629029,127.0579578",
    "roadReview": "서울교통공사 사거리의 회전된 네 갈래 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 북서측 주 횡단 표시를 ne에 연결하고 남측 공유·북동측 별도 시설 및 교통섬 우회 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.478Z",
      "payloadSha256": "9204770271a7c52982e73811c75fb25af081ce27d61cf0f6a61241709182c0b7",
      "quotaUsed": 161,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 427,
        "transmittedAt": 1796611575594
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014408",
        "latitude": 37.56300625,
        "longitude": 127.0578198,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1339",
    "name": "중앙대후문",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EC%95%99%EB%8C%80%ED%9B%84%EB%AC%B8,37.5049937,126.9535861",
    "roadReview": "흑석로와 중앙대후문 남측 진입부를 대조했다. 흑석로 서측 진입 차량의 직진 오른쪽인 남측 접속부 횡단 표시를 wt에 연결하고 동측 중심 근처·서측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.528Z",
      "payloadSha256": "eae732a9888069019a0f9e17b40807bf0a510a88ae352fbe452e9a5385496dac",
      "quotaUsed": 162,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 697,
        "transmittedAt": 1796611575765
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024732",
        "latitude": 37.50488158,
        "longitude": 126.953557,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4863",
    "name": "진주아파트16동앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%A7%84%EC%A3%BC%EC%95%84%ED%8C%8C%ED%8A%B816%EB%8F%99%EC%95%9E,37.516218,127.1088371",
    "roadReview": "올림픽로와 진주아파트16동 앞 북측 출입부를 대조했다. 올림픽로 동측 진입 차량의 직진 오른쪽인 북측 접속로 횡단 표시를 et에 연결하고 주 도로 서측·동측 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.580Z",
      "payloadSha256": "db1ed73c36a5d5941322bf14a8dfcc2c0c0de6afb864b9477a915f04d4e3e43c",
      "quotaUsed": 163,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 272,
        "transmittedAt": 1796611576304
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022516",
        "latitude": 37.51639945,
        "longitude": 127.1087899,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2262",
    "name": "안국동사거리",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%95%88%EA%B5%AD%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5756094,126.9830054",
    "roadReview": "율곡로와 우정국로 안국동사거리의 도로축을 대조했다. 율곡로 서측 진입 차량의 직진 오른쪽인 우정국로 남측 주 횡단 표시를 wt에 연결하고 남서측 교통섬 우회 통로·서측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.632Z",
      "payloadSha256": "a48d687b1668a40d509da2424a8923c6c4447b916f2aa59b716b2fc6a3c0a1b3",
      "quotaUsed": 164,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 451,
        "transmittedAt": 1796611576427
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000026938",
        "latitude": 37.57526697,
        "longitude": 126.9829147,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2654",
    "name": "대방대림아파트",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%B0%A9%EB%8C%80%EB%A6%BC%EC%95%84%ED%8C%8C%ED%8A%B8,37.5092199,126.9239939",
    "roadReview": "여의대방로와 여의대방로47길 대방대림아파트 접속부를 대조했다. 여의대방로 북측 진입 차량의 직진 오른쪽인 서측 도로 횡단 표시를 nt에 연결하고 동측·북측 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.683Z",
      "payloadSha256": "d5a7bd90e777a20409ff3ef2d2ac220e31df81e859881923fe7fec90690debe5",
      "quotaUsed": 165,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 218,
        "transmittedAt": 1796611576230
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034850",
        "latitude": 37.5091731,
        "longitude": 126.9237137,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3591",
    "name": "DMC첨단산업센터",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/DMC%EC%B2%A8%EB%8B%A8%EC%82%B0%EC%97%85%EC%84%BC%ED%84%B0,37.584924,126.8843183",
    "roadReview": "가양대로와 DMC첨단산업센터 남동측 접속부의 회전된 도로축을 대조했다. 가양대로 남서측 진입 차량의 직진 오른쪽인 남동측 접속로 횡단 표시를 sw에 연결하고 북동측 주 도로 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.734Z",
      "payloadSha256": "e13ac959c010a900d8a7f25a585c946139f0af6b3546808ca3377dde051bf83a",
      "quotaUsed": 166,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 175,
        "transmittedAt": 1796611575609
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000023806",
        "latitude": 37.58474867,
        "longitude": 126.884524,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2362",
    "name": "이문파출소",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%B4%EB%AC%B8%ED%8C%8C%EC%B6%9C%EC%86%8C,37.5971196,127.0678696",
    "roadReview": "한천로와 한천로58길 이문파출소 인근 접속부를 대조했다. 한천로 남측 진입 차량의 직진 오른쪽인 동측 골목 횡단 표시를 st에 연결하고 더 북쪽 주 도로 횡단 구간·주유소 진입부와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.784Z",
      "payloadSha256": "92d45815ea507a4b9d60c730d72e5263d80cccf0410c9ac8bdc4448fd25b2df4",
      "quotaUsed": 167,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 207,
        "transmittedAt": 1796611576013
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019759",
        "latitude": 37.59715241,
        "longitude": 127.0680624,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3256",
    "name": "목동힐스테이트",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%A9%EB%8F%99%ED%9E%90%EC%8A%A4%ED%85%8C%EC%9D%B4%ED%8A%B8,37.521726,126.8582249",
    "roadReview": "신월로와 목동힐스테이트 남측 도로의 접속부를 대조했다. 신월로 서측 진입 차량의 직진 오른쪽인 남측 도로 횡단 표시를 wt에 연결하고 본선 서측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:19.834Z",
      "payloadSha256": "b4e0fc10ec30d4f8a355947b8536f6bd873b9d1eab77e15be910f66e8a370407",
      "quotaUsed": 168,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796611576405
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040496",
        "latitude": 37.52156718,
        "longitude": 126.8582682,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "66",
    "name": "둔촌종합상가",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EB%91%94%EC%B4%8C%EC%A2%85%ED%95%A9%EC%83%81%EA%B0%80,37.5254233,127.1353866",
    "roadReview": "양재대로와 둔촌종합상가 동측 출입부를 대조했다. 양재대로 남측 진입 차량의 직진 오른쪽인 동측 접속부 횡단 표시를 st에 연결하고 본선 북측 경계·남측 중심 근처 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.050Z",
      "payloadSha256": "c35b554b245124a5be0b7c5cb9e4a7e6aabfefd1543825a7f3d8e18c3443a6b8",
      "quotaUsed": 169,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 16,
        "transmittedAt": 1796611577798
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010425",
        "latitude": 37.52549053,
        "longitude": 127.1357784,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "477",
    "name": "역촌사거리",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%B4%8C%EC%82%AC%EA%B1%B0%EB%A6%AC,37.6088169,126.9206915",
    "roadReview": "진흥로와 역촌사거리 북동측 도로의 회전된 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 진흥로 북서측 주 횡단 표시를 ne에 연결하고 북동측·남측 공유 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.101Z",
      "payloadSha256": "47d5193f113e591fbd1b3250c46149476387285b4eb55c034e95a5453237b199",
      "quotaUsed": 170,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 267,
        "transmittedAt": 1796611577683
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000729",
        "latitude": 37.60893474,
        "longitude": 126.9205538,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "21089",
    "name": "노해근린공원(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%ED%95%B4%EA%B7%BC%EB%A6%B0%EA%B3%B5%EC%9B%90(%EC%97%B0%EB%93%B1),37.6477313,127.0700613",
    "roadReview": "중계로와 노해근린공원 동측 구민체육시설 출입부를 대조했다. 중계로 남측 진입 차량의 직진 오른쪽인 동측 접속부 횡단 표시를 st에 연결하고 북측 본선의 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.152Z",
      "payloadSha256": "027c494479b1abce170fd8e36e7833b0dfb6a5930b2ad69ad3214c66cfa308cd",
      "quotaUsed": 171,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 235,
        "transmittedAt": 1796611577944
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017238",
        "latitude": 37.64769763,
        "longitude": 127.070255,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1914",
    "name": "워커힐아파트",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%8C%EC%BB%A4%ED%9E%90%EC%95%84%ED%8C%8C%ED%8A%B8,37.5480903,127.1070931",
    "roadReview": "아차산로와 워커힐아파트 남동측 도로의 회전된 도로축을 대조했다. 남동측 진입 차량의 직진 오른쪽인 아차산로 북동측 주 횡단 표시를 se에 연결하고 서측·동측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.204Z",
      "payloadSha256": "51502cc947ab6f90b9256395bff2f336b9a6cdd6605db2721dbfe970d2d3f95d",
      "quotaUsed": 172,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 736,
        "transmittedAt": 1796611578200
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038948",
        "latitude": 37.54827859,
        "longitude": 127.1073513,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "653",
    "name": "KEC앞삼거리",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/KEC%EC%95%9E%EC%82%BC%EA%B1%B0%EB%A6%AC,37.4770559,127.0428556",
    "roadReview": "매헌로와 마방로10길 KEC앞삼거리의 회전된 도로축을 대조했다. 매헌로 남서측 진입 차량의 직진 오른쪽인 마방로10길 남동측 횡단 표시를 sw에 연결하고 북동측·남서측 본선 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.255Z",
      "payloadSha256": "c2caf965c849e471dc6a661fc3186072e795a4467b4561f31a3fd61528f1c339",
      "quotaUsed": 173,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 569,
        "transmittedAt": 1796611577914
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006661",
        "latitude": 37.47696447,
        "longitude": 127.0429813,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "731",
    "name": "국민은행상도",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EB%AF%BC%EC%9D%80%ED%96%89%EC%83%81%EB%8F%84,37.5042177,126.9379256",
    "roadReview": "상도로와 국민은행상도 북서측 접속부의 회전된 도로축을 대조했다. 상도로 북동측 진입 차량의 직진 오른쪽인 북서측 접속로 횡단 표시를 ne에 연결하고 남서측 본선 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.307Z",
      "payloadSha256": "4bc994a984460735cc2456f2a33387502d781f9f7545f9ce94cebf8414ee7c21",
      "quotaUsed": 174,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 184,
        "transmittedAt": 1796611577862
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006569",
        "latitude": 37.50430266,
        "longitude": 126.9378087,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "985",
    "name": "한성대입구역",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%84%B1%EB%8C%80%EC%9E%85%EA%B5%AC%EC%97%AD,37.5884849,127.0061562",
    "roadReview": "동소문로와 삼선교로 한성대입구역의 회전된 도로축을 대조했다. 삼선교로 북서측 진입 차량의 직진 오른쪽인 동소문로 남서측 주 횡단 표시를 nw에 연결하고 끝부분 교통섬 우회 통로·북측 공유·동측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.357Z",
      "payloadSha256": "3ea16caa5d8fd024e522b357d19f1d02031d01769cd197cdcedc057bdd066b41",
      "quotaUsed": 175,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 57,
        "transmittedAt": 1796611578476
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000043893",
        "latitude": 37.58834154,
        "longitude": 127.0059583,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3594",
    "name": "은평수협앞",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%ED%8F%89%EC%88%98%ED%98%91%EC%95%9E,37.6024184,126.9264538",
    "roadReview": "서오릉로와 녹번로 은평수협앞의 회전된 도로축을 대조했다. 녹번로 북동측 진입 차량의 직진 오른쪽인 서오릉로 북서측 주 횡단 표시를 ne에 연결하고 다른 방향의 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.408Z",
      "payloadSha256": "be31834e9fde25534b338dc36077f1ddc35f0ba51b9f43ac4a95b2e14ecd158a",
      "quotaUsed": 176,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 902,
        "transmittedAt": 1796611577861
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000181",
        "latitude": 37.60252578,
        "longitude": 126.9263053,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1149",
    "name": "신월초교입구",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%9B%94%EC%B4%88%EA%B5%90%EC%9E%85%EA%B5%AC,37.5405044,126.8362387",
    "roadReview": "화곡로와 화곡로20길 신월초교입구의 도로축을 대조했다. 화곡로 서측 진입 차량의 직진 오른쪽인 남측 접속로 횡단 표시를 wt에 연결하고 본선 서측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.460Z",
      "payloadSha256": "2c668d1b33731f6b4cd8b82fe0cd27edd25e63ad9b84127662a87f2522c006fc",
      "quotaUsed": 177,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 489,
        "transmittedAt": 1796611578103
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012368",
        "latitude": 37.54031428,
        "longitude": 126.8362924,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2131",
    "name": "석촌호수북단",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9D%EC%B4%8C%ED%98%B8%EC%88%98%EB%B6%81%EB%8B%A8,37.511155,127.1018296",
    "roadReview": "송파대로와 잠실로 석촌호수북단의 회전된 도로축을 대조했다. 송파대로 북서측 진입 차량의 직진 오른쪽인 잠실로 남서측 주 횡단 표시를 nw에 연결하고 교통섬 우회 구간·남측·동측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.510Z",
      "payloadSha256": "6926424fe5670d0e033d4bbeb6b4a1530bbf145ed2b3a914fd6e1520b7f8214d",
      "quotaUsed": 178,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 975,
        "transmittedAt": 1796611578248
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002888",
        "latitude": 37.51093405,
        "longitude": 127.1015231,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3182",
    "name": "동부주유소",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%B6%80%EC%A3%BC%EC%9C%A0%EC%86%8C,37.5516306,127.047289",
    "roadReview": "광나루로와 동부주유소 남측 접속부를 대조했다. 광나루로 서측 진입 차량의 직진 오른쪽인 남측 도로 횡단 표시를 wt에 연결하고 북쪽 고가 도로·본선 서측의 별도 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.560Z",
      "payloadSha256": "24fd89dc8cf0cf126737c5e935ca791781df82bf4b4a21a61077980f597a92a1",
      "quotaUsed": 179,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 737,
        "transmittedAt": 1796611578160
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000050232",
        "latitude": 37.55147352,
        "longitude": 127.047334,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2310",
    "name": "공항전화국",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%B5%ED%95%AD%EC%A0%84%ED%99%94%EA%B5%AD,37.5607672,126.816535",
    "roadReview": "공항대로와 공항전화국 북측 도로의 지상 접속부를 대조했다. 공항대로 동측 진입 차량의 직진 오른쪽인 북측 주 횡단 표시를 et에 연결하고 중앙 분리 구간·교통섬 우회 통로·본선 양측의 다른 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.570Z",
      "payloadSha256": "21713744543a8063fa13a6d0b723629a3ddc7bc6765469e024cc48eb53abf958",
      "quotaUsed": 180,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 45,
        "transmittedAt": 1796611577714
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019875",
        "latitude": 37.5609497,
        "longitude": 126.8164827,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2277",
    "name": "서남물재생센터",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/67",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EB%82%A8%EB%AC%BC%EC%9E%AC%EC%83%9D%EC%84%BC%ED%84%B0,37.5729567,126.8258234",
    "roadReview": "양천로와 마곡서로 서남물재생센터 접속부의 도로축을 대조했다. 양천로 서측 진입 차량의 직진 오른쪽인 마곡서로 남측 횡단 표시를 wt에 연결하고 본선 양측의 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T02:46:21.622Z",
      "payloadSha256": "3244182ba6d00c63e9298c315a11c93f5a9f1645ecabbe885cbed463b5683176",
      "quotaUsed": 181,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 951,
        "transmittedAt": 1796611577658
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041778",
        "latitude": 37.57278242,
        "longitude": 126.8257734,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "49",
    "name": "신사역",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%82%AC%EC%97%AD,37.5161259,127.019562",
    "roadReview": "신사역 강남대로와 도산대로의 기울어진 도로축을 대조했다. 남측 진입 차량의 직진 오른쪽인 동측 주 횡단 표시를 st에 연결하고 북동측·북측·남서측 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:00:59.892Z",
      "payloadSha256": "bb3547dace4c72ddabf196becda0a47b2ab47b375496371bc85abcb412ff8cc9",
      "quotaUsed": 182,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 533,
        "transmittedAt": 1796612454646
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044902",
        "latitude": 37.51616857,
        "longitude": 127.0197965,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2169",
    "name": "동성아파트앞",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EC%84%B1%EC%95%84%ED%8C%8C%ED%8A%B8%EC%95%9E,37.6103746,127.0961296",
    "roadReview": "동성아파트앞 신내로와 양측 접속로를 대조했다. 동측 진입 차량의 직진 오른쪽인 북측 주 횡단 표시를 et에 연결하고 남측 본선·서측 경계 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:00:59.906Z",
      "payloadSha256": "f2ea28998049ca6e280d649fcda7879f154cbcc3bb12c1c31176e2abbb391380",
      "quotaUsed": 183,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 224,
        "transmittedAt": 1796612454814
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016821",
        "latitude": 37.6105155,
        "longitude": 127.0961705,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2906",
    "name": "덕수궁앞",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EB%8D%95%EC%88%98%EA%B6%81%EC%95%9E,37.5649396,126.9771763",
    "roadReview": "덕수궁앞 세종대로와 소공로 접속부를 대조했다. 동측 진입 차량의 직진 오른쪽인 북측 세종대로 주 횡단 표시를 et에 연결하고 동측 소공로 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:00:59.955Z",
      "payloadSha256": "e5a3b00395d283c94e0cbf006c9468eebc2f1e6edd3f213f039a41b271bc4928",
      "quotaUsed": 184,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 381,
        "transmittedAt": 1796612454443
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040206",
        "latitude": 37.56518363,
        "longitude": 126.9772471,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1088",
    "name": "강월초교입구",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%9B%94%EC%B4%88%EA%B5%90%EC%9E%85%EA%B5%AC,37.5170546,126.8394136",
    "roadReview": "강월초교입구 신월로와 남북 접속로를 대조했다. 남측 진입 차량의 직진 오른쪽인 동측 주 횡단 표시를 st에 연결하고 북측·남측·남서측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.006Z",
      "payloadSha256": "e04a42b2fc350b061dfcb4a6039092ed945581f63afeb00af9dda5f9fd6f38a0",
      "quotaUsed": 185,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 592,
        "transmittedAt": 1796612454169
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041013",
        "latitude": 37.51711796,
        "longitude": 126.8397537,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2359",
    "name": "삼육서울병원앞",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%9C%A1%EC%84%9C%EC%9A%B8%EB%B3%91%EC%9B%90%EC%95%9E,37.590194,127.0624921",
    "roadReview": "삼육서울병원앞 망우로와 남측 접속로를 대조했다. 망우로 서측 진입 차량의 직진 오른쪽인 남측 접속부의 주 횡단 표시를 wt에 연결하고 남서측 끝부분 후보와 더 남쪽 별도 횡단 구간을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.057Z",
      "payloadSha256": "9f0b28a574e014b6c3d1cf5840b094e92077cc11fc36ff689fbd987e88741011",
      "quotaUsed": 186,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 113,
        "transmittedAt": 1796612454624
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000023518",
        "latitude": 37.58998919,
        "longitude": 127.0624313,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4813",
    "name": "유플러스마곡사옥",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%9C%A0%ED%94%8C%EB%9F%AC%EC%8A%A4%EB%A7%88%EA%B3%A1%EC%82%AC%EC%98%A5,37.5612515,126.8336144",
    "roadReview": "유플러스마곡사옥 마곡동로와 양측 접속로를 대조했다. 북측 진입 차량의 직진 오른쪽인 서측 접속부 횡단 표시를 nt에 연결하고 동측 경고·남측 공유·북측 중심 근처 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.107Z",
      "payloadSha256": "9b85671af6618abfb6e0568c8747fd6a5730bd55891c3b1dfc1174e2d042c053",
      "quotaUsed": 187,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 949,
        "transmittedAt": 1796612454623
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049571",
        "latitude": 37.5612106,
        "longitude": 126.833397,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3984",
    "name": "뱅뱅사거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EB%B1%85%EB%B1%85%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4895791,127.0316412",
    "roadReview": "뱅뱅사거리 강남대로와 도곡로의 기울어진 도로축을 대조했다. 서측 진입 차량의 직진 오른쪽인 강남대로 남측 주 횡단 표시를 wt에 연결하고 북측·동측·남서측 다른 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.157Z",
      "payloadSha256": "5f0278bb305e09c8d85e4cdf84006f0003098272c84790374f5e19069c308061",
      "quotaUsed": 188,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796612454014
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015462",
        "latitude": 37.48930403,
        "longitude": 127.0317244,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "748",
    "name": "신한은행갈현",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%ED%95%9C%EC%9D%80%ED%96%89%EA%B0%88%ED%98%84,37.6233521,126.9198587",
    "roadReview": "신한은행갈현 통일로와 통일로87길 접속부를 대조했다. 북측 진입 차량의 직진 오른쪽인 서측 골목 횡단 표시를 nt에 연결하고 본선 북측·동측 다른 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.207Z",
      "payloadSha256": "c46eec3bab713037d02045aa5eb05e3efcb3dd3918a9aa07323a33493800e562",
      "quotaUsed": 189,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 565,
        "transmittedAt": 1796612454636
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000576",
        "latitude": 37.62331088,
        "longitude": 126.9196428,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3676",
    "name": "도봉산역삼거리",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EB%B4%89%EC%82%B0%EC%97%AD%EC%82%BC%EA%B1%B0%EB%A6%AC,37.6874041,127.0458029",
    "roadReview": "도봉산역삼거리 도봉로와 도봉산길 접속부를 대조했다. 북측 진입 차량의 직진 오른쪽인 서측 도봉산길 횡단 표시를 nt에 연결하고 도봉로 남측 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.258Z",
      "payloadSha256": "756bb6d0f8a328b2630fb33ab401f4a3f239d8fd6f1c26f40cb05cbb6c6bddd6",
      "quotaUsed": 190,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 315,
        "transmittedAt": 1796612454995
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017287",
        "latitude": 37.68736967,
        "longitude": 127.0456235,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "198",
    "name": "신도림역",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EB%8F%84%EB%A6%BC%EC%97%AD,37.5102262,126.8903682",
    "roadReview": "신도림역 경인로와 북서측 접속부의 회전된 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 북서측 접속로 횡단 표시를 ne에 연결하고 경인로 남서측 시설과 철도·역 출입 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.309Z",
      "payloadSha256": "1a5cb11546eace23171de635e3fc81aa1a482567410635f2291b83ae857fbabe",
      "quotaUsed": 191,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 563,
        "transmittedAt": 1796612454897
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034497",
        "latitude": 37.51035816,
        "longitude": 126.8902226,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "424",
    "name": "우이교",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%B0%EC%9D%B4%EA%B5%90,37.6431317,127.0311741",
    "roadReview": "우이교 우이천로의 회전된 도로축을 대조했다. 남동측 진입 차량의 직진 오른쪽인 북동측 주 횡단 표시를 se에 연결하고 북서측 경계·남동측 공유 시설과 교량 바깥 시설을 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.360Z",
      "payloadSha256": "3a3fe24d72b490b2c12ff98818bc215c19eb30e19a4eb2bdbbbc0a0fffb71715",
      "quotaUsed": 192,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 239,
        "transmittedAt": 1796612454437
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018120",
        "latitude": 37.64323064,
        "longitude": 127.0312831,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "3295",
    "name": "문정동현대아파트",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EB%AC%B8%EC%A0%95%EB%8F%99%ED%98%84%EB%8C%80%EC%95%84%ED%8C%8C%ED%8A%B8,37.4915118,127.126271",
    "roadReview": "문정동현대아파트 송이로와 동남로의 회전된 도로축을 대조했다. 남서측 진입 차량의 직진 오른쪽인 송이로 남동측 주 횡단 표시를 sw에 연결하고 북서측·남서측·동측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.410Z",
      "payloadSha256": "729066d3d8b54ba92a0f00f23decd2a90121047dbe97195805e3f42d48325b2d",
      "quotaUsed": 193,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 1330,
        "transmittedAt": 1796612454039
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009973",
        "latitude": 37.49133014,
        "longitude": 127.1264693,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "1531",
    "name": "서빙고역",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EB%B9%99%EA%B3%A0%EC%97%AD,37.5202893,126.9906666",
    "roadReview": "서빙고역 서빙고로와 북측 접속로를 대조했다. 동측 진입 차량의 직진 오른쪽인 북측 접속로 횡단 표시를 et에 연결하고 서측 본선 시설과 철도 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.461Z",
      "payloadSha256": "032e8cf9ff1919d56f5c9c08fb09b9ad1124f0b074113b166c2b63372a6808f8",
      "quotaUsed": 194,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1049,
        "transmittedAt": 1796612454375
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015608",
        "latitude": 37.52053367,
        "longitude": 126.9907442,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "265",
    "name": "동대문차량보관소",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%8C%80%EB%AC%B8%EC%B0%A8%EB%9F%89%EB%B3%B4%EA%B4%80%EC%86%8C,37.5886415,127.0685567",
    "roadReview": "동대문차량보관소 장한로와 장안벚꽃로 접속부를 대조했다. 남서측 진입 차량의 직진 오른쪽인 남동측 접속로 횡단 표시를 sw에 연결하고 남서측 본선 시설·보행교 표기와 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.470Z",
      "payloadSha256": "ca8887a65d057f8ba17bb103e75137ffe7074431719b8f0350b086fa06b4438f",
      "quotaUsed": 195,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 764,
        "transmittedAt": 1796612454132
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016454",
        "latitude": 37.58853987,
        "longitude": 127.0687058,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3552",
    "name": "고덕자이남문",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EB%8D%95%EC%9E%90%EC%9D%B4%EB%82%A8%EB%AC%B8,37.5507125,127.1705914",
    "roadReview": "고덕자이남문 구천면로와 구천면로21길 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 남측 좁은 접속로 횡단 표시를 wt에 연결하고 본선 양측 및 더 동쪽 경고·공유 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.478Z",
      "payloadSha256": "a2d7f3f880bdfe2eca30419f3a9b3de306c7aae87d06aa2475bc2d3a2014878b",
      "quotaUsed": 196,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 545,
        "transmittedAt": 1796612454863
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010016",
        "latitude": 37.55056168,
        "longitude": 127.1706406,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3052",
    "name": "툇마루집",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%ED%88%87%EB%A7%88%EB%A3%A8%EC%A7%91,37.4973722,127.0318433",
    "roadReview": "툇마루집 테헤란로8길과 강남대로84길 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 남측 주 횡단 표시를 wt에 연결하고 북측 주 횡단 표시·중심 근처 후보를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.487Z",
      "payloadSha256": "1d503eaa1c871098a89da78b5988780af89e5ec36f420246126d3502fc5a1a6c",
      "quotaUsed": 197,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 249,
        "transmittedAt": 1796612454606
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007491",
        "latitude": 37.49722402,
        "longitude": 127.0318917,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2136",
    "name": "가락시장역",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%80%EB%9D%BD%EC%8B%9C%EC%9E%A5%EC%97%AD,37.4925242,127.1187249",
    "roadReview": "가락시장역 송파대로와 중대로의 회전된 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 송파대로 북서측 주 횡단 표시를 ne에 연결하고 남측·동측 별도 시설과 지하철 출입 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.537Z",
      "payloadSha256": "bce5c17efd7838e152e9a32c5f62fcebc27fd5fcf907b5cb62bca72777f036e0",
      "quotaUsed": 198,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 65,
        "transmittedAt": 1796612454048
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000032288",
        "latitude": 37.49276943,
        "longitude": 127.1184627,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3051",
    "name": "역삼우체국",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%82%BC%EC%9A%B0%EC%B2%B4%EA%B5%AD,37.4957476,127.0326202",
    "roadReview": "역삼우체국 테헤란로8길과 논현로79길 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 남측 주 횡단 표시를 wt에 연결하고 북측 본선 및 중심 근처 후보를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.586Z",
      "payloadSha256": "5b1e77ad7bf111c200ddb799a1728d3e853207c2b38837ab8db83275b2d3e591",
      "quotaUsed": 199,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 245,
        "transmittedAt": 1796612455018
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007493",
        "latitude": 37.49559571,
        "longitude": 127.0326707,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3030",
    "name": "개포고교",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%9C%ED%8F%AC%EA%B3%A0%EA%B5%90,37.4848228,127.0580197",
    "roadReview": "개포고교 개포로와 선릉로의 회전된 도로축을 대조했다. 남동측 진입 차량의 직진 오른쪽인 개포로 북동측 횡단 표시를 se에 연결하고 북서측·남서측·남동측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.635Z",
      "payloadSha256": "c7e7cf10c3df0c7cbf447f430765865c995607719c318679d175323b3f07c983",
      "quotaUsed": 200,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 681,
        "transmittedAt": 1796612454996
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008146",
        "latitude": 37.48506793,
        "longitude": 127.0582809,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2167",
    "name": "농협전농지점",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EB%86%8D%ED%98%91%EC%A0%84%EB%86%8D%EC%A7%80%EC%A0%90,37.5751386,127.049178",
    "roadReview": "농협전농지점 답십리로와 접속로의 회전된 도로축을 대조했다. 남서측 진입 차량의 직진 오른쪽인 답십리로 남동측 주 횡단 표시를 sw에 연결하고 북동측·북서측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:00.645Z",
      "payloadSha256": "8132d6ead66f9d426c945c9a95ecd37981f185f7885e14efef54d56b3f3e7f4c",
      "quotaUsed": 201,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 204,
        "transmittedAt": 1796612454368
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046513",
        "latitude": 37.5750199,
        "longitude": 127.049304,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3556",
    "name": "농심본사",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EB%86%8D%EC%8B%AC%EB%B3%B8%EC%82%AC,37.497474,126.9190012",
    "roadReview": "농심본사 여의대방로와 남측 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 남측 접속부 횡단 표시를 wt에 연결하고 같은 접속부 끝부분 후보·서측 본선 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:01.842Z",
      "payloadSha256": "e4a10dbe4dab0d9471b61499a0f90fc20a65c7087fc25559bc44c5fad460ad9d",
      "quotaUsed": 202,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 17,
        "transmittedAt": 1796612457497
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006018",
        "latitude": 37.49729212,
        "longitude": 126.9190627,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3073",
    "name": "용산공고",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%A9%EC%82%B0%EA%B3%B5%EA%B3%A0,37.5246945,126.967947",
    "roadReview": "용산공고 서빙고로와 북동측 접속로의 회전된 도로축을 대조했다. 남동측 진입 차량의 직진 오른쪽인 북동측 접속로 횡단 표시를 se에 연결하고 북서측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:01.850Z",
      "payloadSha256": "2501dc403d5b0a8d3f5748911b51b9ddac1914c0b90b84687c24cd4fdc7ab0c3",
      "quotaUsed": 203,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796612457455
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003473",
        "latitude": 37.52482661,
        "longitude": 126.9680865,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "3132",
    "name": "개봉동",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%9C%EB%B4%89%EB%8F%99,37.4973725,126.8565783",
    "roadReview": "개봉동 경인로와 개봉로의 도로축을 대조했다. 남측 진입 차량의 직진 오른쪽인 경인로 동측 주 횡단 표시를 st에 연결하고 서측 공유·북측·남측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:01.859Z",
      "payloadSha256": "84d9a46107e63de394bd9e36b4da4814bed25573696fbfa02f5fac78e77e1026",
      "quotaUsed": 204,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 207,
        "transmittedAt": 1796612457692
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005337",
        "latitude": 37.49733179,
        "longitude": 126.856768,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "811",
    "name": "북서울꿈의숲동문",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EB%B6%81%EC%84%9C%EC%9A%B8%EA%BF%88%EC%9D%98%EC%88%B2%EB%8F%99%EB%AC%B8,37.6195896,127.0447256",
    "roadReview": "북서울꿈의숲동문 월계로와 북서울꿈의숲로의 회전된 도로축을 대조했다. 남서측 진입 차량의 직진 오른쪽인 남동측 접속로 횡단 표시를 sw에 연결하고 북동측·남서측 본선 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:01.908Z",
      "payloadSha256": "791668d8af23d7030f52f42ca014cd1ae57fb222ad015b71730758ceb4180d1a",
      "quotaUsed": 205,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 250,
        "transmittedAt": 1796612457666
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017218",
        "latitude": 37.61945399,
        "longitude": 127.0449334,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2253",
    "name": "신정2단지입구",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/69",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%A0%952%EB%8B%A8%EC%A7%80%EC%9E%85%EA%B5%AC,37.514553,126.8312365",
    "roadReview": "신정2단지입구 신월로와 북측 접속로를 대조했다. 동측 진입 차량의 직진 오른쪽인 북측 접속로 횡단 표시를 et에 연결하고 본선 서측·남측 공유 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T03:01:01.960Z",
      "payloadSha256": "67e5faec067caabe789ac188ef306623b5f89c1ed93e1646829f77ec1a94c23d",
      "quotaUsed": 206,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 5,
        "transmittedAt": 1796612457642
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035762",
        "latitude": 37.51470565,
        "longitude": 126.8311815,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "878",
    "name": "면목4치안센터",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EB%A9%B4%EB%AA%A94%EC%B9%98%EC%95%88%EC%84%BC%ED%84%B0,37.5741564,127.0800345",
    "roadReview": "면목4치안센터 동일로와 면목로27길 접속부를 대조했다. 남측 진입 차량의 직진 오른쪽인 동측 골목 횡단 표시를 st에 연결하고 본선 북측 중심 근처 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:24.876Z",
      "payloadSha256": "72f164b77a9a6f8fefa25264322cd9988629cbc602d028e208e857470ef6ca07",
      "quotaUsed": 207,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 79,
        "transmittedAt": 1796652742184
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016246",
        "latitude": 37.57411556,
        "longitude": 127.0802134,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "858",
    "name": "성북구청입구",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%B6%81%EA%B5%AC%EC%B2%AD%EC%9E%85%EA%B5%AC,37.5918135,127.0132149",
    "roadReview": "성북구청입구 동소문로와 북서측 접속부를 대조했다. 북서측 진입 차량의 직진 오른쪽인 동소문로 남서측 주 횡단 표시를 nw에 연결하고 북측 여러 공유 후보·동측 경계·남동측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:24.926Z",
      "payloadSha256": "7c8b51165b6459b6af7daedde94f89d760e2cb5df911a3891b2b270174cd8a2d",
      "quotaUsed": 208,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 231,
        "transmittedAt": 1796652742436
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015792",
        "latitude": 37.59160246,
        "longitude": 127.0128828,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "415",
    "name": "두산약국삼거리",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EB%91%90%EC%82%B0%EC%95%BD%EA%B5%AD%EC%82%BC%EA%B1%B0%EB%A6%AC,37.6348285,127.0255129",
    "roadReview": "두산약국삼거리 덕릉로와 북서측 접속부를 대조했다. 덕릉로 동측 진입 차량의 직진 오른쪽인 북측 접속부 횡단 표시를 et에 연결하고 본선 양측 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:24.977Z",
      "payloadSha256": "1c6377f72293ab7a86fa04b0f66c12b1a6efe8319009aab7f0d730302e1f034d",
      "quotaUsed": 209,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 217,
        "transmittedAt": 1796652742686
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018780",
        "latitude": 37.63492636,
        "longitude": 127.0254767,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3733",
    "name": "영등포경찰서",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%93%B1%ED%8F%AC%EA%B2%BD%EC%B0%B0%EC%84%9C,37.526111,126.902851",
    "roadReview": "영등포경찰서 국회대로와 영신로의 지상 접속부를 대조했다. 국회대로 서측 진입 차량의 직진 오른쪽인 영신로 남측 횡단 표시를 wt에 연결하고 본선 시설·신월여의지하도로 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.030Z",
      "payloadSha256": "9e1ad4cdbaa98b504826bb042fc3567821a378484f2bd703707eda49456309f3",
      "quotaUsed": 210,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 348,
        "transmittedAt": 1796652742597
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012752",
        "latitude": 37.52582209,
        "longitude": 126.9027439,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "928",
    "name": "신가초교앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EA%B0%80%EC%B4%88%EA%B5%90%EC%95%9E,37.5003121,127.1187739",
    "roadReview": "신가초교앞 양재대로와 송이로의 회전된 도로축을 대조했다. 북서측 진입 차량의 직진 오른쪽인 양재대로 남서측 주 횡단 표시를 nw에 연결하고 북서측 공유·동측·남동측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.086Z",
      "payloadSha256": "f073392b366e4be8058c2bd6a9772a5074249525832526b9c394709a1166bfbf",
      "quotaUsed": 211,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 1272,
        "transmittedAt": 1796652742958
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038322",
        "latitude": 37.50011481,
        "longitude": 127.1185756,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "2183",
    "name": "신정푸른마을입구",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%A0%95%ED%91%B8%EB%A5%B8%EB%A7%88%EC%9D%84%EC%9E%85%EA%B5%AC,37.5151336,126.8332729",
    "roadReview": "신정푸른마을입구 신월로와 남측 접속로를 대조했다. 서측 진입 차량의 직진 오른쪽인 남측 접속로 횡단 표시를 wt에 연결하고 본선 양측 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.098Z",
      "payloadSha256": "b5547bea9a063d4208dfe686c0e33be63e81f775895ff90e9ecb8fe7ab5087c7",
      "quotaUsed": 212,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 229,
        "transmittedAt": 1796652742693
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035759",
        "latitude": 37.51493349,
        "longitude": 126.8333476,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "91",
    "name": "율현삼거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%9C%A8%ED%98%84%EC%82%BC%EA%B1%B0%EB%A6%AC,37.4676753,127.1203834",
    "roadReview": "율현삼거리 헌릉로와 밤고개로25길의 회전된 도로축을 대조했다. 헌릉로 북동측 진입 차량의 직진 오른쪽인 북서측 접속로 횡단 표시를 ne에 연결하고 남서측 본선 시설·위례터널 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.111Z",
      "payloadSha256": "432790ee687aec01bdb2edf70d9e0f60fa53d649b971825812e47b500782387e",
      "quotaUsed": 213,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 235,
        "transmittedAt": 1796652742509
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008157",
        "latitude": 37.46783507,
        "longitude": 127.1202237,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "4871",
    "name": "힐스테이트청량리",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%ED%9E%90%EC%8A%A4%ED%85%8C%EC%9D%B4%ED%8A%B8%EC%B2%AD%EB%9F%89%EB%A6%AC,37.5783291,127.0432114",
    "roadReview": "힐스테이트청량리 왕산로의 굽은 본선과 남서측 접속로를 대조했다. 북서측 진입 차량의 직진 오른쪽인 남서측 접속부 횡단 표시를 nw에 연결하고 북서측 본선·남동측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.161Z",
      "payloadSha256": "3eacdb8d74fca356dcd2c2089a9b3b1b2a240f8cde3f4224a27fe800199a6227",
      "quotaUsed": 214,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 535,
        "transmittedAt": 1796652742887
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000053270",
        "latitude": 37.57822333,
        "longitude": 127.0431064,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1525",
    "name": "목동13.14단지",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%A9%EB%8F%9913.14%EB%8B%A8%EC%A7%80,37.5140373,126.8697183",
    "roadReview": "목동13.14단지 목동동로와 목동동로8길의 지상 도로축을 대조했다. 남측 진입 차량의 직진 오른쪽인 동측 접속부 횡단 표시를 st에 연결하고 서측·북측 시설 및 남서쪽 철도 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.171Z",
      "payloadSha256": "0aecd00b8dbee006b2bc84f50b6cdd93baf5439ff86c0c092897276a3110e52a",
      "quotaUsed": 215,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 266,
        "transmittedAt": 1796652742382
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000028697",
        "latitude": 37.51409201,
        "longitude": 126.8699461,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2042",
    "name": "가양3.5단지",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%80%EC%96%913.5%EB%8B%A8%EC%A7%80,37.5628915,126.8517449",
    "roadReview": "가양3.5단지 양천로와 허준로의 회전된 도로축을 대조했다. 남서측 진입 차량의 직진 오른쪽인 양천로 남동측 주 횡단 표시를 sw에 연결하고 북측·남서측 다수 공유 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.180Z",
      "payloadSha256": "fd188b4e1a67410d28023d2b00d3763270ec19c39f33be8f208bb3d6c956871b",
      "quotaUsed": 216,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 179,
        "transmittedAt": 1796652742429
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036923",
        "latitude": 37.56276704,
        "longitude": 126.8518677,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3698",
    "name": "서울가든호텔",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EA%B0%80%EB%93%A0%ED%98%B8%ED%85%94,37.5413045,126.9482982",
    "roadReview": "서울가든호텔 마포대로와 양측 접속로의 회전된 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 북서측 접속부 횡단 표시를 ne에 연결하고 남측·남서측 경계·분리 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.233Z",
      "payloadSha256": "a354f0bd0d3786a34b716a7c2a0148bb0daba6703a6f6c0f0b93495b2da80609",
      "quotaUsed": 217,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 409,
        "transmittedAt": 1796652742431
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018997",
        "latitude": 37.54141244,
        "longitude": 126.9481238,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3003",
    "name": "봉은공원",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EB%B4%89%EC%9D%80%EA%B3%B5%EC%9B%90,37.5135538,127.0563356",
    "roadReview": "봉은공원 봉은사로와 남측 접속로를 대조했다. 서측 진입 차량의 직진 오른쪽인 남측 접속부 횡단 표시를 wt에 연결하고 서측 본선 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.243Z",
      "payloadSha256": "1f468f4cff27a4106b5d7b300546d4a366db655a7b012fe56172774d0da35d79",
      "quotaUsed": 218,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 312,
        "transmittedAt": 1796652742963
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019426",
        "latitude": 37.51328031,
        "longitude": 127.0564418,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2431",
    "name": "북가좌삼거리",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EB%B6%81%EA%B0%80%EC%A2%8C%EC%82%BC%EA%B1%B0%EB%A6%AC,37.5742868,126.9060024",
    "roadReview": "북가좌삼거리 수색로와 응암로의 회전된 도로축을 대조했다. 수색로 남동측 진입 차량의 직진 오른쪽인 북동측 응암로 횡단 표시를 se에 연결하고 북서측 본선 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.292Z",
      "payloadSha256": "1b4a96b536b2dc5d0f52b849cab5f6f30d06053b24d06b841d2cc7aa334ca365",
      "quotaUsed": 219,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 111,
        "transmittedAt": 1796652742834
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000847",
        "latitude": 37.57437751,
        "longitude": 126.9061499,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "422",
    "name": "수송초교",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%86%A1%EC%B4%88%EA%B5%90,37.6366789,127.0319094",
    "roadReview": "수송초교 한천로와 양측 접속로의 회전된 도로축을 대조했다. 남서측 진입 차량의 직진 오른쪽인 한천로 남동측 주 횡단 표시를 sw에 연결하고 북서측 본선 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.342Z",
      "payloadSha256": "b1cf98f3af15f62d65b9e9bd687b840f8009aca488a9e91626655cff00ea33a0",
      "quotaUsed": 220,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 15,
        "transmittedAt": 1796652742482
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018167",
        "latitude": 37.6365649,
        "longitude": 127.0320211,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3959",
    "name": "예일여고",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%88%EC%9D%BC%EC%97%AC%EA%B3%A0,37.6091435,126.9159997",
    "roadReview": "예일여고 연서로와 양측 접속부를 대조했다. 남서측 진입 차량의 직진 오른쪽인 남동측 접속로 횡단 표시를 sw에 연결하고 북동측 중심 근처·서측·남측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.391Z",
      "payloadSha256": "ccb1879da6b855ab6fc820912f5755a2db41105c4328ce17ffaac4a49bc13302",
      "quotaUsed": 221,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 645,
        "transmittedAt": 1796652742940
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000727",
        "latitude": 37.60905193,
        "longitude": 126.9161487,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "1070",
    "name": "석관지구대앞",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9D%EA%B4%80%EC%A7%80%EA%B5%AC%EB%8C%80%EC%95%9E,37.6110042,127.0626167",
    "roadReview": "석관지구대앞 한천로와 북동측 접속로를 대조했다. 한천로 남동측 진입 차량의 직진 오른쪽인 북동측 접속부 횡단 표시를 se에 연결하고 본선 양측·동측·서측 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.443Z",
      "payloadSha256": "76365152c36620e7433027baa3111805ad07171e94a98062fd266ef01280c79d",
      "quotaUsed": 222,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 510,
        "transmittedAt": 1796652742967
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015814",
        "latitude": 37.61110385,
        "longitude": 127.062779,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "4019",
    "name": "고속터미널",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EC%86%8D%ED%84%B0%EB%AF%B8%EB%84%90,37.5074317,127.0090255",
    "roadReview": "고속터미널 신반포로와 반포대로의 도로축을 대조했다. 신반포로 서측 진입 차량의 직진 오른쪽인 반포대로 남측 주 횡단 표시를 wt에 연결하고 양 끝 교통섬 우회 통로·북측·서측 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.492Z",
      "payloadSha256": "a986a6713d5cb1f3a7dd44f6defd792850002854f1e80ee33bb5aabc4bd768c1",
      "quotaUsed": 223,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1133,
        "transmittedAt": 1796652742799
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000055754",
        "latitude": 37.50720957,
        "longitude": 127.0091133,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3045",
    "name": "역삼영동아파트",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%82%BC%EC%98%81%EB%8F%99%EC%95%84%ED%8C%8C%ED%8A%B8,37.4988248,127.0516919",
    "roadReview": "역삼영동아파트 선릉로와 선릉로68길 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 선릉로 남측 주 횡단 표시를 wt에 연결하고 서측 접속로 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.544Z",
      "payloadSha256": "87188b918b390d19ed8252f036b3944b276866c5b635913c69afcfd6b274fad8",
      "quotaUsed": 224,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 90,
        "transmittedAt": 1796652742086
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008498",
        "latitude": 37.49863465,
        "longitude": 127.0517671,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1571",
    "name": "관악현대아파트",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%80%EC%95%85%ED%98%84%EB%8C%80%EC%95%84%ED%8C%8C%ED%8A%B8,37.4908408,126.9564421",
    "roadReview": "관악현대아파트 관악로와 성현로 접속부를 대조했다. 관악로 남측 진입 차량의 직진 오른쪽인 동측 접속로 횡단 표시를 st에 연결하고 서측 공유·남측 본선 시설 및 북쪽 육교를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.594Z",
      "payloadSha256": "c4449f96232668830c223cf21760e2f3e4941a8ab262f85dc287b64436ebb4b6",
      "quotaUsed": 225,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 663,
        "transmittedAt": 1796652742399
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003977",
        "latitude": 37.49077567,
        "longitude": 126.956701,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "22803",
    "name": "강서교육지원청입구(연등)",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%84%9C%EA%B5%90%EC%9C%A1%EC%A7%80%EC%9B%90%EC%B2%AD%EC%9E%85%EA%B5%AC(%EC%97%B0%EB%93%B1),37.5395774,126.8325221",
    "roadReview": "강서교육지원청입구(연등) 화곡로와 월정로의 도로축을 대조했다. 화곡로 서측 진입 차량의 직진 오른쪽인 월정로 남측 횡단 표시를 wt에 연결하고 동측 본선·북서측 접속부 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:25.604Z",
      "payloadSha256": "0af64f627a227e065c0ee4b7624e1a80e5cc1b8e4aa906d8a6f0ca5a5535b91a",
      "quotaUsed": 226,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 497,
        "transmittedAt": 1796652742463
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012376",
        "latitude": 37.53938616,
        "longitude": 126.8325987,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3103",
    "name": "서울대입구역사거리",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EB%8C%80%EC%9E%85%EA%B5%AC%EC%97%AD%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4812271,126.9527686",
    "roadReview": "서울대입구역사거리 남부순환로와 관악로의 도로축을 대조했다. 남부순환로 서측 진입 차량의 직진 오른쪽인 관악로 남측 주 횡단 표시를 wt에 연결하고 다른 세 측면의 시설·양 끝 교통섬 우회 통로·지하철 출입 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:26.838Z",
      "payloadSha256": "9ba920091c0a8879f263c51a9b334b0725bbd6cfb21f0be013ccdc7bb1991fb1",
      "quotaUsed": 227,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 413,
        "transmittedAt": 1796652745002
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044750",
        "latitude": 37.48101638,
        "longitude": 126.9526839,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2237",
    "name": "잠실학원사거리",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A4%ED%95%99%EC%9B%90%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5075459,127.0907385",
    "roadReview": "잠실학원사거리 석촌호수로와 삼전로의 기울어진 도로축을 대조했다. 석촌호수로 서측 진입 차량의 직진 오른쪽인 삼전로 남측 주 횡단 표시를 wt에 연결하고 끝부분 교통섬 우회 통로·다른 측면 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:26.888Z",
      "payloadSha256": "ec017324e50de01808fbc7d6f7cccc32729460d59393f4d1765c0ddb43429423",
      "quotaUsed": 228,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 566,
        "transmittedAt": 1796652744473
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011524",
        "latitude": 37.50735684,
        "longitude": 127.0906623,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4930",
    "name": "LG에스엘씨",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/LG%EC%97%90%EC%8A%A4%EC%97%98%EC%94%A8,37.561568,126.8302841",
    "roadReview": "LG에스엘씨 마곡중앙8로와 마곡중앙6로 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 남측 접속로 횡단 표시를 wt에 연결하고 본선 서측·남동측 경계 후보를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:26.938Z",
      "payloadSha256": "c2fdf22b479d8da488c3e8426306f13ff90ec7f1d8e8546798abe35749a752dc",
      "quotaUsed": 229,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 303,
        "transmittedAt": 1796652744456
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000051458",
        "latitude": 37.56143616,
        "longitude": 126.8302308,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "57",
    "name": "가로수길교차로",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%80%EB%A1%9C%EC%88%98%EA%B8%B8%EA%B5%90%EC%B0%A8%EB%A1%9C,37.5241134,127.0223514",
    "roadReview": "가로수길교차로 압구정로와 가로수길의 도로축을 대조했다. 남측 진입 차량의 직진 오른쪽인 압구정로 동측 주 횡단 표시를 st에 연결하고 북측 중심 근처·서측·남측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:26.948Z",
      "payloadSha256": "69d6a37048ba22f9141881d167226dafa365881eac48cf5cd267b34f166b94be",
      "quotaUsed": 230,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 145,
        "transmittedAt": 1796652744906
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003462",
        "latitude": 37.52416589,
        "longitude": 127.0225543,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2453",
    "name": "연가교",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%B0%EA%B0%80%EA%B5%90,37.5721617,126.9215128",
    "roadReview": "연가교 모래내로와 연가교의 지상 접속부를 대조했다. 연가교 남동측 진입 차량의 직진 오른쪽인 모래내로 북동측 주 횡단 표시를 se에 연결하고 내부순환로 고가·램프 및 다른 공유 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:26.999Z",
      "payloadSha256": "905306a2f4e78c1389a56af5dac540c65d124e6fe5c590f348d3e5a58c4cf637",
      "quotaUsed": 231,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 826,
        "transmittedAt": 1796652744211
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000026944",
        "latitude": 37.57226791,
        "longitude": 126.9216134,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2446",
    "name": "송림기사식당",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%86%A1%EB%A6%BC%EA%B8%B0%EC%82%AC%EC%8B%9D%EB%8B%B9,37.5732669,126.9229031",
    "roadReview": "송림기사식당 모래내로와 가좌로의 회전된 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 북서측 가좌로 접속부 횡단 표시를 ne에 연결하고 본선 양측 시설·내부순환로 고가를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:27.050Z",
      "payloadSha256": "7d7264b30b9c1650c23fe9828f6d4a61e025b0724e273e06ed7351b35cd70fd2",
      "quotaUsed": 232,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 195,
        "transmittedAt": 1796652744440
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000856",
        "latitude": 37.57332426,
        "longitude": 126.9228066,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "23864",
    "name": "동명여고(연등)",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%AA%85%EC%97%AC%EA%B3%A0(%EC%97%B0%EB%93%B1),37.6137853,126.9271138",
    "roadReview": "동명여고(연등) 통일로와 동측 접속로를 대조했다. 통일로 남동측 진입 차량의 직진 오른쪽인 북동측 접속부 횡단 표시를 se에 연결하고 북서측 본선 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:27.101Z",
      "payloadSha256": "d844236949d155f5803d624c20a5bdb2a7966888134441fb195743562ad0da5d",
      "quotaUsed": 233,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 143,
        "transmittedAt": 1796652744635
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005127",
        "latitude": 37.61385028,
        "longitude": 126.9272233,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "56",
    "name": "광림교회",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%91%EB%A6%BC%EA%B5%90%ED%9A%8C,37.5249363,127.0240123",
    "roadReview": "광림교회 압구정로와 압구정로20길 접속부를 대조했다. 압구정로 남서측 진입 차량의 직진 오른쪽인 남동측 접속부 횡단 표시를 sw에 연결하고 본선 북동측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:27.110Z",
      "payloadSha256": "b079d85536955ac235b88acd6a28d3ef71cbb314ff0691dda75f244ff07e8b95",
      "quotaUsed": 234,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 364,
        "transmittedAt": 1796652744262
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007861",
        "latitude": 37.5248119,
        "longitude": 127.0241297,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3851",
    "name": "메세나폴리스몰",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EB%A9%94%EC%84%B8%EB%82%98%ED%8F%B4%EB%A6%AC%EC%8A%A4%EB%AA%B0,37.5505197,126.9129094",
    "roadReview": "메세나폴리스몰 양화로와 월드컵로3길 접속부를 대조했다. 양화로 북측 진입 차량의 직진 오른쪽인 서측 월드컵로3길 횡단 표시를 nt에 연결하고 본선 남측 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:27.119Z",
      "payloadSha256": "8f89c953c6f9a2271359e35d4513aeed51e1562dc67e2a2b82f2115c3f74fc3b",
      "quotaUsed": 235,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 140,
        "transmittedAt": 1796652744192
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018873",
        "latitude": 37.55044952,
        "longitude": 126.9126435,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "4089",
    "name": "서울여대",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/71",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EC%97%AC%EB%8C%80,37.6255781,127.0938041",
    "roadReview": "서울여대 화랑로와 학교 북서측 진입부를 대조했다. 화랑로 북동측 진입 차량의 직진 오른쪽인 북서측 학교 진입부 횡단 표시를 ne에 연결하고 본선 동측 중심 근처 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:12:27.128Z",
      "payloadSha256": "76d750a702671a90cec3b180b31d5b3a11ac41c1899ef8c8a49fc927b1199ff1",
      "quotaUsed": 236,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 377,
        "transmittedAt": 1796652744719
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017684",
        "latitude": 37.62566136,
        "longitude": 127.0937262,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2151",
    "name": "한마을아파트",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EB%A7%88%EC%9D%84%EC%95%84%ED%8C%8C%ED%8A%B8,37.4966358,126.8627629",
    "roadReview": "한마을아파트 경인로의 굽은 본선과 남측 접속부를 대조했다. 경인로 서측 진입 차량의 직진 오른쪽인 남측 접속로 횡단 표시를 wt에 연결하고 서측 교통섬 주변·북측 공유 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.420Z",
      "payloadSha256": "6cd71b2e9e32ae893d12f1a627ab396a93c7bcb4fab087617c35a42b2320b8a5",
      "quotaUsed": 237,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 506,
        "transmittedAt": 1796653405478
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000025128",
        "latitude": 37.49641449,
        "longitude": 126.8626694,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3843",
    "name": "당인리발전소",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%B9%EC%9D%B8%EB%A6%AC%EB%B0%9C%EC%A0%84%EC%86%8C,37.5479056,126.9183823",
    "roadReview": "당인리발전소 독막로와 남측 접속로를 대조했다. 독막로 서측 진입 차량의 직진 오른쪽인 남측 골목 횡단 표시를 wt에 연결하고 본선 양측·북측 다른 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.471Z",
      "payloadSha256": "fabd353f8516963b5c48a485b5564375dd4b74b2572f3eab048780a7523a681e",
      "quotaUsed": 238,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 132,
        "transmittedAt": 1796653405650
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001309",
        "latitude": 37.54773089,
        "longitude": 126.9183081,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3613",
    "name": "수색역서측",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%83%89%EC%97%AD%EC%84%9C%EC%B8%A1,37.5762449,126.8994931",
    "roadReview": "수색역서측 성암로와 월드컵북로42길의 회전된 도로축을 대조했다. 남서측 진입 차량의 직진 오른쪽인 성암로 남동측 주 횡단 표시를 sw에 연결하고 북서측·남서측 별도 시설과 철도 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.481Z",
      "payloadSha256": "750e2d27dbea6bf4b1a8f2bbf4501b29bf38fc5cf3172fb727d2e4ee0b1460ad",
      "quotaUsed": 239,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796653405625
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019384",
        "latitude": 37.57612679,
        "longitude": 126.899602,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "24089",
    "name": "서울여대(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EC%97%AC%EB%8C%80(%EC%97%B0%EB%93%B1),37.6263337,127.0950752",
    "roadReview": "서울여대(연등) 화랑로의 굽은 본선과 남동측 출입부를 대조했다. 화랑로 남서측 진입 차량의 직진 오른쪽인 남동측 출입부 횡단 표시를 sw에 연결하고 북동측 본선 경계 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.533Z",
      "payloadSha256": "a6a7916c02c8202b078df55c69e47d1c9518413503d5ac62887d91262c8a890f",
      "quotaUsed": 240,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 24,
        "transmittedAt": 1796653406020
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017682",
        "latitude": 37.62616659,
        "longitude": 127.0952288,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3039",
    "name": "트럭터미널",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%ED%8A%B8%EB%9F%AD%ED%84%B0%EB%AF%B8%EB%84%90,37.4606854,127.0360403",
    "roadReview": "트럭터미널 양재대로와 북서측 접속로의 회전된 도로축을 대조했다. 양재대로 북동측 진입 차량의 직진 오른쪽인 북서측 접속부 횡단 표시를 ne에 연결하고 본선 분리 구간·남동측 교통섬 우회 통로와 다른 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.584Z",
      "payloadSha256": "1d5dcffcb60bb15b361182dba11608f5febb2e1faffe6670754379d5dd64d444",
      "quotaUsed": 241,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 771,
        "transmittedAt": 1796653405625
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006421",
        "latitude": 37.46081945,
        "longitude": 127.0358083,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3356",
    "name": "유한공고",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%9C%A0%ED%95%9C%EA%B3%B5%EA%B3%A0,37.489164,126.8244993",
    "roadReview": "유한공고 경인로와 남측 진입부의 회전된 도로축을 대조했다. 경인로 남서측 진입 차량의 직진 오른쪽인 남동측 진입부 횡단 표시를 sw에 연결하고 본선 양측 및 더 남쪽 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.635Z",
      "payloadSha256": "72357f90beca8e78cffc56041b14162cf9de93d9627d80fc80265cd67114618f",
      "quotaUsed": 242,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 697,
        "transmittedAt": 1796653405647
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007173",
        "latitude": 37.48904276,
        "longitude": 126.8246103,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "21544",
    "name": "가마산지하차도(연등)",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%80%EB%A7%88%EC%82%B0%EC%A7%80%ED%95%98%EC%B0%A8%EB%8F%84(%EC%97%B0%EB%93%B1),37.490603,126.8815614",
    "roadReview": "가마산지하차도(연등) 가마산로와 구로동로25길의 지상 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 가마산로 남측 주 횡단 표시를 wt에 연결하고 본선 북측 중심 근처 경계 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.645Z",
      "payloadSha256": "ffa21fd21a6d05c9e3c6d71e394fdaca61f3fbac90320548d4d8e650db21e7d4",
      "quotaUsed": 243,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 217,
        "transmittedAt": 1796653406204
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005925",
        "latitude": 37.49040675,
        "longitude": 126.8814761,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3251",
    "name": "방배경찰서",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%EB%B0%B0%EA%B2%BD%EC%B0%B0%EC%84%9C,37.4813793,126.9819517",
    "roadReview": "방배경찰서 동작대로와 동측 접속부를 대조했다. 동작대로 남측 진입 차량의 직진 오른쪽인 동측 접속로 횡단 표시를 st에 연결하고 본선 남측의 다른 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.695Z",
      "payloadSha256": "62a2d0048522ad37fec5be939e9bf9ae14c302e64f8843b41a2f35fb1910e691",
      "quotaUsed": 244,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 284,
        "transmittedAt": 1796653406142
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003778",
        "latitude": 37.48132415,
        "longitude": 126.9821524,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3460",
    "name": "마곡11단지입구",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%88%EA%B3%A111%EB%8B%A8%EC%A7%80%EC%9E%85%EA%B5%AC,37.5603186,126.8205248",
    "roadReview": "마곡11단지입구 공항대로와 마곡서1로의 도로축을 대조했다. 북측 진입 차량의 직진 오른쪽인 공항대로 서측 주 횡단 표시를 nt에 연결하고 남동측 교통섬 우회·북측 및 남측 공유 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.751Z",
      "payloadSha256": "0daa8f17c5570534edf294e58a6d017b17629dad1e8286f524347ca0afd44931",
      "quotaUsed": 245,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 57,
        "transmittedAt": 1796653406103
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041163",
        "latitude": 37.56027098,
        "longitude": 126.8203524,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "635",
    "name": "전농초교",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%84%EB%86%8D%EC%B4%88%EA%B5%90,37.5745324,127.0533653",
    "roadReview": "전농초교 사가정로와 양측 학교 접속부를 대조했다. 사가정로 북동측 진입 차량의 직진 오른쪽인 북서측 학교 접속로 횡단 표시를 ne에 연결하고 북동측·남서측 경계·중심 근처 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.803Z",
      "payloadSha256": "6c33bfe1940b65707cd309690ece05a904518044905d4bbf95cb8a2ccebe6bf9",
      "quotaUsed": 246,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 426,
        "transmittedAt": 1796653405573
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039782",
        "latitude": 37.57461115,
        "longitude": 127.0532269,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1694",
    "name": "성수1차대우아파트",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EC%88%981%EC%B0%A8%EB%8C%80%EC%9A%B0%EC%95%84%ED%8C%8C%ED%8A%B8,37.5455673,127.0659301",
    "roadReview": "성수1차대우아파트 아차산로와 광나루로2길 인근 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 아차산로 남측 주 횡단 표시를 wt에 연결하고 북서측 경계 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.854Z",
      "payloadSha256": "835b7027b02ab2e4c524836208d51a9fe2d72a1665a2893daee8b01993e368e1",
      "quotaUsed": 247,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 71,
        "transmittedAt": 1796653405307
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015645",
        "latitude": 37.54541478,
        "longitude": 127.0658625,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2907",
    "name": "프레스센터",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%ED%94%84%EB%A0%88%EC%8A%A4%EC%84%BC%ED%84%B0,37.5670546,126.9771277",
    "roadReview": "프레스센터 세종대로와 세종대로20길 접속부를 대조했다. 세종대로 남측 진입 차량의 직진 오른쪽인 동측 세종대로20길 횡단 표시를 st에 연결하고 세종대로 남측 본선 시설·지하철 출입 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.866Z",
      "payloadSha256": "94aee2594105e568e1294c8249767adb36a53828335b295e418529e1629438f6",
      "quotaUsed": 248,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 421,
        "transmittedAt": 1796653405284
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002196",
        "latitude": 37.56698515,
        "longitude": 126.9773767,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3451",
    "name": "답십리래미안위브102동앞",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%B5%EC%8B%AD%EB%A6%AC%EB%9E%98%EB%AF%B8%EC%95%88%EC%9C%84%EB%B8%8C102%EB%8F%99%EC%95%9E,37.5724787,127.0512669",
    "roadReview": "답십리래미안위브102동앞 사가정로와 남동측 접속로의 회전된 도로축을 대조했다. 사가정로 남서측 진입 차량의 직진 오른쪽인 남동측 접속부 횡단 표시를 sw에 연결하고 북동측 본선 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.917Z",
      "payloadSha256": "0ec56b12c7b49ffc8e6d454c759165cc2823361585e6392b29e7f508e1be147e",
      "quotaUsed": 249,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 370,
        "transmittedAt": 1796653405564
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036593",
        "latitude": 37.57232124,
        "longitude": 127.0515451,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2215",
    "name": "현대백화점무역센터",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%ED%98%84%EB%8C%80%EB%B0%B1%ED%99%94%EC%A0%90%EB%AC%B4%EC%97%AD%EC%84%BC%ED%84%B0,37.507738,127.0594374",
    "roadReview": "현대백화점무역센터 테헤란로와 삼성로 인근 접속부를 대조했다. 테헤란로 동측 진입 차량의 직진 오른쪽인 북측 접속로 횡단 표시를 et에 연결하고 본선 양측·남측·북동측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:28.967Z",
      "payloadSha256": "6996c24a2098edb9ff39c8cb4e87f59a28dd0b9a23f8d257e6eae2a213756d60",
      "quotaUsed": 250,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796653405770
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041452",
        "latitude": 37.50793508,
        "longitude": 127.0593493,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1159",
    "name": "광남중고교입구",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%91%EB%82%A8%EC%A4%91%EA%B3%A0%EA%B5%90%EC%9E%85%EA%B5%AC,37.5392679,127.0983676",
    "roadReview": "광남중고교입구 광나루로와 양측 접속로의 회전된 도로축을 대조했다. 광나루로 남동측 진입 차량의 직진 오른쪽인 북동측 접속부 횡단 표시를 se에 연결하고 남서측 교통섬·다른 본선 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:29.018Z",
      "payloadSha256": "f33b57d1f29c9f0c46452c6f8bcf1b19c2276f9fb775a422f4316e1d82341308",
      "quotaUsed": 251,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 843,
        "transmittedAt": 1796653406003
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010458",
        "latitude": 37.53936625,
        "longitude": 127.0985424,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2900",
    "name": "숭례문",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%AD%EB%A1%80%EB%AC%B8,37.560581,126.975608",
    "roadReview": "숭례문 세종대로·남대문로와 남측 도로의 복합 접속부를 대조했다. 남측 진입 차량의 직진 오른쪽인 남대문로 동측 주 횡단 표시를 st에 연결하고 남측 교통섬 우회 구간·북측 본선 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:29.070Z",
      "payloadSha256": "44a823cf254ab7fabfbc91260a4be1443080bc8104a4cd36a0080c6bf3b2f0f0",
      "quotaUsed": 252,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 755,
        "transmittedAt": 1796653405433
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000023247",
        "latitude": 37.56046732,
        "longitude": 126.9760052,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2914",
    "name": "동교로사거리",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EA%B5%90%EB%A1%9C%EC%82%AC%EA%B1%B0%EB%A6%AC,37.5560191,126.9205449",
    "roadReview": "동교로사거리 동교로와 와우산로의 회전된 도로축을 대조했다. 북서측 진입 차량의 직진 오른쪽인 동교로 남서측 주 횡단 표시를 nw에 연결하고 북측·남동측·동측 별도 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:29.121Z",
      "payloadSha256": "65ed3c174d50eb42115b53abf03d747eaea1bd3aeb1501dba63333e9e8f0548c",
      "quotaUsed": 253,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 164,
        "transmittedAt": 1796653406175
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001095",
        "latitude": 37.55592678,
        "longitude": 126.9203794,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1796",
    "name": "하계5.6단지",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%98%EA%B3%845.6%EB%8B%A8%EC%A7%80,37.6346551,127.0661125",
    "roadReview": "하계5.6단지 한글비석로와 섬밭로의 기울어진 도로축을 대조했다. 남측 진입 차량의 직진 오른쪽인 한글비석로 동측 주 횡단 표시를 st에 연결하고 북측·남측·남서측 다른 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:29.131Z",
      "payloadSha256": "969a276d94b4054544f8bd48782622ed53b9b5313057b92651b7e17cc9139cca",
      "quotaUsed": 254,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 797,
        "transmittedAt": 1796653406061
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016873",
        "latitude": 37.63470652,
        "longitude": 127.066291,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "351",
    "name": "센트레빌레우스",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%BC%ED%8A%B8%EB%A0%88%EB%B9%8C%EB%A0%88%EC%9A%B0%EC%8A%A4,37.4974811,126.8536851",
    "roadReview": "센트레빌레우스 경인로와 남측 접속로를 대조했다. 경인로 서측 진입 차량의 직진 오른쪽인 남측 접속부 횡단 표시를 wt에 연결하고 본선 서측의 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:29.140Z",
      "payloadSha256": "e057a3368d58fcf5868919bca8797a76a1f6247350afc9cc8cbcfd138b620bc9",
      "quotaUsed": 255,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 398,
        "transmittedAt": 1796653405920
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000033436",
        "latitude": 37.49726706,
        "longitude": 126.853586,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2296",
    "name": "은곡삼거리",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%EA%B3%A1%EC%82%BC%EA%B1%B0%EB%A6%AC,37.4650307,127.0953614",
    "roadReview": "은곡삼거리 헌릉로와 자곡로 접속부를 대조했다. 헌릉로 동측 진입 차량의 직진 오른쪽인 북측 자곡로 횡단 표시를 et에 연결하고 동측 본선의 공유 후보·끝부분을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:29.149Z",
      "payloadSha256": "19c2c0de14e62823ae5b21f9abbe018fcdc7b62b124bb9f1c269599f48c262bb",
      "quotaUsed": 256,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 849,
        "transmittedAt": 1796653405416
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041386",
        "latitude": 37.46516629,
        "longitude": 127.0952983,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3186",
    "name": "상암SBS",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EC%95%94SBS,37.5805823,126.8929832",
    "roadReview": "상암SBS 성암로와 상암산로의 회전된 도로축을 대조했다. 성암로 북서측 진입 차량의 직진 오른쪽인 남서측 상암산로 횡단 표시를 nw에 연결하고 성암로 본선 양측 시설·철도 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.348Z",
      "payloadSha256": "ad2f370e37107a465e5faed3d3df7bebae1f81cede8b09a6eab20a18a8b4d119",
      "quotaUsed": 257,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 71,
        "transmittedAt": 1796653407381
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024972",
        "latitude": 37.58038876,
        "longitude": 126.892815,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3816",
    "name": "화곡역",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%94%EA%B3%A1%EC%97%AD,37.5416505,126.840392",
    "roadReview": "화곡역 화곡로와 강서로의 회전된 도로축을 대조했다. 강서로 북서측 진입 차량의 직진 오른쪽인 화곡로 남서측 주 횡단 표시를 nw에 연결하고 다른 측면 시설·지하철 출입 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.359Z",
      "payloadSha256": "74adc31d1e4d0897dc10f3d3a3405de205f896718ed624463bdc38fac0107e50",
      "quotaUsed": 258,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 13,
        "transmittedAt": 1796653407317
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013529",
        "latitude": 37.54153658,
        "longitude": 126.8401796,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "2808",
    "name": "은평뉴타운10단지",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%ED%8F%89%EB%89%B4%ED%83%80%EC%9A%B410%EB%8B%A8%EC%A7%80,37.6432148,126.9146174",
    "roadReview": "은평뉴타운10단지 북한산로와 연서로의 굽은 도로축을 대조했다. 남동측 진입 차량의 직진 오른쪽인 북동측 연서로 주 횡단 표시를 se에 연결하고 북서측·남측·동측 경고 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.369Z",
      "payloadSha256": "b72e0b5eb3732beeda19efe4572bbdf09727b978be581f7b3a434de278f74729",
      "quotaUsed": 259,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 371,
        "transmittedAt": 1796653407782
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000498",
        "latitude": 37.64337346,
        "longitude": 126.9147529,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2028",
    "name": "이태원소방파출소",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%B4%ED%83%9C%EC%9B%90%EC%86%8C%EB%B0%A9%ED%8C%8C%EC%B6%9C%EC%86%8C,37.5346034,126.9955875",
    "roadReview": "이태원소방파출소 이태원로와 남측 도로의 접속부를 대조했다. 남측 진입 차량의 직진 오른쪽인 이태원로 동측 주 횡단 표시를 st에 연결하고 중심 근처·서측 경계·남측 공유 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.379Z",
      "payloadSha256": "55cc9797cb051286f61d3892879734313f73bed120fe76085155446a81890860",
      "quotaUsed": 260,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 113,
        "transmittedAt": 1796653407511
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041212",
        "latitude": 37.53455823,
        "longitude": 126.9957357,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "201",
    "name": "중앙유통단지",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EC%95%99%EC%9C%A0%ED%86%B5%EB%8B%A8%EC%A7%80,37.5011484,126.8772342",
    "roadReview": "중앙유통단지 경인로와 양측 접속로의 회전된 도로축을 대조했다. 남동측 진입 차량의 직진 오른쪽인 경인로 북동측 주 횡단 표시를 se에 연결하고 북서측 접속로 경계 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.389Z",
      "payloadSha256": "6c140436c081f337ce1a18b2cd30da7e116495e31da1b78006ca50970a57e90b",
      "quotaUsed": 261,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 677,
        "transmittedAt": 1796653407435
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005516",
        "latitude": 37.50127228,
        "longitude": 126.8774695,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2705",
    "name": "성신여대입구역",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EC%8B%A0%EC%97%AC%EB%8C%80%EC%9E%85%EA%B5%AC%EC%97%AD,37.5926827,127.0164915",
    "roadReview": "성신여대입구역 동소문로와 돈암로의 도로축을 대조했다. 남측 진입 차량의 직진 오른쪽인 동소문로 동측 주 횡단 표시를 st에 연결하고 남측 공유·북측·남서측 별도 시설과 지하철 출입 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.401Z",
      "payloadSha256": "6d4faff354746401737b1ed075eadf381fdc1a4da10bd7f8e266cd0a4c6438f3",
      "quotaUsed": 262,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 205,
        "transmittedAt": 1796653407434
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037846",
        "latitude": 37.59276111,
        "longitude": 127.016743,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2445",
    "name": "북가좌요진아파트",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EB%B6%81%EA%B0%80%EC%A2%8C%EC%9A%94%EC%A7%84%EC%95%84%ED%8C%8C%ED%8A%B8,37.5724217,126.9083921",
    "roadReview": "북가좌요진아파트 수색로와 북동측 도로의 접속부를 대조했다. 수색로 남동측 진입 차량의 직진 오른쪽인 북동측 접속로 횡단 표시를 se에 연결하고 동측·남측 경계 시설 및 철도 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.412Z",
      "payloadSha256": "c677a835bd02a1e31353cbf4e73fb609adbd8a0531cfd581e5c40c90ef5ef7dc",
      "quotaUsed": 263,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 155,
        "transmittedAt": 1796653407833
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002680",
        "latitude": 37.57250195,
        "longitude": 126.9085458,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "3864",
    "name": "동명여고",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%AA%85%EC%97%AC%EA%B3%A0,37.6148511,126.9260854",
    "roadReview": "동명여고 통일로와 학교 남서측 접속부의 회전된 도로축을 대조했다. 통일로 북서측 진입 차량의 직진 오른쪽인 남서측 접속로 횡단 표시를 nw에 연결하고 북서측 본선 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.423Z",
      "payloadSha256": "5664e63be5476371b2b0da7aad21f7a132aa364913e66b854eb7d406d27b18be",
      "quotaUsed": 264,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 137,
        "transmittedAt": 1796653408039
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000677",
        "latitude": 37.61459811,
        "longitude": 126.9258773,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3349",
    "name": "청기와호텔",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EA%B8%B0%EC%99%80%ED%98%B8%ED%85%94,37.5200525,126.8444211",
    "roadReview": "청기와호텔 신월로와 양측 접속부의 회전된 도로축을 대조했다. 신월로 북동측 진입 차량의 직진 오른쪽인 북서측 접속부 횡단 표시를 ne에 연결하고 남측 다수 공유·남서측·동측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.433Z",
      "payloadSha256": "05a57c544c44b2a1cff07e4943683fe3f7bccb919e1286c91a97175a7f61f9e9",
      "quotaUsed": 265,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 118,
        "transmittedAt": 1796653407998
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013348",
        "latitude": 37.52011342,
        "longitude": 126.844303,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "489",
    "name": "증산3교",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%A6%9D%EC%82%B03%EA%B5%90,37.5804029,126.9059196",
    "roadReview": "증산3교 증산로와 증산3교의 회전된 도로축을 대조했다. 북서측 진입 차량의 직진 오른쪽인 증산로 남서측 주 횡단 표시를 nw에 연결하고 남동측 공유·북서측 경계·북동측 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.484Z",
      "payloadSha256": "0419893593de4b709878e62eeafd3c495a89128e54bda9dfc79d38686811431a",
      "quotaUsed": 266,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 746,
        "transmittedAt": 1796653407200
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000446",
        "latitude": 37.58022616,
        "longitude": 126.9057759,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1676",
    "name": "광장자이아파트",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%91%EC%9E%A5%EC%9E%90%EC%9D%B4%EC%95%84%ED%8C%8C%ED%8A%B8,37.5426764,127.0942985",
    "roadReview": "광장자이아파트 광나루로와 워커힐로의 회전된 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 광나루로 북서측 주 횡단 표시를 ne에 연결하고 북동측 워커힐로 별도 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.494Z",
      "payloadSha256": "4ebfd572b078aebfc94a6e3bc361fae463621796a081b72cb40c9447b2d90a3f",
      "quotaUsed": 267,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 662,
        "transmittedAt": 1796653408041
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011506",
        "latitude": 37.54273953,
        "longitude": 127.0941748,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3000",
    "name": "영동2교북단",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/73",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%8F%992%EA%B5%90%EB%B6%81%EB%8B%A8,37.4819562,127.0429599",
    "roadReview": "영동2교북단 논현로와 양재천로 인근 접속부의 회전된 도로축을 대조했다. 북동측 진입 차량의 직진 오른쪽인 논현로 북서측 주 횡단 표시를 ne에 연결하고 끝부분 교통섬 우회 통로·남측 및 남서측 경계 시설을 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:23:30.505Z",
      "payloadSha256": "dc02d0a75050f965548a2f22f8efaca75405e10933642fc4c7b83bd08f98af7e",
      "quotaUsed": 268,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 1051,
        "transmittedAt": 1796653407737
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006999",
        "latitude": 37.48207342,
        "longitude": 127.0428653,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1175",
    "name": "귀뚜라미연구소",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/75",
    "mapSource": "https://map.kakao.com/link/map/%EA%B7%80%EB%9A%9C%EB%9D%BC%EB%AF%B8%EC%97%B0%EA%B5%AC%EC%86%8C,37.5618654,126.8271627",
    "roadReview": "귀뚜라미연구소 마곡중앙로와 마곡중앙3로의 네 갈래 도로축을 대조했다. 동측 진입 차량 오른쪽인 북측 주 횡단 표시 et, 남측 진입 차량 오른쪽인 동측 접속로 st, 서측 진입 차량 오른쪽인 남측 주 횡단 표시 wt를 각각 연결했다. 저장 관측에서 유효하지 않은 nt 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:32:51.386Z",
      "payloadSha256": "f611043856bf45053c1564d58efe54c59ac08160cc7536b39dee650793e644f1",
      "quotaUsed": 269,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 545,
        "transmittedAt": 1796653968441
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 545,
        "transmittedAt": 1796653968441
      },
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1005,
        "transmittedAt": 1796653968441
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039039",
        "latitude": 37.56166869,
        "longitude": 126.8271203,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000045712",
        "latitude": 37.56198463,
        "longitude": 126.8271593,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000045710",
        "latitude": 37.56179854,
        "longitude": 126.8273836,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "823",
    "name": "뚝섬역앞",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/75",
    "mapSource": "https://map.kakao.com/link/map/%EB%9A%9D%EC%84%AC%EC%97%AD%EC%95%9E,37.546749,127.0487813",
    "roadReview": "뚝섬역앞 아차산로와 성수일로의 지상 도로축을 대조했다. 동측 진입 차량 오른쪽인 성수일로 북측 횡단 표시를 et, 서측 진입 차량 오른쪽인 성수일로 남측 횡단 표시를 wt에 연결하고 본선 동측 미제공·남동측 경고 시설 및 지하철 출입 표기는 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:32:51.436Z",
      "payloadSha256": "20934ab37530c49c8477aeba1c1d0b278b2a86767c36818d87f9da0d33bd00d1",
      "quotaUsed": 270,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 96,
        "transmittedAt": 1796653968418
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 96,
        "transmittedAt": 1796653968418
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037681",
        "latitude": 37.54655534,
        "longitude": 127.0488305,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000030154",
        "latitude": 37.54688902,
        "longitude": 127.0487397,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3231",
    "name": "무학여고앞",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/75",
    "mapSource": "https://map.kakao.com/link/map/%EB%AC%B4%ED%95%99%EC%97%AC%EA%B3%A0%EC%95%9E,37.5585167,127.0339968",
    "roadReview": "무학여고앞 고산자로와 고산자로10길 접속부를 대조했다. 고산자로 남측 진입 차량의 직진 오른쪽인 동측 접속부 횡단 표시를 st에 연결하고 남측 미제공·남서측 경계 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:32:51.485Z",
      "payloadSha256": "276353cca76f8dcde16366fe7734a920e3713fc5fb885f8fe79d2701025228df",
      "quotaUsed": 271,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 89,
        "transmittedAt": 1796653969059
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011467",
        "latitude": 37.55851192,
        "longitude": 127.0341657,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "23299",
    "name": "송파중교(연등)",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/75",
    "mapSource": "https://map.kakao.com/link/map/%EC%86%A1%ED%8C%8C%EC%A4%91%EA%B5%90(%EC%97%B0%EB%93%B1),37.4947893,127.1303971",
    "roadReview": "송파중교(연등) 동남로와 양측 접속부를 대조했다. 서측 진입 차량의 직진 오른쪽인 동남로 남측 주 횡단 표시를 일반 wt 규칙으로 연결했다. 원본 시설 후보는 하나지만 제공 보행 필드는 복수여서 단일 시설·유일 필드 경로를 사용하지 않았고 실제 서측 접속로와 남측 주 횡단 구간을 대조했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:32:51.536Z",
      "payloadSha256": "c0c89806777a4c32c5ac4e192fffda9a3ec294dfe79b293fefccdd95a7e7d606",
      "quotaUsed": 272,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 329,
        "transmittedAt": 1796653969221
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009959",
        "latitude": 37.49463334,
        "longitude": 127.130367,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "800",
    "name": "삼성교동측",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/75",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%EA%B5%90%EB%8F%99%EC%B8%A1,37.510597,127.0706844",
    "roadReview": "삼성교동측 올림픽로와 북측 접속부를 대조했다. 동측 진입 차량의 직진 오른쪽인 북측 접속로 횡단 표시를 et에 연결하고 동측 본선·남측 출입부의 저장 관측 미제공 시설은 제외했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:32:51.586Z",
      "payloadSha256": "c558e0a30c4840d8d17014d64670982f386db3a2c04296ec1539c7ca6a810f88",
      "quotaUsed": 273,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796653969060
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008497",
        "latitude": 37.51077335,
        "longitude": 127.070642,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "551",
    "name": "노들역",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/75",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%EB%93%A4%EC%97%AD,37.5126774,126.9521996",
    "roadReview": "노들역 노량진로와 남측 접속로를 대조했다. 노량진로 서측 진입 차량의 직진 오른쪽인 남측 접속부 횡단 표시를 일반 wt 규칙으로 연결했다. 원본 시설 후보는 하나지만 제공 보행 필드는 복수여서 단일 시설·유일 필드 경로를 사용하지 않았고 북측·남측 별도 접속부와 지하철 출입 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:32:51.636Z",
      "payloadSha256": "98526e1fc40292230aba74592daeec7f46be180978762e32773e08c699ec4859",
      "quotaUsed": 274,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 159,
        "transmittedAt": 1796653968527
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006535",
        "latitude": 37.51250671,
        "longitude": 126.9521512,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3298",
    "name": "올림픽공원남4문",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/75",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%AC%EB%A6%BC%ED%94%BD%EA%B3%B5%EC%9B%90%EB%82%A84%EB%AC%B8,37.5163127,127.1159486",
    "roadReview": "올림픽공원남4문 위례성대로와 양측 접속로를 대조했다. 위례성대로 서측 진입 차량의 직진 오른쪽인 남측 주 횡단 표시를 wt에 연결하고 북서측 끝부분 경계·본선 서측 미제공·다른 측면 시설과 지하철 출입 표기를 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:32:51.687Z",
      "payloadSha256": "83808a9dbb0a14d0777137b416b7728a2d377bc3bd51575320ac69bcd0c73c2f",
      "quotaUsed": 275,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 453,
        "transmittedAt": 1796653969362
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009363",
        "latitude": 37.51590635,
        "longitude": 127.1158319,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2522",
    "name": "디지털단지오거리",
    "district": "금천구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/75",
    "mapSource": "https://map.kakao.com/link/map/%EB%94%94%EC%A7%80%ED%84%B8%EB%8B%A8%EC%A7%80%EC%98%A4%EA%B1%B0%EB%A6%AC,37.4793722,126.8898618",
    "roadReview": "디지털단지오거리 남부순환로와 디지털로·남동측 도로의 다섯 갈래 도로축을 대조했다. 디지털로 남서측 진입 차량의 직진 오른쪽인 남동측 별도 접속로 횡단 표시를 sw에 연결하고 본선 북동측 미제공·동측 경계·다른 측면 시설과 구분했다.",
    "signalCheck": {
      "checkedAt": "2026-12-07T14:32:51.737Z",
      "payloadSha256": "394e35a139c4fda454b8b36ac1e1a97468aac54fa540badbe625e1b62b74d3b9",
      "quotaUsed": 276,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 418,
        "transmittedAt": 1796653968532
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038497",
        "latitude": 37.4789308,
        "longitude": 126.8902315,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "77",
    "name": "롯데백화점도곡",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/93",
    "mapSource": "https://map.kakao.com/link/map/%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90%EB%8F%84%EA%B3%A1,37.4968756,127.0547359",
    "roadReview": "도곡로·선릉로 접속부에서 남측 선릉로 횡단 표시7774를 서쪽 도곡로 진입 차량의 오른쪽 구간으로 대조해 wt를 확인했다. 북측·중심부 경고 시설7772·7773은 제외했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:27:18.719Z",
      "payloadSha256": "1b51a42eebdb0de9fa3226ab34c147cebbf409f5d5dbeda3288cfcd08271552e",
      "quotaUsed": 133,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 50,
        "transmittedAt": 1797960435417
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007774",
        "latitude": 37.49669447,
        "longitude": 127.0547889,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1194",
    "name": "수동물병원",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/93",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EB%8F%99%EB%AC%BC%EB%B3%91%EC%9B%90,37.4985483,126.8859459",
    "roadReview": "구로중앙로·구로동로의 실제 진입각을 대조해 남서쪽 구로중앙로 진입 차량 오른쪽의 남동측 주 횡단 구간4813을 sw로 확인했다. 다른 세 시설은 원래 경고를 유지하고 제외했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:27:18.871Z",
      "payloadSha256": "2b4cd784d339229a876186d1e26b99db57d3c941dc5bdb450c511b4a6fd3c1a3",
      "quotaUsed": 136,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 242,
        "transmittedAt": 1797960435542
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004813",
        "latitude": 37.49845261,
        "longitude": 126.8860418,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "1745",
    "name": "노원구민의정당",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/93",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%EC%9B%90%EA%B5%AC%EB%AF%BC%EC%9D%98%EC%A0%95%EB%8B%B9,37.6387392,127.0669985",
    "roadReview": "동일로와 동일로203길·204길의 실제 진입각을 대조해 남측7001 wt·동측7000 st의 주 횡단 구간을 확인했다. 북측7002·서측7003의 경계·직진 누락 경고는 유지하고 제외했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:27:18.923Z",
      "payloadSha256": "13b89d1728e65f4d8fc794bbf9e594f1213b2a0d393edbf712097df0fdb8da82",
      "quotaUsed": 137,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 620,
        "transmittedAt": 1797960435491
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 80,
        "transmittedAt": 1797960435491
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017001",
        "latitude": 37.63852056,
        "longitude": 127.0670721,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000017000",
        "latitude": 37.63876643,
        "longitude": 127.0672499,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "470",
    "name": "불광역",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/93",
    "mapSource": "https://map.kakao.com/link/map/%EB%B6%88%EA%B4%91%EC%97%AD,37.6109571,126.9295448",
    "roadReview": "통일로·불광로의 실제 진입각과 횡단 표시를 대조해 북서쪽 통일로 진입 차량 오른쪽의 남서측 불광로 주 횡단 구간8124를 nw로 확인했다. 북·동·남측 경고 시설0705·5811·8989는 제외했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:27:19.137Z",
      "payloadSha256": "886ab5677b392a7cf6ba106753911c561697722dc84f1824b0e712216cb73466",
      "quotaUsed": 142,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 361,
        "transmittedAt": 1797960435667
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038124",
        "latitude": 37.61070003,
        "longitude": 126.9290971,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "729",
    "name": "녹천교서측",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/97",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B9%EC%B2%9C%EA%B5%90%EC%84%9C%EC%B8%A1,37.6458144,127.0547749",
    "roadReview": "덕릉로·마들로 실제 진입각과 횡단 표시를 대조해 서측17841 nt·북측17842 et·남측17450 wt를 확인했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-23T14:27:06.001Z",
      "payloadSha256": "65558fc8662fa4e900f6c874c253e7d108fbcd0415e3d59230d759fe3a21c115",
      "quotaUsed": 145,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 872,
        "transmittedAt": 1798036021652
      },
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 62,
        "transmittedAt": 1798036021652
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 172,
        "transmittedAt": 1798036021652
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017841",
        "latitude": 37.64580452,
        "longitude": 127.0545298,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000017842",
        "latitude": 37.64599231,
        "longitude": 127.0548079,
        "signalDirection": "et"
      },
      {
        "facilityId": "06-0000017450",
        "latitude": 37.64553851,
        "longitude": 127.0548326,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4039",
    "name": "서초역사거리",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/97",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%EC%97%AD%EC%82%AC%EA%B1%B0%EB%A6%AC,37.4918245,127.0076453",
    "roadReview": "서초대로·반포대로 실제 진입각과 주 횡단 표시를 대조해 서측37357 nt·남측37354 wt·동측37383 st를 확인했다. 북측52803 경계와 남서측37356 직진 누락 경고는 유지해 제외했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-23T14:27:06.063Z",
      "payloadSha256": "56336c91574efa776c838cefca521bf005826d53e720edb911fbd86cda7f5610",
      "quotaUsed": 147,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 55,
        "transmittedAt": 1798036021207
      },
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 505,
        "transmittedAt": 1798036021207
      },
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 55,
        "transmittedAt": 1798036021207
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037357",
        "latitude": 37.49186749,
        "longitude": 127.0073196,
        "signalDirection": "nt"
      },
      {
        "facilityId": "06-0000037354",
        "latitude": 37.49163413,
        "longitude": 127.0077438,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000037383",
        "latitude": 37.4918521,
        "longitude": 127.0078705,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2901",
    "name": "한국은행앞",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/97",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EA%B5%AD%EC%9D%80%ED%96%89%EC%95%9E,37.5619033,126.9812467",
    "roadReview": "소공로·남대문로 실제 진입각과 한국은행앞의 횡단 표시를 대조해 북서측25527 ne·남서측25600 nw를 확인했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-23T14:27:06.114Z",
      "payloadSha256": "b5ce17a918476acf0e1aa9b7601c91a99e18012c34ab8495b2f4469d470c083a",
      "quotaUsed": 148,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 79,
        "transmittedAt": 1798036021643
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 599,
        "transmittedAt": 1798036021643
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000025527",
        "latitude": 37.56221131,
        "longitude": 126.9809884,
        "signalDirection": "ne"
      },
      {
        "facilityId": "06-0000025600",
        "latitude": 37.56164793,
        "longitude": 126.9808728,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1370",
    "name": "에이스하이엔드",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/97",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%90%EC%9D%B4%EC%8A%A4%ED%95%98%EC%9D%B4%EC%97%94%EB%93%9C,37.4814399,126.8924436",
    "roadReview": "디지털로와 북서쪽 접속 도로의 실제 진입각 및 횡단 표시를 대조해 북서측46582 ne·남서측46581 nw를 확인했다. 중심·경계 경고 시설4704·24274는 제외했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-23T14:27:06.142Z",
      "payloadSha256": "c0688674101d4137ea6f45211fe1e7f221717e24f4e27bfdf2bd6222a9f6256d",
      "quotaUsed": 151,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 349,
        "transmittedAt": 1798036021186
      },
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 349,
        "transmittedAt": 1798036021186
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046582",
        "latitude": 37.48151628,
        "longitude": 126.8923221,
        "signalDirection": "ne"
      },
      {
        "facilityId": "06-0000046581",
        "latitude": 37.48129259,
        "longitude": 126.8922792,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1778",
    "name": "당현2교",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/97",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%B9%ED%98%842%EA%B5%90,37.6507926,127.0684718",
    "roadReview": "동일로214길의 서쪽 차량 진입과 당현2교 남측17146 횡단 표시를 대조해 wt를 확인했다. 동측17306은 하천 보행·자전거 동선 접속부와 구분이 불명확해 보류하고 기존 경고 시설도 제외했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-23T14:27:06.192Z",
      "payloadSha256": "7bdd4a1716d2c728464e5f0940423568e2812d8d8e6537d095d2fb36098aa924",
      "quotaUsed": 152,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 35,
        "transmittedAt": 1798036021681
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017146",
        "latitude": 37.65056088,
        "longitude": 127.0685482,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1598",
    "name": "은행사거리",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/97",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%ED%96%89%EC%82%AC%EA%B1%B0%EB%A6%AC,37.6506655,127.0767348",
    "roadReview": "중계로와 중계동학원가 남북 도로의 실제 진입각 및 횡단 표시를 대조해 북측17606 et·남측17604 wt를 확인했다. 동서측 공유 필드·거리 초과 경고 시설은 제외했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-23T14:27:06.265Z",
      "payloadSha256": "6a146791b1c67e12e1299cf98283571961a2d5dfe8c0cc8d14806b9c006aeabd",
      "quotaUsed": 155,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 678,
        "transmittedAt": 1798036021223
      },
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 678,
        "transmittedAt": 1798036021223
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017604",
        "latitude": 37.6504923,
        "longitude": 127.0767484,
        "signalDirection": "wt"
      },
      {
        "facilityId": "06-0000017606",
        "latitude": 37.65080107,
        "longitude": 127.0767573,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "21821",
    "name": "세종대로사거리(연등)1",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2027-01-01",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/99",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B8%EC%A2%85%EB%8C%80%EB%A1%9C%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1)1,37.5700921,126.975686",
    "roadReview": "새문안로 서쪽 진입과 남측 새문안로9길 접속부 횡단 표시2124를 실제 지도에서 대조해 wt를 확인했다. 세종대로 본선 횡단과 구분했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2027-01-01T12:51:04.496Z",
      "payloadSha256": "4df7b75e87ce62401747722a10feb098adfc38bf62d3eda6a6c3704084ad645c",
      "quotaUsed": 1,
      "quotaDay": "2027-01-01",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 163,
        "transmittedAt": 1798807861425
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002124",
        "latitude": 37.5698823,
        "longitude": 126.9756848,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "492",
    "name": "에이스빌딩",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2027-01-01",
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/99",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%90%EC%9D%B4%EC%8A%A4%EB%B9%8C%EB%94%A9,37.4754289,127.0414368",
    "roadReview": "마방로 남서쪽 차량 진입과 마방로6길 남동측 접속부의 횡단 표시15467을 대조해 sw를 확인했다. 북동측7471의 직진 누락 경고와 하천 동선은 제외했다. 공식 차량 진입 방향에서 직진 시 오른쪽 보행 구간 규칙으로 대조했다. 계산 제안만으로 확정하지 않는다.",
    "signalCheck": {
      "checkedAt": "2027-01-01T12:51:04.581Z",
      "payloadSha256": "d4a31886313a2d170b4427ad20af084e06b0c28e512987b56051504646f4b7b5",
      "quotaUsed": 5,
      "quotaDay": "2027-01-01",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 58,
        "transmittedAt": 1798807861650
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015467",
        "latitude": 37.47532981,
        "longitude": 127.0415676,
        "signalDirection": "sw"
      }
    ]
  }
];
