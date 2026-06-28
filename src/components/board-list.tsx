"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import CatPill from "@/components/cat-pill";
import Avatar from "@/components/avatar";
import type { Post } from "@/lib/types";

export default function BoardList({
  posts,
  categories,
  canWrite,
}: {
  posts: Post[];
  categories: string[];
  canWrite: boolean;
}) {
  const [cat, setCat] = useState("전체");
  const [sort, setSort] = useState<"최신순" | "인기순">("최신순");

  const filtered = useMemo(() => {
    let arr = cat === "전체" ? [...posts] : posts.filter((p) => p.category === cat);
    if (sort === "인기순") arr = [...arr].sort((a, b) => b.likes - a.likes);
    return [...arr].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  }, [cat, sort, posts]);

  return (
    <>
      <div className="board-bar">
        <div className="board-stats">
          <div className="bstat">
            <strong>{posts.length * 7 + 4}</strong>
            <span>오늘의 글</span>
          </div>
          <div className="bstat-div"></div>
          <div className="bstat">
            <strong>3,284</strong>
            <span>함께하는 부모</span>
          </div>
          <div className="bstat-div"></div>
          <div className="bstat">
            <strong>12,907</strong>
            <span>나눈 이야기</span>
          </div>
        </div>
        <Link className="btn-primary" href={canWrite ? "/board/write" : "/login?next=/board/write"}>
          <span style={{ fontSize: 22, lineHeight: 1 }}>✎</span> 글쓰기
        </Link>
      </div>

      <div className="board-controls">
        <div className="filter-row" style={{ margin: 0, justifyContent: "flex-start" }}>
          {categories.map((c) => (
            <button key={c} className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <div className="sort-toggle">
          {(["최신순", "인기순"] as const).map((s) => (
            <button key={s} className={sort === s ? "active" : ""} onClick={() => setSort(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="post-list">
        {filtered.length === 0 && <p className="empty-state">아직 글이 없어요. 첫 이야기를 남겨주세요 :)</p>}
        {filtered.map((p, i) => (
          <Link
            key={p.id}
            href={`/board/${p.id}`}
            className="post-row"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            {p.pinned && <div className="pin-flag">📌 고정</div>}
            <Avatar emoji={p.avatar} bg={p.avatarBg} />
            <div className="post-main">
              <div className="post-row-top">
                <CatPill cat={p.category} size="sm" />
                {p.bookTag && <span className="book-tag">📚 {p.bookTag}</span>}
              </div>
              <h3 className="post-title">{p.title}</h3>
              <p className="post-excerpt">{p.body}</p>
              <div className="post-meta">
                <span className="pm-author">{p.author}</span>
                <span>·</span>
                <span>{p.date}</span>
              </div>
            </div>
            <div className="post-counts">
              <div className="pc">
                <span className="pc-ic">♥</span>
                {p.likes}
              </div>
              <div className="pc">
                <span className="pc-ic">💬</span>
                {p.comments}
              </div>
              <div className="pc pc-views">
                <span className="pc-ic">👁</span>
                {p.views}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
