// Reviewed single-facility source records: catalog-reviews/2026-12-06-standalone*.json (#41, #43), 2026-12-07-standalone-noncentral.json (#59).
// Map review and a unique observed pedestrian field are required; no requests occur here.
// Additional map review: catalog-reviews/2026-12-21-unobserved-standalone.json (#77).
// Follow-up: catalog-reviews/2026-12-21-standalone-survey-followup.json (#83).
// Third survey review: catalog-reviews/2026-12-21-standalone-survey-third.json (#85).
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
  }
];
