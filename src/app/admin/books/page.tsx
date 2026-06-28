import { getBooks } from "@/lib/queries";
import { isBookSearchEnabled } from "@/lib/book-search";
import AdminBookForm from "@/components/admin-book-form";

export const dynamic = "force-dynamic";

export default async function AdminBooksPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; error?: string }>;
}) {
  const sp = await searchParams;
  const books = await getBooks();
  const searchEnabled = isBookSearchEnabled();

  return (
    <>
      {sp.ok && <div className="auth-error" style={{ background: "#DDEACB", color: "#4B6E32" }}>그림책을 등록했어요.</div>}
      {sp.error && <div className="auth-error">오류: {decodeURIComponent(sp.error)}</div>}

      <AdminBookForm searchEnabled={searchEnabled} />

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
