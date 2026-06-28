import { getReadCategories } from "@/lib/queries";

export const revalidate = 60;
export const metadata = { title: "그림책 읽기 · 책장너머" };

function ageClass(a: string) {
  if (a.startsWith("0")) return "age-0";
  if (a.startsWith("3")) return "age-3";
  if (a.startsWith("5")) return "age-5";
  return "age-7";
}

export default async function ReadPage() {
  const categories = await getReadCategories();

  return (
    <div className="page">
      <header className="page-header container">
        <span className="eyebrow">집에서 펼치는 그림책</span>
        <h1>그림책 읽기</h1>
        <p className="handnote" style={{ marginTop: 8, fontSize: 20 }}>
          무료 전자도서관부터 읽어주는 영상까지, 바로 펼쳐 읽을 수 있는 곳을 모았어요.
        </p>
      </header>

      <section className="container" style={{ paddingBottom: 80 }}>
        {categories.map((cat) => (
          <div key={cat.id} className="read-section">
            <h2 className="read-cat-title">
              <span style={{ marginRight: 10 }}>{cat.icon}</span>
              {cat.label}
            </h2>
            <p className="read-cat-desc">{cat.description}</p>
            <div className="read-grid">
              {cat.links.map((link) => (
                <a
                  key={link.id}
                  className="read-card"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="rthumb">{cat.icon}</div>
                  <div className="rbody">
                    <h3>{link.title}</h3>
                    <p className="rdesc">{link.description}</p>
                    <div className="rfoot">
                      <span className="rlink">바로가기 ↗</span>
                      <div className="rtags">
                        {link.age.map((a, i) => (
                          <span key={i} className={`detail-tag ${ageClass(a)}`}>
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
