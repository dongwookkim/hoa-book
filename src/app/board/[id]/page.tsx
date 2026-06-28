import Link from "next/link";
import { notFound } from "next/navigation";
import CatPill from "@/components/cat-pill";
import Avatar from "@/components/avatar";
import PostLike from "@/components/post-like";
import CommentsSection from "@/components/comments-section";
import { getPost } from "@/lib/queries";
import { getSessionUser } from "@/lib/session";
import { incrementViews } from "@/lib/actions/board";

export const dynamic = "force-dynamic";

const LIVE = !!process.env.NEXT_PUBLIC_SUPABASE_URL;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPost(id);
  return { title: post ? `${post.title} · 사랑방` : "게시글 · 책장너머" };
}

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [post, user] = await Promise.all([getPost(id), getSessionUser()]);
  if (!post) notFound();

  if (LIVE) {
    await incrementViews(id);
  }

  return (
    <div className="page">
      <section className="container post-detail">
        <Link className="back-link" href="/board">
          ← 사랑방으로 돌아가기
        </Link>

        <div className="pd-card">
          <div className="pd-head">
            <div className="post-row-top" style={{ marginBottom: 14 }}>
              <CatPill cat={post.category} />
              {post.bookTag && <span className="book-tag">📚 {post.bookTag}</span>}
            </div>
            <h1 className="pd-title">{post.title}</h1>
            <div className="pd-author-row">
              <Avatar emoji={post.avatar} bg={post.avatarBg} size={48} />
              <div>
                <div className="pd-author-name">{post.author}</div>
                <div className="pd-author-meta">
                  {post.date} · 조회 {post.views}
                </div>
              </div>
            </div>
          </div>

          <div className="pd-body">{post.body}</div>

          <PostLike postId={post.id} initialLikes={post.likes} initialLiked={post.liked} live={LIVE} />
        </div>

        <CommentsSection postId={post.id} initial={post.comments_list ?? []} user={user} live={LIVE} />
      </section>
    </div>
  );
}
