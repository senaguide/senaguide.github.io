# 세나 가이드 (Sena Hub)

세븐나이츠 리버스 비공식 팬 허브. 빌드 도구 없는 정적 사이트로 GitHub Pages에서 바로 동작합니다.
모든 링크는 상대 경로라 `viassh.github.io/senaguide/` 하위 경로와 커스텀 도메인 루트 모두에서 깨지지 않습니다.

## 구조

- `index.html` — 피드형 홈 (최신 소식, 도구 카드, 최신 가이드, 투표 데모)
- `decks/` — 콘텐츠별 추천 덱 (결투장·레이드·공성전·성장던전, 덱 빌더 프리셋 연결)
- `heroes/` — 영웅 도감 (검색/속성·역할·등급 필터, 상세 모달)
- `tier/` — 티어 메이커 (드래그/클릭 배치, PNG 저장, 공유 텍스트 복사)
- `deck/` — 덱 빌더 (5인 편성, 역할 분포·시너지 점검, URL 공유, 추천 덱 프리셋 불러오기)
- `calc/` — 강화 비용·쫄작 계획 계산기 (가정 명시)
- `guides/` — 가이드 목록 + 글 6개 (메타/콜라보/시스템/초보/일일 루틴/장비 기초)
- `data/heroes.json` — 영웅 127명 데이터 (기준일 2026-12-18, 티어는 국민트리 2026-11-30 기준, 기드온 S 추정, 추정/미확인 표기 포함)
- `assets/` — CSS/JS (`logic.js`는 순수 로직, node 테스트 대상)

## 배포 (사용자가 할 일)

1. GitHub에서 조직(Organization) **`senaguide`** 생성 후, 조직 안에 **`senaguide.github.io`** 레포 생성 (Public). 개인 레포로 가려면 이름 **`senaguide`**
2. 이 폴더 내용을 레포 루트에 푸시 (Muse에게 "senaguide 레포 만들었어"라고 하면 스냅샷 푸시 가능)
3. 레포 Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)` 저장
4. 몇 분 뒤 `https://viassh.github.io/senaguide/` 접속 확인

## 커스텀 도메인 연결

1. 도메인 **`senaguide.com`** 구매 (예: 가비아, Cloudflare Registrar 등). 2026-12-18 확인 시 미등록 상태였음
2. 레포 Settings → Pages → Custom domain에 도메인 입력 후 저장 (CNAME 파일 자동 생성)
3. DNS 설정:
   - 루트 도메인: A 레코드 4개 → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www`: CNAME → `viassh.github.io`
4. DNS 전파 후 Pages 설정에서 **Enforce HTTPS** 체크
5. `sitemap.xml`과 `robots.txt`의 기준 URL을 새 도메인으로 교체
6. AdSense는 새 도메인으로 사이트 심사 신청 → 승인 후 각 페이지 `<head>`의 주석 위치에 자동광고 스크립트 삽입

## 데이터 채우기

`data/heroes.json`의 `heroes` 배열에 항목을 추가/수정하면 도감·티어·덱에 자동 반영됩니다.

```json
{"id":"unique-id","name":"영웅명","element":"불|물|땅|빛|암흑","role":"공격형|마법형|방어형|지원형|만능형",
 "grade":"전설|희귀","tier":"S|A|B|C|?","emoji":"🔥","released":"2026-01-01","limited":false,"desc":"한 줄 설명",
 "contents":{"모험":"S","레이드":"A","결투장":"B","성장던전":"C","공성전":"-"}}
```

공식 이미지/에셋은 사용하지 않습니다. 아이콘은 이모지로 대체하고, 데이터는 직접 확인한 사실 정보만 입력하세요.

## 댓글 (Giscus) 설정

1. 레포 Settings에서 Discussions 활성화
2. https://giscus.app 에서 레포 입력 후 발급값 확인
3. `guides/*/index.html`의 Giscus 주석을 해제하고 `data-repo-id`, `data-category-id` 교체

## 테스트

```bash
node tests/logic.test.js
python3 -m http.server 8000  # 로컬 확인
```

## 고지

비공식 팬사이트입니다. 세븐나이츠 리버스의 모든 권리는 넷마블(Netmarble)에 있습니다.

<!-- 배포 확인: 2026-12-18 데이터 통합 반영 -->
