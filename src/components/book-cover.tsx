// 책 표지 — 3D 음영 + 제목/저자 (서버 안전)
import CoverArt from "@/components/cover-art";
import type { Book } from "@/lib/types";

export default function BookCover({ book }: { book: Book }) {
  return (
    <div className="book-cover" style={{ background: book.cover.bg }}>
      <div className="cover-art-rich">
        <CoverArt type={book.cover.art} />
      </div>
      <div
        className="cover-title"
        style={{ color: book.cover.titleColor, position: "relative", zIndex: 2, marginTop: "auto" }}
      >
        {book.title}
      </div>
      <div
        className="cover-author"
        style={{ color: book.cover.titleColor, opacity: 0.7, position: "relative", zIndex: 2 }}
      >
        {book.author}
      </div>
    </div>
  );
}
