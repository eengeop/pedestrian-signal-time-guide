// Reviewed source records from catalog-reviews/2026-12-03.json (issue #37).
// Coordinates and observed fields were checked before committing; no live API work occurs here.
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
  }
];
