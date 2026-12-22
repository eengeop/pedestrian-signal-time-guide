// Reviewed single-facility source records: catalog-reviews/2026-12-06-standalone*.json (#41, #43), 2026-12-07-standalone-noncentral.json (#59).
// Map review and a unique observed pedestrian field are required; no requests occur here.
// Additional map review: catalog-reviews/2026-12-21-unobserved-standalone.json (#77).
// Follow-up: catalog-reviews/2026-12-21-standalone-survey-followup.json (#83).
// Third survey review: catalog-reviews/2026-12-21-standalone-survey-third.json (#85).
// Fourth survey review: catalog-reviews/2026-12-21-standalone-survey-fourth.json (#87).
// Fifth survey review: catalog-reviews/2026-12-23-standalone-survey-fifth.json (#89).
// Final survey review: catalog-reviews/2026-12-23-standalone-survey-final.json (#91).
export const reviewedStandaloneBatches = [
  {
    "intersectionId": "2969",
    "name": "국민은행역삼",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.8,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EB%AF%BC%EC%9D%80%ED%96%89%EC%97%AD%EC%82%BC,37.4951631,127.0289262",
    "roadReview": "강남대로 북측 별도 횡단 구간과 남측 정류장을 구분했다. 중앙섬을 거치는 중간 횡단 구간에 시설·제어기 좌표가 모인다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:23.725Z",
      "payloadSha256": "931be1019fb11a79ea8fcfc9b10ee699be29bea365f3ed19684f95d937fbe827",
      "quotaUsed": 1,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 977,
        "transmittedAt": 1796539161534
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022314",
        "latitude": 37.49512822,
        "longitude": 127.0289588,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2112",
    "name": "길동현대병원",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EA%B8%B8%EB%8F%99%ED%98%84%EB%8C%80%EB%B3%91%EC%9B%90,37.5351647,127.138998",
    "roadReview": "양재대로를 가로지르는 주 횡단 구간에 시설·제어기 좌표가 모인다. 서측 진황도로의 측면 횡단 표시와 위치를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:23.778Z",
      "payloadSha256": "e512d0dc657838b44a82cbd124081b03c0f97d9f66599cd953c8cba785bdee8a",
      "quotaUsed": 2,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 842,
        "transmittedAt": 1796539161692
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011697",
        "latitude": 37.53511154,
        "longitude": 127.1390341,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1650",
    "name": "가양주유소앞",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%80%EC%96%91%EC%A3%BC%EC%9C%A0%EC%86%8C%EC%95%9E,37.5661718,126.8455307",
    "roadReview": "양천로 북서~남동 도로를 가로지르는 중간 횡단 구간에 시설·제어기 좌표가 모인다. 주변 주유소 출입부의 별도 횡단 표시와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 ne를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:23.789Z",
      "payloadSha256": "90d53b662ad7a744d9efd93c7e04a8d9fadbdb00bcab3dd21edd905fa0e0c7ab",
      "quotaUsed": 3,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 387,
        "transmittedAt": 1796539161325
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037767",
        "latitude": 37.56612892,
        "longitude": 126.8455061,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1112",
    "name": "은천치안센터",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 7.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%EC%B2%9C%EC%B9%98%EC%95%88%EC%84%BC%ED%84%B0,37.4830837,126.9437765",
    "roadReview": "봉천로를 남북으로 가로지르는 횡단 표시와 시설·제어기 좌표를 대조했다. 접속 골목과 주 도로 횡단 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:23.840Z",
      "payloadSha256": "44aa7ce68d60aa02b03c1f2a1778645d186c9e97178ea5e32c2de3a9aada6337",
      "quotaUsed": 4,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 494,
        "transmittedAt": 1796539161540
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004327",
        "latitude": 37.48301998,
        "longitude": 126.9437634,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "380",
    "name": "LG베스트샵군자",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 0.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/LG%EB%B2%A0%EC%8A%A4%ED%8A%B8%EC%83%B5%EA%B5%B0%EC%9E%90,37.556362,127.0790854",
    "roadReview": "능동로 횡단 구간과 시설·제어기 좌표를 대조했다. 동측 골목 접속부의 횡단 표시와 주 도로를 건너는 시설 위치를 구별했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:23.891Z",
      "payloadSha256": "49b7ebb002c732cb200a50068f9973af95c7f0e0655fa3a5c8b6c773625d9d04",
      "quotaUsed": 5,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 493,
        "transmittedAt": 1796539161624
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000050634",
        "latitude": 37.55635712,
        "longitude": 127.0790898,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3357",
    "name": "고척시장",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EC%B2%99%EC%8B%9C%EC%9E%A5,37.503387,126.8620864",
    "roadReview": "중앙로 고척근린시장 입구의 주 도로 횡단 구간과 시설·제어기 좌표를 대조했다. 시장 연결 골목을 주 도로 횡단 위치와 구별했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:23.942Z",
      "payloadSha256": "6c5001bdd5f6cb32b52b434a43770391c338aac536597f51b1ef8b4910af2214",
      "quotaUsed": 6,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 613,
        "transmittedAt": 1796539161580
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005527",
        "latitude": 37.5033432,
        "longitude": 126.8620768,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "32538",
    "name": "시흥사거리(연등)2",
    "district": "금천구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%9C%ED%9D%A5%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1)2,37.4541096,126.9007925",
    "roadReview": "시흥대로에서 북측 시흥사거리 본 교차로와 남측 연등 횡단 구간을 구분했다. 중앙 구간을 포함해 도로를 가로지르는 남측 횡단 위치에 시설·제어기 좌표가 모인다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:23.992Z",
      "payloadSha256": "37c486bba37f8937c1b00f8f46c04930242cba13de61d651a06e2745e69bf2fa",
      "quotaUsed": 7,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 577,
        "transmittedAt": 1796539161207
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004710",
        "latitude": 37.45406218,
        "longitude": 126.9007675,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4095",
    "name": "공릉검문소",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 9.3,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%B5%EB%A6%89%EA%B2%80%EB%AC%B8%EC%86%8C,37.622067,127.0884303",
    "roadReview": "화랑로와 북측 녹지 가장자리를 잇는 중간 횡단 표시를 대조했다. 서측 교차로의 별도 횡단 표시와 분리된 시설·제어기 위치다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.044Z",
      "payloadSha256": "469e3839fba815edc5b933d485677ed9c0a9c2c649a7dfc6ffbae18e3bb69570",
      "quotaUsed": 8,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 843,
        "transmittedAt": 1796539160989
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000048855",
        "latitude": 37.62206746,
        "longitude": 127.0885364,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "21174",
    "name": "창원초교(연등)1",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.9,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%B0%BD%EC%9B%90%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1)1,37.652265,127.0413931",
    "roadReview": "해등로 창원초교 동측 횡단 표시와 시설·제어기 좌표를 대조했다. 남쪽 큰 교차로와 학교 앞 연등 시설을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.096Z",
      "payloadSha256": "bb5e183588e46b1e3dce3407227d6df09606700cc00e2ad8b03327470b117678",
      "quotaUsed": 9,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1130,
        "transmittedAt": 1796539161659
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018244",
        "latitude": 37.65222131,
        "longitude": 127.0413835,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "22356",
    "name": "용두4교(연등)",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%A9%EB%91%904%EA%B5%90(%EC%97%B0%EB%93%B1),37.5740635,127.0360228",
    "roadReview": "천호대로 아파트 사이 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 서측 용두4교 연결부의 별도 횡단 표시와 분리된 위치다. 단일 시설에 대해 유일하게 관측된 보행 필드 nt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.148Z",
      "payloadSha256": "eb5ad4774b2d47654ea8a53f0678019ef314bc824ba34731e8a6d352a7fe6b07",
      "quotaUsed": 10,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 349,
        "transmittedAt": 1796539160857
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014536",
        "latitude": 37.57400339,
        "longitude": 127.0360239,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "7591",
    "name": "성모빌딩앞",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%AA%A8%EB%B9%8C%EB%94%A9%EC%95%9E,37.4997102,126.9294786",
    "roadReview": "상도로 신대방삼거리 본 교차로 동측의 중간 횡단 표시를 대조했다. 지하철 출구 통로와 지상 시설 위치를 구별했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.200Z",
      "payloadSha256": "fc7de15bb2a2d4f5672fead1e2d7fe08f17e718da70b43e0e75cb201851398af",
      "quotaUsed": 11,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 537,
        "transmittedAt": 1796539161311
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024190",
        "latitude": 37.49966774,
        "longitude": 126.9294768,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "23867",
    "name": "망원우체국(연등)",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%9D%EC%9B%90%EC%9A%B0%EC%B2%B4%EA%B5%AD(%EC%97%B0%EB%93%B1),37.5578627,126.9073964",
    "roadReview": "망원로 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 동측 월드컵로·망원우체국 교차로의 별도 횡단 표시와 분리된 연등 위치다. 단일 시설에 대해 유일하게 관측된 보행 필드 nt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.251Z",
      "payloadSha256": "ed9f78c643023197e4cb20757cbeb36d35e4fddddc4e59a60cefd98c3dc5320d",
      "quotaUsed": 12,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796539161282
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047220",
        "latitude": 37.55781703,
        "longitude": 126.9073692,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "23305",
    "name": "서초제일약품(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%EC%A0%9C%EC%9D%BC%EC%95%BD%ED%92%88(%EC%97%B0%EB%93%B1),37.5034267,127.0207188",
    "roadReview": "사평대로 제일약품 본사 앞 연등 횡단 표시와 시설·제어기 좌표를 대조했다. 동측 서운로 교차로의 별도 횡단 표시와 분리된 서측 위치다. 단일 시설에 대해 유일하게 관측된 보행 필드 nt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.302Z",
      "payloadSha256": "5f336596c179309abd054b86b220b5002107b31bedf3d8b0a6c0ac00c4f91788",
      "quotaUsed": 13,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 586,
        "transmittedAt": 1796539161401
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046067",
        "latitude": 37.50337499,
        "longitude": 127.0207103,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3277",
    "name": "문정1동주민센터",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 8.4,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%AC%B8%EC%A0%951%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0,37.490374,127.1241114",
    "roadReview": "동남로 문정1동주민센터 앞 횡단 표시와 시설·제어기 좌표를 대조했다. 주변 골목의 작은 횡단 표시와 주 도로를 가로지르는 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 nw를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.354Z",
      "payloadSha256": "6c3e7030517c34d682e473e412c36a54e4cad08b8cb03a3a07adcd9760452cac",
      "quotaUsed": 14,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 984,
        "transmittedAt": 1796539161263
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009879",
        "latitude": 37.49029865,
        "longitude": 127.1241067,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "21486",
    "name": "등촌역(연등)1",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%93%B1%EC%B4%8C%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.5509284,126.8646864",
    "roadReview": "등촌역 삼각 분리부 동남측 공항대로 접속 횡단 표시와 시설·제어기 좌표를 대조했다. 북서측 등촌역 본 교차로의 횡단 표시와 분리된 연등 위치다. 단일 시설에 대해 유일하게 관측된 보행 필드 nw를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.406Z",
      "payloadSha256": "2ac08097f9fcbb5476df993c90a02860cae89f7736cd09b09bdb2391c1e5eb32",
      "quotaUsed": 15,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 236,
        "transmittedAt": 1796539161592
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000030295",
        "latitude": 37.55088103,
        "longitude": 126.8646778,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "23937",
    "name": "신영초교(연등)",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 6.5,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%98%81%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1),37.4984845,126.8950539",
    "roadReview": "대림로 신영초교 인근 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 주변 접속 골목의 작은 횡단 표시와 주 도로 횡단 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 se를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.458Z",
      "payloadSha256": "1560e848e5f9a61ffa302f0eeb2e2f017416aa18857503da1517e1cd77396ad3",
      "quotaUsed": 16,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 377,
        "transmittedAt": 1796539161424
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005361",
        "latitude": 37.49842965,
        "longitude": 126.8950272,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "20980",
    "name": "롯데마트서울역(연등)",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 6.5,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%A1%AF%EB%8D%B0%EB%A7%88%ED%8A%B8%EC%84%9C%EC%9A%B8%EC%97%AD(%EC%97%B0%EB%93%B1),37.554921,126.9677557",
    "roadReview": "만리재로 분리 연결부 남동측 횡단 표시와 시설·제어기 좌표를 대조했다. 북동쪽 큰 교차로와 북서측 별도 연결 구간의 횡단 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 nw를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.509Z",
      "payloadSha256": "d4f6fe86392f82b48be20e0d6966d9eab00595da6f8eda8cd2af93bf8c4c819a",
      "quotaUsed": 17,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 57,
        "transmittedAt": 1796539161357
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000045183",
        "latitude": 37.55486287,
        "longitude": 126.9677548,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1843",
    "name": "낙원상가",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 9.1,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%82%99%EC%9B%90%EC%83%81%EA%B0%80,37.5735455,126.9876807",
    "roadReview": "삼일대로 낙원상가 북측 횡단 표시와 시설·제어기 좌표를 대조했다. 인사동·상가 연결 골목의 횡단 표시와 주 도로 횡단 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.560Z",
      "payloadSha256": "e8c065461334bf5b3c51dbeea51697a161191006cde3d5e4104b22c50755aa56",
      "quotaUsed": 18,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 317,
        "transmittedAt": 1796539161477
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002003",
        "latitude": 37.57360825,
        "longitude": 126.9876141,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "32865",
    "name": "을지로5가(연등)2",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 7.5,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%84%EC%A7%80%EB%A1%9C5%EA%B0%80(%EC%97%B0%EB%93%B1)2,37.5677845,127.0022171",
    "roadReview": "동호로 훈련원공원 서측 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 주변 골목과 공원 출입부를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.611Z",
      "payloadSha256": "0f48fe589eb15788b2f357b71a68bdfd01ec4536bbdb8a41a430e439620acc3a",
      "quotaUsed": 19,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 271,
        "transmittedAt": 1796539161627
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002382",
        "latitude": 37.56771761,
        "longitude": 127.0022102,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3077",
    "name": "망우1동우체국",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 3.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%9D%EC%9A%B01%EB%8F%99%EC%9A%B0%EC%B2%B4%EA%B5%AD,37.6002219,127.1023684",
    "roadReview": "망우로 우체국 동측 횡단 표시와 시설·제어기 좌표를 대조했다. 서측 골목과 동측 버스정류장 중앙섬을 이 횡단 구간과 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 nt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:24.661Z",
      "payloadSha256": "b6aaf782c7f913f4d9364818810e287cf3acffe71f070145abacf0566ec7bdad",
      "quotaUsed": 20,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 709,
        "transmittedAt": 1796539161792
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047177",
        "latitude": 37.60021695,
        "longitude": 127.1023279,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "33007",
    "name": "역삼초교(연등)2",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 3.6,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%82%BC%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1)2,37.4932612,127.0338025",
    "roadReview": "역삼초교 동측 남북 도로의 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 학교 출입부와 주변 골목을 주 도로 횡단 구간과 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:25.803Z",
      "payloadSha256": "a1db3149297813f3cd444a9079c10677bda329018f428ba45e149aec75ee490d",
      "quotaUsed": 21,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 237,
        "transmittedAt": 1796539162853
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000051528",
        "latitude": 37.49322881,
        "longitude": 127.0338021,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "34956",
    "name": "래미안솔베뉴앞(연등)2",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 8.5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%9E%98%EB%AF%B8%EC%95%88%EC%86%94%EB%B2%A0%EB%89%B4%EC%95%9E(%EC%97%B0%EB%93%B1)2,37.5537375,127.1442995",
    "roadReview": "양재대로 솔베뉴 단지 서측 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 북측 양재대로151길 접속부의 별도 횡단 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:25.854Z",
      "payloadSha256": "432af77fa606e773eebcd1d54b1e5e172fe97489d333be16b70642e1646e6665",
      "quotaUsed": 22,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 191,
        "transmittedAt": 1796539163496
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047629",
        "latitude": 37.55366229,
        "longitude": 127.1443171,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "21481",
    "name": "공진중학교(연등)1",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%B5%EC%A7%84%EC%A4%91%ED%95%99%EA%B5%90(%EC%97%B0%EB%93%B1)1,37.5650581,126.8476041",
    "roadReview": "양천로를 가로지르는 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 북서·남동측에 떨어진 다른 횡단 표시와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 ne를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:25.903Z",
      "payloadSha256": "a16d439c23c84027fcd206c6d982dcb4aa03390a50c8768eb854d39ccdf1cee0",
      "quotaUsed": 23,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 207,
        "transmittedAt": 1796539163503
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039756",
        "latitude": 37.56501875,
        "longitude": 126.8476019,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "33101",
    "name": "현대시장입구(연등)2",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%ED%98%84%EB%8C%80%EC%8B%9C%EC%9E%A5%EC%9E%85%EA%B5%AC(%EC%97%B0%EB%93%B1)2,37.4826756,126.9477652",
    "roadReview": "봉천로 현대시장입구 동측 연등 횡단 표시와 시설·제어기 좌표를 대조했다. 서측 본 교차로 횡단 표시와 분리된 위치다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:25.954Z",
      "payloadSha256": "4b5985f938c0767f0b945ad6682e0a3353a57051c71931715e6fa7404a7939e2",
      "quotaUsed": 24,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1418,
        "transmittedAt": 1796539163423
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004244",
        "latitude": 37.48262573,
        "longitude": 126.9477161,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1698",
    "name": "자양아파트",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%90%EC%96%91%EC%95%84%ED%8C%8C%ED%8A%B8,37.533461,127.0847768",
    "roadReview": "자양로 자양아파트 인근 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 학교·골목 출입부를 주 도로 횡단 구간과 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.006Z",
      "payloadSha256": "4801d0ce1429b93809b9bb82f9c3d9edc6d3380ff170531253ce6f8d2ea56356",
      "quotaUsed": 25,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 687,
        "transmittedAt": 1796539163436
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040188",
        "latitude": 37.53342172,
        "longitude": 127.0847971,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1307",
    "name": "신도림SK뷰",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 7.9,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EB%8F%84%EB%A6%BCSK%EB%B7%B0,37.5077251,126.8864342",
    "roadReview": "경인로 신도림SK뷰 북측 주 도로 횡단 표시와 시설·제어기 좌표를 대조했다. 양쪽 아파트 연결도로의 작은 횡단 표시와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 nw를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.017Z",
      "payloadSha256": "82f3e5c5c12ee4247ec114ab60c46ce0ddcee66e1f7594c285c4f1687d0604f1",
      "quotaUsed": 26,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 1209,
        "transmittedAt": 1796539163433
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005840",
        "latitude": 37.50765484,
        "longitude": 126.8864213,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "20366",
    "name": "당고개주유소(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.3,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%B9%EA%B3%A0%EA%B0%9C%EC%A3%BC%EC%9C%A0%EC%86%8C(%EC%97%B0%EB%93%B1),37.6695469,127.0805588",
    "roadReview": "덕릉로 당고개주유소 인근 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 남측 교차로와 별도 연결된 연등 위치다. 단일 시설에 대해 유일하게 관측된 보행 필드 se를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.066Z",
      "payloadSha256": "e564cc7201689e67866f842421cf62cf36d00d18bb62561f52e52cea1368f384",
      "quotaUsed": 27,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 470,
        "transmittedAt": 1796539163271
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017519",
        "latitude": 37.66950808,
        "longitude": 127.0805631,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "21972",
    "name": "배봉초교(연등)",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%B0%EB%B4%89%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1),37.577757,127.0681239",
    "roadReview": "장한로 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 북측 배봉초교 본 교차로와 이 남측 연등 위치를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.116Z",
      "payloadSha256": "f41eec67cdaf479bdbaf009e338a570a5fd63b5fe296d7f2c4e50f3d17857d8e",
      "quotaUsed": 28,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1144,
        "transmittedAt": 1796539163481
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000033661",
        "latitude": 37.57769642,
        "longitude": 127.0681278,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2449",
    "name": "신촌기차역",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 3.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%B4%8C%EA%B8%B0%EC%B0%A8%EC%97%AD,37.558522,126.9428119",
    "roadReview": "신촌역 광장 남측 도로의 북측 횡단 표시와 시설·제어기 좌표를 대조했다. 동서 연결 골목 횡단 표시와 주 도로를 가로지르는 해당 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.167Z",
      "payloadSha256": "4dbbb0f86ab552abd0aae43c7b9f6cdb0cd810654f301c24128295d9ed67606f",
      "quotaUsed": 29,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 411,
        "transmittedAt": 1796539163432
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001822",
        "latitude": 37.55854272,
        "longitude": 126.942784,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "20063",
    "name": "시스폴사거리(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 2.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%9C%EC%8A%A4%ED%8F%B4%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.4870134,126.9892559",
    "roadReview": "방배중앙로 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 남측 방배로 본 교차로와 분리된 연등 위치다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.177Z",
      "payloadSha256": "9ecc9b86815f244f3894c7f43bfa4e1b6c71707a8c8ee611daa93e91be8ac7c3",
      "quotaUsed": 30,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796539163734
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004222",
        "latitude": 37.48700925,
        "longitude": 126.9892299,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "34903",
    "name": "래미안아트리치(연등)2",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%9E%98%EB%AF%B8%EC%95%88%EC%95%84%ED%8A%B8%EB%A6%AC%EC%B9%98(%EC%97%B0%EB%93%B1)2,37.6071496,127.0650787",
    "roadReview": "돌곶이로8길 아트리치 단지·공원 북측 횡단 표시와 시설·제어기 좌표를 대조했다. 동측 한천로 교차로 및 단지 출입부의 별도 횡단 표시와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.228Z",
      "payloadSha256": "b4aad5698a6c56c5cb174e5733bf81fb9d4112a2c57db10531792e1d431f1889",
      "quotaUsed": 31,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 327,
        "transmittedAt": 1796539163789
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047404",
        "latitude": 37.60710334,
        "longitude": 127.0650839,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "33277",
    "name": "문정1동주민센터(연등)2",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 6.8,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%AC%B8%EC%A0%951%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0(%EC%97%B0%EB%93%B1)2,37.4909159,127.1251493",
    "roadReview": "동남로 문정1동주민센터 북동측의 연등 횡단 표시와 시설·제어기 좌표를 대조했다. 남서쪽 3277 제어기 위치와 분리된 다른 횡단 구간이다. 단일 시설에 대해 유일하게 관측된 보행 필드 nw를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.237Z",
      "payloadSha256": "c586588cf2703cb185305824b0d903602b43c61ae4b731c486be2f839255d65e",
      "quotaUsed": 32,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 959,
        "transmittedAt": 1796539163723
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024700",
        "latitude": 37.49085583,
        "longitude": 127.1251643,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "30133",
    "name": "목동역(연등)2",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-04",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 8.9,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%A9%EB%8F%99%EC%97%AD(%EC%97%B0%EB%93%B1)2,37.5260317,126.8634726",
    "roadReview": "목동역 본 교차로 서측의 오목로 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 북측 신정중앙로와 동측 목동역 교차로의 별도 횡단 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 nt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.247Z",
      "payloadSha256": "3af5863f7796e3816a5e189276582b31b74773e58913154fde8487542707e1b5",
      "quotaUsed": 33,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 458,
        "transmittedAt": 1796539163008
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011921",
        "latitude": 37.52595276,
        "longitude": 126.8634548,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "23912",
    "name": "도림초교(연등)",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.8,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EB%A6%BC%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1),37.5078594,126.9059699",
    "roadReview": "도림초교 인근 가마산로 동측 사선 도로의 횡단 표시와 시설·제어기 좌표를 대조했다. 북측 골목의 별도 횡단 표시와 학교 앞 연등 시설을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 sw를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.298Z",
      "payloadSha256": "edc9b17b8ae80a4ab709ebfc7590b75bf7f4ee165d015216ae3d16957062593b",
      "quotaUsed": 34,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 164,
        "transmittedAt": 1796539163760
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006418",
        "latitude": 37.50781633,
        "longitude": 126.9059662,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2144",
    "name": "한강자이에클라트",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 2.9,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EA%B0%95%EC%9E%90%EC%9D%B4%EC%97%90%ED%81%B4%EB%9D%BC%ED%8A%B8,37.5317947,126.9553911",
    "roadReview": "이촌로 분리 차도 남측 횡단 표시와 시설·제어기 좌표를 대조했다. 북쪽 별도 차도의 횡단 표시와 구별했으며 이 시설은 남측 구간만 가리킨다. 단일 시설에 대해 유일하게 관측된 보행 필드 nw를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.350Z",
      "payloadSha256": "6b55771ec1fc718b6fa40c9ca5d54deeefd56bdc4a9b8bf524fcaa179bd0e3a6",
      "quotaUsed": 35,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 213,
        "transmittedAt": 1796539163693
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038916",
        "latitude": 37.53180735,
        "longitude": 126.9553623,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1831",
    "name": "혜화역",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 3.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%ED%98%9C%ED%99%94%EC%97%AD,37.5829472,127.001763",
    "roadReview": "대학로 혜화역 1번 출구 남측 횡단 표시와 시설·제어기 좌표를 대조했다. 지하철 통로 표시 및 북측 동숭길 접속부와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.360Z",
      "payloadSha256": "3e8e174151c950971c5cfff4c2015d325726f3fbab5246d3a3ebdabc75d4b09f",
      "quotaUsed": 36,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 147,
        "transmittedAt": 1796539163421
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000048894",
        "latitude": 37.5829138,
        "longitude": 127.0017759,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3265",
    "name": "서울광장",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EA%B4%91%EC%9E%A5,37.5651938,126.9786514",
    "roadReview": "서울광장 동측 도로를 가로지르는 횡단 표시와 시설·제어기 좌표를 대조했다. 소공로 남측 분기와 광장 내부 보행선을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 se를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.412Z",
      "payloadSha256": "db965d81a9feed654a8f77450348bcec3e5571bf77b51839f453c669195d365d",
      "quotaUsed": 37,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 557,
        "transmittedAt": 1796539163278
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000045251",
        "latitude": 37.56514327,
        "longitude": 126.9786476,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "1165",
    "name": "먹골역",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 2.1,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%A8%B9%EA%B3%A8%EC%97%AD,37.6122201,127.0774212",
    "roadReview": "동일로 먹골역 교차로 북측 횡단 표시와 시설·제어기 좌표를 대조했다. 남측 동일로163길·공릉로 접속 교차로와 분리된 주 도로 횡단 구간이다. 기존 먹골 카페 앞 20883 지점과 별개다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.424Z",
      "payloadSha256": "7a1fd8d0eaa2349d2284e6f2a3264ac49e828c097b6f50b74348ec249f1eee58",
      "quotaUsed": 38,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 103,
        "transmittedAt": 1796539163234
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016002",
        "latitude": 37.6122051,
        "longitude": 127.0774364,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "329",
    "name": "파워엠빌딩",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%ED%8C%8C%EC%9B%8C%EC%97%A0%EB%B9%8C%EB%94%A9,37.4785507,127.0460566",
    "roadReview": "개포로의 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 주변 개포로15길 접속부와 북측 골목을 주 도로 횡단 구간과 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.474Z",
      "payloadSha256": "13f9ae5b6d886cd5928747551c2e37753b02944d6b8e561ecd835699b189fd8b",
      "quotaUsed": 39,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 95,
        "transmittedAt": 1796539163757
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049070",
        "latitude": 37.47849366,
        "longitude": 127.0460498,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2915",
    "name": "명일전통시장앞",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 9.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%85%EC%9D%BC%EC%A0%84%ED%86%B5%EC%8B%9C%EC%9E%A5%EC%95%9E,37.5497327,127.1438057",
    "roadReview": "양재대로 명일시장 인근 주 도로 횡단 표시와 시설·제어기 좌표를 대조했다. 북쪽 양재대로138길 등 접속 골목과 구분된 해당 횡단 위치다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:26.524Z",
      "payloadSha256": "36dcf3da630454bcaddd52bbbdaf3cddb077e9e9d07d3cb948e3841f1f8ee0fc",
      "quotaUsed": 40,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 51,
        "transmittedAt": 1796539163040
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010068",
        "latitude": 37.54965043,
        "longitude": 127.1437934,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "22276",
    "name": "방화2단지(연등)1",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 1.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%ED%99%942%EB%8B%A8%EC%A7%80(%EC%97%B0%EB%93%B1)1,37.5739746,126.8204927",
    "roadReview": "양천로27길 방화2단지와 공원 사이의 횡단 표시와 시설·제어기 좌표를 대조했다. 단지 내부 출입부 및 공원 내부 보행로와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:27.668Z",
      "payloadSha256": "8aa8824c7930f3c563269ef029953bf4755991dfac688b16913850dd988f4cc8",
      "quotaUsed": 41,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 756,
        "transmittedAt": 1796539165076
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013517",
        "latitude": 37.57398074,
        "longitude": 126.8204814,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1203",
    "name": "진광공업사",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 7.1,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%A7%84%EA%B4%91%EA%B3%B5%EC%97%85%EC%82%AC,37.4823876,126.9507765",
    "roadReview": "봉천로의 진광공업사 인근 주 도로 횡단 표시와 시설·제어기 좌표를 대조했다. 봉천로47길 접속부의 작은 횡단 표시와 주 도로 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:27.719Z",
      "payloadSha256": "719bfc11dac1b3ab50ada563211cf39f1eb9a702081e8b2a9d6ea9a158de903a",
      "quotaUsed": 42,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 246,
        "transmittedAt": 1796539164935
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004713",
        "latitude": 37.48232404,
        "longitude": 126.9507842,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2321",
    "name": "광성상가",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%91%EC%84%B1%EC%83%81%EA%B0%80,37.5808638,127.0384945",
    "roadReview": "고산자로 광성상가 인근 주 도로 횡단 표시와 시설·제어기 좌표를 대조했다. 고산자로40길 및 약령중앙로6길 접속부와 해당 횡단 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:27.770Z",
      "payloadSha256": "0775f49caca74acd047f9b0c5e5d63df8ff9e78b4cd1ceef494abb3035fefdd7",
      "quotaUsed": 43,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 241,
        "transmittedAt": 1796539165506
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014055",
        "latitude": 37.5808164,
        "longitude": 127.0385174,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "22439",
    "name": "홍은2동주민센터(연등)",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 9.6,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%8D%EC%9D%802%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0(%EC%97%B0%EB%93%B1),37.5810298,126.935042",
    "roadReview": "모래내로 홍은2동주민센터 인근 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 주변 골목 접속부와 주 도로 횡단 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 se를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:27.821Z",
      "payloadSha256": "3d7c29f59396ca7eceae25547053bff047135dc068c12a80e42429899d92da99",
      "quotaUsed": 44,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 146,
        "transmittedAt": 1796539165108
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000435",
        "latitude": 37.58106257,
        "longitude": 126.9351427,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "33006",
    "name": "서이초교(연등)2",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/41",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9D%B4%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1)2,37.4910038,127.0270662",
    "roadReview": "사임당로 서이초교와 아파트 사이의 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 학교·아파트 내부 출입부와 주 도로 횡단 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 nt를 명시적으로 선택하며, 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T06:39:27.832Z",
      "payloadSha256": "7e60af8494a09deea4fd8802efeff1254705edd1e4b12ab0be72a47e766a9ad4",
      "quotaUsed": 45,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 213,
        "transmittedAt": 1796539165455
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049635",
        "latitude": 37.49103504,
        "longitude": 127.0270321,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "318",
    "name": "고덕아르테온328동앞",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EB%8D%95%EC%95%84%EB%A5%B4%ED%85%8C%EC%98%A8328%EB%8F%99%EC%95%9E,37.5561205,127.1714325",
    "roadReview": "고덕천 서측 도로에서 아르테온328동과 하천 보행로를 잇는 횡단 표시와 시설·제어기 좌표를 대조했다. 하천 동측 별도 도로와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.304Z",
      "payloadSha256": "e47720bdeffd77d78de330471ec2e8cf3f255ef80a003746924d236f0d5765c6",
      "quotaUsed": 46,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1338,
        "transmittedAt": 1796540440226
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049016",
        "latitude": 37.55607622,
        "longitude": 127.1714569,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1201",
    "name": "대림부동산",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%A6%BC%EB%B6%80%EB%8F%99%EC%82%B0,37.4842028,126.9397976",
    "roadReview": "봉천로 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 북측 골목 접속부 및 서측 별도 횡단 표시와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 sw를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.313Z",
      "payloadSha256": "808ecd12fc3ccbd7b77fca0cbfdc45c8dbaff912d3a953adc85080b046ec8ce6",
      "quotaUsed": 47,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 456,
        "transmittedAt": 1796540440317
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003818",
        "latitude": 37.48414664,
        "longitude": 126.9398217,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "1202",
    "name": "병천순대",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.5,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EB%B3%91%EC%B2%9C%EC%88%9C%EB%8C%80,37.483251,126.9422263",
    "roadReview": "봉천로 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 서측 큰 교차로 및 남측 골목의 짧은 횡단 표시와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 nt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.365Z",
      "payloadSha256": "4075eb51d5e6eba893bf01aaf16f801f69a7ed1bf4feb81689d4aface0a534e2",
      "quotaUsed": 48,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 506,
        "transmittedAt": 1796540440239
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003819",
        "latitude": 37.48321086,
        "longitude": 126.9422187,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1453",
    "name": "보성운수종점",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EB%B3%B4%EC%84%B1%EC%9A%B4%EC%88%98%EC%A2%85%EC%A0%90,37.4641841,126.9191902",
    "roadReview": "난곡로 보성운수 차고지 동측 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 차고지 출입부와 남측 별도 횡단 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.418Z",
      "payloadSha256": "6370d89353eefed3e092903591b3145ef5f70e6f26f1643466f42b01b54075df",
      "quotaUsed": 49,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 335,
        "transmittedAt": 1796540440244
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035503",
        "latitude": 37.46424322,
        "longitude": 126.919175,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "20785",
    "name": "관악우림시장(연등)",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%80%EC%95%85%EC%9A%B0%EB%A6%BC%EC%8B%9C%EC%9E%A5(%EC%97%B0%EB%93%B1),37.4706778,126.9198405",
    "roadReview": "난곡로 관악우림시장 북측 연등 횡단 표시와 시설·제어기 위치를 대조했다. 남측 별도 횡단 표시와 난곡로26길 접속부를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.469Z",
      "payloadSha256": "4d192248c96f525a2b4c8c758aceae95ef7d18eb52e0122a0012e9e4c5f83051",
      "quotaUsed": 50,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 162,
        "transmittedAt": 1796540440359
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000043813",
        "latitude": 37.47063982,
        "longitude": 126.9198328,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1183",
    "name": "서초푸르지오써밋",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%ED%91%B8%EB%A5%B4%EC%A7%80%EC%98%A4%EC%8D%A8%EB%B0%8B,37.5017678,127.0219365",
    "roadReview": "서초푸르지오써밋과 서초호반써밋 사이 남북 도로의 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 단지 출입부와 북측 별도 횡단 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.528Z",
      "payloadSha256": "3cda670c2b971638f645bdcec5f950a8fc091d74b6366abc334b0e174627f792",
      "quotaUsed": 52,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 79,
        "transmittedAt": 1796540439751
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007047",
        "latitude": 37.50171925,
        "longitude": 127.0219494,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "23055",
    "name": "서초초교(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 2.2,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1),37.4992017,127.0231408",
    "roadReview": "서운로 양쪽 학교 사이 연등 횡단 표시와 시설·제어기 좌표를 대조했다. 북측 별도 횡단 표시 및 학교 내부 통로와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.578Z",
      "payloadSha256": "cd489ced410b92b7aadc79dbaa8b111ea3f9536576ce9acf37dd4b04c6f3f423",
      "quotaUsed": 53,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 589,
        "transmittedAt": 1796540439530
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007231",
        "latitude": 37.49918289,
        "longitude": 127.0231317,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3010",
    "name": "래미안서초에스티지아파트",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 3.9,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EB%9E%98%EB%AF%B8%EC%95%88%EC%84%9C%EC%B4%88%EC%97%90%EC%8A%A4%ED%8B%B0%EC%A7%80%EC%95%84%ED%8C%8C%ED%8A%B8,37.4929765,127.0261376",
    "roadReview": "서운로 양쪽 래미안서초 단지 사이 횡단 표시와 시설·제어기 좌표를 대조했다. 단지 차도 출입부의 작은 횡단 표시와 주 도로 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.627Z",
      "payloadSha256": "78b39d5a1e40630e022c11ece51be8437de891677e5f19de0a6249a931284952",
      "quotaUsed": 54,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 99,
        "transmittedAt": 1796540440166
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007409",
        "latitude": 37.49299734,
        "longitude": 127.0261021,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3496",
    "name": "고덕빌딩",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 9.6,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EB%8D%95%EB%B9%8C%EB%94%A9,37.4925274,127.0098255",
    "roadReview": "서초대로 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 서초대로46길 접속부의 작은 횡단 표시와 주 도로 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.635Z",
      "payloadSha256": "285d21f9139f69291ea636d991e37b50524e2400631e66d4774202cb77e925d2",
      "quotaUsed": 55,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 930,
        "transmittedAt": 1796540440710
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034619",
        "latitude": 37.49244128,
        "longitude": 127.0098173,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "22669",
    "name": "래미안아트힐(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 3.6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EB%9E%98%EB%AF%B8%EC%95%88%EC%95%84%ED%8A%B8%ED%9E%90(%EC%97%B0%EB%93%B1),37.4782522,127.0066479",
    "roadReview": "명달로 아트힐 인근 연등 횡단 표시와 시설·제어기 좌표를 대조했다. 남측 남부순환로 교차로 및 서측 접속부 횡단 표시와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.643Z",
      "payloadSha256": "5b7e88a9fa540aa33d1b9649e18074468b352e65184acb659b03397681dd13d3",
      "quotaUsed": 56,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 296,
        "transmittedAt": 1796540443188
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002263",
        "latitude": 37.47827411,
        "longitude": 127.0066183,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "269",
    "name": "잠실대교남단램프",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 8.7,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A4%EB%8C%80%EA%B5%90%EB%82%A8%EB%8B%A8%EB%9E%A8%ED%94%84,37.5164594,127.0973363",
    "roadReview": "송파대로 서측 좁은 램프 횡단 표시와 시설·제어기 좌표를 대조했다. 넓은 송파대로 본선 및 동측 별도 램프와 구분하며 이 시설은 서측 램프 구간만 가리킨다. 단일 시설에 대해 유일하게 관측된 보행 필드 sw를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.691Z",
      "payloadSha256": "187fa684d247e9af30d76c41fbb4808f9cdbf46ebe75e4b757e0ff931c83af3c",
      "quotaUsed": 57,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 340,
        "transmittedAt": 1796540439976
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009224",
        "latitude": 37.51638653,
        "longitude": 127.0973719,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "21156",
    "name": "양강중(연등)1",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.1,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EA%B0%95%EC%A4%91(%EC%97%B0%EB%93%B1)1,37.5242669,126.8517987",
    "roadReview": "오목로 양강중 인근 연등 횡단 표시와 시설·제어기 좌표를 대조했다. 서측 큰 교차로와 동측 접속 골목의 별도 횡단 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.700Z",
      "payloadSha256": "8d423cdd85943d74275ed6a52c08ffc31fd1587e250670d1ad7e71d686bc69e3",
      "quotaUsed": 58,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 144,
        "transmittedAt": 1796540442879
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014262",
        "latitude": 37.52422279,
        "longitude": 126.851785,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3531",
    "name": "양천구자원봉사센터",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EC%B2%9C%EA%B5%AC%EC%9E%90%EC%9B%90%EB%B4%89%EC%82%AC%EC%84%BC%ED%84%B0,37.5190417,126.8534057",
    "roadReview": "양강로 주 도로 횡단 표시와 시설·제어기 좌표를 대조했다. 서측 골목 접속부의 작은 횡단 표시 및 북측 지하철 출입 통로 표시와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.709Z",
      "payloadSha256": "7033d7a731e16184cf7c18c678151b4b9d7378945cc661899cca7911b5a1f757",
      "quotaUsed": 59,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 891,
        "transmittedAt": 1796540440678
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013400",
        "latitude": 37.51899202,
        "longitude": 126.8533976,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4672",
    "name": "여의도고교",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AC%EC%9D%98%EB%8F%84%EA%B3%A0%EA%B5%90,37.524279,126.9343534",
    "roadReview": "국제금융로7길 학교 사이 짧은 횡단 표시와 시설·제어기 좌표를 대조했다. 학교 내부 출입부와 일반 도로 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 se를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.758Z",
      "payloadSha256": "5252b412d28473664f71faae92eaaf11f2d6f96c88c398270439f24ba08de127",
      "quotaUsed": 60,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 485,
        "transmittedAt": 1796540440421
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035064",
        "latitude": 37.52425318,
        "longitude": 126.9343848,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "23653",
    "name": "용산전자상가(연등)",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%A9%EC%82%B0%EC%A0%84%EC%9E%90%EC%83%81%EA%B0%80(%EC%97%B0%EB%93%B1),37.5333972,126.9638686",
    "roadReview": "청파로 용산전자상가 앞 연등 횡단 표시와 시설·제어기 좌표를 대조했다. 서측 별도 횡단 표시와 양쪽 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 nt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.808Z",
      "payloadSha256": "45db2a31b4e488bb4bb75694403eb3c452fe2ff0ff0a27ea9abff639a88ac0c6",
      "quotaUsed": 61,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 327,
        "transmittedAt": 1796540440281
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012628",
        "latitude": 37.53334719,
        "longitude": 126.9638667,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "21737",
    "name": "용산역앞(연등)",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 7.6,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "se",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%A9%EC%82%B0%EC%97%AD%EC%95%9E(%EC%97%B0%EB%93%B1),37.5269421,126.9643246",
    "roadReview": "용산역앞 연등 제어기 부근 북동~남서 연결도로의 횡단 표시와 시설·제어기 좌표를 대조했다. 남동측 큰 교차로와 골목 접속부의 별도 횡단 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 se를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.857Z",
      "payloadSha256": "d0d37b03c47f678b89b279161278fab8df879026ae78bbb021f55aa6dbe8990e",
      "quotaUsed": 62,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 231,
        "transmittedAt": 1796540442581
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000043622",
        "latitude": 37.52699512,
        "longitude": 126.9643785,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "3525",
    "name": "대한민국역사박물관",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.5,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD%EC%97%AD%EC%82%AC%EB%B0%95%EB%AC%BC%EA%B4%80,37.5742058,126.9771415",
    "roadReview": "광화문광장 동측 도로에서 광장과 대한민국역사박물관을 잇는 횡단 표시와 시설·제어기 좌표를 대조했다. 북측 종로지하차도 표시 구간과 해당 남측 횡단 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.866Z",
      "payloadSha256": "96e1734227f26bc9f8731a593c20def5c2da132f7c1291844131f92b758d2eb9",
      "quotaUsed": 63,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 619,
        "transmittedAt": 1796540442543
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000051307",
        "latitude": 37.57416616,
        "longitude": 126.9771301,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2697",
    "name": "방통대앞",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%ED%86%B5%EB%8C%80%EC%95%9E,37.5786278,127.0021693",
    "roadReview": "대학로 방통대 본관 앞 주 도로 횡단 표시와 시설·제어기 좌표를 대조했다. 학교 내부 주차장·출입로와 서측 골목을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.916Z",
      "payloadSha256": "f83add1871ee7aaaaf13ba16559a73d7e4d3ff184d2020ad2ded8514bc620f19",
      "quotaUsed": 64,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 77,
        "transmittedAt": 1796540442648
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044618",
        "latitude": 37.57858322,
        "longitude": 127.0021926,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1611",
    "name": "탑골공원",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 8.4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%ED%83%91%EA%B3%A8%EA%B3%B5%EC%9B%90,37.5716041,126.9876359",
    "roadReview": "삼일대로 탑골공원 서측 횡단 표시와 시설·제어기 좌표를 대조했다. 북측 도로 분기와 남측 골목의 짧은 횡단 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 st를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:45.965Z",
      "payloadSha256": "d0e4dbd8afee6f9b5ae2771981b898f52272f0639969aa84629e15a1ab1bc5d7",
      "quotaUsed": 65,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796540442435
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002041",
        "latitude": 37.57152903,
        "longitude": 126.9876326,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "31816",
    "name": "종로4가(연등)2",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.1,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%85%EB%A1%9C4%EA%B0%80(%EC%97%B0%EB%93%B1)2,37.5723897,126.9976992",
    "roadReview": "창경궁로 주 도로 횡단 표시와 시설·제어기 좌표를 대조했다. 동측 창경궁로 연결 골목의 작은 횡단 표시와 해당 연등 위치를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:47.127Z",
      "payloadSha256": "077c40c52218248a2950f935eeae515b4283fe29ecb36c2e5f0928510a510ad2",
      "quotaUsed": 66,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 571,
        "transmittedAt": 1796540442625
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037091",
        "latitude": 37.57242343,
        "longitude": 126.9976794,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "51816",
    "name": "종로4가(연등)4",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 7.7,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%85%EB%A1%9C4%EA%B0%80(%EC%97%B0%EB%93%B1)4,37.5713626,126.9977586",
    "roadReview": "창경궁로 종로 본 교차로 북측 연등 횡단 표시와 시설·제어기 좌표를 대조했다. 남서·남동 접속도로의 별도 횡단 표시 및 남측 본 교차로와 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:47.177Z",
      "payloadSha256": "c26806bfda80ee03ccea356652935c123f706058132f003a209014743a4a717c",
      "quotaUsed": 67,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 571,
        "transmittedAt": 1796540442631
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003725",
        "latitude": 37.57129331,
        "longitude": 126.9977537,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "21830",
    "name": "재향군인회(연등)",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%AC%ED%96%A5%EA%B5%B0%EC%9D%B8%ED%9A%8C(%EC%97%B0%EB%93%B1),37.574215,126.997577",
    "roadReview": "창경궁로 주 도로 횡단 표시와 시설·제어기 좌표를 대조했다. 서측 골목 접속부의 작은 횡단 표시와 해당 연등 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:47.227Z",
      "payloadSha256": "315e3ebf93cfd0f157577ebb6a495cd10de3cae4de2dbc463bf19d5e82632554",
      "quotaUsed": 68,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 697,
        "transmittedAt": 1796540443039
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019267",
        "latitude": 37.57417793,
        "longitude": 126.9975378,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "21857",
    "name": "정부서울청사(연등)",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 8.9,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%95%EB%B6%80%EC%84%9C%EC%9A%B8%EC%B2%AD%EC%82%AC(%EC%97%B0%EB%93%B1),37.5758331,126.973606",
    "roadReview": "사직로 경복궁역 3번 출구 부근 주 도로 횡단 표시와 시설·제어기 좌표를 대조했다. 북측 골목 및 동측 별도 도로의 횡단 표시와 지하철 통로 표시를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 nt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:47.235Z",
      "payloadSha256": "2acb0753f49aefecb025acb3e8ad4d398e119c338fbb1701d7405088b926499e",
      "quotaUsed": 69,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 660,
        "transmittedAt": 1796540442622
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001960",
        "latitude": 37.57575298,
        "longitude": 126.9736003,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3068",
    "name": "충신시장",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 4.6,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%B6%A9%EC%8B%A0%EC%8B%9C%EC%9E%A5,37.5750053,127.0056362",
    "roadReview": "율곡로 충신시장 인근 횡단 표시와 시설·제어기 좌표를 대조했다. 서측 골목 접속부의 작은 횡단 표시와 주 도로 횡단 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 sw를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:47.243Z",
      "payloadSha256": "90cd878480a8246fc84b3fa568df1f36c7b6b510f3a3b989db4744610dfe3a12",
      "quotaUsed": 70,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 269,
        "transmittedAt": 1796540443157
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014143",
        "latitude": 37.5749645,
        "longitude": 127.0056259,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "20938",
    "name": "오장동사거리(연등)",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 9,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%A4%EC%9E%A5%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5656491,127.0024434",
    "roadReview": "동호로 오장동사거리 북측 연등 횡단 표시와 시설·제어기 좌표를 대조했다. 동호로33길 등 주변 접속 골목과 주 도로 횡단 구간을 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 et를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:47.341Z",
      "payloadSha256": "3334e1888193bfb2cccde61305f62ea8d0a955c3e03b151f9519052d2261393d",
      "quotaUsed": 72,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 791,
        "transmittedAt": 1796540442625
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002434",
        "latitude": 37.5655777,
        "longitude": 127.0023965,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "24947",
    "name": "동성3차아파트(연등)",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-06",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "centerDistanceMeters": 5.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/43",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EC%84%B13%EC%B0%A8%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.6092682,127.095777",
    "roadReview": "신내로 동성3차아파트 인근 중간 횡단 표시와 시설·제어기 좌표를 대조했다. 북·남측 별도 횡단 표시와 양쪽 단지 출입부를 구분했다. 단일 시설에 대해 유일하게 관측된 보행 필드 wt를 명시적으로 선택하며 중심점 방위 계산은 쓰지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T07:00:47.393Z",
      "payloadSha256": "ce0fc76efc3499449541e33e26c5b25e102d7a3705ddc274050b6d2a85190134",
      "quotaUsed": 73,
      "quotaDay": "2026-12-06",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 2,
        "transmittedAt": 1796540442902
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016496",
        "latitude": 37.60922032,
        "longitude": 127.0958061,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "933",
    "name": "휘경여중",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 17.4,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%ED%9C%98%EA%B2%BD%EC%97%AC%EC%A4%91,37.5829285,127.0684231",
    "roadReview": "한천로 휘경여중 동측의 단일 주 횡단 표시와 근접 제어기 위치를 대조했다. 학교 내부 통로·동측 골목 출입부와 구분하고 해당 시설을 유일한 보행 제공 필드 wt에 명시적으로 연결한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.159Z",
      "payloadSha256": "635d15573645d7756ffce9971a4efd4de633dbaf4bf7b680e4573297481c136c",
      "quotaUsed": 32,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 652,
        "transmittedAt": 1796583123126
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015143",
        "latitude": 37.58277204,
        "longitude": 127.0684232,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "36",
    "name": "국제기술학교",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 11.1,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EC%A0%9C%EA%B8%B0%EC%88%A0%ED%95%99%EA%B5%90,37.5167512,127.0294957",
    "roadReview": "국제기술학교 인근 남북 주 도로의 단일 횡단 표시와 근접 제어기를 대조했다. 동서측 작은 골목의 횡단 표시와 주 도로 시설을 구분하고 유일한 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.210Z",
      "payloadSha256": "aa858d2aa19741bf3ae6611e59d39b9fad66e87fecc700cdb066182164c2ed04",
      "quotaUsed": 33,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 348,
        "transmittedAt": 1796583122968
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008122",
        "latitude": 37.51665133,
        "longitude": 127.0294921,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "31",
    "name": "강남케이블TV",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 14.5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%EC%BC%80%EC%9D%B4%EB%B8%94TV,37.5162857,127.0381942",
    "roadReview": "학동로의 단일 주 횡단 표시와 근접 제어기 위치를 대조했다. 북측 학동로45길·남측 건물 출입부의 작은 횡단 구간과 구분하고 유일한 보행 제공 필드 st를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.261Z",
      "payloadSha256": "13bffc74ec640d4b4a18439f93be5f38627008af59461e36509b7e9039f22bb4",
      "quotaUsed": 34,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 121,
        "transmittedAt": 1796583123266
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003463",
        "latitude": 37.51627909,
        "longitude": 127.0383589,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2375",
    "name": "제기새마을금고",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 15.1,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%9C%EA%B8%B0%EC%83%88%EB%A7%88%EC%9D%84%EA%B8%88%EA%B3%A0,37.5852095,127.0385303",
    "roadReview": "고산자로 제기새마을금고 인근의 단일 주 횡단 표시와 근접 제어기를 대조했다. 고산자로50길의 작은 출입 구간·정류장과 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.312Z",
      "payloadSha256": "3ab1d584fbf8fe25b074cb6a53a790a3699d363fa8b7fa2586208677a53e825c",
      "quotaUsed": 35,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 133,
        "transmittedAt": 1796583122645
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014789",
        "latitude": 37.58507409,
        "longitude": 127.038544,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1091",
    "name": "내발산초교앞",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 15.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EB%82%B4%EB%B0%9C%EC%82%B0%EC%B4%88%EA%B5%90%EC%95%9E,37.5508022,126.8363575",
    "roadReview": "강서로 내발산초교 앞의 단일 주 횡단 표시와 근접 제어기를 대조했다. 양측 좁은 접속로·건물 출입부의 작은 횡단 구간과 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.322Z",
      "payloadSha256": "b11f6daf0113bf4ce7b157b80fa31e074258d6a67816f18acd12b9efcad9846e",
      "quotaUsed": 36,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 275,
        "transmittedAt": 1796583122963
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012089",
        "latitude": 37.5506615,
        "longitude": 126.8363431,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "23019",
    "name": "도곡1동주민센타(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 17.9,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EA%B3%A11%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%83%80(%EC%97%B0%EB%93%B1),37.4928793,127.0424368",
    "roadReview": "도곡로의 단일 주 횡단 표시와 근접 제어기를 대조했다. 도곡로23길 등 좁은 출입부의 작은 횡단 표시와 구분하고 유일 보행 제공 필드 st를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.374Z",
      "payloadSha256": "8e7e798d7f389cf765f6157619e85fb984cf2a3d0e92a202b99a71fab62f50a7",
      "quotaUsed": 37,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 51,
        "transmittedAt": 1796583122382
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007962",
        "latitude": 37.49289644,
        "longitude": 127.0426382,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3604",
    "name": "상계주공6단지정문",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 12.1,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%84%EC%A3%BC%EA%B3%B56%EB%8B%A8%EC%A7%80%EC%A0%95%EB%AC%B8,37.6551884,127.0644921",
    "roadReview": "노해로 상계주공6단지 정문 인근의 단일 주 횡단 표시와 근접 제어기를 대조했다. 단지 출입부·주변 정류장과 구분하고 유일 보행 제공 필드 st를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.385Z",
      "payloadSha256": "fcfc8fe54d9ba6a4f31768406bca92259e82e15188961e27641ba8e95ff5442b",
      "quotaUsed": 38,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 244,
        "transmittedAt": 1796583122576
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017321",
        "latitude": 37.6551737,
        "longitude": 127.0646284,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2652",
    "name": "수산시장입구",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 11.9,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%82%B0%EC%8B%9C%EC%9E%A5%EC%9E%85%EA%B5%AC,37.5134399,126.9467193",
    "roadReview": "노량진로와 노량진로17길 접속부의 북측 단일 횡단 표시와 근접 제어기를 대조했다. 주 도로 반대편 골목·교통섬 통로와 구분하고 유일 보행 제공 필드 et를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.437Z",
      "payloadSha256": "a5b7469d857e9e78bfbcf8ba28aa9ae0b9d24a7542bce187f533195bcfb39116",
      "quotaUsed": 39,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796583123044
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004889",
        "latitude": 37.51354592,
        "longitude": 126.9467006,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "23361",
    "name": "역삼중(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 14.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%82%BC%EC%A4%91(%EC%97%B0%EB%93%B1),37.4947853,127.0484135",
    "roadReview": "도곡로 역삼중 앞의 단일 주 횡단 표시와 근접 제어기를 대조했다. 도곡로43길·학교 출입부의 작은 횡단 표시와 구분하고 유일 보행 제공 필드 st를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.487Z",
      "payloadSha256": "5ee3ad455012f90a41f65a91ba4ad2d6a0d5fe8d0850b9ec84054dfa733b2d97",
      "quotaUsed": 40,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 557,
        "transmittedAt": 1796583125184
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007500",
        "latitude": 37.49476593,
        "longitude": 127.0485781,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4046",
    "name": "서초아르누보호텔",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 11.6,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%EC%95%84%EB%A5%B4%EB%88%84%EB%B3%B4%ED%98%B8%ED%85%94,37.4957971,127.0205696",
    "roadReview": "서초대로 서초아르누보호텔 인근 단일 주 횡단 표시와 근접 제어기를 대조했다. 서초대로 북측 작은 출입로·우측 고속도로 인접 구간과 구분하고 유일 보행 제공 필드 st를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.538Z",
      "payloadSha256": "d8d67a703649c925b033089a1eacbc3796cea5f76e8cec581002daec60a3f71b",
      "quotaUsed": 41,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 365,
        "transmittedAt": 1796583122329
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006818",
        "latitude": 37.49578132,
        "longitude": 127.0206994,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2814",
    "name": "러스크강동병원",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 13.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EB%9F%AC%EC%8A%A4%ED%81%AC%EA%B0%95%EB%8F%99%EB%B3%91%EC%9B%90,37.5477479,127.1434745",
    "roadReview": "양재대로 러스크강동병원 인근 단일 주 횡단 표시와 근접 제어기를 대조했다. 양재대로133길의 작은 접속부와 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.589Z",
      "payloadSha256": "27f3ca2592f7b176ba9d11f212105895a178550595075dff258bdeaf354d6134",
      "quotaUsed": 42,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 980,
        "transmittedAt": 1796583124871
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015623",
        "latitude": 37.54762769,
        "longitude": 127.1434502,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2999",
    "name": "광성빌딩",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 10.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%91%EC%84%B1%EB%B9%8C%EB%94%A9,37.4837219,127.0421345",
    "roadReview": "논현로 광성빌딩 인근의 단일 주 횡단 표시와 근접 제어기를 대조했다. 논현로32길과 서측 작은 출입부·정류장을 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.640Z",
      "payloadSha256": "86687b1ac96a1f2ff899d71aa0a4177abae19c8bffe36cb65687048df0a90f9d",
      "quotaUsed": 43,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 51,
        "transmittedAt": 1796583125033
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007991",
        "latitude": 37.48363131,
        "longitude": 127.0421533,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "37",
    "name": "관세청입구",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 14.6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%80%EC%84%B8%EC%B2%AD%EC%9E%85%EA%B5%AC,37.5182296,127.0352595",
    "roadReview": "언주로 관세청입구 북측의 단일 주 횡단 표시와 근접 제어기를 대조했다. 언주로140길·기관 출입부의 작은 횡단 구간과 구분하고 유일 보행 제공 필드 et를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.690Z",
      "payloadSha256": "0410e6eae4e6e51865aecd880c85898de93c83360859970dd33acd6168fd217c",
      "quotaUsed": 44,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 559,
        "transmittedAt": 1796583124466
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008451",
        "latitude": 37.51835893,
        "longitude": 127.035232,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "197",
    "name": "난우지구대",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 11.4,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EB%82%9C%EC%9A%B0%EC%A7%80%EA%B5%AC%EB%8C%80,37.4797112,126.9149363",
    "roadReview": "난곡로 난우지구대 인근의 단일 주 횡단 표시와 근접 제어기를 대조했다. 난곡로63길 등 작은 출입부의 횡단 표시와 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.741Z",
      "payloadSha256": "5165dfaed31f11d5b7630ce120cd37dd1abb843b580d638950d2483e5fe9dbc6",
      "quotaUsed": 45,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 255,
        "transmittedAt": 1796583124341
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044677",
        "latitude": 37.47961001,
        "longitude": 126.9149147,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1754",
    "name": "삼육대",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 15.9,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%9C%A1%EB%8C%80,37.6379898,127.1076806",
    "roadReview": "화랑로 삼육대 정문 진입부의 북서측 단일 횡단 표시와 근접 제어기를 대조했다. 주 도로·학교 내부 통로·교통섬 우회 구간을 구분하고 유일 보행 제공 필드 ne를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.752Z",
      "payloadSha256": "f6f7c37ce0f4de1c82705de89720c815224ac5024ca0745da063f9d8f1f1d519",
      "quotaUsed": 46,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 10,
        "transmittedAt": 1796583124461
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016910",
        "latitude": 37.63809078,
        "longitude": 127.1075533,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "33",
    "name": "학동치안센터",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 10.8,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%99%EB%8F%99%EC%B9%98%EC%95%88%EC%84%BC%ED%84%B0,37.5147089,127.0330837",
    "roadReview": "학동로 학동치안센터 인근 단일 주 횡단 표시와 근접 제어기를 대조했다. 학동로33길 등 작은 접속로·지하철 표기와 구분하고 유일 보행 제공 필드 st를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.803Z",
      "payloadSha256": "698453300bd187f3b4f8c61eefbd4afacdc46ecacc63ebe9beb03ee2fe636be5",
      "quotaUsed": 47,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1065,
        "transmittedAt": 1796583124739
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003468",
        "latitude": 37.51468968,
        "longitude": 127.0332034,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "205",
    "name": "한영대학교",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 13.6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%98%81%EB%8C%80%ED%95%99%EA%B5%90,37.4978928,126.8523901",
    "roadReview": "경인로 한영대학교 인근 북측 접속부의 단일 횡단 표시와 근접 제어기를 대조했다. 주 도로·동측 다른 골목·주변 출입부를 구분하고 유일 보행 제공 필드 et를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.854Z",
      "payloadSha256": "da6c03284fa3d0b7a1ca7b0c9ae8f3e972dd932aa62e83041d1392815f891207",
      "quotaUsed": 48,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 473,
        "transmittedAt": 1796583124678
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005739",
        "latitude": 37.49801259,
        "longitude": 126.852358,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "24040",
    "name": "서초3동우체국(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 14.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%883%EB%8F%99%EC%9A%B0%EC%B2%B4%EA%B5%AD(%EC%97%B0%EB%93%B1),37.4884861,127.0093185",
    "roadReview": "반포대로 서초3동우체국 인근 단일 주 횡단 표시와 근접 제어기를 대조했다. 반포대로22길과 반대편 좁은 접속로의 횡단 구간을 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.864Z",
      "payloadSha256": "6501c66b38c9a273e21dfbfe0369fc5bda5a138f0ad2139fb5d59b1d9cfe2952",
      "quotaUsed": 49,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 954,
        "transmittedAt": 1796583124301
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003933",
        "latitude": 37.4883553,
        "longitude": 127.009356,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "26",
    "name": "삼성동센트럴아이파크",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 15.1,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%EB%8F%99%EC%84%BC%ED%8A%B8%EB%9F%B4%EC%95%84%EC%9D%B4%ED%8C%8C%ED%81%AC,37.515058,127.0522543",
    "roadReview": "삼성로 삼성동센트럴아이파크 인근 단일 주 횡단 표시와 근접 제어기를 대조했다. 봉은사로116길·단지 출입부의 작은 횡단 구간을 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.873Z",
      "payloadSha256": "71337b2529d9df1dc5a5df0b43bdec51954e6f9b3b6c8961e811e667fca16c5f",
      "quotaUsed": 50,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 207,
        "transmittedAt": 1796583124541
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008384",
        "latitude": 37.51492584,
        "longitude": 127.0522949,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "23045",
    "name": "역삼영동아파트(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 23.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%82%BC%EC%98%81%EB%8F%99%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.4976195,127.052279",
    "roadReview": "선릉로 역삼영동아파트 인근 단일 주 횡단 표시와 근접 제어기를 대조했다. 선릉로63길·60길과 건물 출입부의 작은 횡단 표시를 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:07.883Z",
      "payloadSha256": "70d6859d4c333cf3e35359508813caca1edda850036f4195617a54673d76dde9",
      "quotaUsed": 51,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 189,
        "transmittedAt": 1796583121925
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007506",
        "latitude": 37.49741415,
        "longitude": 127.0523428,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "996",
    "name": "까치고개",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 21.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EA%B9%8C%EC%B9%98%EA%B3%A0%EA%B0%9C,37.4756227,126.9672625",
    "roadReview": "남부순환로 까치고개 남측 인헌길 접속부의 단일 횡단 표시와 근접 제어기를 대조했다. 주 도로·북측 다른 골목을 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:09.008Z",
      "payloadSha256": "2b0be54107bfd4c18477db311e41466f320311613cf6788cd7976a686c645a56",
      "quotaUsed": 52,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 227,
        "transmittedAt": 1796583124630
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004131",
        "latitude": 37.47543153,
        "longitude": 126.9672013,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "23778",
    "name": "양남사거리(연등)",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 13,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EB%82%A8%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5226239,126.8877494",
    "roadReview": "영등포로 양남사거리 인근의 단일 주 횡단 표시와 근접 제어기를 대조했다. 영등포로11길과 남측 좁은 출입부의 횡단 표시를 구분하고 유일 보행 제공 필드 nt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:09.058Z",
      "payloadSha256": "37f2bbaa96b85737c06d2e70305a06cba4b06fe876afea4b75bc6a113d299536",
      "quotaUsed": 53,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 900,
        "transmittedAt": 1796583124491
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049364",
        "latitude": 37.52259365,
        "longitude": 126.8876075,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2987",
    "name": "개포경남아파트",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 18.6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%9C%ED%8F%AC%EA%B2%BD%EB%82%A8%EC%95%84%ED%8C%8C%ED%8A%B8,37.483127,127.0526716",
    "roadReview": "언주로 개포경남아파트 인근의 단일 주 횡단 표시와 근접 제어기를 대조했다. 단지 출입부·주변 정류장과 구분하고 유일 보행 제공 필드 wt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:09.110Z",
      "payloadSha256": "6d1d4624fce3af858ea6829751c5e0fcb39aab2b2743e5d49a699a3aae3977b8",
      "quotaUsed": 54,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1796583124721
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007732",
        "latitude": 37.4829657,
        "longitude": 127.052729,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4011",
    "name": "한신종합상가",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 15.5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%8B%A0%EC%A2%85%ED%95%A9%EC%83%81%EA%B0%80,37.519861,127.0140208",
    "roadReview": "잠원로 한신종합상가 인근 단일 주 횡단 표시와 근접 제어기를 대조했다. 단지 출입부·작은 접속로와 구분하고 유일 보행 제공 필드 st를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:09.129Z",
      "payloadSha256": "5fa6f3ce7be53eac6982aec6098e45bb7c043eeb5cb74d29193894adb15adcdf",
      "quotaUsed": 56,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 750,
        "transmittedAt": 1796583124998
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007094",
        "latitude": 37.51990302,
        "longitude": 127.0141878,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2390",
    "name": "홍릉초교",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 16.1,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%8D%EB%A6%89%EC%B4%88%EA%B5%90,37.5916634,127.0462302",
    "roadReview": "회기로 홍릉초교 인근의 단일 주 횡단 표시와 근접 제어기를 대조했다. 양측 학교·기관 출입부의 작은 횡단 표시와 구분하고 유일 보행 제공 필드 st를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:09.138Z",
      "payloadSha256": "81575622e093a739439568defb51115b98cc9d4d1b1b121efedbe7f71510633f",
      "quotaUsed": 57,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 33,
        "transmittedAt": 1796583124819
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015095",
        "latitude": 37.59161277,
        "longitude": 127.0464019,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "434",
    "name": "동부센트레빌아파트앞",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 10.2,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%B6%80%EC%84%BC%ED%8A%B8%EB%A0%88%EB%B9%8C%EC%95%84%ED%8C%8C%ED%8A%B8%EC%95%9E,37.6628235,127.0408891",
    "roadReview": "방학로 동부센트레빌아파트 인근의 단일 주 횡단 표시와 근접 제어기를 대조했다. 도봉로 인접 골목·남측 단지 출입부의 작은 횡단 표시와 구분하고 유일 보행 제공 필드 nt를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:09.187Z",
      "payloadSha256": "1c1606b2327a97668d946a9aaa0262fe96161550ce177d76be5e287b7b2a2ea3",
      "quotaUsed": 58,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1089,
        "transmittedAt": 1796583125006
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017405",
        "latitude": 37.66279081,
        "longitude": 127.0407804,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "4075",
    "name": "선경아파트입구",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-07",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 15.3,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": []
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/59",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%A0%EA%B2%BD%EC%95%84%ED%8C%8C%ED%8A%B8%EC%9E%85%EA%B5%AC,37.6380818,127.0771979",
    "roadReview": "노원로 선경아파트입구의 단일 주 횡단 표시와 근접 제어기를 대조했다. 단지 출입로·북측 작은 골목의 횡단 표시와 구분하고 유일 보행 제공 필드 sw를 명시적으로 선택한다.",
    "signalCheck": {
      "checkedAt": "2026-12-06T18:52:09.198Z",
      "payloadSha256": "a8cd9611307cf1f68ca47e198fe90552b5c5a89ba1060f0e361cb5c4c58eae59",
      "quotaUsed": 59,
      "quotaDay": "2026-12-07",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1796583125175
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017025",
        "latitude": 37.6380072,
        "longitude": 127.0773439,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2311",
    "name": "개포디지털혁신파크",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.6,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%9C%ED%8F%AC%EB%94%94%EC%A7%80%ED%84%B8%ED%98%81%EC%8B%A0%ED%8C%8C%ED%81%AC,37.4885813,127.0643996",
    "roadReview": "개포로에서 개포디지털혁신파크와 개포서근린공원을 잇는 단일 주 횡단 표시 및 시설·제어기 위치를 대조했다. 공원 내부 통로와 혁신파크 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:58.931Z",
      "payloadSha256": "3122f9f414631c91f8f54cc68488f13e053427898ec3d4152da3860f3121914e",
      "quotaUsed": 1,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 288,
        "transmittedAt": 1797786235885
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009157",
        "latitude": 37.48855457,
        "longitude": 127.0645027,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4996",
    "name": "고덕그라시움105동앞",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EB%8D%95%EA%B7%B8%EB%9D%BC%EC%8B%9C%EC%9B%80105%EB%8F%99%EC%95%9E,37.5562591,127.1627451",
    "roadReview": "고덕그라시움105동 남측 도로의 단일 횡단 표시와 시설·제어기 위치를 대조했다. 단지 내부 보행로와 남측 녹지를 가로지르는 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:03.840Z",
      "payloadSha256": "3d1241db6fc6c87c0012ed343b788e0356f81665ec302797a47765d3a194815f",
      "quotaUsed": 69,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1017,
        "transmittedAt": 1797786239968
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047989",
        "latitude": 37.55621112,
        "longitude": 127.162764,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4325",
    "name": "국민은행수유동",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.3,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EB%AF%BC%EC%9D%80%ED%96%89%EC%88%98%EC%9C%A0%EB%8F%99,37.6335531,127.0234134",
    "roadReview": "도봉로 국민은행수유동 앞의 주 도로 단일 횡단 표시와 시설·제어기를 대조했다. 도봉로77길·78길 골목의 짧은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:03.928Z",
      "payloadSha256": "52dd5e414d4b78c13e7b3536ce49dd413637d2547e123e68d16cf5e9b166f47c",
      "quotaUsed": 74,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786239626
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018784",
        "latitude": 37.63353288,
        "longitude": 127.0234071,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4929",
    "name": "LG생활건강",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/LG%EC%83%9D%ED%99%9C%EA%B1%B4%EA%B0%95,37.5625074,126.8338099",
    "roadReview": "마곡동로 LG생활건강·LG유플러스 사이의 단일 주 횡단 표시와 시설·제어기 위치를 라벨을 숨겨 대조했다. 동측 녹지 보행 통로와 차도 횡단 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.200Z",
      "payloadSha256": "949d91481032fba7325b21dc55a5d51e68e378eebef956e4526f87999f2be424",
      "quotaUsed": 81,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 351,
        "transmittedAt": 1797786241630
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049567",
        "latitude": 37.56244382,
        "longitude": 126.8337745,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1114",
    "name": "청룡초교",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EB%A3%A1%EC%B4%88%EA%B5%90,37.4757545,126.9527111",
    "roadReview": "관악로 청룡초교 인근의 단일 주 도로 횡단 표시와 시설·제어기를 대조했다. 관악로8길 및 서측 아파트 접속부의 작은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.694Z",
      "payloadSha256": "58a657d7c63727852005f059f7d70ae2b2a8032ea02570f6be0b19bc35b36908",
      "quotaUsed": 104,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 12,
        "transmittedAt": 1797786243472
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004150",
        "latitude": 37.47570881,
        "longitude": 126.9526704,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4994",
    "name": "천호대교북단",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.6,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%9C%ED%98%B8%EB%8C%80%EA%B5%90%EB%B6%81%EB%8B%A8,37.5443049,127.1065842",
    "roadReview": "천호대로 남측에서 합류하는 곡선 램프의 짧은 횡단 표시를 라벨을 숨겨 확인했다. 시설·제어기는 해당 램프 구간에 있으며 천호대로 본선 및 동측 별도 램프 전체를 가리키지 않는다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.821Z",
      "payloadSha256": "867eb9cdcbfefbf6141c2553377b6c4322a728f8a7878db520c1c4b847950d71",
      "quotaUsed": 113,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 330,
        "transmittedAt": 1797786241851
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010835",
        "latitude": 37.54424231,
        "longitude": 127.1066191,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1609",
    "name": "구로한일카센터",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AC%EB%A1%9C%ED%95%9C%EC%9D%BC%EC%B9%B4%EC%84%BC%ED%84%B0,37.480483,126.8912405",
    "roadReview": "디지털로 구로한일카센터 부근의 사선 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 디지털로19길·20길의 측면 접속부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.284Z",
      "payloadSha256": "3cdee43c462985c3871711234426d562bf7c2fb2295637ff49abb8de1fe4734a",
      "quotaUsed": 132,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 107,
        "transmittedAt": 1797786243960
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004703",
        "latitude": 37.48045138,
        "longitude": 126.891262,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1524",
    "name": "가리봉치안센터",
    "district": "금천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%80%EB%A6%AC%EB%B4%89%EC%B9%98%EC%95%88%EC%84%BC%ED%84%B0,37.4787286,126.8936444",
    "roadReview": "남부순환로 가리봉치안센터·서울가산동우체국 부근의 단일 주 도로 횡단 표시와 시설·제어기를 대조했다. 북서측 접속 골목과 남측 도로변 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.565Z",
      "payloadSha256": "cc7d4da67ac45ceda67837221ea7c6ed53e141b92bb99e54b5d5c44e7def7061",
      "quotaUsed": 143,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786245888
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004481",
        "latitude": 37.47867122,
        "longitude": 126.8936224,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "21747",
    "name": "농협공릉지점(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EB%86%8D%ED%98%91%EA%B3%B5%EB%A6%89%EC%A7%80%EC%A0%90(%EC%97%B0%EB%93%B1),37.6234531,127.0737503",
    "roadReview": "동일로 공릉1동의 북측 연등 횡단 표시와 시설·제어기 위치를 대조했다. 남측 별도 주 도로 횡단 표시 및 동일로183길·184길의 작은 측면 구간과 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.576Z",
      "payloadSha256": "67bcee394fc9b85c72cb4a3e20b6d425753ff1c1f6177920b42a451ccf94abc3",
      "quotaUsed": 144,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 105,
        "transmittedAt": 1797786246251
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017548",
        "latitude": 37.62346731,
        "longitude": 127.0737244,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "441",
    "name": "도봉현대주유소",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EB%B4%89%ED%98%84%EB%8C%80%EC%A3%BC%EC%9C%A0%EC%86%8C,37.674578,127.0444837",
    "roadReview": "도봉로 도봉현대주유소 북측의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 남측 도봉로159길·160길 접속부 및 동측 평행 철도 구간과 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.750Z",
      "payloadSha256": "141c28e740f4f6fbce585dfc9a4b54e75949993df2f63cbcad364ba7b71e08b0",
      "quotaUsed": 158,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 236,
        "transmittedAt": 1797786245973
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018201",
        "latitude": 37.67453482,
        "longitude": 127.0444876,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "22650",
    "name": "촬영소사거리(연등)1",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.8,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "se",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%B4%AC%EC%98%81%EC%86%8C%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1)1,37.573801,127.0668931",
    "roadReview": "한천로 촬영소사거리 연등1 제어기 부근에서 북측 주 도로 횡단 표시를 확인했다. 한천로22길 및 답십리로56길의 접속부, 남측 별도 횡단 표시와 구분해 해당 단일 시설 위치를 대조했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:10.881Z",
      "payloadSha256": "67711771fb10a38a7a418be58b643c681537996983e1366be55f4d0cfa644d4d",
      "quotaUsed": 161,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 402,
        "transmittedAt": 1797786247662
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014753",
        "latitude": 37.57385494,
        "longitude": 127.0669289,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "21613",
    "name": "청화병원(연등)",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%ED%99%94%EB%B3%91%EC%9B%90(%EC%97%B0%EB%93%B1),37.5068049,126.9398295",
    "roadReview": "장승배기로 청화병원 남측의 연등 횡단 표시와 시설·제어기 위치를 대조했다. 장승배기로16길과 병원 출입부의 작은 횡단 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:11.117Z",
      "payloadSha256": "de737446b5499fbbee298261823e0d157e4f0817d7923acff80446fbf39314c0",
      "quotaUsed": 177,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 83,
        "transmittedAt": 1797786248214
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049139",
        "latitude": 37.50674532,
        "longitude": 126.9398281,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3664",
    "name": "서강치안센터",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EA%B0%95%EC%B9%98%EC%95%88%EC%84%BC%ED%84%B0,37.5539668,126.9350604",
    "roadReview": "서강로 서강치안센터 부근의 사선 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 북서측·남동측 골목의 작은 횡단 표시와 주 도로 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.576Z",
      "payloadSha256": "bef343d5b3d4f2a163b566ad4c898ec0c8ffa9020d7980c338218fc772ba3144",
      "quotaUsed": 189,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 528,
        "transmittedAt": 1797786247903
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001158",
        "latitude": 37.55391259,
        "longitude": 126.9350603,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "2176",
    "name": "헌릉IC",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%ED%97%8C%EB%A6%89IC,37.4617934,127.0852378",
    "roadReview": "헌릉로 헌릉교 동측의 단일 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 세곡천 하천 통로와 남측 작은 접속 도로의 별도 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:13.920Z",
      "payloadSha256": "252cb8c4819846ce4ddb922741e616351151df69cbfe1f533adb9eeaf7e346e7",
      "quotaUsed": 210,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1110,
        "transmittedAt": 1797786249503
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034728",
        "latitude": 37.46173752,
        "longitude": 127.0852379,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "387",
    "name": "이에스에이리버하우스",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%B4%EC%97%90%EC%8A%A4%EC%97%90%EC%9D%B4%EB%A6%AC%EB%B2%84%ED%95%98%EC%9A%B0%EC%8A%A4,37.5512588,127.0501614",
    "roadReview": "광나루로 이에스에이리버하우스 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 골목 접속부의 짧은 횡단 표시와 주 도로 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.340Z",
      "payloadSha256": "1b419fb4f71c3e741c69a4e4526411c64338c7d85fd56907520f1c7755de8b79",
      "quotaUsed": 231,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 555,
        "transmittedAt": 1797786251682
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019749",
        "latitude": 37.55122765,
        "longitude": 127.0502076,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "20648",
    "name": "한성대(연등)1",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%84%B1%EB%8C%80(%EC%97%B0%EB%93%B1)1,37.5907561,127.0111831",
    "roadReview": "동소문로 한성대 연등1 부근의 단일 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 북서측 동소문로 접속 골목과 남동측 하천변 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.603Z",
      "payloadSha256": "4a3af588dcca676eb8b25fa3fa71dd12c5bdab2b954977213b3ad9e189fba9c9",
      "quotaUsed": 244,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 617,
        "transmittedAt": 1797786253426
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015047",
        "latitude": 37.59071713,
        "longitude": 127.0111755,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "710",
    "name": "경찰병원후문",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "se",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EC%B0%B0%EB%B3%91%EC%9B%90%ED%9B%84%EB%AC%B8,37.4967525,127.1249471",
    "roadReview": "중대로 경찰병원후문 부근 북측 주 횡단 표시와 시설·제어기 위치를 대조했다. 중대로15길·16길 접속부와 남측 별도 도로 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.802Z",
      "payloadSha256": "67ec4cc3340cd2bc6b72f9a3a62942fd2ef38d9f6a914e67f4e8dd98dd617658",
      "quotaUsed": 256,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 23,
        "transmittedAt": 1797786253859
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009693",
        "latitude": 37.49678605,
        "longitude": 127.1250141,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "22043",
    "name": "등촌아이파크아파트(연등)",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EB%93%B1%EC%B4%8C%EC%95%84%EC%9D%B4%ED%8C%8C%ED%81%AC%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.5454727,126.8624377",
    "roadReview": "등촌로 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동서 접속 골목의 작은 횡단 표시 및 남측 등촌로39길 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.440Z",
      "payloadSha256": "476863dc5a01094a345cd7c6a016f727111ad0c94ad31649709dcbae73142cae",
      "quotaUsed": 288,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 189,
        "transmittedAt": 1797786255444
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002690",
        "latitude": 37.54549043,
        "longitude": 126.8624317,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "23759",
    "name": "서영물류센터(연등)",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%98%81%EB%AC%BC%EB%A5%98%EC%84%BC%ED%84%B0(%EC%97%B0%EB%93%B1),37.521124,126.8975263",
    "roadReview": "영등포로 서영물류센터 연등 부근의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 북측 영등포로25길과 남측 골목 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:20.743Z",
      "payloadSha256": "208a65fe747061e5239cc498243fb77ad03687f17b1f55237fdddc72ccac6522",
      "quotaUsed": 305,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 86,
        "transmittedAt": 1797786257509
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000045483",
        "latitude": 37.52107935,
        "longitude": 126.8974998,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2200",
    "name": "잠수장",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.8,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%88%98%EC%9E%A5,37.5210286,126.9968312",
    "roadReview": "서빙고로 잠수장 부근의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 북측 서빙고로73길·75길 접속부와 남측 평행 철도·녹지 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:22.374Z",
      "payloadSha256": "1b83dca6e0898e852e3c5df210a6d8bd594fa3bee347dfa0683fd15b44c5744d",
      "quotaUsed": 330,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 172,
        "transmittedAt": 1797786259526
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012142",
        "latitude": 37.52100617,
        "longitude": 126.9968167,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "467",
    "name": "청구성심병원",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EA%B5%AC%EC%84%B1%EC%8B%AC%EB%B3%91%EC%9B%90,37.6211042,126.9199468",
    "roadReview": "통일로 청구성심병원 북측의 단일 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 통일로85길·86길 접속부 및 병원 출입부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:23.653Z",
      "payloadSha256": "a007be3d0295e5cf3ad81f3dc5cabf4f76252276416e9f971bc4f07a79e72b85",
      "quotaUsed": 344,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 609,
        "transmittedAt": 1797786259437
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038248",
        "latitude": 37.62119236,
        "longitude": 126.9199463,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1854",
    "name": "조계사",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%A1%B0%EA%B3%84%EC%82%AC,37.5739436,126.9829375",
    "roadReview": "우정국로 조계사 앞의 단일 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 사찰 내부 공간과 인사동11길 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:25.055Z",
      "payloadSha256": "68294d76eb6c3f998afbe36f78f355289ae3531fe9553461e562c4d7775936f7",
      "quotaUsed": 367,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 149,
        "transmittedAt": 1797786261425
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031645",
        "latitude": 37.57388655,
        "longitude": 126.9829333,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4755",
    "name": "장통교",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%ED%86%B5%EA%B5%90,37.5682076,126.9856186",
    "roadReview": "장통교 남단에서 청계천 남측 도로를 건너는 짧은 횡단 표시를 라벨을 숨겨 확인했다. 북단의 별도 횡단 표시, 남측 을지로9길의 다른 횡단 구간과 구분해 남단 구간만 대조했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.477Z",
      "payloadSha256": "04195da0d08372230fddaedca2a800360a681c8d5b995fd82f4cb7e02d4ef546",
      "quotaUsed": 388,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 276,
        "transmittedAt": 1797786261599
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000023973",
        "latitude": 37.56816314,
        "longitude": 126.9856074,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3078",
    "name": "태창빌딩",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%ED%83%9C%EC%B0%BD%EB%B9%8C%EB%94%A9,37.6005881,127.1062138",
    "roadReview": "망우로 태창빌딩 부근의 단일 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 망우로77길·78길 접속부와 동측 별도 주 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.594Z",
      "payloadSha256": "09ca3f4091e689661c8da402eb6a2bd56a773e8533c887b44012d2ab0cf63ed5",
      "quotaUsed": 400,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 245,
        "transmittedAt": 1797786263566
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016293",
        "latitude": 37.60057823,
        "longitude": 127.1062378,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "23",
    "name": "강남프라자",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%ED%94%84%EB%9D%BC%EC%9E%90,37.513094,127.0354353",
    "roadReview": "언주로 강남프라자 부근의 단일 주 도로 횡단 표시와 시설·제어기를 대조했다. 언주로125길·126길 접속부의 작은 측면 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:58.985Z",
      "payloadSha256": "18ff498fd5a0d90ab59187eb80e5171a72584515e86c9513579b6056cb302361",
      "quotaUsed": 2,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 624,
        "transmittedAt": 1797786236397
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008361",
        "latitude": 37.51305298,
        "longitude": 127.0354413,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3351",
    "name": "고덕빌라",
    "district": "강동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 1.8,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EB%8D%95%EB%B9%8C%EB%9D%BC,37.5624564,127.1547449",
    "roadReview": "고덕로 고덕빌라 부근의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 남측 아리수로66길과 북측 갈라지는 접속 도로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:03.890Z",
      "payloadSha256": "70c8a7d4a07d9ac7a3f1d65bbf9953dfd66262b7a372dbf3fa6aa6b4d1c4b6ac",
      "quotaUsed": 70,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786239896
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046860",
        "latitude": 37.5624427,
        "longitude": 127.1547565,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3086",
    "name": "럭키레포츠앞",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EB%9F%AD%ED%82%A4%EB%A0%88%ED%8F%AC%EC%B8%A0%EC%95%9E,37.6386595,127.0288696",
    "roadReview": "한천로 럭키레포츠 앞의 사선 주 횡단 표시와 시설·제어기 위치를 대조했다. 북서측 별도 주 횡단 표시와 남측 골목 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:03.937Z",
      "payloadSha256": "998bcafb026252e99c3ed9864c2f67f142162a779debbf240640ec2360a6f4f6",
      "quotaUsed": 75,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 290,
        "transmittedAt": 1797786239827
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000032690",
        "latitude": 37.63861436,
        "longitude": 127.0288659,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2762",
    "name": "동성교회",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EC%84%B1%EA%B5%90%ED%9A%8C,37.5610781,126.8135461",
    "roadReview": "공항대로 동성교회 앞의 단일 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 북측 공항대로13길과 남측 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.211Z",
      "payloadSha256": "e2f28b9483cfcbc2fc2181a74e9521601557ed3ab1188fbf8135c6272fc4a865",
      "quotaUsed": 82,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 327,
        "transmittedAt": 1797786241908
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039302",
        "latitude": 37.56103138,
        "longitude": 126.8135323,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "22627",
    "name": "관악노인복지관(연등)1",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%80%EC%95%85%EB%85%B8%EC%9D%B8%EB%B3%B5%EC%A7%80%EA%B4%80(%EC%97%B0%EB%93%B1)1,37.4912373,126.9270803",
    "roadReview": "보라매로 관악노인복지관 연등1 부근의 단일 주 횡단 표시를 라벨을 숨겨 대조했다. 북서측 보라매로3길 접속부와 남측 골목의 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.702Z",
      "payloadSha256": "cdaaace78cfd46c2d127ba0155b19cfa01cb8bdea61653cdf613351aac22a71e",
      "quotaUsed": 105,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 97,
        "transmittedAt": 1797786243686
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037551",
        "latitude": 37.49115352,
        "longitude": 126.9271025,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4815",
    "name": "신원프라자아파트",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%9B%90%ED%94%84%EB%9D%BC%EC%9E%90%EC%95%84%ED%8C%8C%ED%8A%B8,37.4993465,126.8643645",
    "roadReview": "동양로 신원프라자아파트 부근의 단일 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 동측 수로·보행 연결부와 아파트 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.294Z",
      "payloadSha256": "e9f96c216516b43668d123c55bd862d9104a00612411bcb1aef75c9f1da753a5",
      "quotaUsed": 133,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 394,
        "transmittedAt": 1797786244215
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046573",
        "latitude": 37.49926038,
        "longitude": 126.8643465,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1747",
    "name": "농협공릉지점",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EB%86%8D%ED%98%91%EA%B3%B5%EB%A6%89%EC%A7%80%EC%A0%90,37.6222447,127.074123",
    "roadReview": "동일로 농협공릉지점의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 북측 연등 제어기21747의 별도 횡단 구간 및 동일로179길·180길 접속부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.584Z",
      "payloadSha256": "e83207c6e4d3454c55d7d74de6ff12b9f6854381f9c0d3820880f7790bfba3a9",
      "quotaUsed": 145,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 110,
        "transmittedAt": 1797786245689
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017187",
        "latitude": 37.62221058,
        "longitude": 127.0741371,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "20434",
    "name": "동부센트레빌아파트앞(연등)",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.3,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%B6%80%EC%84%BC%ED%8A%B8%EB%A0%88%EB%B9%8C%EC%95%84%ED%8C%8C%ED%8A%B8%EC%95%9E(%EC%97%B0%EB%93%B1),37.6628564,127.0392505",
    "roadReview": "방학로 동부센트레빌아파트앞 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 방학로4길과 남측 골목의 작은 측면 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.759Z",
      "payloadSha256": "b7b225d2b694ab0010c1c6a0e2b7cec3c68b11fe5be9c77342699503b2e69897",
      "quotaUsed": 159,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 77,
        "transmittedAt": 1797786245915
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017404",
        "latitude": 37.66281718,
        "longitude": 127.0393442,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "22167",
    "name": "농협전농지점(연등)",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EB%86%8D%ED%98%91%EC%A0%84%EB%86%8D%EC%A7%80%EC%A0%90(%EC%97%B0%EB%93%B1),37.5742958,127.050637",
    "roadReview": "답십리로 농협전농지점 연등 부근의 단일 사선 주 횡단 표시와 시설·제어기 위치를 대조했다. 북서측 다른 횡단 표시와 남측 답십리로33길 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:10.932Z",
      "payloadSha256": "afd0b3622239a369782471921a1c39c90356ea68d25f28499e0f94d7f055977f",
      "quotaUsed": 162,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 159,
        "transmittedAt": 1797786247491
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014012",
        "latitude": 37.57430722,
        "longitude": 127.0505824,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1613",
    "name": "청화병원",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%ED%99%94%EB%B3%91%EC%9B%90,37.5079414,126.9400856",
    "roadReview": "장승배기로 청화병원 북측의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 연등21613의 별도 횡단 위치, 장승배기로18길·20길 접속부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:11.129Z",
      "payloadSha256": "9727a054e425a97249a0dece5c69e1e7185aae665b7f2455bb24660b003605a5",
      "quotaUsed": 178,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 87,
        "transmittedAt": 1797786247801
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019178",
        "latitude": 37.50789294,
        "longitude": 126.9400687,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3601",
    "name": "월드컵파크407동",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EB%93%9C%EC%BB%B5%ED%8C%8C%ED%81%AC407%EB%8F%99,37.5770825,126.8894416",
    "roadReview": "상암산로 월드컵파크407동과 JTBC 사이의 단일 주 횡단 표시를 라벨을 숨겨 확인했다. 상암산로 접속 도로의 동측 별도 횡단 표시 및 단지 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.585Z",
      "payloadSha256": "48ec4e84775a00c666d50d8d762964ae44e560b7e276330ceebad3d5906c466a",
      "quotaUsed": 190,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 313,
        "transmittedAt": 1797786247414
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024968",
        "latitude": 37.57703452,
        "longitude": 126.8894335,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "1927",
    "name": "모과나무집",
    "district": "서대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.5,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%A8%EA%B3%BC%EB%82%98%EB%AC%B4%EC%A7%91,37.574754,126.9247075",
    "roadReview": "모래내로 모과나무집 부근의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 모래내로의 북서측 접속 골목과 남동측 홍제천·평행 도로 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:13.891Z",
      "payloadSha256": "5f5f80ef4d6315b97e0bc0a23608c8ac85e398280fb1b2eb96e9f15a1cb3ba52",
      "quotaUsed": 207,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 165,
        "transmittedAt": 1797786250253
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038482",
        "latitude": 37.57469569,
        "longitude": 126.9246977,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "4029",
    "name": "사평역",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%AC%ED%8F%89%EC%97%AD,37.5043574,127.0150887",
    "roadReview": "사평대로 사평역 부근의 단일 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 북서측 접속 도로의 작은 횡단 표시와 지하철 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:13.929Z",
      "payloadSha256": "fed877ea76a1034e3bb2e1397cc9ed93dc8cd2f1f100c079c017e7ea1cfe62b0",
      "quotaUsed": 211,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 644,
        "transmittedAt": 1797786250136
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031676",
        "latitude": 37.50430281,
        "longitude": 127.0151027,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "21670",
    "name": "화양사거리(연등)",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/77",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%94%EC%96%91%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.548192,127.0656782",
    "roadReview": "광나루로 화양사거리 연등 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 광나루로11길과 남측 접속 골목의 측면 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.349Z",
      "payloadSha256": "074c1f1bb10a4fded6407e09147fe992544abd654f9cce7d2864785e6cc304d7",
      "quotaUsed": 232,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 684,
        "transmittedAt": 1797786251370
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019754",
        "latitude": 37.54814674,
        "longitude": 127.065704,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3309",
    "name": "힐탑호텔",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%ED%9E%90%ED%83%91%ED%98%B8%ED%85%94,37.5108586,127.0322065",
    "roadReview": "논현로 힐탑호텔 부근의 단일 주 도로 횡단 표시와 시설·제어기를 대조했다. 논현로120길 접속부 및 남측 출입부의 짧은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:58.995Z",
      "payloadSha256": "e60ddbb1115d22dd6d514754514b347983d9cbc49a7ad89c8e4e6605b8358044",
      "quotaUsed": 3,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 380,
        "transmittedAt": 1797786236453
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007824",
        "latitude": 37.51082018,
        "longitude": 127.0322364,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "20423",
    "name": "수유3동우체국(연등)",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.9,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%9C%A03%EB%8F%99%EC%9A%B0%EC%B2%B4%EA%B5%AD(%EC%97%B0%EB%93%B1),37.642193,127.030145",
    "roadReview": "수유3동우체국 연등 제어기 부근 도봉로의 단일 주 횡단 표시와 시설 위치를 대조했다. 북서측 도봉로89길 접속부 및 남동측 도로변 출입부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:03.946Z",
      "payloadSha256": "154abd63b2859e1f89b3c631d918c8b242c65d57122898096c89ed970ac857d3",
      "quotaUsed": 76,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 287,
        "transmittedAt": 1797786239826
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000050033",
        "latitude": 37.64217562,
        "longitude": 127.0301697,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "21260",
    "name": "대창빌딩(연등)",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%B0%BD%EB%B9%8C%EB%94%A9(%EC%97%B0%EB%93%B1),37.553863,126.8164989",
    "roadReview": "대창빌딩 연등 제어기 부근 남북 도로의 단일 횡단 표시와 시설 위치를 대조했다. 서측 수로·보행 연결부와 동측 평행 골목을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.220Z",
      "payloadSha256": "6ce8d750141e45063eddb997b4a7e341f064dd48f782c4d62a266908e35529e8",
      "quotaUsed": 83,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 292,
        "transmittedAt": 1797786241555
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044936",
        "latitude": 37.55381433,
        "longitude": 126.8164637,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "21203",
    "name": "진광공업사(연등)",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.5,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%A7%84%EA%B4%91%EA%B3%B5%EC%97%85%EC%82%AC(%EC%97%B0%EB%93%B1),37.4825329,126.9492382",
    "roadReview": "봉천로 진광공업사 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 접속 골목과 북측 봉천로45길의 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.712Z",
      "payloadSha256": "b42f1b57e8e6786a45923defc15d43942357c8a18bb859eb1f0d83350bef660a",
      "quotaUsed": 106,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 801,
        "transmittedAt": 1797786243505
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004528",
        "latitude": 37.48247545,
        "longitude": 126.9491944,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1675",
    "name": "구의수원지",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AC%EC%9D%98%EC%88%98%EC%9B%90%EC%A7%80,37.5438644,127.0929565",
    "roadReview": "광나루로 구의수원지 부근의 사선 주 도로 횡단 표시와 시설·제어기 위치를 대조했다. 남서측 광나루로46길 접속부의 작은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.841Z",
      "payloadSha256": "20dea13fa69264ce2ac2aa9316372bce670c5486363c2be136a4cda1518814ee",
      "quotaUsed": 115,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 91,
        "transmittedAt": 1797786243828
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010549",
        "latitude": 37.54380755,
        "longitude": 127.0929786,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "127",
    "name": "백광골프랜드",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.3,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%B1%EA%B4%91%EA%B3%A8%ED%94%84%EB%9E%9C%EB%93%9C,37.5047906,126.8707855",
    "roadReview": "안양천로 백광골프랜드 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 안양천로539길의 길게 이어지는 측면 횡단 표시와 동측 하천 보행로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.302Z",
      "payloadSha256": "abee1cfbb7d6c992b2aefc5445d810fd526e44fa46c0e7f63222c6691e039e5c",
      "quotaUsed": 134,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1010,
        "transmittedAt": 1797786243824
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039836",
        "latitude": 37.50484748,
        "longitude": 126.8707915,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "24069",
    "name": "상계주공4단지(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 1.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%84%EC%A3%BC%EA%B3%B54%EB%8B%A8%EC%A7%80(%EC%97%B0%EB%93%B1),37.6542187,127.0674631",
    "roadReview": "노해로 상계주공4단지 연등 구간의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 서측 6단지 출입부와 남동측 종교시설 접속부의 작은 횡단 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.593Z",
      "payloadSha256": "a66aa513f550e3582a76e5b8f7ae3f302ff4a8fcb42efc7b0a74598e89380a96",
      "quotaUsed": 146,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 872,
        "transmittedAt": 1797786245544
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017309",
        "latitude": 37.65420728,
        "longitude": 127.0674658,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "437",
    "name": "창동중",
    "district": "도봉구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%B0%BD%EB%8F%99%EC%A4%91,37.6623469,127.0485949",
    "roadReview": "방학로 창동중 부근의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 북측 학교 접속 도로와 남측 방학로 골목의 측면 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.769Z",
      "payloadSha256": "7c924f6c337223cbb9ebab117207f408cee74d1a1480d2f23de7ef7b44b68133",
      "quotaUsed": 160,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 219,
        "transmittedAt": 1797786246263
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018154",
        "latitude": 37.66230841,
        "longitude": 127.0486039,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2757",
    "name": "동진교",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.8,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EC%A7%84%EA%B5%90,37.5738955,127.0286512",
    "roadReview": "동진교 동측 주 도로의 단일 횡단 표시와 시설·제어기를 대조했다. 서측 수로·교량 구간 및 남북 접속 골목의 별도 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:10.941Z",
      "payloadSha256": "b350dc42fa33a1874d87e7a290454b7f914f916d1c5e3e019e3373aa74b9df43",
      "quotaUsed": 163,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 257,
        "transmittedAt": 1797786248062
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014948",
        "latitude": 37.57387103,
        "longitude": 127.0286592,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2768",
    "name": "노량진초교",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%EB%9F%89%EC%A7%84%EC%B4%88%EA%B5%90,37.5101087,126.9401875",
    "roadReview": "장승배기로 노량진초교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 장승배기로23길 및 북측 별도 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:11.139Z",
      "payloadSha256": "b5ddf57002e93296c83b8ad8b9b9164bdf1e5d4e8adbd46e9971cdb8c1974855",
      "quotaUsed": 179,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 59,
        "transmittedAt": 1797786247835
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006884",
        "latitude": 37.51005306,
        "longitude": 126.9401916,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2231",
    "name": "월드컵파크207동",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EB%93%9C%EC%BB%B5%ED%8C%8C%ED%81%AC207%EB%8F%99,37.5759707,126.8911531",
    "roadReview": "매봉산로 월드컵파크207동과 DMC 산학협력연구센터 사이의 단일 주 횡단 표시와 시설·제어기를 대조했다. 단지 내부 출입부 및 주변 미디어시설 접속부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.644Z",
      "payloadSha256": "fb6a5ce5a5a2b0f1c46fae1e3582cc9f27dc49adbb2b3770eca227b070b03af0",
      "quotaUsed": 192,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 220,
        "transmittedAt": 1797786249431
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022735",
        "latitude": 37.57594539,
        "longitude": 126.8911651,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "496",
    "name": "주홍교",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%A3%BC%ED%99%8D%EA%B5%90,37.5096741,127.0165458",
    "roadReview": "신반포로 주홍교 동측의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 고속도로·교량 하부 및 남측 신반포로40길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:13.949Z",
      "payloadSha256": "6968b86cdad454719eedd27b8e606d49aeb16a67cbc6687e3adae17536979cd8",
      "quotaUsed": 213,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 14,
        "transmittedAt": 1797786249368
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007432",
        "latitude": 37.50960509,
        "longitude": 127.0165523,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3526",
    "name": "성수근린공원",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EC%88%98%EA%B7%BC%EB%A6%B0%EA%B3%B5%EC%9B%90,37.545708,127.0522509",
    "roadReview": "아차산로 성수근린공원 부근의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 북서측 성수일로 접속 도로의 별도 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.369Z",
      "payloadSha256": "9f27a1bd72d9a07e4571e72ecfaa597b9b43702744e3fb461a5909fe0668060f",
      "quotaUsed": 234,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 349,
        "transmittedAt": 1797786251801
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011766",
        "latitude": 37.54566851,
        "longitude": 127.0522469,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "20451",
    "name": "상월곡역(연등)1",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EC%9B%94%EA%B3%A1%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.6074855,127.0505732",
    "roadReview": "화랑로 상월곡역 연등1 부근에서 라벨을 숨겨 도로 전체에 연속한 단일 횡단 표시를 확인했다. 북측 화랑로 접속 골목의 작은 횡단 표시와 남측 지하철 출입 통로를 구분했다. 초기 라벨 가림 상태의 보류 판단은 이 재대조로 해소했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.613Z",
      "payloadSha256": "a19203f686530e12e7c8fde28a7d2689390771688129e579fa87e1cacf29c43f",
      "quotaUsed": 245,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 3,
        "transmittedAt": 1797786253864
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014864",
        "latitude": 37.60744203,
        "longitude": 127.0505861,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "20710",
    "name": "경찰병원후문(연등)",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.8,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EC%B0%B0%EB%B3%91%EC%9B%90%ED%9B%84%EB%AC%B8(%EC%97%B0%EB%93%B1),37.4979794,127.1255485",
    "roadReview": "중대로 경찰병원후문 연등 부근에서 가락지구대 동측의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북동·북서 접속 도로의 작은 횡단 표시 및 제어기710의 다른 횡단 위치와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.813Z",
      "payloadSha256": "10efabd6427012c209e9dbf35873bacc780ac75f2ac5cf93d017a9f23813a270",
      "quotaUsed": 257,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 29,
        "transmittedAt": 1797786253260
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044381",
        "latitude": 37.4979098,
        "longitude": 127.1255422,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1904",
    "name": "목동월드파크빌",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%A9%EB%8F%99%EC%9B%94%EB%93%9C%ED%8C%8C%ED%81%AC%EB%B9%8C,37.5408714,126.8637453",
    "roadReview": "등촌로 목동월드파크빌 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 단지 출입부, 북서측 별도 접속 도로와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.451Z",
      "payloadSha256": "cd139ea13cc226da44a46541a419e9cb130a1bc4fdc64ec7640ee9e497785b3c",
      "quotaUsed": 289,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 349,
        "transmittedAt": 1797786255673
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013668",
        "latitude": 37.54082327,
        "longitude": 126.8637409,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "31659",
    "name": "당산중(연등)2",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%B9%EC%82%B0%EC%A4%91(%EC%97%B0%EB%93%B1)2,37.5325971,126.9045532",
    "roadReview": "양평로 당산중 연등2 구간의 단일 사선 주 횡단 표시와 시설·제어기를 대조했다. 북동측 양산로 접속 도로와 남서측 아파트 내부 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:20.803Z",
      "payloadSha256": "65f923610ed4683b81f8956a78287e07e2322eaff939b30fc91d4bbd59c1932e",
      "quotaUsed": 307,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786257362
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012704",
        "latitude": 37.53259338,
        "longitude": 126.9044812,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "22054",
    "name": "국립중앙박물관(연등)",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.4,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EB%A6%BD%EC%A4%91%EC%95%99%EB%B0%95%EB%AC%BC%EA%B4%80(%EC%97%B0%EB%93%B1),37.5209852,126.9789042",
    "roadReview": "서빙고로 국립중앙박물관 연등 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 박물관 경내 통로와 남측 철도·주거단지 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:22.444Z",
      "payloadSha256": "34d53ce3e2595e3e7212e5ef6622c735f0d549136883ce2f883e0b240211a633",
      "quotaUsed": 333,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 509,
        "transmittedAt": 1797786259947
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011736",
        "latitude": 37.52091907,
        "longitude": 126.9789093,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "4440",
    "name": "연신내역7번출구",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.9,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%B0%EC%8B%A0%EB%82%B4%EC%97%AD7%EB%B2%88%EC%B6%9C%EA%B5%AC,37.6199989,126.9204557",
    "roadReview": "통일로 연신내역7번출구 북측의 단일 주 횡단 표시를 라벨을 숨겨 확인했다. 동측 통일로80길과 서측 접속 골목, 지하철 출입 통로와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:23.663Z",
      "payloadSha256": "b545223988771480dbdd2d668a43c7e1fb112b309bb17582c1a101badbfc1735",
      "quotaUsed": 345,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 595,
        "transmittedAt": 1797786259447
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000055615",
        "latitude": 37.61995803,
        "longitude": 126.9204357,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "22262",
    "name": "안국동사거리(연등)",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.4,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%95%88%EA%B5%AD%EB%8F%99%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5760636,126.9844131",
    "roadReview": "율곡로 안국동사거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 윤보선길 및 우정국로 쪽 별도 교차로와 지하철 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:25.074Z",
      "payloadSha256": "8b285715e18475db45d459a5a497bcb3c855d4f9e4aa39fe6f5dafac855af9f3",
      "quotaUsed": 369,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 273,
        "transmittedAt": 1797786261451
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036084",
        "latitude": 37.57597907,
        "longitude": 126.9844196,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2905",
    "name": "시청역2호선",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.9,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%9C%EC%B2%AD%EC%97%AD2%ED%98%B8%EC%84%A0,37.5629304,126.9735534",
    "roadReview": "서소문로 시청역2호선 부근의 단일 주 횡단 표시를 라벨을 숨겨 확인했다. 북측 서소문로 골목과 남측 별도 출입부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.486Z",
      "payloadSha256": "9d6d07cf01a7f8304a1ca33154106cf7207031d8fa49c2c5b4746152c680a8c1",
      "quotaUsed": 389,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 207,
        "transmittedAt": 1797786263632
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002262",
        "latitude": 37.5628777,
        "longitude": 126.9735527,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1560",
    "name": "면목아이파크102동",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%A9%B4%EB%AA%A9%EC%95%84%EC%9D%B4%ED%8C%8C%ED%81%AC102%EB%8F%99,37.5813116,127.0813421",
    "roadReview": "면목아이파크102동 남측 도로의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 단지 내부 보행로와 남측 넓은 부지 내부 통행 공간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:27.719Z",
      "payloadSha256": "5c76c1960c53def02c2a222f9262c1c83dfb113632ebcf43cba00b63d01ddb38",
      "quotaUsed": 402,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 149,
        "transmittedAt": 1797786263410
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040186",
        "latitude": 37.58125711,
        "longitude": 127.081357,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "245",
    "name": "양지빌딩앞",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EC%A7%80%EB%B9%8C%EB%94%A9%EC%95%9E,37.5091027,127.0330716",
    "roadReview": "논현로 양지빌딩앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 논현로115길과 동측 건물 진입부의 작은 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.046Z",
      "payloadSha256": "5021862c812ec23594ec1a97711fc3c994ca658703178f570c2707045af1642b",
      "quotaUsed": 4,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 455,
        "transmittedAt": 1797786236462
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039979",
        "latitude": 37.50904669,
        "longitude": 127.0330698,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "421",
    "name": "새마을금고번1동",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.5,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%88%EB%A7%88%EC%9D%84%EA%B8%88%EA%B3%A0%EB%B2%881%EB%8F%99,37.6378937,127.0300543",
    "roadReview": "한천로 새마을금고번1동 부근의 단일 사선 주 횡단 표시와 시설·제어기를 대조했다. 한천로130길 및 접속 골목, 도로변 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:03.956Z",
      "payloadSha256": "aef91ba13b018bf114ed3ef7f243cf17a21ecc368602ee8366be9c2ce181e044",
      "quotaUsed": 77,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 380,
        "transmittedAt": 1797786240049
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017948",
        "latitude": 37.63790102,
        "longitude": 127.02997,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "4955",
    "name": "서울시니어스타워",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.9,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EC%8B%9C%EB%8B%88%EC%96%B4%EC%8A%A4%ED%83%80%EC%9B%8C,37.5581965,126.841982",
    "roadReview": "공항대로 서울시니어스타워 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남북 공항대로 접속 골목의 작은 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.233Z",
      "payloadSha256": "cd2ad5b51bdbc3e5b71db2d23ada3e907a66ff35da595fa2dfc1e5f7fdc2b7b9",
      "quotaUsed": 84,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 341,
        "transmittedAt": 1797786241487
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047931",
        "latitude": 37.55813601,
        "longitude": 126.8419983,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2622",
    "name": "가야쇼핑",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%80%EC%95%BC%EC%87%BC%ED%95%91,37.486276,126.929353",
    "roadReview": "신림로 가야쇼핑 부근의 단일 주 횡단 표시를 라벨을 숨겨 확인했다. 북측 신림로 접속 골목의 작은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.733Z",
      "payloadSha256": "b2c4ff81824d9956704d847f070fe36e2c7f87dfc6d11277e5e503ad9e640d37",
      "quotaUsed": 108,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 696,
        "transmittedAt": 1797786242323
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034442",
        "latitude": 37.48621363,
        "longitude": 126.9293491,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2742",
    "name": "수협구의지점앞",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%ED%98%91%EA%B5%AC%EC%9D%98%EC%A7%80%EC%A0%90%EC%95%9E,37.5408666,127.0835438",
    "roadReview": "자양로 수협구의지점앞의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 북측 자양로23길 및 서측 골목 접속부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.851Z",
      "payloadSha256": "a6f3946bcd34aba6505a52cd033ce9bad95558c56bff78118ecfca86be4cb8b4",
      "quotaUsed": 116,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 629,
        "transmittedAt": 1797786243572
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011382",
        "latitude": 37.54082821,
        "longitude": 127.0835606,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "31194",
    "name": "수동물병원(연등)2",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.3,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EB%8F%99%EB%AC%BC%EB%B3%91%EC%9B%90(%EC%97%B0%EB%93%B1)2,37.496716,126.8876143",
    "roadReview": "구로중앙로 수동물병원 연등2 부근에서 라벨을 숨겨 단일 주 횡단 표시를 확인했다. 북측 분리 접근부, 구로중앙로27길·28길의 측면 횡단 표시 및 남측 별도 횡단 구간과 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.372Z",
      "payloadSha256": "f92df7e17d5b7c0ba7c1d3f84fc268426588a0b54148f8714d6dbc56ea1967e4",
      "quotaUsed": 137,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 51,
        "transmittedAt": 1797786244338
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005757",
        "latitude": 37.49666009,
        "longitude": 126.8876263,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "3152",
    "name": "상계중앙시장",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.6,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EA%B3%84%EC%A4%91%EC%95%99%EC%8B%9C%EC%9E%A5,37.6582917,127.0694578",
    "roadReview": "상계로 상계중앙시장 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 상계로23길의 북서측·남동측 접속부와 별도 측면 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.602Z",
      "payloadSha256": "9611a5641f8772b4a25bf992c157d74927f210fe1a2edc1d230ef527c4e17cd4",
      "quotaUsed": 147,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 96,
        "transmittedAt": 1797786245533
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018638",
        "latitude": 37.6582715,
        "longitude": 127.0695403,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2373",
    "name": "제기동",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%9C%EA%B8%B0%EB%8F%99,37.5760749,127.0382159",
    "roadReview": "고산자로 제기동 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 고산자로29길·30길 및 서측 평행 골목의 별도 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:10.950Z",
      "payloadSha256": "e25f5e338066b1254701dbedb79d8e596ed52a4332468de88a47273114aafd7e",
      "quotaUsed": 164,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 8,
        "transmittedAt": 1797786247705
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014109",
        "latitude": 37.57604452,
        "longitude": 127.0382223,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3500",
    "name": "솔표빌딩",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.1,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%86%94%ED%91%9C%EB%B9%8C%EB%94%A9,37.5132298,126.9291533",
    "roadReview": "노량진로 솔표빌딩 부근의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 북측 철도·노량진역 통로와 남측 건물 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:11.149Z",
      "payloadSha256": "07025790ec822034128dd09d943f4068e1bbb7ec809c6f5e0875557136d05914",
      "quotaUsed": 180,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 321,
        "transmittedAt": 1797786247867
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005061",
        "latitude": 37.51318408,
        "longitude": 126.9291497,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3586",
    "name": "서부면허시험장입구",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EB%B6%80%EB%A9%B4%ED%97%88%EC%8B%9C%ED%97%98%EC%9E%A5%EC%9E%85%EA%B5%AC,37.5757538,126.8837707",
    "roadReview": "서부면허시험장입구 부근 녹지 사이 사선 도로의 단일 횡단 표시와 시설·제어기를 대조했다. 도로 양측의 보행 통로와 차도 횡단 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.656Z",
      "payloadSha256": "25237dc1b66f9aec34ebe4c10882d6b3f2a7721f1b8ba075c66097dc563ccce8",
      "quotaUsed": 193,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786247387
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000996",
        "latitude": 37.57569677,
        "longitude": 126.883764,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "324",
    "name": "청권사앞",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EA%B6%8C%EC%82%AC%EC%95%9E,37.4816826,126.9992455",
    "roadReview": "효령로 청권사앞의 단일 주 횡단 표시와 시설·제어기 위치를 대조했다. 남측 효령로23길 및 양측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:13.999Z",
      "payloadSha256": "7239e360970afa7a573b14055c8daab61d62efd34123ecbd13ea6ab18d7b82d3",
      "quotaUsed": 214,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 341,
        "transmittedAt": 1797786249457
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000055036",
        "latitude": 37.48161406,
        "longitude": 126.9992186,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "822",
    "name": "성동세무서",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.3,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%8F%99%EC%84%B8%EB%AC%B4%EC%84%9C,37.5481152,127.0625373",
    "roadReview": "광나루로 성동세무서 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 아차산로13길과 북측 건물 출입부의 별도 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.379Z",
      "payloadSha256": "0c654d9a476f55aa4ab47466fbd6b2c5b055292a50eaa1e0c858c1dac090b372",
      "quotaUsed": 235,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 576,
        "transmittedAt": 1797786252102
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019753",
        "latitude": 37.54805847,
        "longitude": 127.062538,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "20454",
    "name": "장위사거리(연등)",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.9,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%9C%84%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.6138007,127.0623226",
    "roadReview": "화랑로 장위사거리 연등 구간의 단일 주 횡단 표시를 라벨을 숨겨 확인했다. 서측 별도 접속부 횡단 표시 및 남측 골목과 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.672Z",
      "payloadSha256": "9d9a21492d2d49b15525afaa2f1f5d9d00cd0ae3f1fe2dadd4986e181470c901",
      "quotaUsed": 247,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 222,
        "transmittedAt": 1797786253587
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016398",
        "latitude": 37.61375742,
        "longitude": 127.0623119,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "1590",
    "name": "동양종합금융증권",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EC%96%91%EC%A2%85%ED%95%A9%EA%B8%88%EC%9C%B5%EC%A6%9D%EA%B6%8C,37.4939478,127.1215",
    "roadReview": "중대로 동양종합금융증권 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 중대로10길 및 북서측 접속 도로의 작은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.822Z",
      "payloadSha256": "1f568691ad609a6d1e511b26707763c7e6d22c3f32bc8ca3adc0cb8654a794d9",
      "quotaUsed": 258,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 66,
        "transmittedAt": 1797786253786
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009233",
        "latitude": 37.49388946,
        "longitude": 127.1214802,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "24982",
    "name": "녹색환경교육센터(연등)",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B9%EC%83%89%ED%99%98%EA%B2%BD%EA%B5%90%EC%9C%A1%EC%84%BC%ED%84%B0(%EC%97%B0%EB%93%B1),37.5414183,126.8846637",
    "roadReview": "녹색환경교육센터 연등 부근에서 동측 하천 녹지와 서측 건물을 잇는 단일 주 횡단 표시와 시설·제어기를 대조했다. 녹지 내부 평행 보행로 및 서측 출입부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.461Z",
      "payloadSha256": "0707b8a9357f3c50f4317a5319b13849647fd4e6dafb58ee4d9a1afa0612bf35",
      "quotaUsed": 290,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 138,
        "transmittedAt": 1797786255261
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014090",
        "latitude": 37.54146165,
        "longitude": 126.8846232,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "379",
    "name": "IBK기업은행대림동지점",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/IBK%EA%B8%B0%EC%97%85%EC%9D%80%ED%96%89%EB%8C%80%EB%A6%BC%EB%8F%99%EC%A7%80%EC%A0%90,37.4982719,126.8984465",
    "roadReview": "대림로 IBK기업은행대림동지점 북측의 단일 주 횡단 표시와 시설·제어기를 대조했다. 대림로33길·34길의 작은 측면 구간 및 동 주민센터 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:20.813Z",
      "payloadSha256": "6a5f5cd6c457b6f2d95487407745f60d36729c689069aaae09fbac1408282a53",
      "quotaUsed": 308,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 9,
        "transmittedAt": 1797786258091
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040020",
        "latitude": 37.49821548,
        "longitude": 126.8984371,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "141",
    "name": "남정초교",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%82%A8%EC%A0%95%EC%B4%88%EA%B5%90,37.5367558,126.9640169",
    "roadReview": "원효로 남정초교 부근의 단일 사선 주 횡단 표시와 시설·제어기를 대조했다. 북서측·남동측 접속 골목의 별도 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:22.454Z",
      "payloadSha256": "712347a788c3ef88ca8623dbb8b58d6ffb65c637e4932d1288cc355a9d8dcec5",
      "quotaUsed": 334,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 191,
        "transmittedAt": 1797786259156
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041910",
        "latitude": 37.53670055,
        "longitude": 126.9639904,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "1217",
    "name": "역촌시장",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%B4%8C%EC%8B%9C%EC%9E%A5,37.6124172,126.9153304",
    "roadReview": "서오릉로 역촌시장 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북동측·남서측 접속 도로의 작은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:23.672Z",
      "payloadSha256": "e1971adc5ccad8c65c5ec9d70fd3c9c9f28e1477e72d23098a26107847b655a0",
      "quotaUsed": 346,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 724,
        "transmittedAt": 1797786259552
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000698",
        "latitude": 37.61243203,
        "longitude": 126.91523,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1838",
    "name": "구기동정류장",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.3,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AC%EA%B8%B0%EB%8F%99%EC%A0%95%EB%A5%98%EC%9E%A5,37.6070339,126.9587855",
    "roadReview": "진흥로 구기동정류장 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 진흥로 골목과 남측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:25.084Z",
      "payloadSha256": "357ee785bbacfd6db9816ecd3b060eb74ba6329efe370ef15d8e3a0257b8920a",
      "quotaUsed": 370,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786261355
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001503",
        "latitude": 37.60700428,
        "longitude": 126.9587895,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3452",
    "name": "원불교",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%90%EB%B6%88%EA%B5%90,37.5567157,127.0092755",
    "roadReview": "동호로 원불교 장충교당 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동호로15길 및 동측 골목의 별도 접속부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.496Z",
      "payloadSha256": "3630b6df2df04648d7bb0067264ae6326e559315eafd2167f3c0dcba2c0b3c66",
      "quotaUsed": 390,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 371,
        "transmittedAt": 1797786263327
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040771",
        "latitude": 37.55670673,
        "longitude": 127.0092271,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1473",
    "name": "흰돌교회",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%ED%9D%B0%EB%8F%8C%EA%B5%90%ED%9A%8C,37.5884215,127.0799976",
    "roadReview": "동일로 흰돌교회 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 교회 출입부와 남측 동일로 골목의 작은 측면 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:27.728Z",
      "payloadSha256": "2c5e691389899842d62531cc6356302b76584d42a0767761abbf4726e43fa23b",
      "quotaUsed": 403,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 804,
        "transmittedAt": 1797786263153
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040960",
        "latitude": 37.58837116,
        "longitude": 127.0799996,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3303",
    "name": "르메르디앙서울호텔",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%A5%B4%EB%A9%94%EB%A5%B4%EB%94%94%EC%95%99%EC%84%9C%EC%9A%B8%ED%98%B8%ED%85%94,37.5055492,127.0280211",
    "roadReview": "봉은사로 르메르디앙서울호텔 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 봉은사로12길 등 남북 접속 골목의 작은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.099Z",
      "payloadSha256": "81f04e7b0e03d38ad191068301837bb9a5f047be9ee53a139ac73daa20893d69",
      "quotaUsed": 5,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 362,
        "transmittedAt": 1797786236121
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039970",
        "latitude": 37.50549794,
        "longitude": 127.0280114,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "21062",
    "name": "광산사거리(연등)",
    "district": "강북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.4,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%91%EC%82%B0%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.6440142,127.021217",
    "roadReview": "한천로 광산사거리 연등 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 한천로135길 및 동측 노해로 접속부의 별도 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:04.008Z",
      "payloadSha256": "da5f28dbf1b2c1f0c18ef88358b714fb66ac9bd6942ab12dffccd18631cc30c2",
      "quotaUsed": 78,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 825,
        "transmittedAt": 1797786239432
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000032691",
        "latitude": 37.64395216,
        "longitude": 127.0212488,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2273",
    "name": "마포고정문",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%88%ED%8F%AC%EA%B3%A0%EC%A0%95%EB%AC%B8,37.5593194,126.854226",
    "roadReview": "화곡로 마포고정문 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 학교 내부 통로와 동측 화곡로68길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.242Z",
      "payloadSha256": "00e8962069a59300028f21bdd390aac49a93d6463a760ac940b81e9805d14b8f",
      "quotaUsed": 85,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786241474
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003581",
        "latitude": 37.55925709,
        "longitude": 126.8542023,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "20758",
    "name": "구로전화국(연등)",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.3,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AC%EB%A1%9C%EC%A0%84%ED%99%94%EA%B5%AD(%EC%97%B0%EB%93%B1),37.4796348,126.9025673",
    "roadReview": "구로전화국 연등 부근 남부순환로의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 남부순환로172길 및 북측 접속부의 작은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.742Z",
      "payloadSha256": "c3c750abf6d568d23497fd3a160c8a199179318492b219b0d5c68f6eaa4dcf2f",
      "quotaUsed": 109,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 397,
        "transmittedAt": 1797786244116
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005549",
        "latitude": 37.4795963,
        "longitude": 126.9025669,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "22770",
    "name": "송정건영아파트(연등)",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.1,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%86%A1%EC%A0%95%EA%B1%B4%EC%98%81%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.5565345,127.0721278",
    "roadReview": "동일로 송정건영아파트 연등 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동일로56길 및 서측 접속 골목의 별도 통행 구간과 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.869Z",
      "payloadSha256": "975e882887c86541e865fa7c558bf390d45921a6cc3e336b5ede330078cb0982",
      "quotaUsed": 118,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1052,
        "transmittedAt": 1797786243484
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012058",
        "latitude": 37.55648025,
        "longitude": 127.0721361,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "21194",
    "name": "수동물병원(연등)1",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EB%8F%99%EB%AC%BC%EB%B3%91%EC%9B%90(%EC%97%B0%EB%93%B1)1,37.4995088,126.8875333",
    "roadReview": "구로중앙로 수동물병원 연등1 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 구로중앙로28길·29길 접속부와 남서측 별도 횡단 표시, 제어기31194의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.382Z",
      "payloadSha256": "593b94ac1666047dd2d83a1be3a9b79bd7444390fd91f6fc772487c512d62120",
      "quotaUsed": 138,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 50,
        "transmittedAt": 1797786244408
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004815",
        "latitude": 37.49945125,
        "longitude": 126.8875337,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "21077",
    "name": "중계역(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EA%B3%84%EC%97%AD(%EC%97%B0%EB%93%B1),37.6470898,127.0631375",
    "roadReview": "동일로 중계역 연등 구간에서 서측 건물과 동측 녹지를 잇는 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 동일로 보행 통로와 남측 별도 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.612Z",
      "payloadSha256": "1f1463a9185abe97c27233924a0783294546a35f69fa52c0d4862953b1f07c49",
      "quotaUsed": 148,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 535,
        "transmittedAt": 1797786245930
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017298",
        "latitude": 37.64705835,
        "longitude": 127.0631271,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "22362",
    "name": "이문파출소(연등)1",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.3,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%B4%EB%AC%B8%ED%8C%8C%EC%B6%9C%EC%86%8C(%EC%97%B0%EB%93%B1)1,37.5987418,127.0677393",
    "roadReview": "이문파출소 연등1 부근 남북 도로의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 아파트 내부 출입로와 서측 주거 골목을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:10.960Z",
      "payloadSha256": "4865ba83316edd2515e95951dae06609b55b3b376bba02b415f1e6465f4b2f48",
      "quotaUsed": 165,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 50,
        "transmittedAt": 1797786247617
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015304",
        "latitude": 37.59870349,
        "longitude": 127.0677426,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "733",
    "name": "궁전빌라",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EA%B6%81%EC%A0%84%EB%B9%8C%EB%9D%BC,37.5013342,126.9492296",
    "roadReview": "상도로 궁전빌라 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 상도로41길 및 남서측 골목의 작은 접속 구간과 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.378Z",
      "payloadSha256": "06286917eec5cfe4c23b6abbd5c0b02d635c944c37b2f97defaa20932752e1f3",
      "quotaUsed": 181,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 423,
        "transmittedAt": 1797786248149
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005600",
        "latitude": 37.50128554,
        "longitude": 126.9492314,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "386",
    "name": "망원역",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%9D%EC%9B%90%EC%97%AD,37.5559586,126.9102125",
    "roadReview": "월드컵로 망원역 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 월드컵로13길 등 양측 골목의 별도 횡단 표시 및 지하철 출입 통로와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.665Z",
      "payloadSha256": "d152a2c50d63ebd0bdb5a58f54bc1824de51a7697e418b891835bf9ba0d43632",
      "quotaUsed": 194,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786247455
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002642",
        "latitude": 37.55591176,
        "longitude": 126.9102077,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3135",
    "name": "대항병원",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%ED%95%AD%EB%B3%91%EC%9B%90,37.4754349,126.9874069",
    "roadReview": "남부순환로 대항병원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 남부순환로287길 접속부와 병원 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:14.009Z",
      "payloadSha256": "c63cea182b6a4f6bb4eeb87544e2108c1afddbf4516aaacfe017241f0bd81bfb",
      "quotaUsed": 215,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 660,
        "transmittedAt": 1797786249483
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003135",
        "latitude": 37.47538396,
        "longitude": 126.9874049,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1623",
    "name": "센스빌오피스텔",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%BC%EC%8A%A4%EB%B9%8C%EC%98%A4%ED%94%BC%EC%8A%A4%ED%85%94,37.5494806,127.0561047",
    "roadReview": "광나루로 센스빌오피스텔 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 아차산로7길 및 북측 건물 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.391Z",
      "payloadSha256": "ec4443e82ff9f80c3ca1705a50df1fbf997898525b8267e79c4c1193050de5a4",
      "quotaUsed": 236,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 390,
        "transmittedAt": 1797786251974
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010117",
        "latitude": 37.54948153,
        "longitude": 127.0559957,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "7625",
    "name": "석관동우체국",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9D%EA%B4%80%EB%8F%99%EC%9A%B0%EC%B2%B4%EA%B5%AD,37.6085327,127.0525861",
    "roadReview": "화랑로 석관동우체국 남측의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북서측 주거 골목과 남동측 화랑로 접속부의 별도 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.683Z",
      "payloadSha256": "804399cdda7ac52d62d827a7d47a69fd05ce6e3ba1e4e4a6fa869f9c0ade5cf8",
      "quotaUsed": 248,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 41,
        "transmittedAt": 1797786252203
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000032350",
        "latitude": 37.60848317,
        "longitude": 127.0526117,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "4869",
    "name": "웃말공원앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%83%EB%A7%90%EA%B3%B5%EC%9B%90%EC%95%9E,37.5026527,127.1220059",
    "roadReview": "양재대로 웃말공원앞에서 서측 주거단지와 동측 녹지를 잇는 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 운동장 접속부의 짧은 횡단 표시와 녹지 보행로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.832Z",
      "payloadSha256": "3c45c021bcadfe6e7d2884f6423cfb22431fcb0c78eb14c74145e5895a9ac696",
      "quotaUsed": 259,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 332,
        "transmittedAt": 1797786253326
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047252",
        "latitude": 37.50261317,
        "longitude": 127.12201,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "2805",
    "name": "양정고",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EC%A0%95%EA%B3%A0,37.5346164,126.8881952",
    "roadReview": "안양천로 양정고 동측의 단일 주 횡단 표시와 시설·제어기를 대조했다. 학교 내부 통로와 동측 하천 녹지의 평행 보행로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.471Z",
      "payloadSha256": "fe8cecef0007bdfdf6be1074b0c7de63c0b7730639e76afdc0e62e8c2ae12b8e",
      "quotaUsed": 291,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 73,
        "transmittedAt": 1797786255572
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022494",
        "latitude": 37.53463757,
        "longitude": 126.8881792,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "20379",
    "name": "IBK기업은행대림동지점(연등)",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/83",
    "mapSource": "https://map.kakao.com/link/map/IBK%EA%B8%B0%EC%97%85%EC%9D%80%ED%96%89%EB%8C%80%EB%A6%BC%EB%8F%99%EC%A7%80%EC%A0%90(%EC%97%B0%EB%93%B1),37.4970461,126.8989915",
    "roadReview": "대림로 IBK기업은행대림동지점 연등 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측·동측 골목의 별도 횡단 표시 및 제어기379의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:20.823Z",
      "payloadSha256": "9c27fbf88d303d2c36905fdd81a0baead24191475fd4c47eba8f7ede52672cff",
      "quotaUsed": 309,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 16,
        "transmittedAt": 1797786257651
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005522",
        "latitude": 37.49707538,
        "longitude": 126.8989284,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1221",
    "name": "언북중학교",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%B8%EB%B6%81%EC%A4%91%ED%95%99%EA%B5%90,37.5200047,127.0345078",
    "roadReview": "언주로 언북중학교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 언주로146길 및 양측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.110Z",
      "payloadSha256": "878cfc3091908e626ae0fbdd6e713bd36e32ce6d9e05bd13cea9a87c28a8dddf",
      "quotaUsed": 6,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 7,
        "transmittedAt": 1797786236343
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031282",
        "latitude": 37.51996633,
        "longitude": 127.0345241,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "23220",
    "name": "강서구청사거리(연등)",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%84%9C%EA%B5%AC%EC%B2%AD%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5571181,126.8530132",
    "roadReview": "화곡로 강서구청사거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 화곡로63길·64길의 측면 횡단 표시와 남측 별도 교차로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.252Z",
      "payloadSha256": "f1129e6fd6280859b64c5f1ee2d38c056d701d0bbf556809c80a4ea0fc0e9102",
      "quotaUsed": 86,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 626,
        "transmittedAt": 1797786241902
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040237",
        "latitude": 37.5570564,
        "longitude": 126.852983,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "997",
    "name": "금천수요양병원",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.9,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EA%B8%88%EC%B2%9C%EC%88%98%EC%9A%94%EC%96%91%EB%B3%91%EC%9B%90,37.4803386,126.9065653",
    "roadReview": "남부순환로 금천수요양병원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남부순환로225길·228길의 측면 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.791Z",
      "payloadSha256": "8231c62577e36bca208d8f9231f61d0be69dbd693b55eba6a50c09b504efacfc",
      "quotaUsed": 110,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 341,
        "transmittedAt": 1797786241619
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004569",
        "latitude": 37.4803039,
        "longitude": 126.9065617,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2105",
    "name": "송원초교",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.1,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%86%A1%EC%9B%90%EC%B4%88%EA%B5%90,37.5531778,127.0702417",
    "roadReview": "동일로 송원초교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동일로43길 및 양측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.878Z",
      "payloadSha256": "c4c1f4e1ed405b0458d3bbe3732d19a4a9496da09501bc0db0d193abd61f7460",
      "quotaUsed": 119,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 189,
        "transmittedAt": 1797786243458
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000050582",
        "latitude": 37.55313166,
        "longitude": 127.0702408,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "30967",
    "name": "동구로초교(연등)2",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EA%B5%AC%EB%A1%9C%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1)2,37.494124,126.8897557",
    "roadReview": "구로중앙로 동구로초교 연등2 구간의 단일 사선 주 횡단 표시와 시설·제어기를 대조했다. 구로중앙로13길의 작은 측면 횡단 표시와 동측 건물 경내를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.442Z",
      "payloadSha256": "e4c0209bfe7f131cebed881b255a24bbc137c8727fe6c27d7bb1a160c34179b6",
      "quotaUsed": 140,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 136,
        "transmittedAt": 1797786243754
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005493",
        "latitude": 37.49407172,
        "longitude": 126.889756,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "1184",
    "name": "신계초교",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.8,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EA%B3%84%EC%B4%88%EA%B5%90,37.6299598,127.0540575",
    "roadReview": "초안산로 신계초교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남동측 두 접속 도로의 작은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.630Z",
      "payloadSha256": "1a70b60f087212342e91a6c5482136ddc0772632c90dc29952acb34697682b59",
      "quotaUsed": 150,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786245967
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016733",
        "latitude": 37.62998248,
        "longitude": 127.0540447,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2387",
    "name": "한유약국",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.1,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "se",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%9C%A0%EC%95%BD%EA%B5%AD,37.569303,127.0640392",
    "roadReview": "한천로 한유약국 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 한천로32길 및 동측 접속 골목의 작은 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:10.970Z",
      "payloadSha256": "6af6a6d1397fb8801c3e211db5bd53da1d6c39ca148baf790068bda6645d042e",
      "quotaUsed": 166,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 550,
        "transmittedAt": 1797786248318
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014285",
        "latitude": 37.56933621,
        "longitude": 127.0640947,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "740",
    "name": "숭실의원",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.9,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%AD%EC%8B%A4%EC%9D%98%EC%9B%90,37.4988149,126.9514139",
    "roadReview": "상도로 숭실의원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 상도로30길·31길·49길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.428Z",
      "payloadSha256": "eee8e0be5b87ab132cadce41b95dd760d50aee3cf566d2574587fdbe8fad16cb",
      "quotaUsed": 182,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 479,
        "transmittedAt": 1797786247864
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005605",
        "latitude": 37.49877961,
        "longitude": 126.9514142,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "20386",
    "name": "망원역(연등)",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%9D%EC%9B%90%EC%97%AD(%EC%97%B0%EB%93%B1),37.5568793,126.909397",
    "roadReview": "월드컵로 망원역 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 월드컵로13길·15길·16길의 측면 횡단 표시 및 제어기386의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.675Z",
      "payloadSha256": "43f49e5733dd0ac9ce360f1800d4700c851d618a3c3204f6382c0b348552e8f4",
      "quotaUsed": 195,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786249749
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002643",
        "latitude": 37.55682912,
        "longitude": 126.909382,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "23992",
    "name": "내방역(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.6,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%82%B4%EB%B0%A9%EC%97%AD(%EC%97%B0%EB%93%B1),37.4870873,126.9918134",
    "roadReview": "서초대로 내방역 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서초대로17길과 양측 접속 골목의 작은 횡단 표시 및 지하철 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:14.020Z",
      "payloadSha256": "a6514e80946983e5adfe1178367afb7a4379124113d3beff72df7c3d0432078c",
      "quotaUsed": 216,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 678,
        "transmittedAt": 1797786249907
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003325",
        "latitude": 37.4870565,
        "longitude": 126.9918025,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "825",
    "name": "다산빌딩",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%A4%EC%82%B0%EB%B9%8C%EB%94%A9,37.5501067,127.054637",
    "roadReview": "광나루로 다산빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 광나루로4길 및 남측 골목 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.401Z",
      "payloadSha256": "d30405c9d5d887d9cf4eb41bb4e5184bf70bfa500aa83d14a9e6b6d99e4ec6a3",
      "quotaUsed": 237,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 585,
        "transmittedAt": 1797786251357
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019750",
        "latitude": 37.55004684,
        "longitude": 127.0546292,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "452",
    "name": "석관2동삼성래미안",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.3,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9D%EA%B4%802%EB%8F%99%EC%82%BC%EC%84%B1%EB%9E%98%EB%AF%B8%EC%95%88,37.6091756,127.0538792",
    "roadReview": "화랑로 석관2동삼성래미안 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 아파트 진입로와 북측 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.692Z",
      "payloadSha256": "e941abe9633e23cef636446550bff55bc25790e97e35ddd6c915003f3df9c0f4",
      "quotaUsed": 249,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 33,
        "transmittedAt": 1797786253749
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000032351",
        "latitude": 37.60916047,
        "longitude": 127.0538963,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "20694",
    "name": "GS마트입구(연등)",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/GS%EB%A7%88%ED%8A%B8%EC%9E%85%EA%B5%AC(%EC%97%B0%EB%93%B1),37.4914736,127.1149928",
    "roadReview": "중대로 GS마트입구 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 시장 내부 통로와 남측 주유소 출입부, 동측 송파대로 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.842Z",
      "payloadSha256": "c38478895006f43c6d5efb5b3978e7f494bc73284f58efee73263cf1bbb384c9",
      "quotaUsed": 260,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 752,
        "transmittedAt": 1797786253283
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008683",
        "latitude": 37.49141,
        "longitude": 127.1150206,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "22805",
    "name": "양정고(연등)",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EC%A0%95%EA%B3%A0(%EC%97%B0%EB%93%B1),37.5334207,126.8876623",
    "roadReview": "안양천로 양정고 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 학교·운동장 출입부 및 동측 녹지 보행로, 제어기2805의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.482Z",
      "payloadSha256": "d638744515dc52cb2c16a47a51d59fe1ecfef09e4c8c639c8ac62c27f8dfaee8",
      "quotaUsed": 292,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 74,
        "transmittedAt": 1797786255530
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012185",
        "latitude": 37.5333755,
        "longitude": 126.8876476,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "378",
    "name": "MG새마을금고앞",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/MG%EC%83%88%EB%A7%88%EC%9D%84%EA%B8%88%EA%B3%A0%EC%95%9E,37.5015575,126.8970322",
    "roadReview": "대림로 MG새마을금고앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 대림로41길·44길의 작은 측면 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:20.833Z",
      "payloadSha256": "e7764f622fed1408ab1ddae8785e8f0207e92d27f083f16cd7bd84a9ac4f11e1",
      "quotaUsed": 310,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 300,
        "transmittedAt": 1797786258039
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005413",
        "latitude": 37.50149691,
        "longitude": 126.8970203,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2084",
    "name": "신한은행원효",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.1,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%ED%95%9C%EC%9D%80%ED%96%89%EC%9B%90%ED%9A%A8,37.5359665,126.962831",
    "roadReview": "원효로 신한은행원효 부근의 단일 사선 주 횡단 표시와 시설·제어기를 대조했다. 원효로58길·63길 및 북서측 좁은 골목의 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:22.463Z",
      "payloadSha256": "ddee9c4963c457ff23d65f61d9b20e6b9459facd22cfbad3ecd990a3f841188b",
      "quotaUsed": 335,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 740,
        "transmittedAt": 1797786259433
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011646",
        "latitude": 37.53592433,
        "longitude": 126.9628087,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "21188",
    "name": "녹번초교(연등)",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.9,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B9%EB%B2%88%EC%B4%88%EA%B5%90(%EC%97%B0%EB%93%B1),37.6047855,126.9242719",
    "roadReview": "서오릉로 녹번초교 연등 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남서측 좁은 골목과 북동측 단지 진입로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:23.680Z",
      "payloadSha256": "4948d72d59c7e020b6f303d3a595ef16a61c6987220e2223d302c1259290567c",
      "quotaUsed": 347,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 231,
        "transmittedAt": 1797786259462
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000023832",
        "latitude": 37.60475105,
        "longitude": 126.9242625,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2308",
    "name": "하나은행혜화",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%98%EB%82%98%EC%9D%80%ED%96%89%ED%98%9C%ED%99%94,37.5842161,127.0000566",
    "roadReview": "창경궁로 하나은행혜화 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 창경궁로33길 및 양측 건물 출입부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:25.094Z",
      "payloadSha256": "2b8069259404156b35e024432d9d9ec07c895225d5f46457a45c3d79475e2534",
      "quotaUsed": 371,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 759,
        "transmittedAt": 1797786261636
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039084",
        "latitude": 37.58416437,
        "longitude": 127.000059,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2666",
    "name": "상왕십리",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.9,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EC%99%95%EC%8B%AD%EB%A6%AC,37.5650416,127.0255935",
    "roadReview": "왕십리로 상왕십리 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 골목 및 남측 왕십리로33길 접속부의 작은 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.506Z",
      "payloadSha256": "71332165562500490597052dfca8bfeb5d95d6cd23d5cb4a66035c99fd88238c",
      "quotaUsed": 391,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 237,
        "transmittedAt": 1797786263630
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011829",
        "latitude": 37.56502485,
        "longitude": 127.0256193,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "913",
    "name": "수경빌딩",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.3,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EA%B2%BD%EB%B9%8C%EB%94%A9,37.5808558,127.0866626",
    "roadReview": "사가정로 수경빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 사가정로49길 및 남측 46길·50길의 작은 측면 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:27.738Z",
      "payloadSha256": "d2c2ab9a2fcbcc9970c5e6cdd0cc6dc91bc4b97af78c16f1d27d648ddb355d01",
      "quotaUsed": 404,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 513,
        "transmittedAt": 1797786263387
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016809",
        "latitude": 37.58079998,
        "longitude": 127.0867055,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "30036",
    "name": "국제기술학교(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EC%A0%9C%EA%B8%B0%EC%88%A0%ED%95%99%EA%B5%90(%EC%97%B0%EB%93%B1),37.5155704,127.0300222",
    "roadReview": "논현로 국제기술학교 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 논현로135길 및 북측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.121Z",
      "payloadSha256": "80ca6b327ed8dbfa90febfc5a5378c0087f597f8f04d61f0fb08cb57073b74e1",
      "quotaUsed": 7,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 473,
        "transmittedAt": 1797786235910
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046007",
        "latitude": 37.51554416,
        "longitude": 127.030015,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2761",
    "name": "서남환경공원",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EB%82%A8%ED%99%98%EA%B2%BD%EA%B3%B5%EC%9B%90,37.5732598,126.8225727",
    "roadReview": "양천로 서남환경공원 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 접속부 횡단 표시 및 공원 경내 보행 공간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.301Z",
      "payloadSha256": "f136f3dadca892df14f02d455ee52419fe0eb7b009b5cc6344157dded8723c36",
      "quotaUsed": 87,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 457,
        "transmittedAt": 1797786241766
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036906",
        "latitude": 37.57320613,
        "longitude": 126.8225631,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "196",
    "name": "세이브마트",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B8%EC%9D%B4%EB%B8%8C%EB%A7%88%ED%8A%B8,37.4739725,126.9176019",
    "roadReview": "난곡로 세이브마트 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북동측 상가 진입부 및 남서측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.801Z",
      "payloadSha256": "88268e3cb22467b5c08e7b6be2d3ca2439edc85dd3aaa4cc8093783d8b2b6696",
      "quotaUsed": 111,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 59,
        "transmittedAt": 1797786244283
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005158",
        "latitude": 37.47391913,
        "longitude": 126.9175909,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3320",
    "name": "성진어린이집",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EC%A7%84%EC%96%B4%EB%A6%B0%EC%9D%B4%EC%A7%91,37.5515611,127.0693405",
    "roadReview": "동일로 성진어린이집 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 송정12라길·동일로38길·40길의 접속부와 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.928Z",
      "payloadSha256": "938307ec483be3b753cc568c014d88ad0621d8ff56cfb942709fbadf352e477f",
      "quotaUsed": 120,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 182,
        "transmittedAt": 1797786244426
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040428",
        "latitude": 37.55154261,
        "longitude": 127.069333,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "7567",
    "name": "오류동우체국",
    "district": "구로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 1.3,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%A4%EB%A5%98%EB%8F%99%EC%9A%B0%EC%B2%B4%EA%B5%AD,37.4968106,126.8457168",
    "roadReview": "경인로 오류동우체국 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 경인로27길 및 남측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.556Z",
      "payloadSha256": "fb01ea2f2b29c4d5396d25f5832f65ce1547fc0d3827c6c0e323c8e3f4f3fcae",
      "quotaUsed": 142,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 264,
        "transmittedAt": 1797786245612
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005407",
        "latitude": 37.49680107,
        "longitude": 126.8457083,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "4067",
    "name": "을지중",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8.6,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%84%EC%A7%80%EC%A4%91,37.6502693,127.071205",
    "roadReview": "덕릉로 을지중 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북서측 단지 진입로 및 학교 경내의 별도 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.680Z",
      "payloadSha256": "723299563a343a67dfa74c1d727b080997b8b5babce5121c9a98567cd0542cce",
      "quotaUsed": 151,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 302,
        "transmittedAt": 1797786245561
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017172",
        "latitude": 37.65029452,
        "longitude": 127.0712977,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "23227",
    "name": "장안현대벤처빌(연등)1",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%95%88%ED%98%84%EB%8C%80%EB%B2%A4%EC%B2%98%EB%B9%8C(%EC%97%B0%EB%93%B1)1,37.5708776,127.070814",
    "roadReview": "장한로 장안현대벤처빌 연등1 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 장한로23길 및 동측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:10.978Z",
      "payloadSha256": "c0196c64c1ed841c81317e95e807a273547f1a0ccf286ca95de14bd32c0be9e9",
      "quotaUsed": 167,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 446,
        "transmittedAt": 1797786247838
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014350",
        "latitude": 37.57082799,
        "longitude": 127.0708355,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "21571",
    "name": "관악현대아파트(연등)",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%80%EC%95%85%ED%98%84%EB%8C%80%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.4924041,126.9565221",
    "roadReview": "상도로 관악현대아파트 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 상도로38길 접속부의 작은 횡단 표시와 동측 아파트 경내를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.479Z",
      "payloadSha256": "d27cf4a55c727327673cdf12363c4d7206d3451292ea610896960ceff6af8f6a",
      "quotaUsed": 183,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 728,
        "transmittedAt": 1797786248195
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018957",
        "latitude": 37.49234514,
        "longitude": 126.9565146,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3866",
    "name": "기업은행망원",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.7,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EA%B8%B0%EC%97%85%EC%9D%80%ED%96%89%EB%A7%9D%EC%9B%90,37.5594316,126.9070724",
    "roadReview": "월드컵로 기업은행망원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 월드컵로23길·28길과 서측 주차장 출입부, 망원역 연등 제어기의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.684Z",
      "payloadSha256": "cbb381c5f0d0db1e90fc48b750a9de981be86e187f28e0da5c40ea393cfd602f",
      "quotaUsed": 196,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786248344
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018851",
        "latitude": 37.55939141,
        "longitude": 126.9070562,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "20062",
    "name": "서울메트로뒤(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EB%A9%94%ED%8A%B8%EB%A1%9C%EB%92%A4(%EC%97%B0%EB%93%B1),37.4780399,126.9881719",
    "roadReview": "효령로 서울메트로뒤 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 효령로23길·24길 접속부의 작은 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:14.037Z",
      "payloadSha256": "c0b310a65314f39dd658395283651974842ba3f59ee1448e63e22a12c9824d7d",
      "quotaUsed": 217,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 112,
        "transmittedAt": 1797786250169
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039058",
        "latitude": 37.47798224,
        "longitude": 126.9881559,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2601",
    "name": "무학아파트입구",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.9,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%AC%B4%ED%95%99%EC%95%84%ED%8C%8C%ED%8A%B8%EC%9E%85%EA%B5%AC,37.5647643,127.0279118",
    "roadReview": "왕십리로 무학아파트입구 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 왕십리로33길과 남측 별도 접속부의 작은 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.410Z",
      "payloadSha256": "c750d1e4bc92b5e3482b31023343fb7f5c1613953a3e83da18d0fd1f60ad02b1",
      "quotaUsed": 238,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 411,
        "transmittedAt": 1797786251948
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015359",
        "latitude": 37.56472485,
        "longitude": 127.0279376,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1240",
    "name": "근화제약앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.1,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EA%B7%BC%ED%99%94%EC%A0%9C%EC%95%BD%EC%95%9E,37.4995128,127.1173909",
    "roadReview": "양재대로 근화제약앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 양재대로62길의 남동측 작은 횡단 표시 및 북서측 평행도로·녹지를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:17.967Z",
      "payloadSha256": "4c7a3b95ae33932fdc4907b3c54f90604aab71d97b139bc76f25eb4bf0808bf2",
      "quotaUsed": 262,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 925,
        "transmittedAt": 1797786253344
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000030679",
        "latitude": 37.49948745,
        "longitude": 127.1174062,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "21918",
    "name": "신화중학교(연등)",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%ED%99%94%EC%A4%91%ED%95%99%EA%B5%90(%EC%97%B0%EB%93%B1),37.5394545,126.829485",
    "roadReview": "화곡로 신화중학교 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 화곡로20길 및 북측 주차장 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.491Z",
      "payloadSha256": "856a31605f96178b8ff8de01f61d78d23c8d8a6cd0b315a81fe03aa60ca1274b",
      "quotaUsed": 293,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 64,
        "transmittedAt": 1797786255368
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039065",
        "latitude": 37.53940948,
        "longitude": 126.8294608,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "23938",
    "name": "대림성원아파트(연등)",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.2,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%A6%BC%EC%84%B1%EC%9B%90%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.502788,126.8964855",
    "roadReview": "대림로 대림성원아파트 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동서측 접속 골목 및 남측 대림로44길 쪽 별도 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:20.844Z",
      "payloadSha256": "221a684e697db99796bfc36eda153be16ea3bbe739875e8b6f7eb4b4f948f2e0",
      "quotaUsed": 311,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 377,
        "transmittedAt": 1797786257850
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005879",
        "latitude": 37.50280355,
        "longitude": 126.8964544,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2096",
    "name": "원효3가",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.9,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%90%ED%9A%A83%EA%B0%80,37.5342115,126.958772",
    "roadReview": "원효로 원효3가 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 원효로12길 및 남동측 삼각 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:22.474Z",
      "payloadSha256": "c06fd74ab3e5bd57d836f4d3cfa9b2091e724832f61ee29615bcc84524035ef3",
      "quotaUsed": 336,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 316,
        "transmittedAt": 1797786260073
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011618",
        "latitude": 37.53414992,
        "longitude": 126.9587669,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "3150",
    "name": "서울혁신파크정문",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%ED%98%81%EC%8B%A0%ED%8C%8C%ED%81%AC%EC%A0%95%EB%AC%B8,37.6071319,126.9329516",
    "roadReview": "통일로 서울혁신파크정문 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 경내 진입로와 서측 통일로61길 등 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:23.689Z",
      "payloadSha256": "d78e80309c71a62eb379ad6d80741b8926db67500c6398a4ba8f14751b2b6985",
      "quotaUsed": 348,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 681,
        "transmittedAt": 1797786259423
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000168",
        "latitude": 37.60708621,
        "longitude": 126.9329381,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "1828",
    "name": "하림각",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8.8,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%98%EB%A6%BC%EA%B0%81,37.5978194,126.9626128",
    "roadReview": "자하문로 하림각 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 자하문로43길 접속 도로 및 건물 진입부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:25.103Z",
      "payloadSha256": "30839966e5081b92971ce70178d6519ae7b1f09510bb48910ac2464ffcb3edb8",
      "quotaUsed": 372,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 166,
        "transmittedAt": 1797786262050
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001529",
        "latitude": 37.59783844,
        "longitude": 126.9625162,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2819",
    "name": "케리스빌딩앞",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.2,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%BC%80%EB%A6%AC%EC%8A%A4%EB%B9%8C%EB%94%A9%EC%95%9E,37.5637356,127.0049605",
    "roadReview": "퇴계로 케리스빌딩앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 퇴계로54길 및 남북측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.515Z",
      "payloadSha256": "ca0e03d1b966a17e3c4070f38e63fa6e933da9f9e590eb6c1dbb1faaab14d14c",
      "quotaUsed": 392,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 239,
        "transmittedAt": 1797786263431
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031513",
        "latitude": 37.56369883,
        "longitude": 127.0049688,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "4302",
    "name": "대아빌딩",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.9,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%95%84%EB%B9%8C%EB%94%A9,37.6142214,127.0767766",
    "roadReview": "동일로 대아빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동일로 접속 골목과 남측 별도 측면 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:27.748Z",
      "payloadSha256": "0b4de61eb465f01e62a090bfc6d56ed44ca3467aa2d7215d66ac81c2265d4c6e",
      "quotaUsed": 405,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 575,
        "transmittedAt": 1797786263540
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016554",
        "latitude": 37.61418716,
        "longitude": 127.0767871,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "449",
    "name": "영동시장앞",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%8F%99%EC%8B%9C%EC%9E%A5%EC%95%9E,37.5088505,127.0224267",
    "roadReview": "강남대로 영동시장앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 강남대로 골목과 동측 상가 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.131Z",
      "payloadSha256": "2c0a650c3cf194b519c01e090607a992cfad44c5675b0eeb42baaf75315358bc",
      "quotaUsed": 8,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 823,
        "transmittedAt": 1797786236452
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000045968",
        "latitude": 37.50880242,
        "longitude": 127.0224199,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "702",
    "name": "롯데중앙연구소(K-1)",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.8,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%A1%AF%EB%8D%B0%EC%A4%91%EC%95%99%EC%97%B0%EA%B5%AC%EC%86%8C(K-1),37.5706615,126.8285081",
    "roadReview": "마곡중앙로 롯데중앙연구소 K-1 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 문화공원 내부 보행로와 동측 건물 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.313Z",
      "payloadSha256": "f1cce41719495c3ab5fed4eb4b0081a2daa5da7cc987a75261400fb95a8cad32",
      "quotaUsed": 88,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 347,
        "transmittedAt": 1797786241564
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000045773",
        "latitude": 37.57059492,
        "longitude": 126.8284793,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3438",
    "name": "서울대치과의료센터앞",
    "district": "관악구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EB%8C%80%EC%B9%98%EA%B3%BC%EC%9D%98%EB%A3%8C%EC%84%BC%ED%84%B0%EC%95%9E,37.4697398,126.9520546",
    "roadReview": "서울대치과의료센터앞의 단일 주 도로 횡단 표시와 시설·제어기를 대조했다. 북측 녹지 내 평행 보행로와 동측 건물 경내를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:06.811Z",
      "payloadSha256": "9257211a2ba5ce6be5237bc6923d660ffc046812244a9876d0aaecf581ee8e1a",
      "quotaUsed": 112,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 172,
        "transmittedAt": 1797786244358
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000045998",
        "latitude": 37.46969807,
        "longitude": 126.9520347,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "155",
    "name": "송정동공영주차장",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.8,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%86%A1%EC%A0%95%EB%8F%99%EA%B3%B5%EC%98%81%EC%A3%BC%EC%B0%A8%EC%9E%A5,37.550157,127.0685383",
    "roadReview": "동일로 송정동공영주차장 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 송정12나길 및 동측 아차산로 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.053Z",
      "payloadSha256": "cfdde8d8f8cae92a258b5d4ae681db0b87445d340fd26b6b80843ffe2b6c3733",
      "quotaUsed": 121,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 151,
        "transmittedAt": 1797786244076
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041235",
        "latitude": 37.55013186,
        "longitude": 127.0685424,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "21181",
    "name": "불암지구대(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%B6%88%EC%95%94%EC%A7%80%EA%B5%AC%EB%8C%80(%EC%97%B0%EB%93%B1),37.6533966,127.0781724",
    "roadReview": "한글비석로 불암지구대 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 단지 출입로와 동측 공원 보행로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.691Z",
      "payloadSha256": "7cf5ac41168dec3e13d2b3a587810d777591f23393545221aea9db1295a6bcfb",
      "quotaUsed": 152,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1797786245835
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017342",
        "latitude": 37.653359,
        "longitude": 127.0781925,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "33227",
    "name": "장안현대벤처빌(연등)2",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.1,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%95%88%ED%98%84%EB%8C%80%EB%B2%A4%EC%B2%98%EB%B9%8C(%EC%97%B0%EB%93%B1)2,37.5697296,127.0700968",
    "roadReview": "장한로 장안현대벤처빌 연등2 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 장한로22길 등 양측 접속부의 작은 횡단 표시 및 제어기23227의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:10.988Z",
      "payloadSha256": "d7b2db8fdcf94437adade95622a4d44e0cd3c1524d69e8fc5921c8b4fc20a017",
      "quotaUsed": 168,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 466,
        "transmittedAt": 1797786247396
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014356",
        "latitude": 37.56968345,
        "longitude": 127.0700973,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1083",
    "name": "상도초교",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EB%8F%84%EC%B4%88%EA%B5%90,37.5031759,126.9362586",
    "roadReview": "상도로 상도초교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 상도로19길·25길 등 양측 접속 도로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.530Z",
      "payloadSha256": "c292ba5bec0c458afce8556b2652d47ec5b6bae9fd6827a092eb112d36ab2a17",
      "quotaUsed": 184,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 223,
        "transmittedAt": 1797786248241
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035443",
        "latitude": 37.5031308,
        "longitude": 126.936261,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "23631",
    "name": "성산2교(연등)",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EC%82%B02%EA%B5%90(%EC%97%B0%EB%93%B1),37.5639949,126.912949",
    "roadReview": "월드컵북로 성산2교 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 월드컵북로20길·22길 및 서측 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.694Z",
      "payloadSha256": "b867e4861aced2d8a5e29954a12a79501eaee10434f0f478e0fe088962626b05",
      "quotaUsed": 197,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 658,
        "transmittedAt": 1797786249577
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000968",
        "latitude": 37.5639487,
        "longitude": 126.9129399,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3983",
    "name": "서초문화예술정보학교",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%EB%AC%B8%ED%99%94%EC%98%88%EC%88%A0%EC%A0%95%EB%B3%B4%ED%95%99%EA%B5%90,37.4890544,127.0300092",
    "roadReview": "효령로 서초문화예술정보학교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 효령로77길 및 남부순환로347길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:14.047Z",
      "payloadSha256": "8bfff77c053362f01cddecf96978b59c57086bb3bd2f8ecf9cc3940d03b6a953",
      "quotaUsed": 218,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 4,
        "transmittedAt": 1797786249937
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007743",
        "latitude": 37.48901938,
        "longitude": 127.0300707,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "247",
    "name": "성동종합행정마을",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%8F%99%EC%A2%85%ED%95%A9%ED%96%89%EC%A0%95%EB%A7%88%EC%9D%84,37.5637657,127.0362062",
    "roadReview": "고산자로 성동종합행정마을 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 왕십리로24나길과 동측 교육지원청 경내 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.419Z",
      "payloadSha256": "674ff885abb0bf4ffff9b5d79fe4fce18cbc55bf98d4ed98b782840fba1211aa",
      "quotaUsed": 239,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 0,
        "transmittedAt": 1797786252193
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000045571",
        "latitude": 37.56371908,
        "longitude": 127.0362089,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "666",
    "name": "국민대",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.1,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EB%AF%BC%EB%8C%80,37.6107269,126.9944813",
    "roadReview": "정릉로 국민대학교앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 대학 진입로의 작은 횡단 표시와 남측 정릉로6길 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.710Z",
      "payloadSha256": "64c18f131bd55bdd439374c1645e55cf67ccc4b2d5e2f1f2fc08d774ab69f63f",
      "quotaUsed": 251,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 491,
        "transmittedAt": 1797786253413
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015180",
        "latitude": 37.61069864,
        "longitude": 126.9944819,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "301",
    "name": "창원빌딩",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.5,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%B0%BD%EC%9B%90%EB%B9%8C%EB%94%A9,37.494237,127.1448993",
    "roadReview": "거마로 창원빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 거마로5길 및 동측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:17.976Z",
      "payloadSha256": "4cf4b2e0cfaa9e782354fb3acde54980768f46f02e382993e640ba4aa80ad28f",
      "quotaUsed": 263,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 145,
        "transmittedAt": 1797786253406
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047251",
        "latitude": 37.49417841,
        "longitude": 127.1449042,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "21250",
    "name": "신월사거리(연등)",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.2,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%9B%94%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5371441,126.827493",
    "roadReview": "남부순환로 신월사거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 남부순환로33길 접속부와 양측 건물 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.501Z",
      "payloadSha256": "9ab1de867c569429e0d562ea99e8e76deaabff90705c1c3729bf2ffe33324275",
      "quotaUsed": 294,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 303,
        "transmittedAt": 1797786255842
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012231",
        "latitude": 37.5370876,
        "longitude": 126.8274534,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "23914",
    "name": "도림사거리(연등)1",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EB%A6%BC%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1)1,37.5087041,126.8999242",
    "roadReview": "도림로 도림사거리 연등1 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 도림로33길·37길의 작은 측면 횡단 표시 및 남동측 도림로11길 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:20.860Z",
      "payloadSha256": "e5c994d189cf826f48dc459154ca4dd22ba59da8841cbf0be0f7c99d0d6ae5da",
      "quotaUsed": 312,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 26,
        "transmittedAt": 1797786257699
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012396",
        "latitude": 37.50866452,
        "longitude": 126.8999624,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "22102",
    "name": "이태원(연등)",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%B4%ED%83%9C%EC%9B%90(%EC%97%B0%EB%93%B1),37.5343799,126.9920451",
    "roadReview": "이태원로 이태원 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 이태원로20길과 북측 상가 출입 통로 및 접속 골목을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:22.483Z",
      "payloadSha256": "ad8adbd9a854c39f11d76a083a68167ce2aeba8adfff72f973b8379a569279e1",
      "quotaUsed": 337,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 689,
        "transmittedAt": 1797786259473
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010734",
        "latitude": 37.53432247,
        "longitude": 126.9920393,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1188",
    "name": "녹번초교",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.7,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B9%EB%B2%88%EC%B4%88%EA%B5%90,37.603529,126.9254019",
    "roadReview": "서오릉로 녹번초교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 서오릉로 접속 골목의 작은 횡단 표시 및 연등 제어기21188의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:23.698Z",
      "payloadSha256": "1a9dae4f14a4dee4541e297fae4477cb7e75e0f9437350fa32eafe6443b9a34b",
      "quotaUsed": 349,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 229,
        "transmittedAt": 1797786259746
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000173",
        "latitude": 37.60346549,
        "longitude": 126.925438,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "1829",
    "name": "자하문터널북단",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%90%ED%95%98%EB%AC%B8%ED%84%B0%EB%84%90%EB%B6%81%EB%8B%A8,37.5951809,126.9636525",
    "roadReview": "자하문로 자하문터널북단 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 자하문로 접속 골목 및 서측 건물 출입부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:25.113Z",
      "payloadSha256": "21184a1538fd7580e79f42bce346b17d63d55a8149f80cdf34855e279d5825cc",
      "quotaUsed": 373,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 294,
        "transmittedAt": 1797786261734
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001537",
        "latitude": 37.59512339,
        "longitude": 126.9636544,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "62864",
    "name": "을지로4가(연등)5",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%84%EC%A7%80%EB%A1%9C4%EA%B0%80(%EC%97%B0%EB%93%B1)5,37.56652,126.99555",
    "roadReview": "을지로 을지로4가 연등5 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 을지로4가 골목과 북측 상가 접속부의 작은 횡단 표시를 구분하고 동서 주변 다른 횡단 위치로 확장하지 않았다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.526Z",
      "payloadSha256": "d82e825fc6435e2b468c23aec513fcf10d215eed03dac5910f17d21450206eaa",
      "quotaUsed": 393,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 547,
        "transmittedAt": 1797786261421
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002403",
        "latitude": 37.56647331,
        "longitude": 126.9955385,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "41165",
    "name": "먹골역(연등)3",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%EB%A8%B9%EA%B3%A8%EC%97%AD(%EC%97%B0%EB%93%B1)3,37.6132899,127.0779602",
    "roadReview": "중랑로 먹골역 연등3 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 중랑로4길 및 서측 동일로 연결부의 별도 횡단 표시를 구분했다. 기존 먹골 현장 확인 지점의 검증 상태를 이 위치에 자동 전이하지 않는다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:27.758Z",
      "payloadSha256": "c05061776cbca61059ba044a9b654442b8a1206f688657d54b86647c8986113b",
      "quotaUsed": 406,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1007,
        "transmittedAt": 1797786263155
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000029252",
        "latitude": 37.61333716,
        "longitude": 127.0779502,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "30045",
    "name": "학동(연등)2",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/85",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%99%EB%8F%99(%EC%97%B0%EB%93%B1)2,37.5227294,127.0375676",
    "roadReview": "도산대로 학동 연등2 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 도산대로19길 및 남측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.142Z",
      "payloadSha256": "9b7bb89398c3ca5f16f093e84920a6c560461f7bf58ae8293591cd1b0fb63f79",
      "quotaUsed": 9,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 118,
        "transmittedAt": 1797786236230
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008436",
        "latitude": 37.52266543,
        "longitude": 127.0375973,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "48",
    "name": "영동호텔",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%8F%99%ED%98%B8%ED%85%94,37.5175988,127.0231055",
    "roadReview": "도산대로 영동호텔 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 도산대로11길 및 북측 접속 도로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.191Z",
      "payloadSha256": "5c2cf60da07e81c8ed1508913511093e0c2a88099d35df48ec2eb00ca27642b6",
      "quotaUsed": 10,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 196,
        "transmittedAt": 1797786236219
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007569",
        "latitude": 37.51755345,
        "longitude": 127.0230913,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2635",
    "name": "대동전자",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%8F%99%EC%A0%84%EC%9E%90,37.5710011,126.8166886",
    "roadReview": "방화대로 대동전자 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 방화대로 접속 골목과 남측 관제센터 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.323Z",
      "payloadSha256": "3578bf04dc236100c653d2ef7c1bd52b0f548a4e29109cc44b32144c53df4b69",
      "quotaUsed": 89,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 778,
        "transmittedAt": 1797786242415
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011605",
        "latitude": 37.57095497,
        "longitude": 126.8166662,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "21672",
    "name": "어린이대공원역(연등)1",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%B4%EB%A6%B0%EC%9D%B4%EB%8C%80%EA%B3%B5%EC%9B%90%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.5476757,127.0726541",
    "roadReview": "광나루로 어린이대공원역 연등1 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 삼각 녹지·주차장 진입부와 남측 광나루로28길의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.103Z",
      "payloadSha256": "2403d0d229677a60143d5e2618dae4c208166d920c30f763db34234da01244bd",
      "quotaUsed": 122,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 640,
        "transmittedAt": 1797786243637
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000025240",
        "latitude": 37.5476241,
        "longitude": 127.0726588,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "23379",
    "name": "양지근린공원(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.1,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EC%A7%80%EA%B7%BC%EB%A6%B0%EA%B3%B5%EC%9B%90(%EC%97%B0%EB%93%B1),37.6491657,127.0766752",
    "roadReview": "한글비석로 양지근린공원 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 골목과 동측 단지 내부 통로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.701Z",
      "payloadSha256": "63404d70ccc704e4d24871c9b636f782e60d7ec98ca2879237ba65c128def232",
      "quotaUsed": 153,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 191,
        "transmittedAt": 1797786245765
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017613",
        "latitude": 37.64913755,
        "longitude": 127.0766785,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2377",
    "name": "장안동근린공원",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.1,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%95%88%EB%8F%99%EA%B7%BC%EB%A6%B0%EA%B3%B5%EC%9B%90,37.5774557,127.0721267",
    "roadReview": "장한로 장안동근린공원 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 장한로36길·38가길 접속부 및 공원 경내 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:10.997Z",
      "payloadSha256": "4f862bca1a43d4c60723bda6e052eaa8d38a9e2a329ab258357b5088c4e0210f",
      "quotaUsed": 169,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 563,
        "transmittedAt": 1797786247764
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013828",
        "latitude": 37.57741328,
        "longitude": 127.0721485,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "20681",
    "name": "동광교회(연등)",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.9,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EA%B4%91%EA%B5%90%ED%9A%8C(%EC%97%B0%EB%93%B1),37.5013894,126.9333457",
    "roadReview": "상도로 동광교회 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 상도로15길 및 남측 작은 접속 골목의 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.540Z",
      "payloadSha256": "0fc88edecd1bba285651d22333e46d5ff80fcd548e40be43fad438605c703329",
      "quotaUsed": 185,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 226,
        "transmittedAt": 1797786247953
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000043760",
        "latitude": 37.50131794,
        "longitude": 126.9333472,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "23863",
    "name": "망원2주민센터입구(연등)",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%A7%9D%EC%9B%902%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0%EC%9E%85%EA%B5%AC(%EC%97%B0%EB%93%B1),37.5621122,126.9046398",
    "roadReview": "월드컵로 망원2주민센터입구 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 월드컵로32길 등 양측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.703Z",
      "payloadSha256": "6562594a6507e18df4bc73c8df7e1daf6be1acd6a9849be2173bed8994994341",
      "quotaUsed": 198,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 847,
        "transmittedAt": 1797786250096
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018724",
        "latitude": 37.56207273,
        "longitude": 126.9046425,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3981",
    "name": "서초트라팰리스",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%ED%8A%B8%EB%9D%BC%ED%8C%B0%EB%A6%AC%EC%8A%A4,37.4872893,127.028835",
    "roadReview": "사임당로 서초트라팰리스 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 사임당로9길 접속부 및 동측 교육시설 경내를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:14.059Z",
      "payloadSha256": "718a8b1e85b4a6207c181ae8563b8fa66ebfc2888ca90b5a57eb2127d596b313",
      "quotaUsed": 219,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 89,
        "transmittedAt": 1797786249389
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000030650",
        "latitude": 37.48724621,
        "longitude": 127.0288208,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4810",
    "name": "행당초교앞",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.3,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%ED%96%89%EB%8B%B9%EC%B4%88%EA%B5%90%EC%95%9E,37.5564554,127.0341822",
    "roadReview": "고산자로 행당초교 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 행당로8길 접속부 및 양측 학교 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.470Z",
      "payloadSha256": "2ce8c0c8c8b91025cbad54ca11858607a7b523ce4b4d92253ee2c37cbf4ae12f",
      "quotaUsed": 240,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 180,
        "transmittedAt": 1797786251414
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047169",
        "latitude": 37.55643579,
        "longitude": 127.0341895,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "390",
    "name": "숭례초교",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%AD%EB%A1%80%EC%B4%88%EA%B5%90,37.5946418,127.0358947",
    "roadReview": "종암로 숭례초교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 종암로5길 등 양측 접속 도로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.720Z",
      "payloadSha256": "47ad0405615025673b8bf60b324eed46cdddb945d6f5bca2a8acbba8e5d0e5ee",
      "quotaUsed": 252,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 987,
        "transmittedAt": 1797786253872
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000018898",
        "latitude": 37.59459702,
        "longitude": 127.0359128,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2041",
    "name": "플라워스토리",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%ED%94%8C%EB%9D%BC%EC%9B%8C%EC%8A%A4%ED%86%A0%EB%A6%AC,37.5144374,127.1427856",
    "roadReview": "장지천 북측 플라워스토리 부근 도로의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 교량 구간과 수변 보행로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:17.994Z",
      "payloadSha256": "ded3dea97f8a4f85faf1543ce02782298f0a7c5ad5b4c2b39e80e5aaf685d5e8",
      "quotaUsed": 265,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786253604
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044373",
        "latitude": 37.51438713,
        "longitude": 127.1428003,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2252",
    "name": "남부주유소",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%82%A8%EB%B6%80%EC%A3%BC%EC%9C%A0%EC%86%8C,37.5195416,126.838351",
    "roadReview": "남부순환로 남부주유소 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남부순환로73길 접속부와 동측 주유소 진입부의 작은 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.552Z",
      "payloadSha256": "cfbb953290cf164941711922d84ec8682546a7886b647c80ef93ca715836242b",
      "quotaUsed": 295,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 467,
        "transmittedAt": 1797786256101
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000042089",
        "latitude": 37.51952506,
        "longitude": 126.8383188,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2945",
    "name": "성남고교입구",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "se",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%82%A8%EA%B3%A0%EA%B5%90%EC%9E%85%EA%B5%AC,37.5061202,126.9227381",
    "roadReview": "여의대방로 성남고교입구 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 여의대방로43길·대방동길의 작은 측면 횡단 표시와 지하철 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:20.871Z",
      "payloadSha256": "3f4e44816714caa3c7ff5eac962ee20a110e174af1b0859b5d2c2608562d3a08",
      "quotaUsed": 313,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 225,
        "transmittedAt": 1797786257422
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000005943",
        "latitude": 37.50618566,
        "longitude": 126.9227826,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2102",
    "name": "이태원",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%B4%ED%83%9C%EC%9B%90,37.5342669,126.9902856",
    "roadReview": "이태원로 이태원 제어기 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 상가 진입로와 남측 이태원로 골목 및 연등 제어기22102의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:22.492Z",
      "payloadSha256": "6879a4de339f35c006617f143a30a1c8682a7e5e3cdcefe7ec492accdca83038",
      "quotaUsed": 338,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 686,
        "transmittedAt": 1797786259774
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010733",
        "latitude": 37.5342084,
        "longitude": 126.9902786,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1649",
    "name": "대성주유소",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%84%B1%EC%A3%BC%EC%9C%A0%EC%86%8C,37.603858,126.9349109",
    "roadReview": "통일로 대성주유소 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 통일로53길 등 서측 접속 골목의 작은 횡단 표시와 동측 주유소 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:23.708Z",
      "payloadSha256": "8e73f12b45ebd71c22e88e83bb6de9f8254e644160816cfe6583015af280f8f6",
      "quotaUsed": 350,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 83,
        "transmittedAt": 1797786259408
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000172",
        "latitude": 37.60382108,
        "longitude": 126.9348964,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3410",
    "name": "건춘문",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EA%B1%B4%EC%B6%98%EB%AC%B8,37.5779493,126.9795658",
    "roadReview": "삼청로 건춘문 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 궁궐 경내 통로와 동측 종로1길 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:25.123Z",
      "payloadSha256": "e11538d0e35ee3b5bf4ae7e3707748f56d5e42a79ff72510e72552c8c5e7b54f",
      "quotaUsed": 374,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 237,
        "transmittedAt": 1797786261914
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040137",
        "latitude": 37.57789521,
        "longitude": 126.9795696,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2696",
    "name": "동대문밀리오레앞",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%8C%80%EB%AC%B8%EB%B0%80%EB%A6%AC%EC%98%A4%EB%A0%88%EC%95%9E,37.5681522,127.0092909",
    "roadReview": "장충단로 동대문밀리오레앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 DDP 경내 보행 공간과 서측 상가 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.535Z",
      "payloadSha256": "3d5b7e24d1d4140e9a7c3d346d298cfbb7729cf75deed1f16c23ac07d4c93e33",
      "quotaUsed": 394,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 423,
        "transmittedAt": 1797786263435
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040039",
        "latitude": 37.56811317,
        "longitude": 127.0092961,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "905",
    "name": "능산지하차도",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%8A%A5%EC%82%B0%EC%A7%80%ED%95%98%EC%B0%A8%EB%8F%84,37.6057778,127.1008713",
    "roadReview": "용마산로 능산지하차도 부근에서 남측 분리 진입 구간보다 북쪽의 연속한 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 분리 구간 전체로 횡단 범위를 확장하지 않았다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:27.767Z",
      "payloadSha256": "f8563d6fd4142b62ae210cf06972afde3d00d936f9a2548f3f6486e72773bb33",
      "quotaUsed": 407,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 934,
        "transmittedAt": 1797786263781
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016654",
        "latitude": 37.60575381,
        "longitude": 127.1009238,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "24042",
    "name": "대치4치안센터(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.1,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%B9%984%EC%B9%98%EC%95%88%EC%84%BC%ED%84%B0(%EC%97%B0%EB%93%B1),37.5020356,127.0553962",
    "roadReview": "역삼로 대치4치안센터 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 역삼로73길 등 북측 접속부와 남측 건물 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.201Z",
      "payloadSha256": "88c623e4c88a2040ae9fdf1ebc0139df0d0f84918b2582e7742a4df26a6c3322",
      "quotaUsed": 11,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 116,
        "transmittedAt": 1797786235889
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008216",
        "latitude": 37.50198074,
        "longitude": 127.0554029,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "24919",
    "name": "개화산역(연등)1",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%9C%ED%99%94%EC%82%B0%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.572544,126.8059148",
    "roadReview": "양천로 개화산역 연등1 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 양천로33길 및 남측 역 출입 통로·건물 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.374Z",
      "payloadSha256": "932a1014a3c9549a666736ffc787952567004ebf1127d78cf46f2be4e5de0ba4",
      "quotaUsed": 90,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 129,
        "transmittedAt": 1797786241759
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037730",
        "latitude": 37.57254553,
        "longitude": 126.8058918,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2777",
    "name": "능동119안전센터",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.1,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%8A%A5%EB%8F%99119%EC%95%88%EC%A0%84%EC%84%BC%ED%84%B0,37.5520519,127.0768076",
    "roadReview": "능동로 능동119안전센터 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 능동로23길·24길의 작은 측면 횡단 표시와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.113Z",
      "payloadSha256": "97b7323e5019a12b125feaaed57a6c032be4576bb55195d1f84fab7ca6d3f3af",
      "quotaUsed": 123,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 67,
        "transmittedAt": 1797786244039
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015590",
        "latitude": 37.55200605,
        "longitude": 127.0768141,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "24065",
    "name": "중계1공단(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.5,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EA%B3%841%EA%B3%B5%EB%8B%A8(%EC%97%B0%EB%93%B1),37.6466095,127.0701885",
    "roadReview": "중계1공단 연등 구간의 남북 주 도로를 가로지르는 단일 횡단 표시와 시설·제어기를 대조했다. 서측 단지 진입로의 작은 횡단 표시 및 동측 상가 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.711Z",
      "payloadSha256": "81363d876a4c786943d6c097325a1a649d378efbeb79949d9ff48cb74af545f3",
      "quotaUsed": 154,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 449,
        "transmittedAt": 1797786245922
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017241",
        "latitude": 37.64657789,
        "longitude": 127.070192,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1712",
    "name": "장안2동주민센터",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.9,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%95%882%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0,37.5787512,127.0701486",
    "roadReview": "사가정로 장안2동주민센터 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 사가정로 북측 29길 및 남측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:11.006Z",
      "payloadSha256": "1e6ed37a7256f70e22b030afb01aa82d248e94ce0d905d0205023623ac673142",
      "quotaUsed": 170,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 18,
        "transmittedAt": 1797786248193
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040424",
        "latitude": 37.57871758,
        "longitude": 127.0701625,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "23081",
    "name": "명수대현대아파트(연등)",
    "district": "동작구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.9,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%85%EC%88%98%EB%8C%80%ED%98%84%EB%8C%80%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.50623,126.9688168",
    "roadReview": "현충로 명수대현대아파트 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남북 아파트 내부 진입로와 양측 경내 보행 공간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.568Z",
      "payloadSha256": "3a836cb7d0cb982168b8976512d1d7ca2c15a6a217620c4d6af18fddd208a877",
      "quotaUsed": 188,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 126,
        "transmittedAt": 1797786248007
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041458",
        "latitude": 37.50617864,
        "longitude": 126.9688329,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "23697",
    "name": "신공덕삼성아파트(연등)",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EA%B3%B5%EB%8D%95%EC%82%BC%EC%84%B1%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.5425174,126.9542014",
    "roadReview": "백범로 신공덕삼성아파트 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북동측 단지 진입로와 남측 아파트 경내를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.712Z",
      "payloadSha256": "cad086dafe1d2a3a4e4b5ee976ded2cd18e6d19c71fe3306da560cc7db0467df",
      "quotaUsed": 199,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 373,
        "transmittedAt": 1797786249514
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000043405",
        "latitude": 37.54245442,
        "longitude": 126.9541987,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3975",
    "name": "서초중앙국민은행",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%B4%88%EC%A4%91%EC%95%99%EA%B5%AD%EB%AF%BC%EC%9D%80%ED%96%89,37.4867222,127.015233",
    "roadReview": "서초중앙로 서초중앙국민은행 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 반포대로14길 및 동측 서초중앙로8길 등 접속부와 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:14.071Z",
      "payloadSha256": "cb542e6b9c55e5817bfde651345d70571fb8ccdb8a452854950e12b5186d94b2",
      "quotaUsed": 220,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 128,
        "transmittedAt": 1797786249976
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006930",
        "latitude": 37.48665997,
        "longitude": 127.0152405,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3396",
    "name": "외환은행성동",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.3,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%99%B8%ED%99%98%EC%9D%80%ED%96%89%EC%84%B1%EB%8F%99,37.5622516,127.0339457",
    "roadReview": "왕십리로 외환은행성동 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 왕십리로21길·22길의 작은 측면 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.575Z",
      "payloadSha256": "726890f956ddd096625c8a8445971ad1400b3ba4802a81ff6d81eb5bf0e0e718",
      "quotaUsed": 241,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 413,
        "transmittedAt": 1797786251692
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011475",
        "latitude": 37.56224769,
        "longitude": 127.0338966,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "391",
    "name": "성북중앙병원",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%B6%81%EC%A4%91%EC%95%99%EB%B3%91%EC%9B%90,37.59663,127.0353922",
    "roadReview": "종암로 성북중앙병원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 종암로13길·14길 등 양측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.770Z",
      "payloadSha256": "c59bd665b8754df11c2bd5b3daffd8a367df5339a9a7ab03c869ae913b54647b",
      "quotaUsed": 253,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 398,
        "transmittedAt": 1797786253643
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003097",
        "latitude": 37.59658779,
        "longitude": 127.0354017,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "20068",
    "name": "백제고분(연등)",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.9,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%B1%EC%A0%9C%EA%B3%A0%EB%B6%84(%EC%97%B0%EB%93%B1),37.5084921,127.1154762",
    "roadReview": "오금로 백제고분 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 오금로22길 등 남북 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:18.005Z",
      "payloadSha256": "0b65e79412f1c3cfe10f0a25e2716484a8225ce291a589635f4f2172d9875216",
      "quotaUsed": 266,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 187,
        "transmittedAt": 1797786253994
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047245",
        "latitude": 37.508424,
        "longitude": 127.1155013,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "632",
    "name": "서부여성발전센터",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.3,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EB%B6%80%EC%97%AC%EC%84%B1%EB%B0%9C%EC%A0%84%EC%84%BC%ED%84%B0,37.5338704,126.8297003",
    "roadReview": "남부순환로 서부여성발전센터 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 남부순환로54길과 북동측 작은 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.563Z",
      "payloadSha256": "085491c44c80b25332d8b9f28cfc692f5076195fa5b4385025136f87cada6546",
      "quotaUsed": 296,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 813,
        "transmittedAt": 1797786256132
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040288",
        "latitude": 37.53380568,
        "longitude": 126.8296837,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "23307",
    "name": "성락주유소앞(연등)",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B1%EB%9D%BD%EC%A3%BC%EC%9C%A0%EC%86%8C%EC%95%9E(%EC%97%B0%EB%93%B1),37.5052551,126.9023291",
    "roadReview": "도림로 성락주유소앞 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 도림로98길·100길과 서측 건물 진입로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:20.926Z",
      "payloadSha256": "bb950e2ad0ed459b90fba54b5d164e2c59bd04553079326ff309c3412d7b9dd9",
      "quotaUsed": 314,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786257409
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040882",
        "latitude": 37.505217,
        "longitude": 126.9023697,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2944",
    "name": "삼일교회",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%9D%BC%EA%B5%90%ED%9A%8C,37.5462573,126.9703857",
    "roadReview": "청파로 삼일교회 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 청파로53길·55길 접속부와 동측 경내 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:22.501Z",
      "payloadSha256": "0fcd3aadf37dfef89be38fbdeec029abf0479c07d9c41e6a3740317e06f04128",
      "quotaUsed": 339,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 729,
        "transmittedAt": 1797786259979
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012983",
        "latitude": 37.54619767,
        "longitude": 126.9703874,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "746",
    "name": "북한산래미안",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8.4,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%B6%81%ED%95%9C%EC%82%B0%EB%9E%98%EB%AF%B8%EC%95%88,37.6105698,126.9391727",
    "roadReview": "진흥로 북한산래미안 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 진흥로17길과 북측 단지 진입로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:23.717Z",
      "payloadSha256": "f5bf04b704901414ca8f176eb6f1ec6e5c42ace7e4d5dba62ceb32c4d267e967",
      "quotaUsed": 351,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 50,
        "transmittedAt": 1797786259262
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000712",
        "latitude": 37.61053355,
        "longitude": 126.9392559,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "21855",
    "name": "팔판동(연등)",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%ED%8C%94%ED%8C%90%EB%8F%99(%EC%97%B0%EB%93%B1),37.5799968,126.9799195",
    "roadReview": "삼청로 팔판동 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북촌로5길의 동측 횡단 표시와 서측 궁궐 경내를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:25.132Z",
      "payloadSha256": "60f566f76e2e4e3a7493c3cca6f28df45a854254df40c045aafcbec5a71c0664",
      "quotaUsed": 375,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 177,
        "transmittedAt": 1797786261715
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001903",
        "latitude": 37.57996213,
        "longitude": 126.9799142,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2858",
    "name": "장충고개",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.7,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%B6%A9%EA%B3%A0%EA%B0%9C,37.5580351,127.0082059",
    "roadReview": "동호로 장충고개 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동호로17길 및 북동측 골목의 작은 횡단 표시와 서측 주차장 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.544Z",
      "payloadSha256": "cbc4edf3094e5694eb2691763a86d8ef07e8b02412b723c8a9484c4dbd652240",
      "quotaUsed": 395,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 349,
        "transmittedAt": 1797786263635
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015192",
        "latitude": 37.55807272,
        "longitude": 127.0081063,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "21400",
    "name": "중화역1번출구",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.8,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%ED%99%94%EC%97%AD1%EB%B2%88%EC%B6%9C%EA%B5%AC,37.6036056,127.0790987",
    "roadReview": "동일로 중화역1번출구 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동일로139길 접속부의 작은 횡단 표시와 남측 지하철 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:27.776Z",
      "payloadSha256": "9cbb5fd76386a56eff6d6afe020efe2e4055b36c71ad3c755a0c4e18bccfcfbd",
      "quotaUsed": 408,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 77,
        "transmittedAt": 1797786263852
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000016027",
        "latitude": 37.60356328,
        "longitude": 127.0791107,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3046",
    "name": "대치신해청아파트",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%B9%98%EC%8B%A0%ED%95%B4%EC%B2%AD%EC%95%84%ED%8C%8C%ED%8A%B8,37.501387,127.0595723",
    "roadReview": "삼성로 대치신해청아파트 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 삼성로67길·68길 등 양측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.252Z",
      "payloadSha256": "49c25ff0b92ee4c5695adeaa530e79fa67eefb874be829a97ab42bf08406400d",
      "quotaUsed": 12,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786236426
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008766",
        "latitude": 37.50140663,
        "longitude": 127.0595432,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2450",
    "name": "양동중",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8.9,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EB%8F%99%EC%A4%91,37.5478041,126.8705771",
    "roadReview": "공항대로 양동중 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 공항대로69길과 남측 접속 골목의 작은 횡단 표시 및 지하철 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.434Z",
      "payloadSha256": "12a2b4f7d274cd295549de5bfb080ddd63e99c9d4ca3dee9249009ec616097b9",
      "quotaUsed": 92,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 141,
        "transmittedAt": 1797786241998
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003224",
        "latitude": 37.54772444,
        "longitude": 126.8705828,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "791",
    "name": "일마트앞",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%BC%EB%A7%88%ED%8A%B8%EC%95%9E,37.5539753,127.0777509",
    "roadReview": "능동로 일마트앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 능동로27길·29길·30길의 접속부 및 작은 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.123Z",
      "payloadSha256": "905d81cb3b6ec36186d0e3a4ec41166bf1ce3f138765a72c96f92b0f1c59b0ba",
      "quotaUsed": 124,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 120,
        "transmittedAt": 1797786244303
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019641",
        "latitude": 37.55393392,
        "longitude": 127.0777622,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4066",
    "name": "중계목련3단지",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.5,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%A4%91%EA%B3%84%EB%AA%A9%EB%A0%A83%EB%8B%A8%EC%A7%80,37.6476867,127.0678843",
    "roadReview": "덕릉로 중계목련3단지 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남동측 단지 진입로와 북서측 교육시설 경내를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:09.721Z",
      "payloadSha256": "9c6a34e5315fa8800359778d7352b17518ca28816aa768c2f0967ee96a02c769",
      "quotaUsed": 155,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 285,
        "transmittedAt": 1797786246089
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000017619",
        "latitude": 37.64764999,
        "longitude": 127.0679067,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "2342",
    "name": "서울성심병원",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EC%84%B1%EC%8B%AC%EB%B3%91%EC%9B%90,37.5838737,127.0498975",
    "roadReview": "왕산로 서울성심병원 앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 왕산로53길 접속부와 동측 평행 철도 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:11.057Z",
      "payloadSha256": "653c12c200e54cd20e232699d4e96caf4d2dc7a691b1b69b4f434682d8e2d79e",
      "quotaUsed": 171,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797786248099
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014520",
        "latitude": 37.58382356,
        "longitude": 127.0499088,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "3697",
    "name": "신공덕삼성아파트",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.5,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EA%B3%B5%EB%8D%95%EC%82%BC%EC%84%B1%EC%95%84%ED%8C%8C%ED%8A%B8,37.5418254,126.9557242",
    "roadReview": "백범로 신공덕삼성아파트 제어기 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 백범로23길의 작은 횡단 표시 및 연등 제어기23697의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:12.721Z",
      "payloadSha256": "2a28724903ec22f0e75371d13ba3f51b9413764ab0e4611d415ba9ffa6dca3ca",
      "quotaUsed": 200,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 369,
        "transmittedAt": 1797786249915
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001451",
        "latitude": 37.54177108,
        "longitude": 126.9556969,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "4142",
    "name": "CU교대점앞",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/CU%EA%B5%90%EB%8C%80%EC%A0%90%EC%95%9E,37.494935,127.0177226",
    "roadReview": "서초대로 CU교대점앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서초대로 및 법원로24길 쪽 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:15.198Z",
      "payloadSha256": "5139278570c709f51623e2aad3f14bfbc1d75ae91fed3cc956c440bd45042437",
      "quotaUsed": 221,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 653,
        "transmittedAt": 1797786252288
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007388",
        "latitude": 37.4949056,
        "longitude": 127.0178228,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "22571",
    "name": "상왕십리역(연등)1",
    "district": "성동구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.7,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%83%81%EC%99%95%EC%8B%AD%EB%A6%AC%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.5654427,127.0300867",
    "roadReview": "무학로 상왕십리역 연등1 부근에서 중심·시설 라벨을 숨겼다가 다시 표시해 주 도로의 북측 횡단 표시를 대조했다. 무학로6길과 서측 단지 진입부의 별도 횡단 표시를 구분하고 주변 교차로 전체로 확장하지 않았다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.584Z",
      "payloadSha256": "c82577d2d421ca1b0cdcea46057460b4cd27b452cb494cabaa57679c00009dd3",
      "quotaUsed": 242,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 217,
        "transmittedAt": 1797786254094
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046658",
        "latitude": 37.56550833,
        "longitude": 127.030113,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "20392",
    "name": "종암2치안센터(연등)",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%85%EC%95%942%EC%B9%98%EC%95%88%EC%84%BC%ED%84%B0(%EC%97%B0%EB%93%B1),37.599055,127.0344679",
    "roadReview": "종암로 종암2치안센터 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 종암로21가길 및 양측 접속 도로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:16.780Z",
      "payloadSha256": "1026cec373a978f291bfacca8395645e7c52d7b9f86470e6ba9042050d21041d",
      "quotaUsed": 254,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1034,
        "transmittedAt": 1797786253647
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015230",
        "latitude": 37.59900789,
        "longitude": 127.0344638,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2703",
    "name": "백제고분공영주차장입구",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%B1%EC%A0%9C%EA%B3%A0%EB%B6%84%EA%B3%B5%EC%98%81%EC%A3%BC%EC%B0%A8%EC%9E%A5%EC%9E%85%EA%B5%AC,37.5070998,127.1183476",
    "roadReview": "오금로 백제고분공영주차장입구 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 오금로27길 및 북측 주차장 진입부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:18.015Z",
      "payloadSha256": "420dbbf646d705ce8e2b3f340a231a86e81d48b787acff6e256d6fcef71c8139",
      "quotaUsed": 267,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 151,
        "transmittedAt": 1797786253926
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041753",
        "latitude": 37.507047,
        "longitude": 127.1183711,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1258",
    "name": "신월1지구대입구",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.1,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%9B%941%EC%A7%80%EA%B5%AC%EB%8C%80%EC%9E%85%EA%B5%AC,37.5318001,126.8311065",
    "roadReview": "남부순환로 신월1지구대입구 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남부순환로58길·59길의 작은 측면 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:19.572Z",
      "payloadSha256": "994a28aec90d0da8a51175c76cedce6eb0211675fd005a742a14c300daf8b915",
      "quotaUsed": 297,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 154,
        "transmittedAt": 1797786255358
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036580",
        "latitude": 37.53180024,
        "longitude": 126.8310258,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3893",
    "name": "디지털프라자영등포점",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.8,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%94%94%EC%A7%80%ED%84%B8%ED%94%84%EB%9D%BC%EC%9E%90%EC%98%81%EB%93%B1%ED%8F%AC%EC%A0%90,37.5069839,126.9110237",
    "roadReview": "신길로 디지털프라자영등포점 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 신길로39길·40길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:21.028Z",
      "payloadSha256": "1e29e45044af0bb770cfb4047344146c0c64048dd2fdb1b25f1743db0c80fdc3",
      "quotaUsed": 316,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 270,
        "transmittedAt": 1797786257880
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006001",
        "latitude": 37.50701389,
        "longitude": 126.9110036,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3343",
    "name": "철우아파트",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%A0%EC%9A%B0%EC%95%84%ED%8C%8C%ED%8A%B8,37.523658,126.9696544",
    "roadReview": "서빙고로 철우아파트 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 좁은 접속 골목과 북측 단지 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:22.510Z",
      "payloadSha256": "cfaf8d7344a69b7288a13799d7ae0d2bdde9df480486cb662636a21523479928",
      "quotaUsed": 340,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 352,
        "transmittedAt": 1797786260013
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003526",
        "latitude": 37.52358636,
        "longitude": 126.9697015,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "21198",
    "name": "한국환경산업기술원(연등)",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EA%B5%AD%ED%99%98%EA%B2%BD%EC%82%B0%EC%97%85%EA%B8%B0%EC%88%A0%EC%9B%90(%EC%97%B0%EB%93%B1),37.6096744,126.9354203",
    "roadReview": "한국환경산업기술원 연등 구간에서 남북 경내를 잇는 단일 주 도로 횡단 표시와 시설·제어기를 대조했다. 건물 내부 통로와 주변 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:23.727Z",
      "payloadSha256": "b177e0090f1db4e8737b62dbbaea8ca44c547638bc8811d779c921f20ed9a9b2",
      "quotaUsed": 352,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 298,
        "transmittedAt": 1797786259642
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000720",
        "latitude": 37.60963872,
        "longitude": 126.935406,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "21865",
    "name": "동묘앞역(연등)1",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EB%AC%98%EC%95%9E%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.5734609,127.0173311",
    "roadReview": "종로 동묘앞역 연등1 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 종로57길 접속부, 남측 상가 진입부의 작은 횡단 표시와 지하철 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:25.142Z",
      "payloadSha256": "32da51b51070558fbcb0e4246a06cd4b3226bb9dbbbb10d6db10e8b33681c95d",
      "quotaUsed": 376,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 743,
        "transmittedAt": 1797786261624
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000043232",
        "latitude": 37.57341393,
        "longitude": 127.0173277,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2912",
    "name": "명동역앞",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%85%EB%8F%99%EC%97%AD%EC%95%9E,37.5609377,126.9861581",
    "roadReview": "퇴계로 명동역앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 명동10길·퇴계로22길 등 양측 접속부의 작은 횡단 표시와 지하철 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:26.554Z",
      "payloadSha256": "0d8cd5ceb5565d6425010bea990bbd4357a767ad2e44079d80993cb9182e26d5",
      "quotaUsed": 396,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 379,
        "transmittedAt": 1797786263657
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041631",
        "latitude": 37.5608788,
        "longitude": 126.9861678,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1268",
    "name": "국민은행중화동지점",
    "district": "중랑구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EB%AF%BC%EC%9D%80%ED%96%89%EC%A4%91%ED%99%94%EB%8F%99%EC%A7%80%EC%A0%90,37.598177,127.0801726",
    "roadReview": "동일로 국민은행중화동지점 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동일로124길 및 양측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:27.786Z",
      "payloadSha256": "d8e75a11dfb69b92f6232e910be5f49c33f7d89f09038af316a34f421eaf7e37",
      "quotaUsed": 409,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 265,
        "transmittedAt": 1797786264064
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000036662",
        "latitude": 37.59813071,
        "longitude": 127.080146,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "22966",
    "name": "휘문고교(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%ED%9C%98%EB%AC%B8%EA%B3%A0%EA%B5%90(%EC%97%B0%EB%93%B1),37.5048324,127.0638745",
    "roadReview": "역삼로 휘문고교 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 역삼로 북측·남측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:03:59.262Z",
      "payloadSha256": "885be86faa64dcae213fb343d97fb8b0721603be2bc0be884aa88f9d97e88f7a",
      "quotaUsed": 13,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 744,
        "transmittedAt": 1797786235915
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046889",
        "latitude": 37.50475223,
        "longitude": 127.0638873,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4808",
    "name": "강서예가아파트",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.3,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%84%9C%EC%98%88%EA%B0%80%EC%95%84%ED%8C%8C%ED%8A%B8,37.5550916,126.8657313",
    "roadReview": "양천로 강서예가아파트 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 양천로63길·66길 및 동측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:05.452Z",
      "payloadSha256": "2929360ea3eacb188f89493f74217be63de09aef2a98b7c0fc0ff96ccf0b8020",
      "quotaUsed": 94,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 635,
        "transmittedAt": 1797786242304
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013275",
        "latitude": 37.55512865,
        "longitude": 126.8656363,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "21691",
    "name": "잠실대교북단사거리(연등)",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A4%EB%8C%80%EA%B5%90%EB%B6%81%EB%8B%A8%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5312189,127.0863703",
    "roadReview": "자양로 잠실대교북단사거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 자양로3길·4길 등 양측 접속부의 작은 횡단 표시와 교량 방향 별도 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:08.132Z",
      "payloadSha256": "9e23bde4aedfc5550f1a00628918bcdd1c5d7bbfff19e03659812531df16764e",
      "quotaUsed": 125,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 284,
        "transmittedAt": 1797786243771
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040209",
        "latitude": 37.53116503,
        "longitude": 127.0863527,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2376",
    "name": "제기한신아파트",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%9C%EA%B8%B0%ED%95%9C%EC%8B%A0%EC%95%84%ED%8C%8C%ED%8A%B8,37.5876759,127.0376797",
    "roadReview": "고산자로 제기한신아파트 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 고산자로56길 및 서측 접속부의 작은 횡단 표시와 내부순환로의 별도 높이 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:11.069Z",
      "payloadSha256": "6226b4b79849df52d826b3c21c5f1b3d07454bddf70fc6abbeb79dd0ee0e0e80",
      "quotaUsed": 172,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 243,
        "transmittedAt": 1797786247390
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014683",
        "latitude": 37.58761709,
        "longitude": 127.0376736,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3675",
    "name": "신수동성원아파트",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/87",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%88%98%EB%8F%99%EC%84%B1%EC%9B%90%EC%95%84%ED%8C%8C%ED%8A%B8,37.5473198,126.9370485",
    "roadReview": "독막로 신수동성원아파트 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 독막로28길·29길의 작은 측면 횡단 표시 및 단지 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-20T17:04:13.831Z",
      "payloadSha256": "c89d940a8d658414da1aa0319e776ad8eab6a06f1760bf85465d88170992a693",
      "quotaUsed": 201,
      "quotaDay": "2026-12-21",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 690,
        "transmittedAt": 1797786249665
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001325",
        "latitude": 37.54728652,
        "longitude": 126.9369478,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "20077",
    "name": "롯데백화점도곡(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.1,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%A1%AF%EB%8D%B0%EB%B0%B1%ED%99%94%EC%A0%90%EB%8F%84%EA%B3%A1(%EC%97%B0%EB%93%B1),37.4973799,127.0562029",
    "roadReview": "도곡로 롯데백화점도곡 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 선릉로62길·도곡로21길 및 남측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.574Z",
      "payloadSha256": "ced4fe4d28832093c95f353f401d254bdc52b83493dc6b69683c2826dfba1e5f",
      "quotaUsed": 1,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 529,
        "transmittedAt": 1797958905447
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007775",
        "latitude": 37.49732541,
        "longitude": 127.0562146,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3372",
    "name": "염창새마을금고",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.1,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%BC%EC%B0%BD%EC%83%88%EB%A7%88%EC%9D%84%EA%B8%88%EA%B3%A0,37.5502442,126.873088",
    "roadReview": "양천로 염창새마을금고 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 양천로73가길 등 양측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.626Z",
      "payloadSha256": "e3a50686b6cd56bc8ce4fe88fd5c8c2489bab4b9f597e1de17e6df11c6200b4b",
      "quotaUsed": 2,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 40,
        "transmittedAt": 1797958905331
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012603",
        "latitude": 37.5501952,
        "longitude": 126.8730572,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "20922",
    "name": "동곡삼거리(연등)",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EA%B3%A1%EC%82%BC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5620897,127.0752687",
    "roadReview": "동일로 동곡삼거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동일로66길 등 동측 접속 골목과 서측 동부간선도로의 별도 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.676Z",
      "payloadSha256": "9d4ab020dde8661270dbc3a8b44d7391b0cae32a05f6a82a1a6265a67c1ebb6b",
      "quotaUsed": 3,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 696,
        "transmittedAt": 1797958905256
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014278",
        "latitude": 37.5620385,
        "longitude": 127.0752707,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "21074",
    "name": "노원자동차검사소(연등)",
    "district": "노원구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.1,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%85%B8%EC%9B%90%EC%9E%90%EB%8F%99%EC%B0%A8%EA%B2%80%EC%82%AC%EC%86%8C(%EC%97%B0%EB%93%B1),37.6380718,127.0738153",
    "roadReview": "한글비석로 노원자동차검사소 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 별도 교차로 횡단 표시와 남측 학교 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.728Z",
      "payloadSha256": "64051f8ea09c356aaac9a6b54e59717508606038b3392a5ce7a08efecbea30b6",
      "quotaUsed": 4,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797958905123
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000042067",
        "latitude": 37.63803477,
        "longitude": 127.0738183,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2001",
    "name": "청량리전화국",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.8,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EB%9F%89%EB%A6%AC%EC%A0%84%ED%99%94%EA%B5%AD,37.5847835,127.0437384",
    "roadReview": "홍릉로 청량리전화국 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 홍릉로 주변 접속 골목의 작은 횡단 표시 및 북측 별도 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.738Z",
      "payloadSha256": "3b2a9374da69a5c0c4a619242765530cbb838eb51e232f32728737e6d29ad16a",
      "quotaUsed": 5,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 58,
        "transmittedAt": 1797958905910
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014194",
        "latitude": 37.5846961,
        "longitude": 127.0437559,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "280",
    "name": "임오빌딩",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.7,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%84%EC%98%A4%EB%B9%8C%EB%94%A9,37.5585791,126.9178557",
    "roadReview": "월드컵로 임오빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 월드컵북로9길·8길 접속부와 남서측 접속 골목을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.788Z",
      "payloadSha256": "b4de018946e4f7f5ccdd309dbe3f6800fa5a5868558273ac84dee67145c7c7ad",
      "quotaUsed": 6,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 317,
        "transmittedAt": 1797958905663
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001022",
        "latitude": 37.55860531,
        "longitude": 126.9177753,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1207",
    "name": "서이지구대",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.7,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9D%B4%EC%A7%80%EA%B5%AC%EB%8C%80,37.4925273,127.0282361",
    "roadReview": "사임당로 서이지구대 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 접속 골목과 북측 단지 진입부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.838Z",
      "payloadSha256": "98637ae7a7e3aff34b726ad1500bd7b3d2e6c8bf4c8e6e74bc0ec5a1d7a9f0fd",
      "quotaUsed": 7,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 82,
        "transmittedAt": 1797958905201
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007769",
        "latitude": 37.49244924,
        "longitude": 127.0281859,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "400",
    "name": "동일하이빌",
    "district": "성북구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8.7,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%99%EC%9D%BC%ED%95%98%EC%9D%B4%EB%B9%8C,37.6050094,127.0316539",
    "roadReview": "종암로 동일하이빌 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 종암로34길 등 동측 골목과 서측 단지 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.887Z",
      "payloadSha256": "fc9adbebdb8d5fd547ce902b222d55ebed94d67508885ec461600d408493e4ab",
      "quotaUsed": 8,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 54,
        "transmittedAt": 1797958904994
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014893",
        "latitude": 37.60493168,
        "longitude": 127.031641,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "23300",
    "name": "방이삼거리(연등)",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%EC%9D%B4%EC%82%BC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5113243,127.1097741",
    "roadReview": "오금로 방이삼거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남서측 오금로16길 등 접속 골목과 북측 별도 교차로 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.938Z",
      "payloadSha256": "b2c487fdb47ea78544c3f2bbc7f2c1bc4bc8799bc73749b5842f052d6aa0929a",
      "quotaUsed": 9,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 5,
        "transmittedAt": 1797958904977
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038474",
        "latitude": 37.51127812,
        "longitude": 127.1097903,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3114",
    "name": "오솔공원",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.1,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%A4%EC%86%94%EA%B3%B5%EC%9B%90,37.5224925,126.8367973",
    "roadReview": "남부순환로 오솔공원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남부순환로67길·69길 및 남측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:48.989Z",
      "payloadSha256": "87a1e034bde2567c0c8c122fa6f47f812b8e60e2a0f30cf2f226249ef5c83085",
      "quotaUsed": 10,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 533,
        "transmittedAt": 1797958905855
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000033593",
        "latitude": 37.52243795,
        "longitude": 126.8367879,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3911",
    "name": "홈플러스신풍",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%88%ED%94%8C%EB%9F%AC%EC%8A%A4%EC%8B%A0%ED%92%8D,37.505877,126.9092118",
    "roadReview": "가마산로 홈플러스신풍 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 가마산로 접속 골목과 남측 신길로33길 쪽 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.039Z",
      "payloadSha256": "3931d8b008958dca96642fcb7a6c08acc1322d1e029fc5d5d79f81b9b3cec6ed",
      "quotaUsed": 11,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797958905893
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000030488",
        "latitude": 37.50584542,
        "longitude": 126.9092053,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "374",
    "name": "철도병원입구",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%A0%EB%8F%84%EB%B3%91%EC%9B%90%EC%9E%85%EA%B5%AC,37.525638,126.9663296",
    "roadReview": "서빙고로 철도병원입구 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북동측 단지 진입로와 남서측 박물관·학교 경내 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.088Z",
      "payloadSha256": "6959fab321edded9ef626280d77e18fbee5366b5ab6aea647d14a0d357c34ed6",
      "quotaUsed": 12,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 100,
        "transmittedAt": 1797958905300
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049924",
        "latitude": 37.5255979,
        "longitude": 126.9663676,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1396",
    "name": "양광교회",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EA%B4%91%EA%B5%90%ED%9A%8C,37.6084925,126.9286966",
    "roadReview": "진흥로 양광교회 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 진흥로12가길과 북측 건물·골목 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.139Z",
      "payloadSha256": "6c107d6dd9e845c38c2114319db53ed1bdae3ad74a3b89c99e71f71ad0a82570",
      "quotaUsed": 13,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 377,
        "transmittedAt": 1797958905910
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000742",
        "latitude": 37.60845443,
        "longitude": 126.9286938,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "21847",
    "name": "신영소방서(연등)",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%98%81%EC%86%8C%EB%B0%A9%EC%84%9C(%EC%97%B0%EB%93%B1),37.6047405,126.9611001",
    "roadReview": "진흥로 신영소방서 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북악터널로 접속부와 동측 진흥로 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.188Z",
      "payloadSha256": "0a0dc60cea116b82f0573d2b834c17f9a676b5250dfd650cac9e3b6083ba28c1",
      "quotaUsed": 14,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 218,
        "transmittedAt": 1797958905158
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000048544",
        "latitude": 37.60468126,
        "longitude": 126.9610968,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "20458",
    "name": "명보사거리(연등)",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 1.9,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%AA%85%EB%B3%B4%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5627579,126.9930872",
    "roadReview": "충무로 명보사거리 연등 구간은 지도 타일 표시를 확대 수준 변경으로 복구한 뒤 단일 주 횡단 표시와 시설·제어기를 대조했다. 수표로6길 등 서측 접속부와 동측 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.238Z",
      "payloadSha256": "3478ce648e3de40a6d7ea223ef74043688bed244ca50477a453c7a758c502066",
      "quotaUsed": 15,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 113,
        "transmittedAt": 1797958905638
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002497",
        "latitude": 37.56276618,
        "longitude": 126.9930687,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1211",
    "name": "대한도시가스",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 1.8,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%ED%95%9C%EB%8F%84%EC%8B%9C%EA%B0%80%EC%8A%A4,37.4983006,127.0761548",
    "roadReview": "남부순환로 대한도시가스 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 LPG 충전소 출입부와 북측 건물 경내 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.289Z",
      "payloadSha256": "a769f20a9c3794ee2f5c55f45b7f10481e8e19d2e7c1ef82abfece1c7da92804",
      "quotaUsed": 16,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 310,
        "transmittedAt": 1797958905552
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008275",
        "latitude": 37.49828511,
        "longitude": 127.0761505,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "992",
    "name": "영인운수",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EC%9D%B8%EC%9A%B4%EC%88%98,37.5457782,126.8214905",
    "roadReview": "남부순환로 영인운수 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동서측 부지 진입부와 북측 분리 접근 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.341Z",
      "payloadSha256": "686f27dff52bcd7586a5d2cf24fa86ec70bde7a90691cafb96e2471d8cbd0cdb",
      "quotaUsed": 17,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 659,
        "transmittedAt": 1797958905574
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011690",
        "latitude": 37.54572846,
        "longitude": 126.8214481,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2771",
    "name": "월성운수",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.3,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%94%EC%84%B1%EC%9A%B4%EC%88%98,37.5699658,127.0796096",
    "roadReview": "동일로 월성운수 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 동일로76길 등 골목의 작은 횡단 표시와 서측 동부간선도로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.391Z",
      "payloadSha256": "85af97cbc3bae3264fab9e5e1a046abf232f2e3a06d5ae90034ce7c38581a2c0",
      "quotaUsed": 18,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 586,
        "transmittedAt": 1797958905238
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014452",
        "latitude": 37.5699097,
        "longitude": 127.0796145,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2663",
    "name": "청량리현대코아앞",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EB%9F%89%EB%A6%AC%ED%98%84%EB%8C%80%EC%BD%94%EC%95%84%EC%95%9E,37.5820133,127.0446502",
    "roadReview": "홍릉로 청량리현대코아앞의 단일 주 횡단 표시와 시설·제어기를 실제 Chrome 창 화면에서 대조했다. 홍릉로3길 접속부와 동측 단지 진입로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.443Z",
      "payloadSha256": "b472965b501105f04974336c263b99c25074b72fa1dc6224ab076781c6a7c882",
      "quotaUsed": 19,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 238,
        "transmittedAt": 1797958905014
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014444",
        "latitude": 37.58196053,
        "longitude": 127.0446441,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2452",
    "name": "아현동고개",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%95%84%ED%98%84%EB%8F%99%EA%B3%A0%EA%B0%9C,37.5569363,126.9484993",
    "roadReview": "신촌로 아현동고개 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남북 건물 출입부 및 동측 신촌로 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:49.493Z",
      "payloadSha256": "a6ee4577d6f55419b6eac236aa345f2f05a447b276c47e90babb251897b17367",
      "quotaUsed": 20,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 300,
        "transmittedAt": 1797958905628
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001064",
        "latitude": 37.55688143,
        "longitude": 126.9484898,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4822",
    "name": "수협은행양재",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%ED%98%91%EC%9D%80%ED%96%89%EC%96%91%EC%9E%AC,37.4787302,127.0400113",
    "roadReview": "바우뫼로 수협은행양재 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 바우뫼로33길·양재천로23길 등 양측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:50.738Z",
      "payloadSha256": "a9c26d345b6203c55e65ee865fc32ef96991456a74522543e4accc729ed6170e",
      "quotaUsed": 21,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 211,
        "transmittedAt": 1797958907336
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000052448",
        "latitude": 37.47874238,
        "longitude": 127.0400741,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "20070",
    "name": "방이사거리(연등)",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.3,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%A9%EC%9D%B4%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5092497,127.1140938",
    "roadReview": "오금로 방이사거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 오금로20길·33길 등 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:50.789Z",
      "payloadSha256": "c805be69c08e8e870300ffcd3b9a6ada3c4d64fc8f0024de477d8bd6d9002402",
      "quotaUsed": 22,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 1094,
        "transmittedAt": 1797958907408
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009639",
        "latitude": 37.50921194,
        "longitude": 127.1141066,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "41156",
    "name": "양강중(연등)3",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%96%91%EA%B0%95%EC%A4%91(%EC%97%B0%EB%93%B1)3,37.5235809,126.8489006",
    "roadReview": "오목로 양강중 연등3 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 교육시설·단지 진입로의 작은 횡단 표시와 남측 접속 골목을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:50.839Z",
      "payloadSha256": "23aabe28ea196ba04e49953002a67d1b6912e63043d362c9797d0bf23ac825ef",
      "quotaUsed": 23,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 163,
        "transmittedAt": 1797958907174
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000021475",
        "latitude": 37.52354668,
        "longitude": 126.8488725,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "23923",
    "name": "평강교회(연등)",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.5,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%ED%8F%89%EA%B0%95%EA%B5%90%ED%9A%8C(%EC%97%B0%EB%93%B1),37.4943279,126.9088661",
    "roadReview": "신길로 평강교회 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 신길로5길 및 서측 공원·병원 진입부의 작은 통행 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:50.849Z",
      "payloadSha256": "b1418e95eb0092f5e8ba4d136b5959adc33ee0833fc3d01e53cb7c36e048e0da",
      "quotaUsed": 24,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 302,
        "transmittedAt": 1797958907842
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006190",
        "latitude": 37.49438244,
        "longitude": 126.9088391,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2061",
    "name": "다래원",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8B%A4%EB%9E%98%EC%9B%90,37.5347082,126.9973112",
    "roadReview": "이태원로 다래원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 우사단로14길 및 북측 이태원로 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:50.898Z",
      "payloadSha256": "b2509dd38eaa9edb9f100a18a5f6a0af83a98e1e2a9fd3c9da4c412470b1f862",
      "quotaUsed": 25,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 204,
        "transmittedAt": 1797958907550
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000010921",
        "latitude": 37.53466363,
        "longitude": 126.997305,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1395",
    "name": "은혜산부인과",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.2,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%ED%98%9C%EC%82%B0%EB%B6%80%EC%9D%B8%EA%B3%BC,37.607864,126.9247807",
    "roadReview": "진흥로 은혜산부인과 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남북 주거 골목 접속부 및 북동측 진흥로 별도 교차로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:50.948Z",
      "payloadSha256": "656c983a678b4b0b5c7c35fe710867f5a8ff8d73e8fcebc24cf977b698af400b",
      "quotaUsed": 26,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 357,
        "transmittedAt": 1797958907483
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000744",
        "latitude": 37.60782683,
        "longitude": 126.9247744,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "1847",
    "name": "신영소방서",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%98%81%EC%86%8C%EB%B0%A9%EC%84%9C,37.6058314,126.960618",
    "roadReview": "진흥로 신영소방서 제어기 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 진흥로 접속 골목·소방서 진입로와 연등 제어기21847의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:50.998Z",
      "payloadSha256": "7ed04dbe98e55601747cb88364674ebf491c5a9c9fc15f1be3473fb45ef9350c",
      "quotaUsed": 27,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 195,
        "transmittedAt": 1797958907428
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001510",
        "latitude": 37.60576657,
        "longitude": 126.9605816,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3266",
    "name": "삼성본관",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%EB%B3%B8%EA%B4%80,37.5623696,126.9763471",
    "roadReview": "세종대로 삼성본관 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 세종대로 접속부와 동측 상가 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.048Z",
      "payloadSha256": "098659395046d5d65ef202fb0700c8d1a125f1da91154d21ff9dc175e3572fd2",
      "quotaUsed": 28,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 155,
        "transmittedAt": 1797958907353
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000045236",
        "latitude": 37.56241318,
        "longitude": 126.9763219,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "3216",
    "name": "대치교서단",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.9,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%B9%98%EA%B5%90%EC%84%9C%EB%8B%A8,37.4973386,127.0727216",
    "roadReview": "남부순환로 대치교서단 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 교량·수변 진입로와 남측 공영주차장 접근부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.058Z",
      "payloadSha256": "2163a4bf85869c7beb46da376d48b07975f64090bf1bd60ed08c0a67cc32c9ae",
      "quotaUsed": 29,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1020,
        "transmittedAt": 1797958907611
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008082",
        "latitude": 37.49728595,
        "longitude": 127.0727227,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "21179",
    "name": "우장산역(연등)",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%B0%EC%9E%A5%EC%82%B0%EC%97%AD(%EC%97%B0%EB%93%B1),37.54949,126.8363497",
    "roadReview": "강서로 우장산역 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 접속 도로·동측 단지 진입로와 지하철 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.117Z",
      "payloadSha256": "50d73f38b40bb4147d0da1a3e034d8dc471744cc089bc8189b3c0c9ad91c3dc2",
      "quotaUsed": 30,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 328,
        "transmittedAt": 1797958907700
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038499",
        "latitude": 37.54944165,
        "longitude": 126.8363132,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1409",
    "name": "능동로분수광장",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8A%A5%EB%8F%99%EB%A1%9C%EB%B6%84%EC%88%98%EA%B4%91%EC%9E%A5,37.5431087,127.0721262",
    "roadReview": "능동로 분수광장 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 주거 골목과 동측 대학 경내 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.167Z",
      "payloadSha256": "f07de70a2b334db16b4894cfada6331780bafd03ccf27052094d9a4a317676f7",
      "quotaUsed": 31,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1797958906983
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040172",
        "latitude": 37.54305343,
        "longitude": 127.0721354,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2340",
    "name": "휘경119안전센터앞",
    "district": "동대문구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%ED%9C%98%EA%B2%BD119%EC%95%88%EC%A0%84%EC%84%BC%ED%84%B0%EC%95%9E,37.5909639,127.065147",
    "roadReview": "망우로 휘경119안전센터앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 망우로20길 등 남측 골목과 북측 단지 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.217Z",
      "payloadSha256": "d1b16a0ec8e90e47df797a5fe0dd79937de05b878f6413b6178cc41140720550",
      "quotaUsed": 32,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 771,
        "transmittedAt": 1797958907471
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014073",
        "latitude": 37.5909277,
        "longitude": 127.0651923,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3844",
    "name": "혜당한방병원",
    "district": "마포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%ED%98%9C%EB%8B%B9%ED%95%9C%EB%B0%A9%EB%B3%91%EC%9B%90,37.5482772,126.9165059",
    "roadReview": "독막로 혜당한방병원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 독막로3길 등 접속 골목과 남측 건물 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.227Z",
      "payloadSha256": "a970d24789c6f44ea7bc522975c12fff4adcb3f9e2aabea6bbc3aa38f671a577",
      "quotaUsed": 33,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 777,
        "transmittedAt": 1797958907272
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001290",
        "latitude": 37.5482667,
        "longitude": 126.9165271,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "23014",
    "name": "포이사거리(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%ED%8F%AC%EC%9D%B4%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.4770288,127.0452883",
    "roadReview": "논현로 포이사거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남서측 논현로 접속 골목의 작은 횡단 표시 및 동측 골목을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.277Z",
      "payloadSha256": "6005a3385f0825a529def95e1b5d8791bbaeb6b48ece7df94f36590130ae5b0d",
      "quotaUsed": 34,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 439,
        "transmittedAt": 1797958906101
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041637",
        "latitude": 37.47696576,
        "longitude": 127.0452922,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "21704",
    "name": "배명사거리(연등)",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%B0%B0%EB%AA%85%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5025401,127.0983486",
    "roadReview": "백제고분로 배명사거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 백제고분로33길·34길과 서측 역 출입 통로·별도 교차로 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.328Z",
      "payloadSha256": "1eb85a064c07e05e6e1a6f7a300d9e0eaf361c9a9e0c6756d6fe92a80b5a31ed",
      "quotaUsed": 35,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 140,
        "transmittedAt": 1797958907421
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000042088",
        "latitude": 37.50248935,
        "longitude": 127.0983486,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "1429",
    "name": "정은스카이빌",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%A0%95%EC%9D%80%EC%8A%A4%EC%B9%B4%EC%9D%B4%EB%B9%8C,37.5223505,126.8502162",
    "roadReview": "신월로 정은스카이빌 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 녹지·진입로와 남측 단지 경내 통로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.378Z",
      "payloadSha256": "389025aa8f44b74e473e3c4e741b98b4d017703591b52bc54d6954f4907656bd",
      "quotaUsed": 36,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 593,
        "transmittedAt": 1797958909088
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000025922",
        "latitude": 37.52231762,
        "longitude": 126.8502098,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "33914",
    "name": "도림사거리(연등)2",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.3,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EB%A6%BC%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1)2,37.5074654,126.9030934",
    "roadReview": "도신로 도림사거리 연등2 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 가마산로 및 도신로12길 등 접속 골목의 작은 횡단 표시와 다른 도림사거리 연등 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.428Z",
      "payloadSha256": "6ffc240164be19173cff893fa0eeadd64bef5e4799404b434f21f14ee6c331ac",
      "quotaUsed": 37,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 276,
        "transmittedAt": 1797958907119
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000006073",
        "latitude": 37.50740291,
        "longitude": 126.9030671,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2085",
    "name": "용마슈퍼",
    "district": "용산구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%A9%EB%A7%88%EC%8A%88%ED%8D%BC,37.540625,126.9582694",
    "roadReview": "백범로 용마슈퍼 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 백범로43길·45길과 남측 단지 진입부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.478Z",
      "payloadSha256": "a6b8b4aea4b045915d84bd02d54b430fcd9c0f1b59b510e1c78ae00a59a18820",
      "quotaUsed": 38,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 265,
        "transmittedAt": 1797958909779
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012025",
        "latitude": 37.54057992,
        "longitude": 126.9582709,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "476",
    "name": "대조마을마당",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.6,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%A1%B0%EB%A7%88%EC%9D%84%EB%A7%88%EB%8B%B9,37.6102144,126.9190197",
    "roadReview": "서오릉로 대조마을마당 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북동측 마을마당 진입부와 남서측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.492Z",
      "payloadSha256": "06b5f4afcdfc42b42a054a8763f9e290c26946265e4c87539b9d2f28760600c9",
      "quotaUsed": 39,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 21,
        "transmittedAt": 1797958907499
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000715",
        "latitude": 37.61023346,
        "longitude": 126.9189136,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1867",
    "name": "국립과학관",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.3,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%EB%A6%BD%EA%B3%BC%ED%95%99%EA%B4%80,37.5814946,126.9970056",
    "roadReview": "창경궁로 국립과학관 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 궁궐·과학관 내부 통로와 동측 병원 경내 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:51.501Z",
      "payloadSha256": "eb1086c65f475d0acf544be9e51f949c2bff1b75b70bfc80bcc603d8548e8dca",
      "quotaUsed": 40,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 199,
        "transmittedAt": 1797958909638
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013934",
        "latitude": 37.58145568,
        "longitude": 126.9970062,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "4781",
    "name": "데이즈호텔앞",
    "district": "중구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8D%B0%EC%9D%B4%EC%A6%88%ED%98%B8%ED%85%94%EC%95%9E,37.5607088,126.9838073",
    "roadReview": "퇴계로 데이즈호텔앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남북 퇴계로 접속 골목의 작은 횡단 표시와 동측 명동역 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.703Z",
      "payloadSha256": "98f7c7467ef188ae749194633301e1e63a5b9c77557fa0bb3f1d82e198044ccb",
      "quotaUsed": 41,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 309,
        "transmittedAt": 1797958909218
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000047758",
        "latitude": 37.56066739,
        "longitude": 126.9837848,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "32953",
    "name": "도곡역(연등)2",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.1,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EA%B3%A1%EC%97%AD(%EC%97%B0%EB%93%B1)2,37.4896489,127.055808",
    "roadReview": "선릉로 도곡역 연등2 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 단지의 삼각 진출입 구간·작은 횡단 표시와 동측 늘벗근린공원 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.713Z",
      "payloadSha256": "5008f79969338a00137234e1173cf0f246a1376db093d6c4412b3d2c467b801d",
      "quotaUsed": 42,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 276,
        "transmittedAt": 1797958906791
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000024092",
        "latitude": 37.48958565,
        "longitude": 127.0558149,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "21149",
    "name": "신월초교입구(연등)",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%EC%9B%94%EC%B4%88%EA%B5%90%EC%9E%85%EA%B5%AC(%EC%97%B0%EB%93%B1),37.5409405,126.8378225",
    "roadReview": "화곡로 신월초교입구 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 화곡로25길·26가길 등 남북 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.722Z",
      "payloadSha256": "33d20fe7e1d74a15a1d4f577227b0b43b181ded7ed38b3faa9692b606db33038",
      "quotaUsed": 43,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 355,
        "transmittedAt": 1797958909479
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041569",
        "latitude": 37.54089146,
        "longitude": 126.8377902,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "7667",
    "name": "좋은이웃교회",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%A2%8B%EC%9D%80%EC%9D%B4%EC%9B%83%EA%B5%90%ED%9A%8C,37.5442611,127.0651941",
    "roadReview": "아차산로 좋은이웃교회 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 성수이로26길 등 서측 접속부의 작은 횡단 표시와 동측 단지 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.772Z",
      "payloadSha256": "27e16bfafcabc2de4fd068b30877478ac0f978a9995502161c5d48ae93563055",
      "quotaUsed": 44,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1101,
        "transmittedAt": 1797958909654
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000045008",
        "latitude": 37.54422163,
        "longitude": 127.0651935,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "24822",
    "name": "수협은행양재(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%ED%98%91%EC%9D%80%ED%96%89%EC%96%91%EC%9E%AC(%EC%97%B0%EB%93%B1),37.479946,127.0411245",
    "roadReview": "바우뫼로 수협은행양재 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 바우뫼로39길·양재천로29길 등 측면 횡단 표시와 제어기4822의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.782Z",
      "payloadSha256": "2405f3c9ae8644c613284e17d6b63aee35fd28abfb4b5cae29200c45d996a101",
      "quotaUsed": 45,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 192,
        "transmittedAt": 1797958909226
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003929",
        "latitude": 37.47990137,
        "longitude": 127.0411424,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "546",
    "name": "석촌지하차도입구",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9D%EC%B4%8C%EC%A7%80%ED%95%98%EC%B0%A8%EB%8F%84%EC%9E%85%EA%B5%AC,37.504559,127.1057835",
    "roadReview": "백제고분로 석촌지하차도입구 부근의 연속한 단일 주 횡단 표시와 시설·제어기를 대조했다. 백제고분로33길·40길의 측면 횡단 표시와 석촌역 출입 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.792Z",
      "payloadSha256": "30a34bbfdbd5a74af2716b2d0ee5e5c95534b4fc3261628a5d74a7e937fd64bf",
      "quotaUsed": 46,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 197,
        "transmittedAt": 1797958909301
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044900",
        "latitude": 37.50450787,
        "longitude": 127.1057797,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4873",
    "name": "우신종합동물병원",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%B0%EC%8B%A0%EC%A2%85%ED%95%A9%EB%8F%99%EB%AC%BC%EB%B3%91%EC%9B%90,37.5227001,126.8516575",
    "roadReview": "양강로 우신종합동물병원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 목동중앙로48길 및 남측 신월로 쪽 별도 교차로와 접속 골목을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.801Z",
      "payloadSha256": "3210e9c0fae98d024477f4045c7869fb3e88973cefc758dbeef0a59836e98f5d",
      "quotaUsed": 47,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 207,
        "transmittedAt": 1797958908951
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049235",
        "latitude": 37.52264199,
        "longitude": 126.8516433,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4788",
    "name": "강남중학교앞",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%EC%A4%91%ED%95%99%EA%B5%90%EC%95%9E,37.5028337,126.9214365",
    "roadReview": "여의대방로 강남중학교앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 대방동15길과 서측 가마산로90길 쪽 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.851Z",
      "payloadSha256": "4a9d95ad9dd6ae7773ebaf066ebf326b2e3697ed6844272b9591739d1418daa5",
      "quotaUsed": 48,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 478,
        "transmittedAt": 1797958909646
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000049352",
        "latitude": 37.502791,
        "longitude": 126.9214113,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1199",
    "name": "영보빌딩은평",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.5,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%B3%B4%EB%B9%8C%EB%94%A9%EC%9D%80%ED%8F%89,37.6164644,126.9188239",
    "roadReview": "연서로 영보빌딩은평 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 연서로25길·26길 등 양측 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.866Z",
      "payloadSha256": "a912a85b2960906460d64d5d54e8b611198b77b545a54cf4fbcb0c9c9a8f03d3",
      "quotaUsed": 49,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 403,
        "transmittedAt": 1797958909851
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000661",
        "latitude": 37.61640601,
        "longitude": 126.9188286,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "157",
    "name": "세운상가",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.2,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%B8%EC%9A%B4%EC%83%81%EA%B0%80,37.5705684,126.9950438",
    "roadReview": "종로 세운상가 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 중앙 정류장 섬과 남측 세운광장·북측 녹지 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.915Z",
      "payloadSha256": "8c6fbda2488cd5f5dab2b74c1672df6a1e52fb12c71faead507e1773e98283ca",
      "quotaUsed": 50,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 191,
        "transmittedAt": 1797958909645
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003635",
        "latitude": 37.57050439,
        "longitude": 126.9950574,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3040",
    "name": "대치선경아파트",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.2,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "et",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%B9%98%EC%84%A0%EA%B2%BD%EC%95%84%ED%8C%8C%ED%8A%B8,37.4920412,127.0644852",
    "roadReview": "삼성로 대치선경아파트 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 단지 진입로의 작은 횡단 표시와 동측 아파트 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.924Z",
      "payloadSha256": "2bc408d60f5eb900931119aae0cbfb85727da2cb967c811cce626cca445bf812",
      "quotaUsed": 51,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 175,
        "transmittedAt": 1797958909723
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019609",
        "latitude": 37.49205914,
        "longitude": 127.064474,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "41147",
    "name": "강서구청(연등)3",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EC%84%9C%EA%B5%AC%EC%B2%AD(%EC%97%B0%EB%93%B1)3,37.5500244,126.8481035",
    "roadReview": "화곡로 강서구청 연등3 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 화곡로37길·43가길 등 양측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.973Z",
      "payloadSha256": "9b0270a54940f5833804c4480f4ff3d0000ec02f7b21ebc9fe5aee45a1b6f241",
      "quotaUsed": 52,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 878,
        "transmittedAt": 1797958909895
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013005",
        "latitude": 37.54997199,
        "longitude": 126.8480858,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "865",
    "name": "조양시장",
    "district": "광진구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.1,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%A1%B0%EC%96%91%EC%8B%9C%EC%9E%A5,37.540876,127.0678373",
    "roadReview": "아차산로 조양시장 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 아차산로29길 등 북측 골목과 남측 시장 통로 및 동측 건대입구역 출입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.982Z",
      "payloadSha256": "7da792099d97c1c7f8c943e5153fe118822e6246a7b5f77e9808b6a0ee77dd59",
      "quotaUsed": 53,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 331,
        "transmittedAt": 1797958909792
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003749",
        "latitude": 37.54083032,
        "longitude": 127.0678444,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "23000",
    "name": "영동2교북단(연등)",
    "district": "서초구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.5,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%8F%992%EA%B5%90%EB%B6%81%EB%8B%A8(%EC%97%B0%EB%93%B1),37.4809275,127.0420243",
    "roadReview": "바우뫼로 영동2교북단 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 바우뫼로41길 등 양측 접속부와 교량 방향 별도 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:52.991Z",
      "payloadSha256": "ae1c30111f7979d317f19d7d767f7a980b08aa95b2a80dce411c4c861613d909",
      "quotaUsed": 54,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 385,
        "transmittedAt": 1797958909115
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000052447",
        "latitude": 37.48091381,
        "longitude": 127.0420725,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3276",
    "name": "선수촌아파트",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.6,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%A0%EC%88%98%EC%B4%8C%EC%95%84%ED%8C%8C%ED%8A%B8,37.5104333,127.1311914",
    "roadReview": "위례성대로 선수촌아파트 부근의 연속한 단일 주 횡단 표시와 시설·제어기를 대조했다. 위례성대로22나길 등 남측 접속부의 작은 횡단 표시와 북측 단지 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:53.041Z",
      "payloadSha256": "298a2680f7b3e76e1cf86d5f7f4032481998ebd3c3346015452f4e522cf52bf1",
      "quotaUsed": 55,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1165,
        "transmittedAt": 1797958909727
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009382",
        "latitude": 37.5103977,
        "longitude": 127.1312174,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "23113",
    "name": "갈산초교삼거리(연등)",
    "district": "양천구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8.1,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%88%EC%82%B0%EC%B4%88%EA%B5%90%EC%82%BC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.5121602,126.8706868",
    "roadReview": "목동동로 갈산초교삼거리 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 동측 접속 골목의 작은 횡단 표시와 남측 삼거리 본 구간을 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:53.050Z",
      "payloadSha256": "18e408f679b7f45f6c56b1eab957153821c05fb921845f84dfc2c2c5069d2dd6",
      "quotaUsed": 56,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 371,
        "transmittedAt": 1797958909798
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038823",
        "latitude": 37.51220198,
        "longitude": 126.870612,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "24667",
    "name": "둔치주차장(연등)1",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EB%91%94%EC%B9%98%EC%A3%BC%EC%B0%A8%EC%9E%A5(%EC%97%B0%EB%93%B1)1,37.5339803,126.9122771",
    "roadReview": "여의서로 북측 둔치주차장 연결 도로의 단일 횡단 표시와 시설·제어기를 대조했다. 남측 여의서로 본선과 북동측 공원 통로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:53.061Z",
      "payloadSha256": "17559df152c943c61aef53bf9b064327a8a865ec906aa129e056bd319fa4325b",
      "quotaUsed": 57,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797958909082
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000042098",
        "latitude": 37.53393102,
        "longitude": 126.9123635,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1198",
    "name": "한국환경산업기술원",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8.9,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EA%B5%AD%ED%99%98%EA%B2%BD%EC%82%B0%EC%97%85%EA%B8%B0%EC%88%A0%EC%9B%90,37.6095274,126.9329975",
    "roadReview": "진흥로 한국환경산업기술원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 진흥로13가길 접속부와 북측 기관 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:53.070Z",
      "payloadSha256": "8bffa16d95b21b0553dd1f57a5d0e18469c2818ee6112c3399b117727db93aec",
      "quotaUsed": 58,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 144,
        "transmittedAt": 1797958909490
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000721",
        "latitude": 37.60951386,
        "longitude": 126.9330976,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "4763",
    "name": "광장시장",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-21",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/89",
    "mapSource": "https://map.kakao.com/link/map/%EA%B4%91%EC%9E%A5%EC%8B%9C%EC%9E%A5,37.5708438,126.999314",
    "roadReview": "종로 광장시장 부근에서 중앙 버스정류장 섬을 거쳐 양측 보도를 잇는 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 별도 횡단 표시와 시장 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:01:53.079Z",
      "payloadSha256": "0aa8d2e6b4e55c01e3e677994f7a36041950c8d007c53506d829f6501aae8983",
      "quotaUsed": 59,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 46,
        "transmittedAt": 1797958909157
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046746",
        "latitude": 37.57079939,
        "longitude": 126.9993198,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "23021",
    "name": "한티역(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.3,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%ED%8B%B0%EC%97%AD(%EC%97%B0%EB%93%B1),37.4951276,127.0534337",
    "roadReview": "선릉로 한티역 연등 구간에서 양측 보도를 잇는 단일 주 횡단 표시와 시설·제어기를 대조했다. 서측 접속 골목과 동측 단지 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.262Z",
      "payloadSha256": "c81bb78680fa72fdc64154da4339c3d12180b07b7353ad14f1c69988015b9bb8",
      "quotaUsed": 60,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 109,
        "transmittedAt": 1797959767806
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007780",
        "latitude": 37.49506632,
        "longitude": 127.0534625,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "2417",
    "name": "대도초교",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EB%8F%84%EC%B4%88%EA%B5%90,37.4933469,127.0542968",
    "roadReview": "선릉로 대도초교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북동측 단지 진입로와 남서측 학교 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.313Z",
      "payloadSha256": "827d0e1022cfb70c2b4e847825b9645327c3d84f4a6bc1cc24995fc0602d48e3",
      "quotaUsed": 61,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 262,
        "transmittedAt": 1797959767471
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015480",
        "latitude": 37.49329353,
        "longitude": 127.0543045,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "22953",
    "name": "도곡역(연등)1",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.9,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EA%B3%A1%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.4898661,127.053075",
    "roadReview": "남부순환로 도곡역 연등1 구간의 연속한 단일 주 횡단 표시와 시설·제어기를 대조했다. 남동측 타워팰리스 진입부의 작은 횡단 표시 및 북측 학교 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.362Z",
      "payloadSha256": "8ffe82e55e9c0f6760424e37e82fc6c780ec703d7fa7c90711a19713ffeb56c6",
      "quotaUsed": 62,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 87,
        "transmittedAt": 1797959769781
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000032237",
        "latitude": 37.48980471,
        "longitude": 127.0530635,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "3361",
    "name": "역삼중",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.5,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%82%BC%EC%A4%91,37.495549,127.0506767",
    "roadReview": "도곡로 역삼중 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 도곡로57길과 남측 단지 진입로 및 동측 별도 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.412Z",
      "payloadSha256": "f94113e09ac9309126376a282219fea8c1e18711c1c21773bc0c9d32cfb4678f",
      "quotaUsed": 63,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 222,
        "transmittedAt": 1797959767452
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039148",
        "latitude": 37.4954834,
        "longitude": 127.0506963,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "4911",
    "name": "선릉설렁탕",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.5,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%A0%EB%A6%89%EC%84%A4%EB%A0%81%ED%83%95,37.5079268,127.0456118",
    "roadReview": "선릉로 선릉설렁탕 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 선릉로103길 접속부 및 동측 선정릉 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.420Z",
      "payloadSha256": "22c24c30a79993ec0d0978573eb0d6a7f8ca0589512bc3ecb537dbc90ca36a40",
      "quotaUsed": 64,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 256,
        "transmittedAt": 1797959766863
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007800",
        "latitude": 37.50791837,
        "longitude": 127.0455731,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "24",
    "name": "삼릉치안센터",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EB%A6%89%EC%B9%98%EC%95%88%EC%84%BC%ED%84%B0,37.5124021,127.0431045",
    "roadReview": "선릉로 삼릉치안센터 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 선릉로116길 양측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.470Z",
      "payloadSha256": "d7c3caa7eb9fa7c660c64a05f9c5687027c21a657124367c000b23bfee84dc23",
      "quotaUsed": 65,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 22,
        "transmittedAt": 1797959768816
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039572",
        "latitude": 37.51242924,
        "longitude": 127.0430483,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "22212",
    "name": "선릉역(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.9,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%A0%EB%A6%89%EC%97%AD(%EC%97%B0%EB%93%B1),37.5058405,127.0483914",
    "roadReview": "선릉로 선릉역 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 선릉로94길·93길 등 양측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.479Z",
      "payloadSha256": "31049411253942c9a039b074b6b13f8a7a71cd4aab8cf944d0ace1878620e00d",
      "quotaUsed": 66,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1306,
        "transmittedAt": 1797959766456
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000019616",
        "latitude": 37.50579619,
        "longitude": 127.0483874,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "160",
    "name": "삼성힐스테이트2단지앞",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%ED%9E%90%EC%8A%A4%ED%85%8C%EC%9D%B4%ED%8A%B82%EB%8B%A8%EC%A7%80%EC%95%9E,37.512433,127.0511972",
    "roadReview": "봉은사로 삼성힐스테이트2단지앞의 양측 보도를 잇는 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 봉은사로73길 접속부와 남측 건물 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.529Z",
      "payloadSha256": "2761af75374ddc41efd61082e64878f4295cfdd0da69e5935c9a68214f143ee1",
      "quotaUsed": 67,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 20,
        "transmittedAt": 1797959769758
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040916",
        "latitude": 37.51239562,
        "longitude": 127.0511913,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "20160",
    "name": "삼성힐스테이트2단지앞(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.9,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%ED%9E%90%EC%8A%A4%ED%85%8C%EC%9D%B4%ED%8A%B82%EB%8B%A8%EC%A7%80%EC%95%9E(%EC%97%B0%EB%93%B1),37.5119827,127.0496803",
    "roadReview": "봉은사로 삼성힐스테이트2단지앞 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 봉은사로67길 및 남측 접속 골목을 구분하고 제어기160의 동측 횡단 위치와 분리했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.579Z",
      "payloadSha256": "d45a76ccfd47704b1f1ed3124cef2dbb789558c09fa94bce9dd0829bcd6c33bc",
      "quotaUsed": 68,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 29,
        "transmittedAt": 1797959768799
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041914",
        "latitude": 37.51194326,
        "longitude": 127.0497055,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3025",
    "name": "삼릉초교",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.1,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EB%A6%89%EC%B4%88%EA%B5%90,37.5115373,127.0481449",
    "roadReview": "봉은사로 삼릉초교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 봉은사로63길 등 남북 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.589Z",
      "payloadSha256": "615aa1e930d9f7efa4873413d0d12ebb7c7065c75a2cda199a7a74e41659c8a0",
      "quotaUsed": 69,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 19,
        "transmittedAt": 1797959769414
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000037549",
        "latitude": 37.51148272,
        "longitude": 127.0481508,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2573",
    "name": "삼성2동주민센터앞",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B12%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0%EC%95%9E,37.5109321,127.0460828",
    "roadReview": "봉은사로 삼성2동주민센터앞의 단일 주 횡단 표시와 시설·제어기를 대조했다. 선릉로 부근 접속 골목과 남측 봉은사로58길 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.599Z",
      "payloadSha256": "e5556d34626274c1985cdffa8ae2dca4b2af21ad68e35e05807347bced8c05f2",
      "quotaUsed": 70,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 8,
        "transmittedAt": 1797959769328
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007805",
        "latitude": 37.51088197,
        "longitude": 127.0460835,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "20026",
    "name": "삼성동센트럴아이파크(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.7,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%EB%8F%99%EC%84%BC%ED%8A%B8%EB%9F%B4%EC%95%84%EC%9D%B4%ED%8C%8C%ED%81%AC(%EC%97%B0%EB%93%B1),37.5162776,127.0516058",
    "roadReview": "삼성로 삼성동센트럴아이파크 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 삼성로120길·119길 양측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.608Z",
      "payloadSha256": "e22ee6e4a1410e506fc89bce04264a11af5f9b2f146ac419ea3446083e6910b3",
      "quotaUsed": 71,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 309,
        "transmittedAt": 1797959768890
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008378",
        "latitude": 37.51631442,
        "longitude": 127.0515452,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3004",
    "name": "은성빌딩",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%80%EC%84%B1%EB%B9%8C%EB%94%A9,37.5106452,127.054612",
    "roadReview": "삼성로 은성빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 삼성로103길·테헤란로81길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.657Z",
      "payloadSha256": "412854b937ed76012054720c73968d028788409ffaea03b560fbbdfbc2d98e0f",
      "quotaUsed": 72,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 178,
        "transmittedAt": 1797959769255
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008404",
        "latitude": 37.51060691,
        "longitude": 127.0546087,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "22661",
    "name": "코엑스서문(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%BD%94%EC%97%91%EC%8A%A4%EC%84%9C%EB%AC%B8(%EC%97%B0%EB%93%B1),37.5104913,127.0579539",
    "roadReview": "삼성로 코엑스서문 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 테헤란로87길 등 서측 골목과 동측 코엑스 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.706Z",
      "payloadSha256": "14063f2cd306d44fb7336b72b1195ebea7db8855dd5814131f76af19085646f5",
      "quotaUsed": 73,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 270,
        "transmittedAt": 1797959767737
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041111",
        "latitude": 37.51044543,
        "longitude": 127.0579846,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2972",
    "name": "삼성증권",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.1,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%EC%A6%9D%EA%B6%8C,37.5056936,127.0528239",
    "roadReview": "테헤란로 삼성증권 부근에서 양측 보도를 잇는 단일 주 횡단 표시와 시설·제어기를 대조했다. 테헤란로70길·69길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.754Z",
      "payloadSha256": "e9a4e92c827b519b472f8f7ab54a46433582af2afcc75548dfc50ba579dfb75d",
      "quotaUsed": 74,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 753,
        "transmittedAt": 1797959769041
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008655",
        "latitude": 37.50565923,
        "longitude": 127.0528402,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "20101",
    "name": "수서역(연등)1",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.1,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%84%9C%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.488424,127.1003019",
    "roadReview": "밤고개로 수서역 연등1 구간에서 양측 보도를 잇는 단일 주 횡단 표시와 시설·제어기를 대조했다. 밤고개로1길 접속부와 서측 KT 부지 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.803Z",
      "payloadSha256": "2c6d78ddb4a3bde020afc9b47a411734d4e9c1094f41c7530d96436c94da0368",
      "quotaUsed": 75,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 36001,
        "transmittedAt": 1797959769682
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008716",
        "latitude": 37.48836006,
        "longitude": 127.1002997,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "20097",
    "name": "대왕중교(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.3,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EB%8C%80%EC%99%95%EC%A4%91%EA%B5%90(%EC%97%B0%EB%93%B1),37.48404,127.0891665",
    "roadReview": "광평로 대왕중교 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 북측 단지 내부 도로와 남측 청소년수련관 경내 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.812Z",
      "payloadSha256": "a0042220b7318bc94e57e679803ad77f82617ba8b20b96369ea610f04509c96d",
      "quotaUsed": 76,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1797959769005
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000026520",
        "latitude": 37.4839849,
        "longitude": 127.0891835,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "20047",
    "name": "삼화콘덴서(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%ED%99%94%EC%BD%98%EB%8D%B4%EC%84%9C(%EC%97%B0%EB%93%B1),37.5209338,127.0319535",
    "roadReview": "도산대로 삼화콘덴서 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 도산대로37길·39길 부근 접속부와 남측 건물 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.862Z",
      "payloadSha256": "305498fb5a0bb0592c5b801618a8f696db26d4364359976e6e380772e37ca24c",
      "quotaUsed": 77,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 36001,
        "transmittedAt": 1797959769164
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008969",
        "latitude": 37.52087662,
        "longitude": 127.0319579,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "20046",
    "name": "도산공원(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EB%8F%84%EC%82%B0%EA%B3%B5%EC%9B%90(%EC%97%B0%EB%93%B1),37.5221282,127.0357303",
    "roadReview": "도산대로 도산공원 연등 구간의 단일 주 횡단 표시와 시설·제어기를 대조했다. 남측 도산대로52길 및 북측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.912Z",
      "payloadSha256": "475c73e615d672d2dd075d08c0b3792600f536b81e1126bdee0c99e7776b5e57",
      "quotaUsed": 78,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 389,
        "transmittedAt": 1797959768969
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008431",
        "latitude": 37.522078,
        "longitude": 127.0357274,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "108",
    "name": "수협은행압구정",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.3,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%ED%98%91%EC%9D%80%ED%96%89%EC%95%95%EA%B5%AC%EC%A0%95,37.52364,127.0283351",
    "roadReview": "논현로 수협은행압구정 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 논현로164길·163길 접속 골목과 동측 신사까치공원를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:11.962Z",
      "payloadSha256": "e61ffcaeee7e8a7b26d4f75a1c29dc89377e00f26d8288896a02472147a5e1df",
      "quotaUsed": 79,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 139,
        "transmittedAt": 1797959769619
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022668",
        "latitude": 37.52358385,
        "longitude": 127.0283427,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "51",
    "name": "로뎀빌딩",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.8,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EB%A1%9C%EB%8E%80%EB%B9%8C%EB%94%A9,37.5216634,127.0282164",
    "roadReview": "논현로 로뎀빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 논현로155길·154길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.102Z",
      "payloadSha256": "1afbfe2b50d719ec734a40c8dc1193e82e0fc481e83e58e5b9376fdc15888249",
      "quotaUsed": 80,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 136,
        "transmittedAt": 1797959769594
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008987",
        "latitude": 37.52162054,
        "longitude": 127.0282131,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "4242",
    "name": "태승빌딩",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%83%9C%EC%8A%B9%EB%B9%8C%EB%94%A9,37.5276776,127.0335823",
    "roadReview": "언주로 태승빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 언주로171길 및 압구정로42길 부근 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.111Z",
      "payloadSha256": "188237345eb923c4811cf0086902800e45d554494ca0f7295a8a5c550a9a1df5",
      "quotaUsed": 81,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 817,
        "transmittedAt": 1797959769628
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008806",
        "latitude": 37.52763583,
        "longitude": 127.0335937,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "53",
    "name": "윤당아트홀",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9C%A4%EB%8B%B9%EC%95%84%ED%8A%B8%ED%99%80,37.5259249,127.0333285",
    "roadReview": "언주로 윤당아트홀 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 언주로165길·동측 진입로 및 남측 별도 골목를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.118Z",
      "payloadSha256": "7565b864f160b9b05fa17c8562c55bac654c6ca286555e947df529c34b768675",
      "quotaUsed": 82,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 820,
        "transmittedAt": 1797959769514
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008816",
        "latitude": 37.52588838,
        "longitude": 127.033356,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "52",
    "name": "삼원가든",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.6,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%9B%90%EA%B0%80%EB%93%A0,37.5231577,127.0332271",
    "roadReview": "언주로 삼원가든 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 언주로152길 등 양측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.166Z",
      "payloadSha256": "868e3837046cc4811e269c7ca82108105237c3004f97dfdac26581e9e189d639",
      "quotaUsed": 83,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 663,
        "transmittedAt": 1797959769223
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008809",
        "latitude": 37.52310758,
        "longitude": 127.0332349,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "7669",
    "name": "캐논플렉스",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%BA%90%EB%85%BC%ED%94%8C%EB%A0%89%EC%8A%A4,37.5079668,127.0360558",
    "roadReview": "봉은사로 캐논플렉스 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 봉은사로33길·언주로107길 접속부 및 동측 별도 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.175Z",
      "payloadSha256": "5ffdcc7d576a4877c5269bed32f9e22f10f7ad429430deea879d029dc378744e",
      "quotaUsed": 84,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 88,
        "transmittedAt": 1797959769391
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007593",
        "latitude": 37.50792864,
        "longitude": 127.0361012,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2287",
    "name": "베네치아호텔",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EB%B2%A0%EB%84%A4%EC%B9%98%EC%95%84%ED%98%B8%ED%85%94,37.5060268,127.0344866",
    "roadReview": "논현로 베네치아호텔 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 논현로105길·106길 양측 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.184Z",
      "payloadSha256": "fa8278f0215e4363f450ac5d95d686f20ce238df3c4564b11403d2de36ebd8ab",
      "quotaUsed": 85,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 505,
        "transmittedAt": 1797959769125
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007997",
        "latitude": 37.5059796,
        "longitude": 127.0345048,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "23056",
    "name": "강남제일병원(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.1,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%EC%A0%9C%EC%9D%BC%EB%B3%91%EC%9B%90(%EC%97%B0%EB%93%B1),37.502316,127.0362534",
    "roadReview": "논현로 강남제일병원(연등) 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 논현로95길·93길과 동측 대형 건물 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.233Z",
      "payloadSha256": "4e4eba4d4e2030243cf61b0cdcff156dd608e59efb9fb6e92f38a918de78739e",
      "quotaUsed": 86,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 505,
        "transmittedAt": 1797959769158
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007568",
        "latitude": 37.50225291,
        "longitude": 127.0362425,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3056",
    "name": "강남제일병원",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "ne",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%EC%A0%9C%EC%9D%BC%EB%B3%91%EC%9B%90,37.5034744,127.0356918",
    "roadReview": "논현로 강남제일병원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 논현로98길·97길 접속부와 연등23056의 남측 별도 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.242Z",
      "payloadSha256": "bfec71cdf1a64c80441fefdbf43b91db242a4f8ca2ef445eb70db6ca11d10493",
      "quotaUsed": 87,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 514,
        "transmittedAt": 1797959768118
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007994",
        "latitude": 37.50349307,
        "longitude": 127.0356697,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "22287",
    "name": "베네치아호텔(연등)",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EB%B2%A0%EB%84%A4%EC%B9%98%EC%95%84%ED%98%B8%ED%85%94(%EC%97%B0%EB%93%B1),37.5048762,127.0350431",
    "roadReview": "논현로 베네치아호텔(연등) 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 논현로102길 주변 접속부와 제어기2287의 북측 별도 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.293Z",
      "payloadSha256": "5c7308c00789043096bf144d1a0f1f87c9f1a5268881bff59854aa7fffc32cc9",
      "quotaUsed": 88,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 496,
        "transmittedAt": 1797959770121
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007992",
        "latitude": 37.5048264,
        "longitude": 127.0350469,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "2981",
    "name": "파고다호텔",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.9,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%8C%8C%EA%B3%A0%EB%8B%A4%ED%98%B8%ED%85%94,37.5072549,127.0398889",
    "roadReview": "언주로 파고다호텔 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 언주로104길·103길 주변 접속 골목과 북측 별도 교차로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.343Z",
      "payloadSha256": "afbf9f7f6bea8a2a2b1c19e8de8d656bf502b5061a067905970df99fe9fdc0ad",
      "quotaUsed": 89,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 10,
        "transmittedAt": 1797959769547
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007936",
        "latitude": 37.50720149,
        "longitude": 127.0398871,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "3050",
    "name": "신풍제약",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%A0%ED%92%8D%EC%A0%9C%EC%95%BD,37.4951234,127.0368623",
    "roadReview": "역삼로 신풍제약 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 논현로87길·85길 주변 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.352Z",
      "payloadSha256": "77de8e3bfdb345f99361258fe0be62eec8af31d6a79c4e1cf08e927647c17344",
      "quotaUsed": 90,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 260,
        "transmittedAt": 1797959769511
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007512",
        "latitude": 37.49506404,
        "longitude": 127.036856,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3053",
    "name": "삼성저축은행",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1%EC%A0%80%EC%B6%95%EC%9D%80%ED%96%89,37.4979784,127.0382852",
    "roadReview": "논현로 삼성저축은행 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 논현로81길·80길 접속부와 남측 별도 골목를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.401Z",
      "payloadSha256": "c6a898cf669c1d2a1c5cd3fc5f675bc2c248120c4ec2fbae9bc477a9af7baa7d",
      "quotaUsed": 91,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 605,
        "transmittedAt": 1797959768956
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007758",
        "latitude": 37.49791745,
        "longitude": 127.0382923,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "2975",
    "name": "고등교육재단",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EA%B3%A0%EB%93%B1%EA%B5%90%EC%9C%A1%EC%9E%AC%EB%8B%A8,37.5017562,127.0399869",
    "roadReview": "테헤란로 고등교육재단 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 테헤란로33길 및 언주로89길 부근 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.450Z",
      "payloadSha256": "8a3494075646a62210ea0cdb868ea70182ce168981a45657a6c3a55e9613773d",
      "quotaUsed": 92,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 384,
        "transmittedAt": 1797959770959
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007749",
        "latitude": 37.50169883,
        "longitude": 127.0399778,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3876",
    "name": "역삼2지구대",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.9,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%82%BC2%EC%A7%80%EA%B5%AC%EB%8C%80,37.5004028,127.0438233",
    "roadReview": "언주로 역삼2지구대 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 언주로81길·단지 진입부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.500Z",
      "payloadSha256": "e74a9052ad1485e8339adaa506be50758f1459d1601a542d7b16f7a02b2df913",
      "quotaUsed": 93,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 322,
        "transmittedAt": 1797959771457
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007901",
        "latitude": 37.50035013,
        "longitude": 127.0438242,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "23013",
    "name": "싸리고개공원(연등)1",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%8B%B8%EB%A6%AC%EA%B3%A0%EA%B0%9C%EA%B3%B5%EC%9B%90(%EC%97%B0%EB%93%B1)1,37.4899793,127.0330263",
    "roadReview": "도곡로 싸리고개공원(연등)1 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 강남대로62길 접속부와 서측 뱅뱅사거리 본 구간를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.509Z",
      "payloadSha256": "bec041b3b3fdb9827f2b962260a50343a055cfcd780052cbeb3a5d7bb015e862",
      "quotaUsed": 94,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1160,
        "transmittedAt": 1797959771683
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007538",
        "latitude": 37.4899535,
        "longitude": 127.0330781,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "23049",
    "name": "강남창업센터(연등)1",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.1,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%95%EB%82%A8%EC%B0%BD%EC%97%85%EC%84%BC%ED%84%B0(%EC%97%B0%EB%93%B1)1,37.4964708,127.0405227",
    "roadReview": "역삼로 강남창업센터(연등)1 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 역삼로25길·26길 접속부 및 서측 논현로 교차로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.519Z",
      "payloadSha256": "69780e834ca3aef127e8870aa524e6636ac294cf4f4eade7382b6403a16c3bed",
      "quotaUsed": 95,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 150,
        "transmittedAt": 1797959771207
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000007959",
        "latitude": 37.49644384,
        "longitude": 127.0405826,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "7559",
    "name": "메종빌딩앞",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.2,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "se",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EB%A9%94%EC%A2%85%EB%B9%8C%EB%94%A9%EC%95%9E,37.52578,127.0399912",
    "roadReview": "선릉로 메종빌딩앞 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 선릉로157길·158길 주변 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.568Z",
      "payloadSha256": "c6986d9af776997ff2bf2585d5e1d28147c90664a9e5a4bb5404512b4d51e45a",
      "quotaUsed": 96,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 199,
        "transmittedAt": 1797959771281
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022191",
        "latitude": 37.52582575,
        "longitude": 127.0400314,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "43",
    "name": "원앙예식장",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9B%90%EC%95%99%EC%98%88%EC%8B%9D%EC%9E%A5,37.5245683,127.0502991",
    "roadReview": "도산대로 원앙예식장 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 도산대로81길 접속부와 남측 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.618Z",
      "payloadSha256": "7fc41940f6689d10003e81af5d028187c7b17bea57e950cb8073d8bf51ffe9b5",
      "quotaUsed": 97,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 253,
        "transmittedAt": 1797959771651
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008589",
        "latitude": 37.52452139,
        "longitude": 127.0502958,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "20045",
    "name": "학동(연등)1",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.4,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%99%EB%8F%99(%EC%97%B0%EB%93%B1)1,37.523502,127.0416064",
    "roadReview": "도산대로 학동(연등)1 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 도산대로67길 접속부와 남측 여러 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.668Z",
      "payloadSha256": "624341a2a2bf9a03f6cb77eec2d201685fe0f6c2bc07e6f41a8e480265ddc4f0",
      "quotaUsed": 98,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 260,
        "transmittedAt": 1797959771666
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009284",
        "latitude": 37.52345315,
        "longitude": 127.0416063,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "39",
    "name": "청담천주교회",
    "district": "강남구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EB%8B%B4%EC%B2%9C%EC%A3%BC%EA%B5%90%ED%9A%8C,37.5201112,127.0495586",
    "roadReview": "삼성로 청담천주교회 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 삼성로134길·135길 접속부와 북측 성당 경내 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:13.676Z",
      "payloadSha256": "64820ecb827046c6980e025258f94cd05203eec9a02a6ed37318fe3284e2bbe3",
      "quotaUsed": 99,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 190,
        "transmittedAt": 1797959771444
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008930",
        "latitude": 37.52006184,
        "longitude": 127.0495555,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "22932",
    "name": "화곡사거리(연등)",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%94%EA%B3%A1%EC%82%AC%EA%B1%B0%EB%A6%AC(%EC%97%B0%EB%93%B1),37.529616,126.8479608",
    "roadReview": "강서로 화곡사거리(연등) 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 강서로7길·8길 접속부의 작은 횡단 표시와 동측 KT 부지를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.792Z",
      "payloadSha256": "206daabf8a44bf32960b8a59fbbc4f7f8a1783cb4d5bcd63f83fa18649da9112",
      "quotaUsed": 100,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 100,
        "transmittedAt": 1797959771780
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000014101",
        "latitude": 37.52956674,
        "longitude": 126.8479417,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "22300",
    "name": "한국폴리텍대학입구(연등)",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EA%B5%AD%ED%8F%B4%EB%A6%AC%ED%85%8D%EB%8C%80%ED%95%99%EC%9E%85%EA%B5%AC(%EC%97%B0%EB%93%B1),37.5454855,126.8446686",
    "roadReview": "화곡로 한국폴리텍대학입구(연등) 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 화곡로33길 주변 골목과 남측 별도 교차로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.800Z",
      "payloadSha256": "40b88990df31674ba01e09fb985ed28ad8760f0dba97a97d65bfef6ee605029e",
      "quotaUsed": 101,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 486,
        "transmittedAt": 1797959771031
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000032154",
        "latitude": 37.54543255,
        "longitude": 126.8446582,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "2017",
    "name": "유광사여성병원",
    "district": "강서구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.1,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9C%A0%EA%B4%91%EC%82%AC%EC%97%AC%EC%84%B1%EB%B3%91%EC%9B%90,37.5432532,126.8388708",
    "roadReview": "강서로 유광사여성병원 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 강서로26길 및 동측 접속 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.808Z",
      "payloadSha256": "b35aa76afbf7ab57ef347db6029048a317fc7aacc5776f8e8838a35513ea5ee5",
      "quotaUsed": 102,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 690,
        "transmittedAt": 1797959771770
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000031747",
        "latitude": 37.54321458,
        "longitude": 126.8388216,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "23466",
    "name": "개롱역(연등)1",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.9,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EA%B0%9C%EB%A1%B1%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.4976707,127.1355957",
    "roadReview": "오금로 개롱역(연등)1 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 북측 단지 진입로와 남측 오금로 접속 골목를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.816Z",
      "payloadSha256": "b581a19795fb1a61e37dab143cea97505411f44e05f0eaaf26fa8dedcae39a50",
      "quotaUsed": 103,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 519,
        "transmittedAt": 1797959770860
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003326",
        "latitude": 37.49762905,
        "longitude": 127.1356121,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "2267",
    "name": "오금고정문앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 7.9,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%A4%EA%B8%88%EA%B3%A0%EC%A0%95%EB%AC%B8%EC%95%9E,37.5034946,127.1296384",
    "roadReview": "동남로 오금고정문앞 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 동남로23길 접속부와 동측 공원 내부 통로 및 북측 학교 구간를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.825Z",
      "payloadSha256": "153a56818e7e4f9875eab9f065308054bb018ff63f3163bc31853fca4a87a5b5",
      "quotaUsed": 104,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 1253,
        "transmittedAt": 1797959771465
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000044380",
        "latitude": 37.50342881,
        "longitude": 127.1296047,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "2232",
    "name": "잠실지구대",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.6,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "st",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A4%EC%A7%80%EA%B5%AC%EB%8C%80,37.5117329,127.0825154",
    "roadReview": "올림픽로 잠실지구대 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 남측 올림픽로12길 부근 골목과 북측 우체국 진입부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.873Z",
      "payloadSha256": "1ae770bde61115fdc196c172f796bfc9de1d21cd6a7c09689b87744661da7d40",
      "quotaUsed": 105,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 571,
        "transmittedAt": 1797959771668
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000009459",
        "latitude": 37.51170484,
        "longitude": 127.0826189,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "2818",
    "name": "잠전초등학교",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%A0%84%EC%B4%88%EB%93%B1%ED%95%99%EA%B5%90,37.5057772,127.0830302",
    "roadReview": "백제고분로 잠전초등학교 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 올림픽로8길 접속부와 북측 잠실근린공원 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.922Z",
      "payloadSha256": "f2eb73fde537192d6ccec0b2120e963b93c93f0f71e0c753acc7f6330ab7d301",
      "quotaUsed": 106,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 29,
        "transmittedAt": 1797959770976
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000030678",
        "latitude": 37.50572533,
        "longitude": 127.0830286,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "690",
    "name": "잠실현대아파트",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A4%ED%98%84%EB%8C%80%EC%95%84%ED%8C%8C%ED%8A%B8,37.5052845,127.084714",
    "roadReview": "백제고분로 잠실현대아파트 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 삼전로1길 주변 접속부와 동측 연등20690의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.930Z",
      "payloadSha256": "150b6d0f0e31448ef7185c683547036de71b4d48c7015b0340c59c69c1f73c4a",
      "quotaUsed": 107,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 28,
        "transmittedAt": 1797959770893
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008734",
        "latitude": 37.5052348,
        "longitude": 127.0847535,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "20690",
    "name": "잠실현대아파트(연등)",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 8.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "sector-boundary"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A0%EC%8B%A4%ED%98%84%EB%8C%80%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.5048172,127.0864131",
    "roadReview": "백제고분로 잠실현대아파트(연등) 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 백제고분로19길·20길 접속부와 서측 제어기690 및 동측 삼전사거리를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.979Z",
      "payloadSha256": "a00565b587fcbff0551f0bfb629ce31a859d0af6955bc2fa655976bb9ceee1ad",
      "quotaUsed": 108,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 28,
        "transmittedAt": 1797959770933
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000008739",
        "latitude": 37.50478755,
        "longitude": 127.0863282,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "1499",
    "name": "삼성129동앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%BC%EC%84%B1129%EB%8F%99%EC%95%9E,37.5067948,127.0957856",
    "roadReview": "석촌호수로 삼성129동앞 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 백제고분로27길 접속부와 동측 석촌호교차로의 별도 구간를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:14.987Z",
      "payloadSha256": "47009ceabc93abec0e932f0b4280f511f7a45cbf5777ede557e1fb4c181ccb35",
      "quotaUsed": 109,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 524,
        "transmittedAt": 1797959771303
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000002891",
        "latitude": 37.50674119,
        "longitude": 127.0957918,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "2034",
    "name": "장지공영차고지앞",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9E%A5%EC%A7%80%EA%B3%B5%EC%98%81%EC%B0%A8%EA%B3%A0%EC%A7%80%EC%95%9E,37.4801368,127.1387579",
    "roadReview": "나래교 동단 연결 도로 장지공영차고지앞 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 서측 하천 교량과 동측 아파트·하천 보행 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.038Z",
      "payloadSha256": "0fc4787803b2c9ec9be060c00036b40bd54dcd978cabb5f5b66e3fbd52cb0f84",
      "quotaUsed": 110,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 1003,
        "transmittedAt": 1797959770938
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000046835",
        "latitude": 37.48008702,
        "longitude": 127.1387777,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "7570",
    "name": "풍납전통시장입구",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.4,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%92%8D%EB%82%A9%EC%A0%84%ED%86%B5%EC%8B%9C%EC%9E%A5%EC%9E%85%EA%B5%AC,37.5367533,127.1227747",
    "roadReview": "올림픽로 풍납전통시장입구 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 바람드리길 접속부와 남측 올림픽로62길 부근 골목를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.087Z",
      "payloadSha256": "231c237f7c89aed1f8e475070f80799d46951d231a01ddc3d505fb12c7d9398f",
      "quotaUsed": 111,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 130,
        "transmittedAt": 1797959770863
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000011854",
        "latitude": 37.53671344,
        "longitude": 127.1227709,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "704",
    "name": "서울공업사",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "sw",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EA%B3%B5%EC%97%85%EC%82%AC,37.5352949,127.1222126",
    "roadReview": "올림픽로 서울공업사 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 올림픽로60길·57길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.137Z",
      "payloadSha256": "ada0aaf4a3a62c027e79d0c12a0e8f6df1e0be3e3e099882afee23f4854487fc",
      "quotaUsed": 112,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "stop-And-Remain",
        "remainingTenths": 1532,
        "transmittedAt": 1797959770995
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003732",
        "latitude": 37.5352551,
        "longitude": 127.1222489,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "20704",
    "name": "서울공업사(연등)1",
    "district": "송파구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%84%9C%EC%9A%B8%EA%B3%B5%EC%97%85%EC%82%AC(%EC%97%B0%EB%93%B1)1,37.5341874,127.1218243",
    "roadReview": "올림픽로 서울공업사(연등)1 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 올림픽로55길 주변 접속부와 남측 제어기704의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.188Z",
      "payloadSha256": "ee2281f23d859590df9ea862b502594b2eb10d482e8e3f0c7f4409e5c33d8a92",
      "quotaUsed": 113,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 1533,
        "transmittedAt": 1797959770872
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000003731",
        "latitude": 37.53414122,
        "longitude": 127.1218391,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "149",
    "name": "국회도서관",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.8,
      "providedDirections": [
        "nw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EA%B5%AD%ED%9A%8C%EB%8F%84%EC%84%9C%EA%B4%80,37.5303325,126.9190971",
    "roadReview": "국회대로 국회도서관 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 국회대로76길 접속부와 북서측 국회 경내 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.239Z",
      "payloadSha256": "0b3bb25f076a82d5cec8dd30e567c71fc2c13e7b4b19afbf98965c75cdc7e6ea",
      "quotaUsed": 114,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nw": {
        "state": "stop-And-Remain",
        "remainingTenths": 902,
        "transmittedAt": 1797959771132
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000004642",
        "latitude": 37.53027375,
        "longitude": 126.9190757,
        "signalDirection": "nw"
      }
    ]
  },
  {
    "intersectionId": "3750",
    "name": "경원스파랜드",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EC%9B%90%EC%8A%A4%ED%8C%8C%EB%9E%9C%EB%93%9C,37.5189561,126.9096591",
    "roadReview": "영등포로 경원스파랜드 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 영등포로50길 접속부와 서측 연등23750의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.250Z",
      "payloadSha256": "c6548fa2c0920b4b3a5ef192e700c23d2c496ca771e42d7652d8b57c3aa25de3",
      "quotaUsed": 115,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1129,
        "transmittedAt": 1797959771535
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012156",
        "latitude": 37.51892038,
        "longitude": 126.909652,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "23750",
    "name": "경원스파랜드(연등)",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.7,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EA%B2%BD%EC%9B%90%EC%8A%A4%ED%8C%8C%EB%9E%9C%EB%93%9C(%EC%97%B0%EB%93%B1),37.519354,126.9078043",
    "roadReview": "영등포로 경원스파랜드(연등) 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 영등포로14길·46길 주변 골목과 동측 제어기3750의 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.299Z",
      "payloadSha256": "b9669831556b6cf69000e5d78783b185f696bdd78984f14b439e17258309749b",
      "quotaUsed": 116,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "stop-And-Remain",
        "remainingTenths": 1129,
        "transmittedAt": 1797959771535
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000012635",
        "latitude": 37.5193121,
        "longitude": 126.9077992,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "23752",
    "name": "영등포시장역(연등)1",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.5,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EB%93%B1%ED%8F%AC%EC%8B%9C%EC%9E%A5%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.5211917,126.9049623",
    "roadReview": "영중로 영등포시장역(연등)1 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 영중로18길·20길 및 서측 영신로40길 주변 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.308Z",
      "payloadSha256": "08c414ef16140b745e55ebebb5ffd6d5558e8675cfcebf876436a43e35154b5e",
      "quotaUsed": 117,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 61,
        "transmittedAt": 1797959771507
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000015693",
        "latitude": 37.52115221,
        "longitude": 126.9049499,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "3947",
    "name": "김안과병원정류장",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 2.7,
      "providedDirections": [
        "nt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EA%B9%80%EC%95%88%EA%B3%BC%EB%B3%91%EC%9B%90%EC%A0%95%EB%A5%98%EC%9E%A5,37.5202368,126.9031897",
    "roadReview": "영등포로 김안과병원정류장 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 영중로 교차로 본 구간과 영신로38길 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 nt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.316Z",
      "payloadSha256": "b64cf9997ff749cf595eb82cbb422a0662838d1876c1e34ffe8eae2bf79b1015",
      "quotaUsed": 118,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "nt": {
        "state": "stop-And-Remain",
        "remainingTenths": 584,
        "transmittedAt": 1797959771039
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000038828",
        "latitude": 37.52021364,
        "longitude": 126.903197,
        "signalDirection": "nt"
      }
    ]
  },
  {
    "intersectionId": "3738",
    "name": "영일공업사",
    "district": "영등포구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.5,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%98%81%EC%9D%BC%EA%B3%B5%EC%97%85%EC%82%AC,37.5271389,126.9056392",
    "roadReview": "영중로 영일공업사 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 영중로38길 접속부와 서측 부지 진입로의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:15.325Z",
      "payloadSha256": "6f1ddf2851b73889ca425cb6c68083002bacc5a1c570231c56c7760c9770c6ad",
      "quotaUsed": 119,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "protected-Movement-Allowed",
        "remainingTenths": 236,
        "transmittedAt": 1797959771227
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000013308",
        "latitude": 37.52709367,
        "longitude": 126.9056133,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "213",
    "name": "수색디지털프라자",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 9.1,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%83%89%EB%94%94%EC%A7%80%ED%84%B8%ED%94%84%EB%9D%BC%EC%9E%90,37.5808112,126.8976958",
    "roadReview": "수색로 수색디지털프라자 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 남서측 건물 진입부와 수색로12길 주변 접속부를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.447Z",
      "payloadSha256": "a0d36bd2b77c4b6cf7d2341321f8628081268bef36c619aefde061f104359d37",
      "quotaUsed": 120,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 89,
        "transmittedAt": 1797959773634
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022216",
        "latitude": 37.58082026,
        "longitude": 126.8975928,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "210",
    "name": "수색서광빌딩",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.6,
      "providedDirections": [
        "sw"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%88%98%EC%83%89%EC%84%9C%EA%B4%91%EB%B9%8C%EB%94%A9,37.583932,126.8918782",
    "roadReview": "수색로 수색서광빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 북측 아파트 내부 도로와 남측 철도변 별도 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 sw를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.456Z",
      "payloadSha256": "b4a29cc268d956e8dbec3f8c9bd05668cd48f1f39a73012266e64d5ec8d35077",
      "quotaUsed": 121,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "sw": {
        "state": "stop-And-Remain",
        "remainingTenths": 211,
        "transmittedAt": 1797959773636
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000022339",
        "latitude": 37.58389324,
        "longitude": 126.89186,
        "signalDirection": "sw"
      }
    ]
  },
  {
    "intersectionId": "20483",
    "name": "청운아파트(연등)",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.8,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EC%9A%B4%EC%95%84%ED%8C%8C%ED%8A%B8(%EC%97%B0%EB%93%B1),37.5945988,126.9145487",
    "roadReview": "증산로 청운아파트(연등) 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 증산로19길 접속부와 동측 불광천 보행 통로·교량를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.504Z",
      "payloadSha256": "1dbcae7c3a53a3180c08f9e5ec659160db632d030ba94356356c56a27417ad38",
      "quotaUsed": 122,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 562,
        "transmittedAt": 1797959773155
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000034677",
        "latitude": 37.5945476,
        "longitude": 126.9145389,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "483",
    "name": "청운아파트",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.3,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%B2%AD%EC%9A%B4%EC%95%84%ED%8C%8C%ED%8A%B8,37.5958697,126.9148787",
    "roadReview": "증산로 청운아파트 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 증산로21길 접속부·불광천 교량과 남측 연등20483의 다른 횡단 위치를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.512Z",
      "payloadSha256": "be386a7905de4f82150f57ef222f6d567fbe45b2fac77997773015210448a025",
      "quotaUsed": 123,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 562,
        "transmittedAt": 1797959773123
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000260",
        "latitude": 37.59582375,
        "longitude": 126.9148622,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "3957",
    "name": "화림빌딩",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.2,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%99%94%EB%A6%BC%EB%B9%8C%EB%94%A9,37.597452,126.9152971",
    "roadReview": "증산로 화림빌딩 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 증산로23길 접속부와 동측 불광천 보행 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.521Z",
      "payloadSha256": "16164427a3c8e9b7d8eddc5a9732a959b5ed34ef4fdd81ce26cd926eeba62736",
      "quotaUsed": 124,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 11,
        "transmittedAt": 1797959773645
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000040716",
        "latitude": 37.59741601,
        "longitude": 126.9152816,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "481",
    "name": "역촌동주민센터",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.1,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%97%AD%EC%B4%8C%EB%8F%99%EC%A3%BC%EB%AF%BC%EC%84%BC%ED%84%B0,37.6042489,126.9156273",
    "roadReview": "연서로 역촌동주민센터 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 연서로5길 접속부와 서측 주민센터 부지를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.570Z",
      "payloadSha256": "32adfab62ea884d58b94766c516160bc07baa54983cdb992c947f2078329513b",
      "quotaUsed": 125,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 595,
        "transmittedAt": 1797959773694
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000773",
        "latitude": 37.60420583,
        "longitude": 126.915607,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "1426",
    "name": "산골고개",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 3.7,
      "providedDirections": [
        "wt"
      ],
      "originalSuggestedDirection": "nw",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%82%B0%EA%B3%A8%EA%B3%A0%EA%B0%9C,37.5976128,126.938609",
    "roadReview": "통일로 산골고개 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 북측 육교와 남서측 아파트 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 wt를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.578Z",
      "payloadSha256": "011f28f9ab507527f9ddd80f4c6eed6f3a973c15a7d9dc194f6e28b8d0d8767e",
      "quotaUsed": 126,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "wt": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 71,
        "transmittedAt": 1797959773640
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000039484",
        "latitude": 37.59758311,
        "longitude": 126.9385889,
        "signalDirection": "wt"
      }
    ]
  },
  {
    "intersectionId": "1567",
    "name": "응암1동경향렉스빌",
    "district": "은평구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.2,
      "providedDirections": [
        "st"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9D%91%EC%95%941%EB%8F%99%EA%B2%BD%ED%96%A5%EB%A0%89%EC%8A%A4%EB%B9%8C,37.6010644,126.9251255",
    "roadReview": "은평로 응암1동경향렉스빌 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 은평로11길·13길 주변 접속부와 남측 교회·건물 진입로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 st를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.587Z",
      "payloadSha256": "5066de4d5d2a033affcd5e28618cf8513ebc5083ac4cfeae0f8577957f6bd3ef",
      "quotaUsed": 127,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "st": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 36,
        "transmittedAt": 1797959772908
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000000204",
        "latitude": 37.60101809,
        "longitude": 126.9251229,
        "signalDirection": "st"
      }
    ]
  },
  {
    "intersectionId": "23068",
    "name": "충신시장(연등)",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 6.9,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "nt",
      "originalReasons": [
        "near-center",
        "sector-boundary",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%B6%A9%EC%8B%A0%EC%8B%9C%EC%9E%A5(%EC%97%B0%EB%93%B1),37.573919,127.0066491",
    "roadReview": "율곡로 충신시장(연등) 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 율곡로29길·23길 접속부와 남측 회전교차로·충신시장 내부 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.596Z",
      "payloadSha256": "e33cf497a5f5c07ad6e2dad4df14ad631021e67043f7b523e01f506f6c599cfc",
      "quotaUsed": 128,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "stop-And-Remain",
        "remainingTenths": 401,
        "transmittedAt": 1797959773430
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000035066",
        "latitude": 37.57394593,
        "longitude": 127.0065785,
        "signalDirection": "ne"
      }
    ]
  },
  {
    "intersectionId": "1861",
    "name": "우리은행효자",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 5.7,
      "providedDirections": [
        "et"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%EC%9A%B0%EB%A6%AC%EC%9D%80%ED%96%89%ED%9A%A8%EC%9E%90,37.5781183,126.9718623",
    "roadReview": "자하문로 우리은행효자 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 자하문로7길·6길 접속부의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 et를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.604Z",
      "payloadSha256": "76760c0f634fa67164dc72870010a5f04ae1032e7d8230c128af149444058a47",
      "quotaUsed": 129,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "et": {
        "state": "stop-And-Remain",
        "remainingTenths": 550,
        "transmittedAt": 1797959772996
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001939",
        "latitude": 37.57806738,
        "longitude": 126.9718706,
        "signalDirection": "et"
      }
    ]
  },
  {
    "intersectionId": "20985",
    "name": "한성대입구역(연등)1",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.6,
      "providedDirections": [
        "se"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%9C%EC%84%B1%EB%8C%80%EC%9E%85%EA%B5%AC%EC%97%AD(%EC%97%B0%EB%93%B1)1,37.5876754,127.0040161",
    "roadReview": "창경궁로 한성대입구역(연등)1 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 북측 혜화문쉼터 진입부와 남측 낙산 보행 통로를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 se를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.612Z",
      "payloadSha256": "f1fe23336b1903823f0226f0ad44f29f5d890907e2f4f0d6e09cfd2c1cced802",
      "quotaUsed": 130,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "se": {
        "state": "stop-And-Remain",
        "remainingTenths": 429,
        "transmittedAt": 1797959773653
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000041622",
        "latitude": 37.58763561,
        "longitude": 127.0040297,
        "signalDirection": "se"
      }
    ]
  },
  {
    "intersectionId": "21828",
    "name": "하림각(연등)",
    "district": "종로구",
    "status": "approved",
    "checkedOn": "2026-12-23",
    "kind": "standalone",
    "standaloneEvidence": {
      "candidateFacilityCount": 1,
      "candidateIntersectionCount": 1,
      "centerDistanceMeters": 4.9,
      "providedDirections": [
        "ne"
      ],
      "originalSuggestedDirection": "wt",
      "originalReasons": [
        "near-center",
        "no-straight-group"
      ]
    },
    "checkedBy": "개발 검토(에이전트)",
    "reference": "https://github.com/eengeop/pedestrian-signal-time-guide/issues/91",
    "mapSource": "https://map.kakao.com/link/map/%ED%95%98%EB%A6%BC%EA%B0%81(%EC%97%B0%EB%93%B1),37.5990938,126.9603668",
    "roadReview": "자하문로 하림각(연등) 부근의 단일 주 횡단 표시와 시설·제어기를 대조했다. 별도 구간인 북악산로 접속부와 자하문로33길 주변 골목의 작은 횡단 표시를 구분했다. 단일 시설·단일 근접 제어기와 유일한 보행 제공 필드 ne를 명시적으로 대조하며 중심점 방위 계산은 매핑 근거로 사용하지 않는다.",
    "signalCheck": {
      "checkedAt": "2026-12-22T17:16:16.620Z",
      "payloadSha256": "db58ec538771a914c832f3ab87342eb61800cdff14019caf3f06316ff70d1c07",
      "quotaUsed": 131,
      "quotaDay": "2026-12-23",
      "upstreamCalls": 1
    },
    "observedFields": {
      "ne": {
        "state": "permissive-Movement-Allowed",
        "remainingTenths": 57,
        "transmittedAt": 1797959773742
      }
    },
    "crossings": [
      {
        "facilityId": "06-0000001528",
        "latitude": 37.59905072,
        "longitude": 126.9603554,
        "signalDirection": "ne"
      }
    ]
  }
];
