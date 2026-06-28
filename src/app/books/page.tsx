import BooksGrid from "@/components/books-grid";
import { getBooks } from "@/lib/queries";
import { FILTERS } from "@/lib/fixtures";

export const revalidate = 60;

export const metadata = { title: "그림책 소개 · 책장너머" };

export default async function BooksPage() {
  const books = await getBooks();

  return (
    <div className="page">
      <header className="page-header container">
        <span className="eyebrow">책장</span>
        <h1>한 권 한 권, 정성껏 골랐어요</h1>
        <p className="handnote" style={{ marginTop: 8, fontSize: 20 }}>
          연령대를 골라 책장을 둘러보세요. 표지를 누르면 책이 살짝 떠올라요.
        </p>
      </header>
      <BooksGrid books={books} filters={FILTERS} />
    </div>
  );
}
