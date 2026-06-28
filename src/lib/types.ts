// ============================================================
// 도메인 타입 — Supabase 행 모양과 1:1 대응
// ============================================================

export type CoverArtType =
  | "cloud-bread" | "candy" | "doll-poop" | "moon-hello" | "monsters"
  | "apple" | "circle" | "bear-hunt" | "cat" | "caterpillar"
  | "rabbits" | "watermelon";

export interface BookPage {
  img: string;
  caption: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  age: string[];
  theme: string;
  cover: {
    bg: string;
    art: CoverArtType;
    titleColor: string;
    // 도서 API로 가져온 실제 표지 이미지 URL. 있으면 SVG 대신 이 이미지를 씀.
    image?: string | null;
  };
  synopsis: {
    lead: string;
    body: string;
  };
  pages: BookPage[];
  charms: string[];
  tip: string;
  // 도서 API 보강 메타데이터 (선택)
  isbn?: string | null;
  publisher?: string | null;
}

export type ColumnBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "blockquote"; text: string };

export interface Column {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  role: string;
  date: string;
  readTime: string;
  featured?: boolean;
  body: ColumnBlock[];
}

export interface ReadCategory {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export interface ReadLink {
  id: string;
  categoryId: string;
  title: string;
  url: string;
  description: string;
  thumbnail: string | null;
  age: string[];
}

export interface ReadCategoryWithLinks extends ReadCategory {
  links: ReadLink[];
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  avatarBg: string;
  body: string;
  date: string;
  likes: number;
}

export interface Post {
  id: string;
  category: string;
  title: string;
  author: string;
  avatar: string;
  avatarBg: string;
  date: string;
  likes: number;
  comments: number;
  views: number;
  pinned: boolean;
  bookTag: string | null;
  body: string;
  authorId?: string;
  liked?: boolean;
  comments_list?: Comment[];
}

export interface SessionUser {
  id: string;
  displayName: string;
  avatar: string;
  avatarBg: string;
  isAdmin: boolean;
}
