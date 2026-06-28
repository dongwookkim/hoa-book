"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError("이메일 또는 비밀번호를 확인해주세요.");
      return;
    }
    router.push(next);
    router.refresh();
  };

  const oauth = async (provider: "google" | "kakao") => {
    const origin = window.location.origin;
    await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
  };

  return (
    <div className="auth-card">
      <h1>다시 만나 반가워요</h1>
      <p className="auth-sub">로그인하고 사랑방에서 이야기를 나눠보세요.</p>

      {error && <div className="auth-error">{error}</div>}

      <form onSubmit={signIn}>
        <label>이메일</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        <label>비밀번호</label>
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? "로그인 중…" : "로그인 →"}
        </button>
      </form>

      <div className="auth-divider">또는</div>

      <button className="oauth-btn" onClick={() => oauth("google")}>
        <span>🔵</span> Google로 계속하기
      </button>
      <button className="oauth-btn kakao" onClick={() => oauth("kakao")}>
        <span>💬</span> 카카오로 계속하기
      </button>

      <p className="auth-foot">
        아직 계정이 없나요? <Link href={`/signup?next=${encodeURIComponent(next)}`}>회원가입</Link>
      </p>
    </div>
  );
}
