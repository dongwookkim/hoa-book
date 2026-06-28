// 책 표지 — 실제 표지 이미지(있으면) 우선, 없으면 SVG 일러스트 폴백 (서버 안전)
import CoverArt from "@/components/cover-art";
import type { Book } from "@/lib/types";

export default function BookCover({ book }: { book: Book }) {
  const cover = book.cover.image;

  // 실제 표지 이미지가 있으면 그대로 노출 (표지에 제목/저자가 이미 인쇄됨)
  if (cover) {
    return (
      <div className="book-cover book-cover-photo" style={{ background: book.cover.bg }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={cover}
          alt={`${book.title} 표지`}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
        />
      </div>
    );
  }

  // 폴백: SVG 일러스트 + 제목/저자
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
