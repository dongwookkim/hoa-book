// ============================================================
// 그림책 메타데이터 보강 — 도서 API(카카오)로 실제 표지/ISBN/출판사 매칭
//
// 사용:
//   node --import tsx scripts/enrich.ts          # dry-run: 매칭 결과만 출력
//   node --import tsx scripts/enrich.ts --write   # fixtures.ts 실제 갱신
//
// 표지는 파일을 저장하지 않고 카카오가 준 이미지 URL만 fixtures에 기록한다.
// 자동매칭 점수가 임계값 미달이면 건너뛰고(SKIP) 사람이 확인하도록 남긴다.
// ============================================================
import { config } from "dotenv";
import { readFileSync, writeFileSync } from "node:fs";
import { BOOKS } from "../src/lib/fixtures";
import { searchBooks, type BookSearchResult } from "../src/lib/book-search";

config({ path: ".env.local" });

const WRITE = process.argv.includes("--write");
const MIN_SCORE = 0.6;

if (!process.env.KAKAO_REST_KEY) {
  console.error("✗ KAKAO_REST_KEY 가 필요합니다 (.env.local).");
  process.exit(1);
}

interface Matched {
  id: string;
  title: string;
  author: string;
  best: BookSearchResult | null;
}

async function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const matches: Matched[] = [];

  for (const b of BOOKS) {
    const results = await searchBooks(b.title, b.author, 5);
    const best = results[0] ?? null;
    matches.push({ id: b.id, title: b.title, author: b.author, best });

    const tag =
      best && best.score >= MIN_SCORE
        ? "OK  "
        : best
          ? "LOW "
          : "MISS";
    const info = best
      ? `${best.title} / ${best.authors.join(",")} · ${best.publisher} · ISBN ${best.isbn} · score ${best.score.toFixed(2)}`
      : "(검색 결과 없음)";
    console.log(`  [${tag}] ${b.title} (${b.author})\n         → ${info}`);
    await sleep(120); // 공유 IP rate-limit 완화
  }

  const ok = matches.filter((m) => m.best && m.best.score >= MIN_SCORE);
  const low = matches.filter((m) => m.best && m.best.score < MIN_SCORE);
  const miss = matches.filter((m) => !m.best);
  console.log(
    `\n  요약: 자동매칭 ${ok.length} / 낮은점수 ${low.length} / 없음 ${miss.length} (총 ${matches.length})`,
  );

  if (!WRITE) {
    console.log("\n  (dry-run) 반영하려면  node --import tsx scripts/enrich.ts --write");
    return;
  }

  // ---- fixtures.ts 갱신: 각 책 블록의 cover에 image 추가 + isbn/publisher 추가 ----
  const path = "src/lib/fixtures.ts";
  let src = readFileSync(path, "utf8");
  let applied = 0;

  for (const m of ok) {
    const best = m.best!;
    const img = best.thumbnail;
    const isbn = best.isbn;
    const pub = best.publisher;

    // 해당 책의 cover: {...} 블록을 찾아 image를 주입한다.
    // id로 책 블록의 시작 위치를 잡고, 그 이후 첫 cover: { ... } 한 줄을 교체.
    const idIdx = src.indexOf(`id: "${m.id}"`);
    if (idIdx === -1) {
      console.log(`  ! ${m.id}: fixtures에서 위치를 못 찾음, 건너뜀`);
      continue;
    }
    const coverIdx = src.indexOf("cover: {", idIdx);
    const coverEnd = src.indexOf("}", coverIdx);
    if (coverIdx === -1 || coverEnd === -1) {
      console.log(`  ! ${m.id}: cover 블록 파싱 실패, 건너뜀`);
      continue;
    }
    const coverBlock = src.slice(coverIdx, coverEnd + 1);
    if (coverBlock.includes("image:")) {
      // 이미 image가 있으면 값만 교체
      const replaced = coverBlock.replace(
        /image:\s*"[^"]*"/,
        `image: ${JSON.stringify(img)}`,
      );
      src = src.slice(0, coverIdx) + replaced + src.slice(coverEnd + 1);
    } else {
      const replaced = coverBlock.replace(
        /\}$/,
        `, image: ${JSON.stringify(img)} }`,
      );
      src = src.slice(0, coverIdx) + replaced + src.slice(coverEnd + 1);
    }

    // synopsis 블록 바로 다음에 isbn/publisher 줄을 추가 (중복 방지)
    // 책 블록 범위 안에서만 처리하기 위해 다음 책 id 또는 배열 끝까지를 범위로 잡는다.
    const blockStart = src.indexOf(`id: "${m.id}"`);
    const nextId = src.indexOf('id: "', blockStart + 5);
    const blockEnd = nextId === -1 ? src.length : nextId;
    let block = src.slice(blockStart, blockEnd);
    if (!/isbn:/.test(block)) {
      // tip: "..." 줄 뒤에 추가 (모든 책에 tip이 있음)
      block = block.replace(
        /(tip:\s*"(?:[^"\\]|\\.)*",?\n)/,
        (full) =>
          `${full}    isbn: ${JSON.stringify(isbn)},\n    publisher: ${JSON.stringify(pub)},\n`,
      );
      src = src.slice(0, blockStart) + block + src.slice(blockEnd);
    }
    applied++;
  }

  writeFileSync(path, src, "utf8");
  console.log(`\n  ✓ fixtures.ts 갱신: ${applied}권에 표지/ISBN/출판사 반영`);
  if (low.length || miss.length) {
    console.log(
      `  ⚠ 수동 확인 필요: ${[...low, ...miss].map((m) => m.title).join(", ")}`,
    );
  }
}

main().catch((e) => {
  console.error("✗ enrich 실패:", e?.message ?? e);
  process.exit(1);
});
