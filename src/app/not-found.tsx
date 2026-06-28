import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <section className="container" style={{ textAlign: "center", padding: "100px 20px" }}>
        <h1 style={{ fontSize: 64, marginBottom: 12 }}>404</h1>
        <p className="handnote" style={{ fontSize: 22, marginBottom: 28 }}>
          펼치려던 페이지를 찾지 못했어요. 책장으로 돌아갈까요?
        </p>
        <Link className="btn-primary" href="/">
          홈으로 →
        </Link>
      </section>
    </div>
  );
}
