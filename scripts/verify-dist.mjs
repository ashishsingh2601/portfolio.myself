// Fails the build if any root-relative URL in the built site does not start with
// the GitHub Pages base path. Catches assets that would 404 under /portfolio.myself/.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const BASE = "/portfolio.myself/";
const DIST = new URL("../dist/", import.meta.url).pathname;

if (!existsSync(join(DIST, "index.html"))) {
  console.error("verify-dist: dist/index.html not found. Run `npm run build` first.");
  process.exit(1);
}

const files = [join(DIST, "index.html")];
const assetsDir = join(DIST, "assets");
if (existsSync(assetsDir)) {
  for (const name of readdirSync(assetsDir)) {
    if (name.endsWith(".css")) files.push(join(assetsDir, name));
  }
}

const patterns = [
  /\s(?:src|href)=["']([^"']+)["']/g,
  /url\(\s*["']?([^"')]+)["']?\s*\)/g,
];

const bad = [];
for (const file of files) {
  const text = readFileSync(file, "utf8");
  for (const re of patterns) {
    for (const [, url] of text.matchAll(re)) {
      if (url.startsWith("/") && !url.startsWith("//") && !url.startsWith(BASE)) {
        bad.push(`${file.replace(DIST, "dist/")}: ${url}`);
      }
    }
  }
}

if (bad.length) {
  console.error(`verify-dist: ${bad.length} URL(s) missing base ${BASE}:`);
  for (const line of bad) console.error("  " + line);
  process.exit(1);
}

console.log(`verify-dist: OK (${files.length} file(s) checked, all URLs under ${BASE})`);
