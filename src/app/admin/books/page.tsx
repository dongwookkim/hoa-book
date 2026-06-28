import { getBooks } from "@/lib/queries";
import { createBook } from "@/lib/actions/admin";

export const dynamic = "force-dynamic";

const ART_TYPES = [
  "cloud-bread", "candy", "doll-poop", "moon-hello", "monsters", "apple",
  "circle", "bear-hunt", "cat", "caterpillar", "rabbits", "watermelon",
];

export default async function AdminBooksPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const books = await getBooks();

  return (
    <>
      {sp.ok && <div className="auth-error" style={{ background: "#DDEACB", color: "#4B6E32" }}>그림책을 등록했어요.</div>}
      {sp.error && <div className="auth-error">오류: {decodeURIComponent(sp.error)}</div>}

      <div className="admin-card">
        <h2>새 그림책 등록</h2>
        <form action={createBook}>
          <div className="admin-row">
            <div>
              <label>제목 *</label>
              <input name="title" required />
            </div>
            <div>
              <label>저자</label>
              <input name="author" />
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
              <label>표지 일러스트</label>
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
          <textarea name="synopsis_body" rows={3}></textarea>
          <label>매력 (줄바꿈 구분)</label>
          <textarea name="charms" rows={3}></textarea>
          <label>읽어주는 어른에게 (팁)</label>
          <textarea name="tip" rows={2}></textarea>
          <button className="btn-primary" type="submit">
            등록하기 →
          </button>
        </form>
      </div>

      <div className="admin-card">
        <h2>등록된 그림책 ({books.length})</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {books.map((b) => (
            <li key={b.id} style={{ padding: "8px 0", borderBottom: "1px solid var(--line)", fontFamily: "var(--font-body)" }}>
              <strong style={{ fontFamily: "var(--font-display)" }}>{b.title}</strong> · {b.author}{" "}
              <span style={{ color: "var(--ink-faint)", fontSize: 13 }}>({b.id})</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
