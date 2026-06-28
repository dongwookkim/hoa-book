import Link from "next/link";
import { notFound } from "next/navigation";
import ColumnBody from "@/components/column-body";
import { getColumn, getColumns } from "@/lib/queries";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const col = await getColumn(id);
  return { title: col ? `${col.title} · 책장너머` : "컬럼 · 책장너머" };
}

export default async function ColumnDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [col, all] = await Promise.all([getColumn(id), getColumns()]);
  if (!col) notFound();

  const related = all.filter((c) => c.id !== col.id).slice(0, 3);

  return (
    <div className="page">
      <article className="container column-detail">
        <Link className="back-link" href="/columns">
          ← 컬럼 목록
        </Link>

        <span className="eyebrow">{col.category}</span>
        <h1 className="ctitle">{col.title}</h1>
        <div className="cmeta-row">
          <span>
            {col.author} · {col.role}
          </span>
          <span>·</span>
          <span>{col.date}</span>
          <span>·</span>
          <span>{col.readTime} 분량</span>
        </div>

        <div className="chero" style={{ backgroundImage: `url(${col.image})` }}></div>

        <ColumnBody body={col.body} />

        <div className="tip-card" style={{ marginTop: 48 }}>
          <h3>글쓴이</h3>
          <p style={{ fontSize: 18, fontFamily: "var(--font-body)" }}>
            <strong style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--ink)", marginRight: 8 }}>
              {col.author}
            </strong>
            {col.role}. 부모와 아이의 독서 시간을 가까이서 관찰하며 글을 씁니다.
          </p>
        </div>

        <div style={{ marginTop: 60 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 32, marginBottom: 24 }}>이 글을 읽었다면</h2>
          <div className="columns-grid" style={{ padding: 0 }}>
            {related.map((c) => (
              <Link key={c.id} href={`/columns/${c.id}`} className="column-card">
                <div className="cthumb" style={{ backgroundImage: `url(${c.image})`, aspectRatio: "16/9" }}>
                  <span className="ctag">{c.category}</span>
                </div>
                <div className="cbody">
                  <h3 style={{ fontSize: 20 }}>{c.title}</h3>
                  <div className="cmeta" style={{ marginTop: 8 }}>
                    <span>{c.author}</span>
                    <span>{c.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
