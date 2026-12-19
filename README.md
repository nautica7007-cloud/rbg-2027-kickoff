# 2027 RBG NEW YEAR KICK OFF

로한뷰티션그룹(RBG) 2027 신년 시무식 공식 웹페이지.
콘셉트: **A NEW BEGINNING, A GREATER RBG** · 프리미엄 블랙 & 메탈릭 골드.

## 진입 경로

| 경로 | 설명 |
| --- | --- |
| `index.html` | 단일 페이지(원페이지 스크롤). 인트로 → 본문 |
| `index.html#message` `#vision` `#people` `#program` `#awards` `#promise` `#gallery` `#ending` | 섹션 바로가기. 해시로 들어오면 인트로를 생략합니다 |

## 구현된 기능

- **01 INTRO** : 2027 숫자 롤링 애니메이션, RBG 로고 등장, `ENTER THE 2027` 버튼
- **02 MAIN VISUAL** : 3D 골드 파티클/링 캔버스, 대형 타이포, 슬로건, 키워드 마키. 영상 경로를 넣으면 배경 영상 + 재생/음소거 버튼 활성화
- **03 NEW YEAR MESSAGE** : 대표이사 신년사, 새로운 경영 방향 3가지, 핵심 메시지
- **04 2027 VISION** : 경영 목표 / 브랜드 성장 전략 / 조직문화·인재 육성 / 고객 서비스 혁신
- **05 OUR PEOPLE** : 경영진·리더, 지점·구성원, 성장 스토리 타임라인
- **06 EVENT PROGRAM** : 일시·장소 카드, 진행 순서 타임라인, 주요 이벤트
- **07 RBG AWARDS** : 시상 부문, 수상자·기록(입력 시 공개)
- **08 2027 PROMISE** : 새해 다짐 / 목표 공유 / 응원 메시지 작성·목록·필터·더 보기·응원(하트)
- **09 GALLERY** : 사진/영상 필터, 라이트박스(키보드 ←/→/Esc), mp4·YouTube 지원
- **10 ENDING** : WE ARE RBG, ONE TEAM. ONE DREAM. ONE FUTURE., 공식 연락처, SNS 공유(페이스북 / X / 밴드 / 링크 복사 / 기기 공유)
- **FOOTER** : 브랜드 정보, CONTACT, 저작권
- 연락처: 전화 `tel:01048111678`, 이메일 `mailto:nautica7007@naver.com` (ENDING · FOOTER · 프로그램 '행사 문의' 버튼)
- 반응형(PC / 태블릿 / 모바일), 페이지 내 메뉴 이동, 스크롤 진행 바, 스크롤 등장 애니메이션, GSAP ScrollTrigger 타이포 패럴랙스, `prefers-reduced-motion` 대응

## 파일 구조

```
index.html          마크업 (연락처 · 푸터 문구 포함)
css/style.css       스타일
js/content.js       ★ 콘텐츠 설정 파일 (문구 · 일정 · 수상 · 갤러리)
js/main.js          인터랙션
images/favicon.svg  파비콘
```

## 콘텐츠 수정 방법

`js/content.js` 한 파일만 수정하면 됩니다.

- `event` : 행사 일시 · 장소
- `hero.video` : 메인 배경 영상(mp4) 경로
- `message` : 신년사 · 경영 방향 · 핵심 메시지
- `vision`, `leaders`, `branches`, `story`, `program`, `highlights`, `awards`, `gallery`

사진/영상 파일은 프로젝트에 올린 뒤 경로(예: `images/gallery/01.jpg`)를 넣습니다.

## 데이터 (브라우저 localStorage)

새해 다짐 게시판 `2027 PROMISE` 는 서버 API 없이 사용자의 브라우저 `localStorage` 에 저장됩니다.

| 저장 키 | 내용 |
| --- | --- |
| `rbg2027_promises` | 다짐 글 목록 (JSON 배열) |
| `rbg2027_cheered` | 응원(하트)을 누른 글 ID 목록 (중복 응원 방지용) |

다짐 글 레코드 필드

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| id | text | 고유 ID (`p_…`) |
| name | text | 작성자 이름 (최대 20자) |
| team | text | 소속 지점/팀 (최대 30자) |
| category | text | 새해 다짐 / 목표 공유 / 응원 메시지 |
| message | text | 내용 (최대 200자) |
| cheers | number | 응원 수 |
| created_at | number | 작성 시각 (epoch ms) |

- 글과 응원은 **작성한 브라우저(기기)에만** 저장되며, 다른 사람의 화면에는 보이지 않습니다.
- 브라우저 데이터를 지우면 작성한 글이 함께 사라집니다.
- 시크릿 모드 등 저장이 막힌 환경에서는 화면에는 표시되지만 새로고침 시 사라집니다.

## 행사 일시 · 장소 (확정)

- 행사 일시: **2027년 1월 14일 (목)** — 화면에는 `2027. 01. 14` 로 표시
- 행사 장소: **연세대 백주년기념관**

## 아직 채워지지 않은 내용 (확정 정보 필요)

- 대표이사 신년사 · 경영 방향 · 비전 세부 문구 → 현재는 **초안 문구**
- 프로그램 순서 · 시간, 시상 부문 → 현재는 **예시 구성**
- 경영진/리더 이름 · 사진, 지점 정보, 수상자
- 메인 영상, 갤러리 사진 · 영상, RBG 공식 로고 이미지(현재는 텍스트 로고)

## PRD 대비 차이 / 미구현

- **React / Next.js 미사용** : 정적 HTML · CSS · JavaScript + GSAP 으로 구현
- **관리자 콘텐츠 수정 화면 없음** : 로그인 기반 관리자 페이지 대신 `js/content.js` 파일 수정 방식
- **다짐 글 관리 화면 없음** : 브라우저 `localStorage` 저장 방식이라 작성자 기기별로만 남고, 운영자가 전체 글을 모아 보거나 삭제할 수 없습니다
- **카카오톡 공유 미포함** : 카카오 개발자 앱 키가 필요 (기기 공유 버튼으로 대체 가능)
- **HTTPS / 배포** : GitHub Pages 로 배포 — https://nautica7007-cloud.github.io/rbg-2027-kickoff/

## 다음 단계 제안

1. 확정된 신년사 · 프로그램 · 시상 내용 반영
2. 로고 · 인물 사진 · 메인 영상 · 갤러리 자료 반영
3. 공유 미리보기 이미지(og:image) 추가
4. 필요 시 관리자 전용 페이지 + 접근 제한 추가
