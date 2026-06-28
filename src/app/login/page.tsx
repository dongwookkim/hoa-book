import { Suspense } from "react";
import LoginForm from "@/components/login-form";

export const metadata = { title: "로그인 · 책장너머" };

export default function LoginPage() {
  return (
    <div className="page">
      <section className="auth-page">
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
      </section>
    </div>
  );
}
