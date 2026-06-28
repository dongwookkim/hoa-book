"use client";

import { useState } from "react";
import { createBook, adminSearchBooks } from "@/lib/actions/admin";
import type { BookSearchResult } from "@/lib/book-search";

const ART_TYPES = [
  "cloud-bread", "candy", "doll-poop", "moon-hello", "monsters", "apple",
  "circle", "bear-hunt", "cat", "caterpillar", "rabbits", "watermelon",
];

// 신간 등록 폼 + 도서 검색 자동입력 (관리자 전용 client island)
export default function AdminBookForm({ searchEnabled }: { searchEnabled: boolean }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<BookSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // 폼에 자동 채울 값 (선택한 검색 결과)
  const [picked, setPicked] = useState<BookSearchResult | null>(null);

  async function runSearch() {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const r = await adminSearchBooks(query);
      setResults(r);
    } finally {
      setLoading(false);
    }
  }

  function pick(r: BookSearchResult) {
    setPicked(r);
  }

  return (
    <>
      {searchEnabled && (
        <div className="admin-card">
          <h2>도서 검색으로 채우기</h2>
          <p style={{ color: "var(--ink-faint)", fontSize: 13, margin: "0 0 12px" }}>
            제목이나 저자로 검색하면 실제 표지·ISBN·출판사를 자동으로 채웁니다.
          </p>
          <div className="admin-row" style={{ alignItems: "end" }}>
            <div style={{ flex: 1 }}>
              <label>검색어</label>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    runSearch();
                  }
                }}
                placeholder="예: 구름빵 백희나"
              />
            </div>
            <button type="button" className="btn-primary" onClick={runSearch} disabled={loading}>
              {loading ? "검색 중…" : "검색"}
            </button>
          </div>

          {searched && !loading && results.length === 0 && (
            <p className="empty-state" style={{ marginTop: 12 }}>
              검색 결과가 없어요. 다른 검색어를 시도해보세요.
            </p>
          )}

          {results.length > 0 && (
            <div className="book-search-results">
              {results.map((r) => (
                <button
                  type="button"
                  key={r.isbn || r.title}
                  className={`book-search-item ${picked?.isbn === r.isbn ? "active" : ""}`}
                  onClick={() => pick(r)}
                >
                  {r.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={r.thumbnail} alt="" loading="lazy" />
                  ) : (
                    <div className="book-search-noimg">📚</div>
                  )}
                  <div className="book-search-meta">
                    <strong>{r.title}</strong>
                    <span>{r.authors.join(", ")}</span>
                    <span className="bs-faint">{r.publisher}{r.datetime ? ` · ${r.datetime.slice(0, 10)}` : ""}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="admin-card">
        <h2>새 그림책 등록</h2>
        {picked && (
          <div className="auth-error" style={{ background: "#DDEACB", color: "#4B6E32" }}>
            ‘{picked.title}’의 표지·ISBN·출판사를 불러왔어요. 나머지 항목을 채워 등록하세요.
          </div>
        )}
        {/* key로 picked 변경 시 defaultValue를 다시 적용 */}
        <form action={createBook} key={picked?.isbn ?? "blank"}>
          <div className="admin-row">
            <div>
              <label>제목 *</label>
              <input name="title" required defaultValue={picked?.title ?? ""} />
            </div>
            <div>
              <label>저자</label>
              <input name="author" defaultValue={picked?.authors.join(", ") ?? ""} />
            </div>
          </div>
          <div className="admin-row">
            <div>
              <label>슬러그 ID (비우면 자동)</label>
              <input name="id" placeholder="cloud-bread" />
            </div>
            <div>
              <label>테마</label>
              <input name="theme" placeholder="가족" />
            </div>
          </div>
          <label>연령 (쉼표 구분)</label>
          <input name="age" placeholder="3-5세, 5-7세" />

          <div className="admin-row">
            <div>
              <label>출판사</label>
              <input name="publisher" defaultValue={picked?.publisher ?? ""} />
            </div>
            <div>
              <label>ISBN</label>
              <input name="isbn" defaultValue={picked?.isbn ?? ""} />
            </div>
          </div>

          <label>표지 이미지 URL (검색 시 자동, 비우면 아래 일러스트 사용)</label>
          <input name="cover_image" defaultValue={picked?.thumbnail ?? ""} placeholder="https://..." />
          {picked?.thumbnail && (
            <div style={{ margin: "8px 0" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={picked.thumbnail}
                alt="표지 미리보기"
                style={{ width: 80, height: 116, objectFit: "cover", borderRadius: 4, boxShadow: "var(--shadow-book)" }}
              />
            </div>
          )}

          <div className="admin-row">
            <div>
              <label>표지 일러스트 (폴백)</label>
              <select name="cover_art" defaultValue="cloud-bread">
                {ART_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>제목 색상</label>
              <input name="cover_title_color" defaultValue="#4A382B" />
            </div>
          </div>
          <label>표지 배경 (CSS gradient)</label>
          <input name="cover_bg" defaultValue="linear-gradient(180deg, #FFE6B8 0%, #F4A582 100%)" />
          <label>줄거리 한 줄</label>
          <input name="synopsis_lead" />
          <label>줄거리 본문</label>
          <textarea name="synopsis_body" rows={3} defaultValue={picked?.contents ?? ""}></textarea>
          <label>매력 (줄바꿈 구분)</label>
          <textarea name="charms" rows={3}></textarea>
          <label>읽어주는 어른에게 (팁)</label>
          <textarea name="tip" rows={2}></textarea>
          <button className="btn-primary" type="submit">
            등록하기 →
          </button>
        </form>
      </div>
    </>
  );
}
