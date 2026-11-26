/**
 * IndexNow: tells Bing (and the other IndexNow search engines) which pages
 * were added or changed, so they re-crawl them straight away.
 *
 * Runs automatically after every production build on Vercel (`postbuild`).
 * It compares the sitemap that was just built with the sitemap that is live
 * right now, and submits every URL that is new or whose <lastmod> changed. So
 * the only thing to remember is the existing rule: when a page's content
 * changes, bump its date in src/app/sitemap.ts (posts do this on their own).
 *
 * It never fails the build: any problem is logged and skipped.
 *
 * Manual use:
 *   node scripts/indexnow.mjs --all      submit every URL in the live sitemap
 *   node scripts/indexnow.mjs --dry-run  show what would be submitted
 */
import { readFile } from "node:fs/promises";

const HOST = "www.bloommatrix.in";
const SITE_URL = `https://${HOST}`;
/** Public by design: the same value is served at /<key>.txt to prove ownership. */
const KEY = "ab10a25aca52fbb9c742ae17198ed6e4";
const BUILT_SITEMAP = ".next/server/app/sitemap.xml.body";

const args = new Set(process.argv.slice(2));
const submitAll = args.has("--all");
const dryRun = args.has("--dry-run");

/** Map of URL -> lastmod from sitemap XML. */
function parseSitemap(xml) {
  const entries = new Map();
  for (const block of xml.match(/<url>[\s\S]*?<\/url>/g) ?? []) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const lastmod = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim() ?? "";
    if (loc) entries.set(loc, lastmod);
  }
  return entries;
}

async function fetchLiveSitemap() {
  const res = await fetch(`${SITE_URL}/sitemap.xml`, { cache: "no-store" });
  if (!res.ok) throw new Error(`live sitemap returned ${res.status}`);
  return parseSitemap(await res.text());
}

async function main() {
  const isProductionBuild = process.env.VERCEL_ENV === "production";
  if (!isProductionBuild && !submitAll && !dryRun) {
    console.log("[indexnow] not a production build, skipping.");
    return;
  }

  const live = await fetchLiveSitemap();
  let urls;
  if (submitAll) {
    urls = [...live.keys()];
  } else {
    const built = parseSitemap(await readFile(BUILT_SITEMAP, "utf8"));
    urls = [...built].filter(([url, lastmod]) => live.get(url) !== lastmod).map(([url]) => url);
  }

  if (urls.length === 0) {
    console.log("[indexnow] no added or changed pages.");
    return;
  }
  console.log(`[indexnow] ${dryRun ? "would submit" : "submitting"} ${urls.length} URL(s):`);
  for (const url of urls) console.log(`  ${url}`);
  if (dryRun) return;

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `${SITE_URL}/${KEY}.txt`,
      urlList: urls,
    }),
  });
  // 200 = accepted, 202 = accepted, key validation pending.
  console.log(`[indexnow] response ${res.status} ${res.statusText}`);
}

main().catch((error) => {
  console.warn(`[indexnow] skipped: ${error.message}`);
});
