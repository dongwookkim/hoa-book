# CLAUDE.md

책장너머 — 그림책 육아 사이트. 작업 전 이 파일과 `DESIGN.md`를 먼저 본다.

## 스택
- **Next.js 16** (App Router, TypeScript, Turbopack), **React 19**
- **Supabase** (Postgres + Auth) — 콘텐츠 DB + 게시판 + 인증
- **Tailwind 미사용**. 디자인은 수기 CSS 변수 기반(`src/app/globals.css`). 유틸리티 클래스 추가 금지.
- 패키지: npm

## 명령어
```bash
npm run dev     # 개발 (http://localhost:3000)
npm run build   # 프로덕션 빌드 + 타입체크
npm run lint    # ESLint
npm run seed    # 픽스처 → Supabase 적재 (.env.local 필요)
```
변경 후 최소 `npm run build`(타입+컴파일)와 `npm run lint`로 검증한다.

## 데모 ↔ DB 자동 전환 (중요)
`NEXT_PUBLIC_SUPABASE_URL` 환경변수 유무로 동작이 갈린다.
- **없으면(데모)**: `src/lib/fixtures.ts` 샘플 데이터로 동작. 로그인·게시판 쓰기·관리자는 비활성/우회.
- **있으면(라이브)**: Supabase에서 조회·쓰기.

분기 지점: `src/lib/queries.ts`의 `isDbEnabled()`, `src/lib/session.ts`, `src/proxy.ts`, 그리고 페이지의 `LIVE` 상수(예: `board/[id]`, `board/write`, `admin/layout`).
**새 기능은 두 모드 모두에서 깨지지 않게** 한다(라이브 분기 + 픽스처 폴백).

## 구조
```
src/
  app/            라우트: / books columns read board login signup auth admin
  components/     Nav/Footer/BookCover/CoverArt(SVG) + client island(필터·좋아요·댓글·꽃잎)
  lib/
    fixtures.ts   데모·시드용 콘텐츠 (BOOKS/COLUMNS/POSTS/READ_*)
    types.ts      도메인 타입 (DB 행과 1:1)
    queries.ts    데이터 조회 (DB↔픽스처 분기). 페이지는 이 모듈만 의존
    session.ts    로그인 사용자 조회
    actions/      서버 액션: board.ts(글·댓글·좋아요), admin.ts(콘텐츠 등록)
    supabase/     client.ts(브라우저) server.ts(서버) middleware.ts(세션갱신)
  proxy.ts        Supabase 세션 갱신 (Next16: middleware→proxy)
supabase/migrations/0001_init.sql   스키마·RLS·트리거·뷰
scripts/seed.ts
sample/           참고용 원본 디자인 (빌드·린트 제외, 수정 금지)
```

## 규칙
- **서버 컴포넌트 기본**. 상호작용만 작은 client island(`"use client"`)로 분리. 경계 너머로 함수 전달 금지 → `<Link>`/server action 사용.
- 데이터 접근은 페이지에서 직접 Supabase 호출하지 말고 **`lib/queries.ts` 헬퍼**를 쓴다. 쓰기는 **`lib/actions/*`** 서버 액션.
- 인증 판단은 항상 `getUser()` (절대 `getSession()` 아님). 쓰기 액션은 서버에서 재검증하고 RLS가 2차 방어선.
- 디자인은 `globals.css` 변수·기존 클래스 재사용. 세부는 `design.md`.
- 순수 SVG/표지(`cover-art.tsx`)는 서버 컴포넌트 유지(`'use client'` 금지). `Math.random` 쓰는 건 client-only+mount 후.
- `sample/`은 디자인 참고용 원본 — 빌드 대상 아님, 건드리지 않는다.

## Supabase 셋업 (사용자 작업, 미완료)
실제 백엔드 연결 절차는 `README.md` 참고: 프로젝트 생성 → `.env.local` → `0001_init.sql` 실행 → `npm run seed` → OAuth(Google/Kakao) → `profiles.is_admin=true`로 첫 관리자 지정.
