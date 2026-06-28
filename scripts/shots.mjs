import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = "http://localhost:3000";
const OUT = "/tmp/book-shots";
mkdirSync(OUT, { recursive: true });

const pages = [
  ["home", "/"],
  ["books", "/books"],
  ["book-detail", "/books/cloud-bread"],
  ["columns", "/columns"],
  ["column-detail", "/columns/reading-habit"],
  ["read", "/read"],
  ["board", "/board"],
  ["login", "/login"],
];
const widths = [375, 768];

const browser = await chromium.launch();
for (const w of widths) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  for (const [name, path] of pages) {
    try {
      await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 30000 });
      await page.waitForTimeout(600);
      const file = `${OUT}/${name}-${w}.png`;
      await page.screenshot({ path: file, fullPage: true });
      console.log(`OK  ${file}`);
    } catch (e) {
      console.log(`ERR ${name}-${w}: ${e.message}`);
    }
  }
  await ctx.close();
}
await browser.close();
console.log("done");
