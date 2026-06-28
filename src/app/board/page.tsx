import BoardList from "@/components/board-list";
import { getBoardPosts } from "@/lib/queries";
import { getSessionUser } from "@/lib/session";
import { BOARD_CATEGORIES } from "@/lib/fixtures";

export const dynamic = "force-dynamic";
export const metadata = { title: "그림책 사랑방 · 책장너머" };

export default async function BoardPage() {
  const [posts, user] = await Promise.all([getBoardPosts(), getSessionUser()]);

  return (
    <div className="page">
      <header className="page-header container">
        <span className="eyebrow">함께 나누는 책 이야기</span>
        <h1>그림책 사랑방</h1>
        <p className="handnote" style={{ marginTop: 8, fontSize: 20 }}>
          오늘 읽은 책, 잠 못 드는 밤의 고민, 작은 기쁨까지. 부모들이 모여 도란도란.
        </p>
      </header>

      <section className="container" style={{ paddingBottom: 80 }}>
        <BoardList posts={posts} categories={BOARD_CATEGORIES} canWrite={!!user} />
      </section>
    </div>
  );
}
