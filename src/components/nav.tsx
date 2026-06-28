"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { SessionUser } from "@/lib/types";

const ITEMS = [
  { href: "/", label: "홈", match: (p: string) => p === "/" },
  { href: "/columns", label: "컬럼", match: (p: string) => p.startsWith("/columns") },
  { href: "/books", label: "그림책 소개", match: (p: string) => p.startsWith("/books") },
  { href: "/read", label: "그림책 읽기", match: (p: string) => p.startsWith("/read") },
  { href: "/board", label: "게시판", match: (p: string) => p.startsWith("/board") },
];

export default function Nav({ user }: { user: SessionUser | null }) {
  const pathname = usePathname() || "/";

  return (
    <nav className="topnav">
      <Link href="/" className="brand">
        <div className="brand-mark">
          <span className="brand-eyes">
            <span></span>
            <span></span>
          </span>
        </div>
        <div className="brand-text">
          <span>책장너머</span>
          <small>BOOKSHELF&nbsp;BEYOND</small>
        </div>
      </Link>
      <div className="nav-menu">
        {ITEMS.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            className={`nav-item ${it.match(pathname) ? "active" : ""}`}
          >
            {it.label}
          </Link>
        ))}
        <div className="nav-auth">
          {user ? (
            <>
              {user.isAdmin && (
                <Link href="/admin/books" className="nav-login">
                  관리
                </Link>
              )}
              <Link href="/board/write" className="nav-cta">
                글쓰기 ✎
              </Link>
              <span className="nav-user">
                <span
                  className="avatar"
                  style={{ width: 32, height: 32, background: user.avatarBg, fontSize: 16 }}
                >
                  {user.avatar}
                </span>
                {user.displayName}
              </span>
              <a href="/auth/signout" className="nav-login">
                로그아웃
              </a>
            </>
          ) : (
            <Link href="/login" className="nav-cta">
              로그인 →
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
