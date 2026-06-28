import { getReadCategories } from "@/lib/queries";
import { createReadLink } from "@/lib/actions/admin";

export const dynamic = "force-dynamic";

export default async function AdminReadPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const categories = await getReadCategories();

  return (
    <>
      {sp.ok && <div className="auth-error" style={{ background: "#DDEACB", color: "#4B6E32" }}>링크를 등록했어요.</div>}
      {sp.error && <div className="auth-error">오류: {decodeURIComponent(sp.error)}</div>}

      <div className="admin-card">
        <h2>새 읽기 링크 등록</h2>
        <form action={createReadLink}>
          <div className="admin-row">
            <div>
              <label>제목 *</label>
              <input name="title" required />
            </div>
            <div>
              <label>카테고리</label>
              <select name="category_id" defaultValue={categories[0]?.id}>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <label>URL *</label>
          <input name="url" required placeholder="https://…" />
          <label>설명</label>
          <textarea name="description" rows={2}></textarea>
          <label>연령 (쉼표 구분)</label>
          <input name="age" placeholder="전 연령" />
          <button className="btn-primary" type="submit">
            등록하기 →
          </button>
        </form>
      </div>

      {categories.map((cat) => (
        <div className="admin-card" key={cat.id}>
          <h2>
            {cat.icon} {cat.label} ({cat.links.length})
          </h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {cat.links.map((l) => (
              <li key={l.id} style={{ padding: "8px 0", borderBottom: "1px solid var(--line)", fontFamily: "var(--font-body)" }}>
                <strong style={{ fontFamily: "var(--font-display)" }}>{l.title}</strong>{" "}
                <a href={l.url} target="_blank" rel="noreferrer" style={{ color: "var(--accent-deep)", fontSize: 13 }}>
                  {l.url}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
