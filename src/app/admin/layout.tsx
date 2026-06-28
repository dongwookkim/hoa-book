import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Supabase 미연결 데모 환경에서는 관리자 화면을 막습니다.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) redirect("/");

  const user = await getSessionUser();
  if (!user) redirect("/login?next=/admin/books");
  if (!user.isAdmin) redirect("/");

  return (
    <div className="page">
      <section className="admin-page">
        <h1>관리자</h1>
        <div className="admin-nav">
          <Link className="chip" href="/admin/books">
            그림책
          </Link>
          <Link className="chip" href="/admin/columns">
            컬럼
          </Link>
          <Link className="chip" href="/admin/read">
            그림책 읽기
          </Link>
        </div>
        {children}
      </section>
    </div>
  );
}
