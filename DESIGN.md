# 책장너머 · 디자인 시스템

그림책 육아 사이트의 디자인 가이드. 새 화면·컴포넌트를 만들 때 이 문서의 토큰과 클래스를 **먼저 재사용**하고, 없을 때만 새로 만든다. 모든 정의는 `src/app/globals.css` (약 1,300줄)에 있다.

## 톤 & 무드
- **따뜻한 파스텔 + 손그림** 그림책 감성. 크림 배경, 테라코타 포인트, 둥근 모서리, 종이 질감.
- 부드럽고 통통 튀는 애니메이션(흔들·둥실), 한글 손글씨 폰트.
- 한글 가독성: `body`에 `word-break: keep-all` + `text-wrap: pretty` 적용. 줄바꿈을 단어 단위로.

---

## 1. 디자인 토큰 (CSS 변수)

`:root`에 정의, `[data-palette]`로 4종 전환. 색은 **항상 변수로** 참조한다 (하드코딩 hex 지양).

### 색상
| 변수 | 크림(기본) | 용도 |
|---|---|---|
| `--bg` | `#FBF4E6` | 페이지 배경 |
| `--bg-soft` | `#F5E9D2` | 살짝 진한 배경(섹션·칩) |
| `--bg-card` | `#FFFDF7` | 카드 배경 |
| `--paper` | `#FFF8EA` | 입력창·아주 옅은 면 |
| `--ink` | `#4A382B` | 본문 글자(진한 브라운) |
| `--ink-soft` | `#8C7558` | 보조 글자 |
| `--ink-faint` | `#B9A488` | 흐린 글자(메타·캡션) |
| `--accent` | `#E48A5E` | 포인트(테라코타) |
| `--accent-deep` | `#C26743` | 진한 포인트(강조 텍스트) |
| `--leaf` `--sky` `--plum` `--sun` | 세이지/하늘/자두/햇살 | 보조 컬러 |
| `--line` | `#E0CDA8` | 테두리·구분선 |
| `--shelf` `--shelf-deep` | 나무색 | 책장 선반 |

### 타이포그래피
| 변수 | 폰트 | 용도 |
|---|---|---|
| `--font-display` | **Jua** | 제목·헤딩·버튼 |
| `--font-hand` | **Gaegu** | 손글씨 톤 문구(`.handnote`, 리드) |
| `--font-body` | **Gowun Dodum** | 본문·메타 |

- 폰트는 `layout.tsx`의 Google Fonts `<link>`로 로드(7종: Gaegu, Jua, Gowun Dodum, Dongle, Hi Melody, Single Day, Gowun Batang).
- 헤딩 `h1~h4`는 기본적으로 `--font-display`, `font-weight: 400`.

### 형태 · 그림자
| 변수 | 값 | 용도 |
|---|---|---|
| `--radius` | `18px` | 기본 둥근 모서리 |
| `--radius-lg` | `28px` | 카드·큰 블록 |
| `--shadow-soft` | 옅은 그림자 | 칩·작은 카드 |
| `--shadow-card` | 중간 그림자 | 카드 hover·강조 |
| `--shadow-book` | 진한 그림자 | 책 표지 입체감 |

---

## 2. 팔레트 · 폰트 전환

`<html>` 또는 `<body>`의 데이터 속성으로 전체 테마를 바꾼다. 현재 `layout.tsx`에서 `data-palette="cream" data-font="rounded"` 고정.

```html
<html data-palette="cream" data-font="rounded">
```

- **팔레트**: `cream`(기본) · `lavender` · `mint` · `peach`
- **폰트**: `rounded`(둥글둥글/기본) · `handy`(손글씨 Hi Melody) · `storybook`(동화책 Gowun Batang) · `bouncy`(통통이 Dongle)

> 테마 선택 UI를 붙이려면 클라이언트에서 `document.documentElement.dataset.palette = '...'` 만 바꾸면 된다. (샘플의 Tweaks 패널은 의도적으로 제외함.)

---

## 3. 애니메이션 (@keyframes 15종)

| 이름 | 효과 | 적용처 |
|---|---|---|
| `swing` | 좌우로 살랑 회전 | 히어로 강조어, 화살표 |
| `bookfloat` | 위아래로 둥실(`--rot` 변수로 회전각) | 히어로 떠다니는 책 `.float-book` |
| `idleBook` | 미세한 흔들(`--baseRot`·`--delay`) | 선반 위 책 `.shelf-book` |
| `detailFloat` | 표지 떠오름 | 상세 표지 |
| `floaty` `drift` | 달·구름 | 히어로 배경 |
| `pageIn` | 페이지 진입(아래→제자리) | `.page-wrap` |
| `pageWash` `pageLeaf` | 페이지 넘김 워시 | 라우트 전환 오버레이 |
| `fall` | 꽃잎 낙하 | `.petal` (홈) |
| `marquee` | 텍스트 흐름 | `.scroll-marquee` |
| `heartPop` | 하트 팝 | 좋아요 `.like-btn.on` |
| `blob` | 말랑 변형 | 아바타·아이콘 |
| `postIn` | 목록 진입 | 게시글·댓글 |
| `blink` `blink-eye` | 로고 눈 깜빡 | 브랜드 마크 |

**CSS 변수 인라인 패턴** (회전각 등을 항목별로): TSX에서 `style={{ "--rot": "-8deg" } as CSSProperties}` 로 캐스팅해 넘긴다.

---

## 4. 핵심 컴포넌트 클래스

새로 만들기 전에 아래를 우선 재사용한다.

### 레이아웃
- `.container` — 최대 1280px, 좌우 패딩 48px(모바일 20px)
- `.page-wrap` — 페이지 진입 애니메이션 래퍼(layout이 감쌈)
- `.page-header` — 가운데 정렬 페이지 상단(eyebrow + h1 + handnote)
- `.eyebrow` — 양옆 선이 달린 작은 라벨
- `.section-title` — 큰 섹션 제목
- `.handnote` — 손글씨 톤 부연 문구

### 버튼
- `.btn-primary` — 진한(ink) 알약 버튼(주 CTA)
- `.btn-ghost` — 점선 테두리 보조 버튼
- `.chip` / `.chip.active` — 필터·태그 버튼
- `.nav-cta` — 네비 우측 강조 버튼

### 카드 · 콘텐츠
- `.book-cover` — 3D 책 표지(`<BookCover>` 컴포넌트가 사용). `cover-art-rich` + `cover-title` + `cover-author`
- `.shelf-row` / `.shelf-board` / `.shelf-book` — 책장 그리드(6열) + 나무 선반
- `.column-card` (`.featured` = 2칸) — 썸네일 카드. `.cthumb` `.ctag` `.cbody` `.cexcerpt` `.cmeta`
- `.section-block` — 상세 정보 블록(아이콘 헤딩 `.ic`)
- `.tip-card` — 점선 강조 박스(편지 아이콘)
- `.read-card` / `.read-grid` — 그림책 읽기 외부 링크 카드
- `.detail-tag` + `.age-0/3/5/7` — 연령 배지(색상 구분)

### 게시판
- `.board-bar` `.board-stats` `.bstat` — 상단 통계 바
- `.post-row` — 글 목록 행(`.pin-flag` 고정, `.post-counts`)
- `.cat-pill` — 카테고리 배지(`<CatPill>`, 색은 컴포넌트가 매핑)
- `.avatar` — 이모지 아바타(`<Avatar>`)
- `.pd-card` `.pd-title` `.pd-body` — 글 상세
- `.like-btn` (`.on`) `.share-btn` — 액션 버튼
- `.comment` `.comment-write` — 댓글
- `.write-card` `.write-input` `.write-textarea` — 글쓰기 폼

### 인증 · 관리자 (신규)
- `.auth-page` `.auth-card` `.oauth-btn`(`.kakao`) `.auth-divider` `.auth-error` — 로그인/회원가입
- `.admin-page` `.admin-card` `.admin-nav` `.admin-row` — 관리자
- `.nav-auth` `.nav-user` `.nav-login` — 네비 세션 영역
- `.empty-state` — 빈 목록 안내

---

## 5. 반응형

브레이크포인트: **900px**(태블릿/모바일), **560px**(소형).
- 900px↓: 네비 줄바꿈·CTA 숨김, 히어로/상세 1열, 책장 3열, 카드 1열, 푸터 2열
- 560px↓: 책장·큐레이션 2열, 푸터 1열, 히어로 제목 축소

새 그리드를 만들 때 이 두 지점에서 1열로 무너지는지 반드시 확인한다.

---

## 6. 컨벤션

1. **색·폰트·반경·그림자는 변수로**. hex/px 하드코딩은 표지 그라데이션처럼 데이터에 종속된 값만 예외.
2. **서버 컴포넌트 기본**, 상호작용(필터·정렬·좋아요·댓글·꽃잎·네비 active)만 작은 client island로 분리. 함수를 경계 너머로 넘기지 말고 `<Link>` 사용.
3. **순수 SVG/표지는 서버 컴포넌트** 유지(`cover-art.tsx`에 `'use client'` 금지).
4. `Math.random()`을 쓰는 컴포넌트(`Particles`)는 client-only + mount 후 생성으로 하이드레이션 불일치 회피, 홈에서만 마운트.
5. 이미지: 외부 이미지는 `next/image` + `next.config.ts`의 `remotePatterns`에 호스트 등록. 책 표지는 SVG라 불필요.
6. 디자인 원본은 `sample/`(빌드 제외). 픽셀 비교가 필요하면 `sample/screenshots/` 참고.
