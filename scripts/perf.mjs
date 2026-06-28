// ============================================================
// 렌더링 성능 측정 — Playwright로 실제 브라우저 지표 수집
// 사용: 개발/프로덕션 서버를 띄운 뒤  →  node scripts/perf.mjs
//      (기본 BASE=http://localhost:3000, RUNS=3회 중앙값)
// ============================================================
import { chromium } from "playwright";

const BASE = process.env.BASE || "http://localhost:3000";
const RUNS = Number(process.env.RUNS || 3);

const pages = [
  ["home", "/"],
  ["books", "/books"],
  ["book-detail", "/books/cloud-bread"],
  ["columns", "/columns"],
  ["read", "/read"],
  ["board", "/board"],
];

const median = (arr) => {
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

// 페이지 내부에서 실행: Navigation/Paint Timing 추출
function collectMetrics() {
  const nav = performance.getEntriesByType("navigation")[0] || {};
  const paints = performance.getEntriesByType("paint");
  const fcp = paints.find((p) => p.name === "first-contentful-paint");
  const res = performance.getEntriesByType("resource");
  const jsBytes = res
    .filter((r) => r.name.endsWith(".js") || r.initiatorType === "script")
    .reduce((s, r) => s + (r.transferSize || 0), 0);
  return {
    ttfb: nav.responseStart || 0,
    domContentLoaded: nav.domContentLoadedEventEnd || 0,
    load: nav.loadEventEnd || 0,
    fcp: fcp ? fcp.startTime : 0,
    domInteractive: nav.domInteractive || 0,
    jsKB: Math.round(jsBytes / 1024),
    resources: res.length,
  };
}

const browser = await chromium.launch();
const results = [];
const errors = [];

for (const [name, path] of pages) {
  const samples = [];
  for (let i = 0; i < RUNS; i++) {
    const ctx = await browser.newContext({
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await ctx.newPage();
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(`[${name}] ${m.text()}`);
    });
    page.on("pageerror", (e) => errors.push(`[${name}] ${e.message}`));
    try {
      await page.goto(BASE + path, { waitUntil: "load", timeout: 30000 });
      // 하이드레이션 안정화까지 대기 후 지표 수집
      await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
      const m = await page.evaluate(collectMetrics);
      samples.push(m);
    } catch (e) {
      errors.push(`[${name}] goto failed: ${e.message}`);
    }
    await ctx.close();
  }
  if (samples.length) {
    results.push({
      page: name,
      ttfb: median(samples.map((s) => s.ttfb)),
      fcp: median(samples.map((s) => s.fcp)),
      dcl: median(samples.map((s) => s.domContentLoaded)),
      load: median(samples.map((s) => s.load)),
      jsKB: median(samples.map((s) => s.jsKB)),
      res: median(samples.map((s) => s.resources)),
    });
  }
}

await browser.close();

// 출력
const f = (n) => `${n.toFixed(0)}ms`.padStart(8);
console.log(`\n  BASE=${BASE}  RUNS=${RUNS} (median)\n`);
console.log(
  "  page".padEnd(16) +
    "TTFB".padStart(8) +
    "FCP".padStart(8) +
    "DCL".padStart(8) +
    "Load".padStart(8) +
    "JS(KB)".padStart(9) +
    "Res".padStart(6),
);
console.log("  " + "-".repeat(61));
for (const r of results) {
  console.log(
    "  " +
      r.page.padEnd(14) +
      f(r.ttfb) +
      f(r.fcp) +
      f(r.dcl) +
      f(r.load) +
      `${r.jsKB}`.padStart(9) +
      `${r.res}`.padStart(6),
  );
}
console.log();
if (errors.length) {
  console.log("  ⚠ 콘솔/페이지 에러:");
  [...new Set(errors)].slice(0, 15).forEach((e) => console.log("   - " + e));
} else {
  console.log("  ✓ 콘솔 에러 없음");
}
console.log();
