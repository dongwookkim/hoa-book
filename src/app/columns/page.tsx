import Link from "next/link";
import { getColumns } from "@/lib/queries";

export const revalidate = 60;
export const metadata = { title: "컬럼 · 책장너머" };

export default async function ColumnsPage() {
  const columns = await getColumns();
  const feat = columns.find((c) => c.featured) ?? columns[0];
  const rest = columns.filter((c) => c.id !== feat.id);

  return (
    <div className="page">
      <header className="page-header container">
        <span className="eyebrow">읽어주는 어른을 위한</span>
        <h1>컬럼</h1>
        <p className="handnote" style={{ marginTop: 8, fontSize: 20 }}>
          그림책 곁에서 길어올린 이야기들. 차 한 잔의 시간이면 충분해요.
        </p>
      </header>

      <section className="container">
        <div className="columns-grid">
          <Link href={`/columns/${feat.id}`} className="column-card featured">
            <div className="cthumb" style={{ backgroundImage: `url(${feat.image})` }}>
              <span className="ctag">⭐ 이번 주 추천 · {feat.category}</span>
            </div>
            <div className="cbody">
              <h3>{feat.title}</h3>
              <p className="cexcerpt">{feat.excerpt}</p>
              <div className="cmeta">
                <span>
                  {feat.author} · {feat.role} · {feat.date}
                </span>
                <span>{feat.readTime}</span>
              </div>
            </div>
          </Link>

          {rest.map((c) => (
            <Link key={c.id} href={`/columns/${c.id}`} className="column-card">
              <div className="cthumb" style={{ backgroundImage: `url(${c.image})` }}>
                <span className="ctag">{c.category}</span>
              </div>
              <div className="cbody">
                <h3>{c.title}</h3>
                <p className="cexcerpt">{c.excerpt}</p>
                <div className="cmeta">
                  <span>
                    {c.author} · {c.date}
                  </span>
                  <span>{c.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
