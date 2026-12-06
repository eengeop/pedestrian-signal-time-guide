// Reviewed single-facility source records: catalog-reviews/2026-12-06-standalone.json (#41).
// Map review and a unique observed pedestrian field are required; no requests occur here.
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
  }
];
