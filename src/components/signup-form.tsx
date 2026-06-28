"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const EMOJIS = ["🐰", "🐻", "🦊", "🌙", "🌷", "🍀", "📚", "☁️", "🌼", "🍬"];

export default function SignupForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/";
  const [displayName, setDisplayName] = useState("");
  const [avatar, setAvatar] = useState("🐰");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  const signUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        data: { name: displayName || "익명" },
      },
    });
    if (error) {
      setLoading(false);
      setError(error.message);
      return;
    }
    // 프로필 닉네임/아바타 반영 (세션이 바로 생긴 경우)
    if (data.user) {
      await supabase
        .from("profiles")
        .update({ display_name: displayName || "익명", avatar })
        .eq("id", data.user.id);
    }
    setLoading(false);
    if (data.session) {
      router.push(next);
      router.refresh();
    } else {
      setMsg("가입 확인 메일을 보냈어요. 메일의 링크를 눌러 가입을 완료해주세요.");
    }
  };

  return (
    <div className="auth-card">
      <h1>책장너머에 오신 걸 환영해요</h1>
      <p className="auth-sub">부모들의 그림책 사랑방에 함께해요.</p>

      {error && <div className="auth-error">{error}</div>}
      {msg && <div className="auth-error" style={{ background: "#DDEACB", color: "#4B6E32" }}>{msg}</div>}

      <form onSubmit={signUp}>
        <label>닉네임</label>
        <input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="예: 토끼맘" />

        <label>아바타</label>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
          {EMOJIS.map((em) => (
            <button
              type="button"
              key={em}
              onClick={() => setAvatar(em)}
              style={{
                fontSize: 22,
                width: 42,
                height: 42,
                borderRadius: 12,
                border: avatar === em ? "2px solid var(--accent)" : "2px solid var(--line)",
                background: avatar === em ? "var(--bg-soft)" : "var(--bg-card)",
                cursor: "pointer",
              }}
            >
              {em}
            </button>
          ))}
        </div>

        <label>이메일</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        <label>비밀번호</label>
        <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="6자 이상" />
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? "가입 중…" : "회원가입 →"}
        </button>
      </form>

      <p className="auth-foot">
        이미 계정이 있나요? <Link href={`/login?next=${encodeURIComponent(next)}`}>로그인</Link>
      </p>
    </div>
  );
}
