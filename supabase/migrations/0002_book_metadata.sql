-- ============================================================
-- books 보강 메타데이터 — 도서 API(카카오 등)로 채우는 실제 표지/식별 정보
-- 0001을 이미 적용한 DB에도 안전하게 적용되도록 idempotent ALTER로 작성.
-- ============================================================
alter table public.books add column if not exists cover_image text;
alter table public.books add column if not exists isbn text;
alter table public.books add column if not exists publisher text;
