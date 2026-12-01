# 서울 지원 횡단보도 확대 조사

확인일: 2026-12-01. 이 문서는 개발·검수 기록이며 이용 가이드 콘텐츠가 아니다.

## 공식 자료와 실제 필드

| 자료 | 확인한 내용 | 사용 범위 |
| --- | --- | --- |
| [자치구 횡단보도 정보](https://data.seoul.go.kr/dataList/OA-22906/S/1/datasetView.do) | 관리번호, 주소, 경도·위도, 보행등유무, 데이터기준일자 | 시설 위치 후보. 실시간 신호 방향·교차로 ID 없음 |
| [교차로 MAP](https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=10144) | ITST_ID, ITST_NM, MAP_CTPT_INT_LAT/LOT | 교차로 중심점. 개별 횡단보도 좌표로 사용하지 않음 |
| [차로 MAP](https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=10145) | ITST_ID, LANE_ID, PERM_DRC_CD, LANE_TYPE_CD | 차로 속성. 코드 3을 보행 차로로 해석하지 않음 |
| [신호연결 MAP](https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=10146) | ITST_ID, LANE_ID, LANE_CNNC_ID, SIGNLGROUP_CD | 차로 연결과 신호 그룹. 시설 관리번호와 직접 연결되지 않음 |
| [노드 MAP](https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=10147) | ITST_ID, LANE_ID, NODE_ORDR, OFST_XAXS/YAXS_CRDNT | 상대 좌표. 단위·누적 방식·보행 구간 대응 확인 전 지도 선으로 변환하지 않음 |

[공식 차로 API 설명](https://t-data.seoul.go.kr/dataprovide/trafficdataviewopenapi.do?data_id=10122)에서 LANE_TYPE_CD 3은 버스전용차로다. 내려받은 차로 파일의 값은 공란·0·3이었으며, 보행 횡단보도를 분리할 수 있는 유형 필드는 확인하지 못했다.

[공식 보행 신호 그룹 설명](https://t-data.seoul.go.kr/dataprovide/download.do?id=10000)은 진입 차량 직진 시 오른쪽 횡단보도에 같은 그룹을 부여한다. 예를 들어 서쪽 횡단보도는 북쪽 진입 그룹 10과 `ntPdsgRmdrCs`에 대응한다. 실제 도로 진입 방향과 시설 위치가 확인되면 이 규칙으로 매핑할 수 있으며 별도 공식 일대일 연결표가 필수인 것은 아니다. 중심점→시설 방위만으로 진입각을 추정한 결과는 비정형 도로에서 검토가 필요하다. [2026-12-02 구현 및 실제 분석 결과](signal-mapping.md)를 참고한다.

[현재 신호 API](https://t-data.seoul.go.kr/dataprovide/trafficdataviewopenapi.do?data_id=10381)는 교차로 ID와 방향별 보행 필드를 제공한다. MAP 파일의 교차로가 모두 현재 보행 실시간 신호를 제공한다는 증거는 아니다.

## 원본 분석 결과

- 횡단보도 CSV: 40,282행. 서울특별시·보행등 Y 조건: 13,546행. 그중 좌표 누락 1행 제외.
- 교차로 CSV: 2,779행. 좌표 누락·범위 오류 20행 제외.
- 교차로 중심에서 120m 이내 시설 후보: 6,351개. 최대 가까운 교차로 3개를 제안한다.
- 후보는 모두 `needs-review`, `verified: false`, `signalDirection: null`이다. 운영 목록·실시간 API에 자동 반영하지 않는다.
- 반경 120m는 검수 범위를 줄이기 위한 작업 기준이다. 거리상 가까워도 다른 교차로·별도 제어기일 수 있다.
- 기존 `mega` 좌표는 교차로 20883 `묵2동(연등)` 중심 좌표와 일치한다. 3.3m 떨어진 시설 관리번호 `06-0000016079`가 후보로 나왔다. 이 시설과 카페 앞 실제 횡단 구간의 동일성은 아직 확정하지 않았다. 사용자 육안 확인은 기존 실시간 필드 대응 근거로 유지한다.

횡단보도 파일의 해당 후보 기준일은 2026-03-20이고 MAP 파일의 표본 REG_DT는 2026-10-20이다. 자료 간 시점 차이가 있어 최신 현장 구조와의 일치도 검수한다.

## 재현

공식 페이지에서 원본을 내려받는다. 횡단보도 CSV는 EUC-KR, 교차로 CSV는 UTF-8로 읽는다. 원본·생성물은 Git이 무시하는 `data-work/` 또는 저장소 밖에 보관한다.

```sh
node scripts/catalog-candidates.mjs "횡단보도.csv" "교차로.csv" data-work/seoul-candidates.json
```

도구는 외부 요청 없이 실행하고 출력에 원본 SHA-256, 출처 URL, 시설 기준일과 후보를 남긴다. 현재 실행에 사용한 원본 SHA-256:

| 원본 | SHA-256 |
| --- | --- |
| 횡단보도 | 2ccd31ed15f9f9709f1fc838d30ee046c6a0029975805620728e876b91b7289f |
| 교차로 | 0f3e178a597dd05345ef0a9ef5d6ba1e317424f71ddff94f05c90fcf7a5248eb |
| 차로 | bf2ba4911849ef2bc789e115e1a9aa4fd7ee67b150cb6a4d71608f94aab4f897 |
| 노드 | 6d93f4ca9b41f030fc9629f3374116ab8c92f0c589abb60c605cba0552fabe9a |
| 신호연결 | 647aaabcc2c612b67b22601564058fe8aba3792b69ff4e95e77847d42242efc4 |

## 공개까지 남은 조건

1. 시설 좌표가 가리키는 실제 횡단 구간과 양 끝점 확인.
2. 시설과 실시간 교차로 ID의 연결, 방향별 보행 필드 대응 근거 확인.
3. 현재 응답의 보행 상태·시간 존재 확인. 개발용 조회가 필요하면 운영 카운터를 통한 명시적 수동 호출만 사용.
4. 검수자·확인일·근거를 남겨 승인된 목록에 추가하고 별도 PR로 검토.

공식 규칙과 지도 구조로 연결할 수 있는 곳부터 검토한다. 끝내 모호한 곳에 한해 제공기관 연결 자료·노드 좌표 해석 규격을 문의할 수 있으며, 문의는 사용자 승인 후 전송한다. 후보 전체를 일괄 지원으로 전환하지 않는다.
