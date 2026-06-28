// ============================================================
// 콘텐츠 시드: 픽스처(books/columns/read_*)를 Supabase에 적재
// 사용: .env.local 설정 후  →  npm run seed
// (게시판 글은 실제 가입/작성으로 채워지므로 시드하지 않습니다)
// ============================================================
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";
import {
  BOOKS,
  COLUMNS,
  READ_CATEGORIES,
  READ_LINKS,
} from "../src/lib/fixtures";

config({ path: ".env.local" });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("✗ NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY 가 필요합니다 (.env.local).");
  process.exit(1);
}

const db = createClient(url, serviceKey, { auth: { persistSession: false } });

async function main() {
  // books
  const books = BOOKS.map((b, i) => ({
    id: b.id,
    title: b.title,
    author: b.author,
    age: b.age,
    theme: b.theme,
    cover_bg: b.cover.bg,
    cover_art: b.cover.art,
    cover_title_color: b.cover.titleColor,
    cover_image: b.cover.image ?? null,
    synopsis_lead: b.synopsis.lead,
    synopsis_body: b.synopsis.body,
    pages: b.pages,
    charms: b.charms,
    tip: b.tip,
    isbn: b.isbn ?? null,
    publisher: b.publisher ?? null,
    sort_order: i,
  }));
  const r1 = await db.from("books").upsert(books);
  if (r1.error) throw r1.error;
  console.log(`✓ books: ${books.length}`);

  // columns
  const columns = COLUMNS.map((c, i) => ({
    id: c.id,
    category: c.category,
    title: c.title,
    excerpt: c.excerpt,
    image: c.image,
    author: c.author,
    role: c.role,
    published_date: c.date,
    read_time: c.readTime,
    body: c.body,
    featured: !!c.featured,
    sort_order: i,
  }));
  const r2 = await db.from("columns").upsert(columns);
  if (r2.error) throw r2.error;
  console.log(`✓ columns: ${columns.length}`);

  // read categories
  const rcats = READ_CATEGORIES.map((c, i) => ({
    id: c.id,
    label: c.label,
    description: c.description,
    icon: c.icon,
    sort_order: i,
  }));
  const r3 = await db.from("read_categories").upsert(rcats);
  if (r3.error) throw r3.error;
  console.log(`✓ read_categories: ${rcats.length}`);

  // read links
  const rlinks = READ_LINKS.map((l, i) => ({
    id: l.id.startsWith("rl-") ? undefined : l.id,
    category_id: l.categoryId,
    title: l.title,
    url: l.url,
    description: l.description,
    thumbnail: l.thumbnail,
    age: l.age,
    sort_order: i,
  }));
  // 링크는 고정 UUID가 아니므로 매번 비우고 재삽입
  await db.from("read_links").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  const r4 = await db.from("read_links").insert(rlinks.map(({ id, ...rest }) => rest));
  if (r4.error) throw r4.error;
  console.log(`✓ read_links: ${rlinks.length}`);

  console.log("\n🌱 시드 완료!");
}

main().catch((e) => {
  console.error("✗ 시드 실패:", e.message ?? e);
  process.exit(1);
});
