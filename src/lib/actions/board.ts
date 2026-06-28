"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function createPost(formData: FormData) {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/login?next=/board/write");

  const category = String(formData.get("category") || "추천해요");
  const title = String(formData.get("title") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const bookTag = String(formData.get("bookTag") || "").trim() || null;

  if (!title || !body) redirect("/board/write?error=empty");

  const { data, error } = await sb
    .from("posts")
    .insert({ author_id: user.id, category, title, body, book_tag: bookTag })
    .select("id")
    .single();

  if (error || !data) redirect("/board/write?error=fail");

  revalidatePath("/board");
  redirect(`/board/${data.id}`);
}

export async function addComment(postId: string, body: string) {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return { ok: false, error: "로그인이 필요해요." };

  const text = body.trim();
  if (!text) return { ok: false, error: "내용을 입력해주세요." };

  const { error } = await sb.from("comments").insert({ post_id: postId, author_id: user.id, body: text });
  if (error) return { ok: false, error: "댓글 등록에 실패했어요." };

  revalidatePath(`/board/${postId}`);
  return { ok: true };
}

export async function toggleLike(postId: string) {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return { ok: false, liked: false, error: "로그인이 필요해요." };

  const { data: existing } = await sb
    .from("post_likes")
    .select("post_id")
    .eq("post_id", postId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing) {
    await sb.from("post_likes").delete().eq("post_id", postId).eq("user_id", user.id);
    revalidatePath(`/board/${postId}`);
    return { ok: true, liked: false };
  }

  await sb.from("post_likes").insert({ post_id: postId, user_id: user.id });
  revalidatePath(`/board/${postId}`);
  return { ok: true, liked: true };
}

export async function incrementViews(postId: string) {
  const sb = await createClient();
  await sb.rpc("increment_post_views", { p_id: postId });
}
