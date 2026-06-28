"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function requireAdmin() {
  const sb = await createClient();
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) redirect("/login?next=/admin/books");
  const { data: profile } = await sb.from("profiles").select("is_admin").eq("id", user.id).maybeSingle();
  if (!profile?.is_admin) redirect("/");
  return sb;
}

function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9가-힣]+/g, "-")
      .replace(/^-+|-+$/g, "") || `item-${Date.now()}`
  );
}

export async function createBook(formData: FormData) {
  const sb = await requireAdmin();
  const title = String(formData.get("title") || "").trim();
  if (!title) redirect("/admin/books?error=empty");

  const id = String(formData.get("id") || "").trim() || slugify(title);
  const age = String(formData.get("age") || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const charms = String(formData.get("charms") || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const { error } = await sb.from("books").insert({
    id,
    title,
    author: String(formData.get("author") || "").trim(),
    age,
    theme: String(formData.get("theme") || "").trim(),
    cover_bg: String(formData.get("cover_bg") || "linear-gradient(180deg, #FFE6B8 0%, #F4A582 100%)"),
    cover_art: String(formData.get("cover_art") || "cloud-bread"),
    cover_title_color: String(formData.get("cover_title_color") || "#4A382B"),
    synopsis_lead: String(formData.get("synopsis_lead") || ""),
    synopsis_body: String(formData.get("synopsis_body") || ""),
    charms,
    tip: String(formData.get("tip") || ""),
    pages: [],
  });
  if (error) redirect(`/admin/books?error=${encodeURIComponent(error.message)}`);

  revalidatePath("/books");
  revalidatePath("/admin/books");
  redirect("/admin/books?ok=1");
}

export async function createColumn(formData: FormData) {
  const sb = await requireAdmin();
  const title = String(formData.get("title") || "").trim();
  if (!title) redirect("/admin/columns?error=empty");

  const id = String(formData.get("id") || "").trim() || slugify(title);
  let body: unknown = [];
  try {
    body = JSON.parse(String(formData.get("body") || "[]"));
  } catch {
    redirect("/admin/columns?error=invalid-json");
  }

  const { error } = await sb.from("columns").insert({
    id,
    category: String(formData.get("category") || "").trim(),
    title,
    excerpt: String(formData.get("excerpt") || ""),
    image: String(formData.get("image") || ""),
    author: String(formData.get("author") || "").trim(),
    role: String(formData.get("role") || ""),
    published_date: String(formData.get("published_date") || ""),
    read_time: String(formData.get("read_time") || ""),
    featured: formData.get("featured") === "on",
    body,
  });
  if (error) redirect(`/admin/columns?error=${encodeURIComponent(error.message)}`);

  revalidatePath("/columns");
  revalidatePath("/admin/columns");
  redirect("/admin/columns?ok=1");
}

export async function createReadLink(formData: FormData) {
  const sb = await requireAdmin();
  const title = String(formData.get("title") || "").trim();
  const url = String(formData.get("url") || "").trim();
  if (!title || !url) redirect("/admin/read?error=empty");

  const age = String(formData.get("age") || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const { error } = await sb.from("read_links").insert({
    category_id: String(formData.get("category_id") || "library"),
    title,
    url,
    description: String(formData.get("description") || ""),
    age,
  });
  if (error) redirect(`/admin/read?error=${encodeURIComponent(error.message)}`);

  revalidatePath("/read");
  revalidatePath("/admin/read");
  redirect("/admin/read?ok=1");
}
