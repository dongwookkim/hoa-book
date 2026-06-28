"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createPost } from "@/lib/actions/board";

const CATS = ["추천해요", "고민이에요", "함께읽기", "오늘의기록"];

export default function BoardWriteForm() {
  const router = useRouter();
  const [cat, setCat] = useState("추천해요");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [bookTag, setBookTag] = useState("");

  const canSubmit = title.trim() && body.trim();

  return (
    <form className="write-card" action={createPost}>
      <h1 className="write-h1">새 이야기 쓰기</h1>
      <p className="handnote" style={{ marginBottom: 28 }}>
        오늘 펼친 책 한 권의 이야기를 들려주세요.
      </p>

      <input type="hidden" name="category" value={cat} />

      <label className="write-label">어떤 이야기인가요?</label>
      <div className="filter-row" style={{ margin: "10px 0 28px", justifyContent: "flex-start" }}>
        {CATS.map((c) => (
          <button key={c} type="button" className={`chip ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>

      <label className="write-label">제목</label>
      <input className="write-input" name="title" placeholder="제목을 입력해주세요" value={title} onChange={(e) => setTitle(e.target.value)} />

      <label className="write-label">관련 그림책 (선택)</label>
      <input className="write-input" name="bookTag" placeholder="예: 구름빵" value={bookTag} onChange={(e) => setBookTag(e.target.value)} />

      <label className="write-label">내용</label>
      <textarea
        className="write-textarea"
        name="body"
        placeholder="자유롭게 이야기를 적어주세요…"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      ></textarea>

      <div className="write-actions">
        <button type="button" className="btn-ghost" onClick={() => router.push("/board")}>
          취소
        </button>
        <button
          type="submit"
          className="btn-primary"
          disabled={!canSubmit}
          style={{ opacity: canSubmit ? 1 : 0.45, cursor: canSubmit ? "pointer" : "not-allowed" }}
        >
          올리기 →
        </button>
      </div>
    </form>
  );
}
