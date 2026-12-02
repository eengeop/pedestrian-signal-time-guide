# 카카오맵 연결

운영 지도와 `127.0.0.1:4174` 매핑 검토 지도는 공식 Web JavaScript SDK를 공유한다. Leaflet에 카카오 타일 URL을 직접 넣지 않는다. 기존 WGS84 위도·경도, 횡단보도 ID, 회원별 등록 및 서울 신호 필드는 그대로 사용한다. 배경지도 탐색을 서울 경계로 제한하지 않으며 서울 내 승인된 지원 핀만 공개한다.

## 앱·키 설정

1. [Kakao Developers 앱](https://developers.kakao.com/console/app)을 만든다. 앱 이름은 `보행자 신호등 시간 안내`, 개인 프로젝트 회사명은 `개인 개발자`, 카테고리는 실제 화면의 교통·지도 관련 항목을 선택한다. 앱 대표 도메인은 `https://pedestrian-signal-time-guide.leeeus99.workers.dev`다.
2. 앱의 카카오맵 **사용 설정**을 켠다. 키는 **JavaScript 키**를 사용한다. REST API 키·어드민 키·서울 T-data 키를 넣지 않는다.
3. JavaScript SDK 도메인에 사용하는 origin을 각각 등록한다. 대표 도메인 입력만으로 이 등록을 대신하지 않는다.

| 용도 | 도메인 |
| --- | --- |
| 운영 | `https://pedestrian-signal-time-guide.leeeus99.workers.dev` |
| 매핑 검토 | `http://127.0.0.1:4174` |
| 격리 UI 검증 | `http://127.0.0.1:4175` |
| Wrangler 기본 로컬 개발 | `http://localhost:8787` |

`127.0.0.1`, `localhost`, 포트와 스킴은 서로 다른 origin이다. 다른 주소를 쓸 때는 그 주소도 등록한다. 임의의 전체 도메인 허용을 하지 않는다.

2026-12-02 공식 문서 기준 무료 쿼터는 개발자 계정에서 최초로 카카오맵을 활성화한 앱에 적용되며, 과거에 활성화한 앱이 있다면 자격을 확인해야 한다. 유료 추가 쿼터를 임의로 신청하지 않는다. 계정의 [이용량·쿼터](https://developers.kakao.com/docs/ko/getting-started/quota)를 확인한다. 지도 로드 쿼터와 서울 신호 조회 일일 1,000회는 별도다.

## 키 전달

운영 Worker 런타임의 `KAKAO_MAP_JS_KEY`로 설정한다. 로컬 Wrangler는 Git이 무시하는 `.dev.vars`에 같은 이름을 설정한다. 기존 `SEOUL_API_KEY`, `AUTH_PEPPER`를 덮어쓰지 않는다. 지도 키는 클라이언트에서 SDK를 로드하므로 로그인한 브라우저에 전달된다. 도메인 제한으로 사용처를 관리하며 서울 신호 키·회원 인증 비밀값은 계속 서버에만 둔다. 키 값이나 키 원본 파일을 Git·PR·로그에 넣지 않는다.

검토 도구는 키만 저장된 파일 경로를 두 번째 인자로 받는다. 키를 명령 인자에 직접 쓰지 않는다. 또는 `KAKAO_MAP_JS_KEY` 환경변수를 사용한다.

```sh
node scripts/review-signal-mapping.mjs data-work/seoul-mapping.json "카카오JavaScript키파일.txt"
```

## 동작과 확인

- 공식 SDK는 `https://dapi.kakao.com/v2/maps/sdk.js`에서 비동기로 한 번만 로드한다. 15초 안에 로드하지 못하면 안내하고 자동 재시도하지 않는다.
- 56px 그리드로 겹친 지원 핀을 묶고, 클러스터 클릭은 확대하거나 최대 확대 부근에서 카드를 펼친다. 핀은 이름이 있는 네이티브 버튼이며 키보드로 선택할 수 있다. 같은 핀을 선택해도 카드는 중복되지 않는다.
- 지도 `idle` 시 보이는 범위의 지원 목록만 요청한다. 지도 이동·핀·클러스터·등록·SDK 로딩은 서울 신호 API를 호출하지 않는다. 신호 확인 버튼만 기존 경로로 호출한다.
- SDK가 표시하는 로고·저작권은 유지한다. 모바일 안내 배지는 저작권 위에 놓지 않는다.
- 지도가 준비되지 않으면 위치 이동 버튼은 비활성화한다. 저장된 카드의 선택·등록 해제·신호 조회는 유지한다. 검토 화면의 지도상 방향 일치 기록은 비활성화한다.
- `npm run check`는 좌표 순서·서울 밖 이동·클러스터·선택 버튼 보존·검토 점 정리·키 누락과 네트워크 오류·수동 호출 분리·비밀값 응답 제외를 확인한다. 테스트는 SDK 대역을 쓰므로 실제 지도 렌더링의 증거는 아니다.
- 실제 키로 모바일 운영 화면과 검토 지도에서 배경지도·로고·핀·클러스터·카드·등록·검색을 별도로 확인한다. 실제 키 미등록이면 운영 전환과 지도 렌더링 검증은 완료로 처리하지 않는다.

공식 근거: [시작 가이드](https://apis.map.kakao.com/web/guide/), [카카오맵 활성화](https://developers.kakao.com/docs/ko/kakaomap/common), [Web SDK 문서](https://apis.map.kakao.com/web/documentation/).
