"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { addComment } from "@/lib/actions/board";
import type { Comment, SessionUser } from "@/lib/types";

export default function CommentsSection({
  postId,
  initial,
  user,
  live = false,
}: {
  postId: string;
  initial: Comment[];
  user: SessionUser | null;
  live?: boolean;
}) {
  const router = useRouter();
  const [comments, setComments] = useState<Comment[]>(initial);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [, startTransition] = useTransition();

  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    setError("");

    if (live && !user) {
      router.push(`/login?next=/board/${postId}`);
      return;
    }

    // 낙관적 추가
    setComments((prev) => [
      ...prev,
      {
        id: `local-${prev.length}`,
        author: user?.displayName ?? "나",
        avatar: user?.avatar ?? "🙂",
        avatarBg: user?.avatarBg ?? "#E8B65A",
        body: text,
        date: "방금",
        likes: 0,
      },
    ]);
    setDraft("");

    if (live) {
      startTransition(async () => {
        const res = await addComment(postId, text);
        if (!res.ok) setError(res.error ?? "댓글 등록에 실패했어요.");
        else router.refresh();
      });
    }
  };

  return (
    <div className="comments-block">
      <h3 className="comments-title">
        댓글 <span>{comments.length}</span>
      </h3>

      <div className="comment-list">
        {comments.map((c, i) => (
          <div key={c.id} className="comment" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="avatar" style={{ width: 40, height: 40, background: c.avatarBg, fontSize: 20 }}>
              {c.avatar}
            </div>
            <div className="comment-main">
              <div className="comment-top">
                <span className="comment-author">{c.author}</span>
                <span className="comment-date">{c.date}</span>
              </div>
              <p className="comment-body">{c.body}</p>
              <div className="comment-foot">
                <span className="cf-like">♡ {c.likes}</span>
                <span className="cf-reply">답글</span>
              </div>
            </div>
          </div>
        ))}
        {comments.length === 0 && (
          <p style={{ fontFamily: "var(--font-hand)", fontSize: 18, color: "var(--ink-soft)" }}>
            첫 댓글을 남겨주세요 :)
          </p>
        )}
      </div>

      {error && <div className="auth-error" style={{ marginBottom: 14 }}>{error}</div>}

      <div className="comment-write">
        <div className="avatar" style={{ width: 40, height: 40, background: user?.avatarBg ?? "#E8B65A", fontSize: 20 }}>
          {user?.avatar ?? "🙂"}
        </div>
        <div className="cw-field">
          <textarea
            placeholder={live && !user ? "로그인 후 댓글을 남길 수 있어요…" : "따뜻한 댓글을 남겨주세요…"}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
            }}
          ></textarea>
          <div className="cw-foot">
            <span className="cw-hint">⌘+Enter 로 등록</span>
            <button className="cw-submit" onClick={submit}>
              등록
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
