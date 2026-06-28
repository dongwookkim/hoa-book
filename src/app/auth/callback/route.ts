import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// next 파라미터는 오픈 리다이렉트 방지를 위해 내부 경로만 허용합니다.
// ("/"로 시작하되 "//"·"/\"(프로토콜-상대 URL)는 거부)
function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.startsWith("/\\")) {
    return "/";
  }
  return raw;
}

// OAuth / 이메일 확인 후 코드를 세션으로 교환합니다.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeNext(searchParams.get("next"));

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
