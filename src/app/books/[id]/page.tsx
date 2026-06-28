import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import BookCover from "@/components/book-cover";
import { getBook, getBooks } from "@/lib/queries";

export const revalidate = 60;

function ageClass(a: string) {
  if (a.startsWith("0")) return "age-0";
  if (a.startsWith("3")) return "age-3";
  if (a.startsWith("5")) return "age-5";
  return "age-7";
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = await getBook(id);
  return { title: book ? `${book.title} · 책장너머` : "그림책 · 책장너머" };
}

export default async function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [book, allBooks] = await Promise.all([getBook(id), getBooks()]);
  if (!book) notFound();

  const related = allBooks.filter((b) => b.id !== book.id).slice(0, 4);

  return (
    <div className="page">
      <section className="container book-detail">
        <Link className="back-link" href="/books">
          ← 책장으로 돌아가기
        </Link>

        <div className="detail-grid">
          <div className="detail-cover-wrap">
            <div className="detail-cover">
              <BookCover book={book} />
            </div>
            <div
              style={{
                marginTop: 28,
                padding: "16px 20px",
                background: "var(--bg-card)",
                borderRadius: 18,
                boxShadow: "var(--shadow-soft)",
                fontFamily: "var(--font-hand)",
                fontSize: 18,
                color: "var(--ink-soft)",
                textAlign: "center",
                lineHeight: 1.5,
              }}
            >
              <span style={{ display: "block", fontSize: 14, color: "var(--ink-faint)", letterSpacing: 2, marginBottom: 6 }}>
                READ&nbsp;WITH&nbsp;US
              </span>
              부모 247명이 이 책을<br />잠자리 책으로 골랐어요
            </div>
          </div>

          <div className="detail">
            <div className="detail-tag-row">
              {book.age.map((a, i) => (
                <span key={i} className={`detail-tag ${ageClass(a)}`}>
                  {a}
                </span>
              ))}
              <span className="detail-tag" style={{ background: "var(--bg-soft)", color: "var(--accent-deep)" }}>
                #{book.theme}
              </span>
            </div>
            <h1>{book.title}</h1>
            <p className="author">글·그림 {book.author}</p>

            <div className="section-block">
              <h3>
                <span className="ic">✎</span>줄거리
              </h3>
              <p className="synopsis">
                <span className="lead">&ldquo;{book.synopsis.lead}&rdquo;</span>
                {book.synopsis.body}
              </p>
            </div>

            <div className="section-block">
              <h3>
                <span className="ic">✦</span>이 책의 한 장면
              </h3>
              <p className="handnote" style={{ marginBottom: 18 }}>
                마음에 오래 남는 페이지들을 모아봤어요.
              </p>
              <div className="pages-strip">
                {book.pages.map((p, i) => (
                  <div key={i} className="page-card">
                    <Image src={p.img} alt={p.caption} fill sizes="(max-width: 900px) 100vw, 240px" style={{ objectFit: "cover" }} />
                    <div className="pcaption">{p.caption}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="section-block">
              <h3>
                <span className="ic">♥</span>이 책의 매력
              </h3>
              <ul className="charm-list">
                {book.charms.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="tip-card">
              <h3>읽어주는 어른에게</h3>
              <p>{book.tip}</p>
            </div>

            <div className="section-block">
              <h3>
                <span className="ic">→</span>이 책을 읽었다면
              </h3>
              <p className="handnote" style={{ marginBottom: 18 }}>
                비슷한 결의 책을 골라봤어요.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
                {related.map((b) => (
                  <Link key={b.id} href={`/books/${b.id}`} className="shelf-book" style={{ cursor: "pointer" }}>
                    <BookCover book={b} />
                    <div style={{ textAlign: "center", marginTop: 10, fontFamily: "var(--font-display)", fontSize: 14 }}>
                      {b.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
