import { Suspense } from "react";
import SignupForm from "@/components/signup-form";

export const metadata = { title: "회원가입 · 책장너머" };

export default function SignupPage() {
  return (
    <div className="page">
      <section className="auth-page">
        <Suspense fallback={null}>
          <SignupForm />
        </Suspense>
      </section>
    </div>
  );
}
