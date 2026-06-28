// ============================================================
// 데이터 조회 레이어
// 환경변수(NEXT_PUBLIC_SUPABASE_URL)가 있으면 Supabase에서 읽고,
// 없으면 픽스처로 폴백합니다. → Supabase 설정 전후 모두 동작.
// 게시판(posts)은 Phase 5에서 DB 쓰기/읽기를 담당합니다.
// ============================================================
import {
  BOOKS,
  COLUMNS,
  POSTS,
  READ_CATEGORIES,
  READ_LINKS,
} from "@/lib/fixtures";
import type {
  Book,
  Column,
  Post,
  ReadCategoryWithLinks,
} from "@/lib/types";
import { createClient } from "@/lib/supabase/server";

const isDbEnabled = () => !!process.env.NEXT_PUBLIC_SUPABASE_URL;

/* eslint-disable @typescript-eslint/no-explicit-any */

function rowToBook(r: any): Book {
  return {
    id: r.id,
    title: r.title,
    author: r.author,
    age: r.age ?? [],
    theme: r.theme ?? "",
    cover: {
      bg: r.cover_bg,
      art: r.cover_art,
      titleColor: r.cover_title_color,
      image: r.cover_image ?? null,
    },
    synopsis: { lead: r.synopsis_lead ?? "", body: r.synopsis_body ?? "" },
    pages: r.pages ?? [],
    charms: r.charms ?? [],
    tip: r.tip ?? "",
    isbn: r.isbn ?? null,
    publisher: r.publisher ?? null,
  };
}

function rowToColumn(r: any): Column {
  return {
    id: r.id,
    category: r.category,
    title: r.title,
    excerpt: r.excerpt ?? "",
    image: r.image ?? "",
    author: r.author,
    role: r.role ?? "",
    date: r.published_date ?? "",
    readTime: r.read_time ?? "",
    featured: r.featured,
    body: r.body ?? [],
  };
}

export async function getBooks(): Promise<Book[]> {
  if (!isDbEnabled()) return BOOKS;
  const sb = await createClient();
  const { data } = await sb.from("books").select("*").order("sort_order");
  return data?.length ? data.map(rowToBook) : BOOKS;
}

export async function getBook(id: string): Promise<Book | null> {
  if (!isDbEnabled()) return BOOKS.find((b) => b.id === id) ?? null;
  const sb = await createClient();
  const { data } = await sb.from("books").select("*").eq("id", id).maybeSingle();
  return data ? rowToBook(data) : (BOOKS.find((b) => b.id === id) ?? null);
}

export async function getColumns(): Promise<Column[]> {
  if (!isDbEnabled()) return COLUMNS;
  const sb = await createClient();
  const { data } = await sb.from("columns").select("*").order("sort_order");
  return data?.length ? data.map(rowToColumn) : COLUMNS;
}

export async function getColumn(id: string): Promise<Column | null> {
  if (!isDbEnabled()) return COLUMNS.find((c) => c.id === id) ?? null;
  const sb = await createClient();
  const { data } = await sb.from("columns").select("*").eq("id", id).maybeSingle();
  return data ? rowToColumn(data) : (COLUMNS.find((c) => c.id === id) ?? null);
}

export async function getFeaturedColumn(): Promise<Column> {
  const cols = await getColumns();
  return cols.find((c) => c.featured) ?? cols[0];
}

export async function getReadCategories(): Promise<ReadCategoryWithLinks[]> {
  if (!isDbEnabled()) {
    return READ_CATEGORIES.map((cat) => ({
      ...cat,
      links: READ_LINKS.filter((l) => l.categoryId === cat.id),
    }));
  }
  const sb = await createClient();
  const [{ data: cats }, { data: links }] = await Promise.all([
    sb.from("read_categories").select("*").order("sort_order"),
    sb.from("read_links").select("*").order("sort_order"),
  ]);
  if (!cats?.length) {
    return READ_CATEGORIES.map((cat) => ({
      ...cat,
      links: READ_LINKS.filter((l) => l.categoryId === cat.id),
    }));
  }
  return cats.map((cat: any) => ({
    id: cat.id,
    label: cat.label,
    description: cat.description ?? "",
    icon: cat.icon ?? "📚",
    links: (links ?? [])
      .filter((l: any) => l.category_id === cat.id)
      .map((l: any) => ({
        id: l.id,
        categoryId: l.category_id,
        title: l.title,
        url: l.url,
        description: l.description ?? "",
        thumbnail: l.thumbnail,
        age: l.age ?? [],
      })),
  }));
}

// ---- 게시판: Phase 5에서 DB 연동. 그 전엔 픽스처. ----
function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "방금";
  if (m < 60) return `${m}분 전`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}시간 전`;
  const d = Math.floor(h / 24);
  if (d === 1) return "어제";
  return `${d}일 전`;
}

export async function getBoardPosts(
  category = "전체",
  sort: "최신순" | "인기순" = "최신순",
): Promise<Post[]> {
  if (!isDbEnabled()) {
    let arr = category === "전체" ? [...POSTS] : POSTS.filter((p) => p.category === category);
    if (sort === "인기순") arr = arr.sort((a, b) => b.likes - a.likes);
    return arr.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  }
  const sb = await createClient();
  let q = sb.from("posts_with_counts").select("*");
  if (category !== "전체") q = q.eq("category", category);
  q = sort === "인기순" ? q.order("like_count", { ascending: false }) : q.order("created_at", { ascending: false });
  const { data } = await q;
  const posts = (data ?? []).map(
    (r: any): Post => ({
      id: r.id,
      category: r.category,
      title: r.title,
      author: r.author_name ?? "익명",
      avatar: r.avatar ?? "🙂",
      avatarBg: r.avatar_bg ?? "#E8B65A",
      date: relativeTime(r.created_at),
      likes: Number(r.like_count ?? 0),
      comments: Number(r.comment_count ?? 0),
      views: r.views ?? 0,
      pinned: r.pinned,
      bookTag: r.book_tag,
      body: r.body,
    }),
  );
  return posts.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
}

export async function getPost(id: string): Promise<Post | null> {
  if (!isDbEnabled()) return POSTS.find((p) => p.id === id) ?? null;
  const sb = await createClient();
  const { data: r } = await sb.from("posts_with_counts").select("*").eq("id", id).maybeSingle();
  if (!r) return null;

  const { data: { user } } = await sb.auth.getUser();
  let liked = false;
  if (user) {
    const { data: likeRow } = await sb
      .from("post_likes")
      .select("post_id")
      .eq("post_id", id)
      .eq("user_id", user.id)
      .maybeSingle();
    liked = !!likeRow;
  }

  const { data: commentRows } = await sb
    .from("comments")
    .select("id, body, created_at, profiles(display_name, avatar, avatar_bg)")
    .eq("post_id", id)
    .order("created_at", { ascending: true });

  return {
    id: r.id,
    category: r.category,
    title: r.title,
    author: r.author_name ?? "익명",
    avatar: r.avatar ?? "🙂",
    avatarBg: r.avatar_bg ?? "#E8B65A",
    date: relativeTime(r.created_at),
    likes: Number(r.like_count ?? 0),
    comments: Number(r.comment_count ?? 0),
    views: r.views ?? 0,
    pinned: r.pinned,
    bookTag: r.book_tag,
    body: r.body,
    authorId: r.author_id,
    liked,
    comments_list: (commentRows ?? []).map((c: any) => ({
      id: c.id,
      author: c.profiles?.display_name ?? "익명",
      avatar: c.profiles?.avatar ?? "🙂",
      avatarBg: c.profiles?.avatar_bg ?? "#E8B65A",
      body: c.body,
      date: relativeTime(c.created_at),
      likes: 0,
    })),
  };
}
