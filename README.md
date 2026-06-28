# 책장너머 · 그림책으로 시작하는 육아

그림책을 주제로 한 육아 도움 사이트. Next.js(App Router) + Supabase로 만들었습니다.

- **메뉴**: 홈 / 컬럼 / 그림책 소개 / 그림책 읽기(외부 추천 링크) / 사용자 게시판
- **콘텐츠**: 그림책·컬럼·읽기 링크는 Supabase DB에서 관리 (관리자 페이지 제공)
- **게시판**: 이메일·소셜 로그인 기반, 글/댓글/좋아요 영속화
- **디자인**: `sample/` 프로토타입(크림·테라코타 그림책 감성)을 그대로 이식

> **데모 모드**: `.env.local`이 없으면 `src/lib/fixtures.ts`의 샘플 데이터로 동작합니다.
> Supabase 환경변수를 채우면 자동으로 DB 연동으로 전환됩니다.

## 빠르게 실행 (데모 모드)

```bash
npm install
npm run dev      # http://localhost:3000
```

## 실제 백엔드 연결 (Supabase)

### 1. 프로젝트 생성 & 환경변수
1. [supabase.com](https://supabase.com)에서 새 프로젝트를 만듭니다.
2. `.env.local.example`을 `.env.local`로 복사하고 값을 채웁니다.
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — 프로젝트 Settings → API
   - `SUPABASE_SERVICE_ROLE_KEY` — 같은 화면의 service_role 키 (서버 전용)
   - `NEXT_PUBLIC_SITE_URL` — 로컬은 `http://localhost:3000`

### 2. 스키마 적용
Supabase 대시보드 → SQL Editor에 `supabase/migrations/0001_init.sql` 내용을 붙여넣고 실행합니다.
(테이블·RLS·트리거·뷰가 생성됩니다.)

### 3. 콘텐츠 시드
```bash
npm run seed     # books / columns / read_* 적재 (게시판 글은 비워둠)
```

### 4. 인증 설정
대시보드 → Authentication → Providers에서 **Email**을 켜고, 원하면 **Google / Kakao**를 활성화합니다.
- Redirect URL에 `http://localhost:3000/auth/callback`와 배포 도메인을 추가합니다.
- 소셜 로그인은 각 제공자(Google Cloud, Kakao Developers)에서 앱을 등록해야 합니다.

### 5. 관리자 지정
가입 후, 대시보드 → Table Editor → `profiles`에서 본인 행의 `is_admin`을 `true`로 바꾸면
`/admin`에서 그림책·컬럼·읽기 링크를 등록할 수 있습니다.

## 구조

```
src/
  app/            # 라우트 (home, books, columns, read, board, login, signup, auth, admin)
  components/     # Nav, Footer, BookCover, CoverArt(SVG), 게시판 island 등
  lib/
    fixtures.ts   # 데모/시드용 콘텐츠 데이터
    queries.ts    # 데이터 조회 (DB ↔ 픽스처 자동 전환)
    session.ts    # 로그인 사용자 조회
    actions/      # 서버 액션 (board, admin)
    supabase/     # 클라이언트(브라우저/서버/세션 갱신)
  proxy.ts        # Supabase 세션 갱신 미들웨어
supabase/
  migrations/0001_init.sql
scripts/seed.ts
sample/           # 참고용 디자인 프로토타입 (빌드 제외)
```

## 배포 (Vercel)
1. Vercel에 import 후 위 환경변수를 등록합니다.
2. Supabase Auth의 Redirect URL과 Site URL에 배포 도메인을 추가합니다.
