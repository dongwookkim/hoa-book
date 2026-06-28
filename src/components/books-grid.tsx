"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CSSProperties } from "react";
import BookCover from "@/components/book-cover";
import type { Book } from "@/lib/types";

const ROW_ROT = [-2, 1, -1, 2, -0.5, 1.5];

export default function BooksGrid({ books, filters }: { books: Book[]; filters: string[] }) {
  const [filter, setFilter] = useState("전체");

  const filtered = useMemo(
    () => (filter === "전체" ? books : books.filter((b) => b.age.includes(filter))),
    [filter, books],
  );

  const rows: Book[][] = [];
  for (let i = 0; i < filtered.length; i += 6) rows.push(filtered.slice(i, i + 6));

  return (
    <>
      <div className="filter-row">
        {filters.map((f) => (
          <button key={f} className={`chip ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <section className="container bookshelf">
        {rows.length === 0 && (
          <p className="empty-state">이 연령에는 아직 책이 없어요. 곧 들어올게요 :)</p>
        )}
        {rows.map((row, ri) => (
          <div key={ri}>
            <div className="shelf-row">
              {row.map((b, i) => (
                <Link
                  key={b.id}
                  href={`/books/${b.id}`}
                  className="shelf-book"
                  style={
                    {
                      "--delay": `${i * 0.3}s`,
                      "--baseRot": `${ROW_ROT[i % 6]}deg`,
                      transform: `rotate(${ROW_ROT[i % 6]}deg)`,
                    } as CSSProperties
                  }
                >
                  <BookCover book={b} />
                  <div style={{ textAlign: "center", marginTop: 14, fontFamily: "var(--font-display)", fontSize: 15, color: "var(--ink)" }}>
                    {b.title}
                  </div>
                  <div style={{ textAlign: "center", fontFamily: "var(--font-body)", fontSize: 12, color: "var(--ink-faint)", marginTop: 2 }}>
                    {b.author}
                  </div>
                </Link>
              ))}
              {Array.from({ length: 6 - row.length }).map((_, i) => (
                <div key={`pad-${i}`}></div>
              ))}
            </div>
            <div className="shelf-board"></div>
          </div>
        ))}
      </section>
    </>
  );
}
