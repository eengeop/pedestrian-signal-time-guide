# 보행자 신호등 시간 안내 서비스

사용자가 지도나 목록에서 횡단보도를 선택하고, **신호 확인** 버튼을 눌렀을 때 신호 상태와 남은 시간을 확인하는 서비스입니다. 지원 지역과 데이터 제공기관은 단계적으로 확대합니다.

## 현재 시범 지역

서울 먹골역 인근 두 횡단보도를 표시합니다. 메가MGC커피 먹골중앙점 앞 신호만 서울교통 빅데이터 플랫폼의 실시간 데이터와 연결되어 있습니다. 묵2동 주민센터 앞은 신호 데이터가 확인되기 전까지 조회 버튼을 비활성화합니다. 경기도와 다른 지역은 아직 지원하지 않습니다.

## 개발

`npm run build`로 Worker 배포 파일을 만들고 `npm run validate`로 형식을 확인합니다. 서울 시범 지역의 API 키는 Worker 비밀값 `SEOUL_API_KEY`로만 설정하며 소스나 브라우저에 저장하지 않습니다.

회원가입·로그인 기능은 Cloudflare D1의 `DB` 바인딩을 사용합니다. `wrangler.toml`의 `database_id`는 자리값이므로, 실제 D1 데이터베이스를 만든 뒤 발급된 ID로 교체해야 합니다. 로컬 개발에는 다음 명령을 사용합니다.

```sh
npx wrangler d1 create pedestrian-signal-time-guide
npx wrangler d1 migrations apply pedestrian-signal-time-guide --local
npx wrangler dev
```

원격 배포 전에 `npx wrangler d1 migrations apply pedestrian-signal-time-guide --remote`로 운영 데이터베이스에도 마이그레이션을 적용합니다. 서울 API 키는 Worker의 `SEOUL_API_KEY` 비밀값으로 등록합니다. `npm test`는 회원가입·로그인·접근 제한의 통합 흐름을 확인합니다.

로그인 후 안내 팝업의 **오늘 하루 보지 않기** 설정은 D1에 회원별로 저장하며 한국 시간 자정에 다시 표시됩니다. **닫기**는 현재 화면에서만 닫습니다. `/guide`는 추후 콘텐츠 개발 전까지 빈 화면입니다.

선택한 횡단보도는 브라우저에 저장됩니다. API는 버튼 클릭 시에만 호출하며, 응답에서 계산한 예상 잔여시간이 끝나면 다시 확인하도록 안내합니다. 실제 횡단에는 현장 신호등을 확인해야 합니다.
