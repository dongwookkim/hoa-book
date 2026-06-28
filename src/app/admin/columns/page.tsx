import { getColumns } from "@/lib/queries";
import { createColumn } from "@/lib/actions/admin";

export const dynamic = "force-dynamic";

const BODY_PLACEHOLDER = `[
  { "type": "p", "text": "첫 문단" },
  { "type": "h2", "text": "소제목" },
  { "type": "blockquote", "text": "인용구" }
]`;

export default async function AdminColumnsPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const columns = await getColumns();

  return (
    <>
      {sp.ok && <div className="auth-error" style={{ background: "#DDEACB", color: "#4B6E32" }}>컬럼을 등록했어요.</div>}
      {sp.error && <div className="auth-error">오류: {decodeURIComponent(sp.error)}</div>}

      <div className="admin-card">
        <h2>새 컬럼 등록</h2>
        <form action={createColumn}>
          <div className="admin-row">
            <div>
              <label>제목 *</label>
              <input name="title" required />
            </div>
            <div>
              <label>카테고리</label>
              <input name="category" placeholder="독서 습관" />
            </div>
          </div>
          <div className="admin-row">
            <div>
              <label>슬러그 ID (비우면 자동)</label>
              <input name="id" placeholder="reading-habit" />
            </div>
            <div>
              <label>읽는 시간</label>
              <input name="read_time" placeholder="6분" />
            </div>
          </div>
          <div className="admin-row">
            <div>
              <label>저자</label>
              <input name="author" />
            </div>
            <div>
              <label>직함</label>
              <input name="role" placeholder="유아교육 박사" />
            </div>
          </div>
          <label>발행일</label>
          <input name="published_date" placeholder="2025.11.18" />
          <label>이미지 URL</label>
          <input name="image" placeholder="https://…" />
          <label>요약</label>
          <textarea name="excerpt" rows={2}></textarea>
          <label>본문 (JSON 블록 배열)</label>
          <textarea name="body" rows={8} defaultValue={BODY_PLACEHOLDER}></textarea>
          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="checkbox" name="featured" style={{ width: "auto", marginBottom: 0 }} /> 이번 주 추천(featured)
          </label>
          <button className="btn-primary" type="submit" style={{ marginTop: 16 }}>
            등록하기 →
          </button>
        </form>
      </div>

      <div className="admin-card">
        <h2>등록된 컬럼 ({columns.length})</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {columns.map((c) => (
            <li key={c.id} style={{ padding: "8px 0", borderBottom: "1px solid var(--line)", fontFamily: "var(--font-body)" }}>
              <strong style={{ fontFamily: "var(--font-display)" }}>{c.title}</strong>{" "}
              <span style={{ color: "var(--ink-faint)", fontSize: 13 }}>({c.category})</span>
              {c.featured && <span className="book-tag" style={{ marginLeft: 8 }}>추천</span>}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
