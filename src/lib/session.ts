// 현재 로그인 사용자 + 프로필 조회.
// 환경변수가 없으면 비로그인(null)으로 동작합니다.
import type { SessionUser } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";

export async function getSessionUser(): Promise<SessionUser | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return null;

  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return null;

  const { data: profile } = await sb
    .from("profiles")
    .select("display_name, avatar, avatar_bg, is_admin")
    .eq("id", user.id)
    .maybeSingle();

  return {
    id: user.id,
    displayName: profile?.display_name ?? "익명",
    avatar: profile?.avatar ?? "🙂",
    avatarBg: profile?.avatar_bg ?? "#E8B65A",
    isAdmin: !!profile?.is_admin,
  };
}
