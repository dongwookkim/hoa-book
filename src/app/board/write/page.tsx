import Link from "next/link";
import { redirect } from "next/navigation";
import BoardWriteForm from "@/components/board-write-form";
import { getSessionUser } from "@/lib/session";

export const metadata = { title: "새 이야기 쓰기 · 책장너머" };

export default async function BoardWritePage() {
  const user = await getSessionUser();
  // Supabase가 연결된 경우에만 인증을 강제합니다(미연결 데모 환경은 통과).
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && !user) {
    redirect("/login?next=/board/write");
  }

  return (
    <div className="page">
      <section className="container write-page">
        <Link className="back-link" href="/board">
          ← 쓰지 않고 돌아가기
        </Link>
        <BoardWriteForm />
      </section>
    </div>
  );
}
