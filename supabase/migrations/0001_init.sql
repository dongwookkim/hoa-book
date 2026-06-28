-- ============================================================
-- 책장너머 — 초기 스키마 + RLS + 함수/트리거
-- Supabase SQL Editor 또는 `supabase db push`로 적용하세요.
-- ============================================================

-- ===== profiles (auth.users와 1:1) =====
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '익명',
  avatar text not null default '🙂',
  avatar_bg text not null default '#E8B65A',
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

-- ===== books (그림책 소개) =====
create table if not exists public.books (
  id text primary key,
  title text not null,
  author text not null,
  age text[] not null default '{}',
  theme text,
  cover_bg text not null,
  cover_art text not null,
  cover_title_color text not null default '#4A382B',
  cover_image text,
  isbn text,
  publisher text,
  synopsis_lead text,
  synopsis_body text,
  pages jsonb not null default '[]',
  charms text[] not null default '{}',
  tip text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ===== columns (컬럼) =====
create table if not exists public.columns (
  id text primary key,
  category text not null,
  title text not null,
  excerpt text,
  image text,
  author text not null,
  role text,
  published_date text,
  read_time text,
  body jsonb not null default '[]',
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ===== 그림책 읽기 (외부 링크 모음) =====
create table if not exists public.read_categories (
  id text primary key,
  label text not null,
  description text,
  icon text not null default '📚',
  sort_order int not null default 0
);
create table if not exists public.read_links (
  id uuid primary key default gen_random_uuid(),
  category_id text not null references public.read_categories(id) on delete cascade,
  title text not null,
  url text not null,
  description text,
  thumbnail text,
  age text[] not null default '{}',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ===== 게시판 =====
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  category text not null,
  title text not null,
  body text not null,
  book_tag text,
  pinned boolean not null default false,
  views int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.post_likes (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create index if not exists comments_post_idx on public.comments(post_id);
create index if not exists posts_category_idx on public.posts(category);
create index if not exists posts_created_idx on public.posts(created_at desc);

-- ===== 게시판 목록용 뷰 (작성자 정보 + 집계) =====
create or replace view public.posts_with_counts as
select
  p.*,
  pr.display_name as author_name,
  pr.avatar,
  pr.avatar_bg,
  (select count(*) from public.post_likes l where l.post_id = p.id) as like_count,
  (select count(*) from public.comments c where c.post_id = p.id) as comment_count
from public.posts p
join public.profiles pr on pr.id = p.author_id;

-- ============================================================
-- 함수 / 트리거
-- ============================================================

-- 관리자 여부
create or replace function public.is_admin() returns boolean
language sql security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

-- 가입 시 프로필 자동 생성
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'name',
      new.raw_user_meta_data->>'full_name',
      split_part(new.email, '@', 1),
      '익명'
    )
  )
  on conflict do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users for each row execute function public.handle_new_user();

-- 조회수 증가 (작성자 전용 update 정책 우회)
create or replace function public.increment_post_views(p_id uuid)
returns void language sql security definer set search_path = public as $$
  update public.posts set views = views + 1 where id = p_id;
$$;

-- ============================================================
-- RLS
-- ============================================================
alter table public.profiles enable row level security;
alter table public.books enable row level security;
alter table public.columns enable row level security;
alter table public.read_categories enable row level security;
alter table public.read_links enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.post_likes enable row level security;

-- 공개 읽기
create policy "read profiles" on public.profiles for select using (true);
create policy "read books" on public.books for select using (true);
create policy "read columns" on public.columns for select using (true);
create policy "read rcats" on public.read_categories for select using (true);
create policy "read rlinks" on public.read_links for select using (true);
create policy "read posts" on public.posts for select using (true);
create policy "read comments" on public.comments for select using (true);
create policy "read likes" on public.post_likes for select using (true);

-- 프로필: 본인만 관리
create policy "insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "update own profile" on public.profiles for update using (auth.uid() = id);

-- 게시글: 로그인 사용자 작성, 작성자만 수정/삭제
create policy "auth insert post" on public.posts for insert with check (auth.uid() = author_id);
create policy "author update post" on public.posts for update using (auth.uid() = author_id);
create policy "author delete post" on public.posts for delete using (auth.uid() = author_id);

-- 댓글
create policy "auth insert comment" on public.comments for insert with check (auth.uid() = author_id);
create policy "author delete comment" on public.comments for delete using (auth.uid() = author_id);

-- 좋아요: 본인만 토글
create policy "auth like" on public.post_likes for insert with check (auth.uid() = user_id);
create policy "auth unlike" on public.post_likes for delete using (auth.uid() = user_id);

-- 콘텐츠 쓰기: 관리자만
create policy "admin write books" on public.books for all using (public.is_admin()) with check (public.is_admin());
create policy "admin write columns" on public.columns for all using (public.is_admin()) with check (public.is_admin());
create policy "admin write rcats" on public.read_categories for all using (public.is_admin()) with check (public.is_admin());
create policy "admin write rlinks" on public.read_links for all using (public.is_admin()) with check (public.is_admin());
