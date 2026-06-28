"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleLike } from "@/lib/actions/board";

export default function PostLike({
  postId,
  initialLikes,
  initialLiked = false,
  live = false,
}: {
  postId: string;
  initialLikes: number;
  initialLiked?: boolean;
  live?: boolean;
}) {
  const router = useRouter();
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialLikes);
  const [, startTransition] = useTransition();

  const onClick = () => {
    // 낙관적 업데이트
    const nextLiked = !liked;
    setLiked(nextLiked);
    setCount((c) => c + (nextLiked ? 1 : -1));

    if (!live) return;
    startTransition(async () => {
      const res = await toggleLike(postId);
      if (!res.ok) {
        // 롤백 + 로그인 유도
        setLiked(liked);
        setCount(initialLikes);
        if (res.error) router.push("/login?next=/board");
      }
    });
  };

  return (
    <div className="pd-actions">
      <button className={`like-btn ${liked ? "on" : ""}`} onClick={onClick}>
        <span className="lb-heart">♥</span> 공감 {count}
      </button>
      <button className="share-btn">🔖 스크랩</button>
      <button className="share-btn">↗ 공유</button>
    </div>
  );
}
