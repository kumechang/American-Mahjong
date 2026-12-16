#!/usr/bin/env node
// Finds the OWN website of NEEDS_REVIEW clubs and teachers that only a directory (BamBuddies, Eventbrite ...) knows,
// so scripts/verify-owners.mjs can read it. Never writes to the database.
//
//   node scripts/find-sites.mjs [--limit=300] [--offset=0] [--out-dir=data/inbox/sites-<stamp>] [--delay=2500] [--dry-run]
//
// For each owner without a readable own site it searches  "<name>" <city> <state> mahjong  and takes the first result that
//   - is not a directory, social, map, review or booking site (DIRECTORY / AGGREGATORS below),
//   - can be read, and whose page says "mahjong" / "mah jongg" AND carries the owner's distinctive name words or its city.
// Search: Brave Search API when BRAVE_API_KEY is set, otherwise Bing then DuckDuckGo HTML pages (--provider=brave|bing|ddg, comma
// separated, tried in order). A page that answers a challenge is dropped for the rest of the run; when all are dropped the run
// stops early and says so. One query every --delay ms.
//
// Writes <out-dir>/sites.json: [{type, slug, name, city, state, website, query}]. scripts/verify-owners.mjs --sites=<file> reads
// it, and scripts/auto-import.mjs turns each into  UPDATE ... SET website = ...  (only where website is still empty).
// Exit code 3 = nothing found.

import { mkdirSync, writeFileSync } from "node:fs";
import { arg, today, q, get, lines, UA } from "./lib/crawl-lib.mjs";

const stamp = new Date().toISOString().slice(0, 16).replace("T", "-").replace(":", "");
const outDir = arg("out-dir") ?? `data/inbox/sites-${stamp}`;
const limit = Number(arg("limit") ?? 300);
const offset = Number(arg("offset") ?? 0);
const delay = Number(arg("delay") ?? 2500);
const dry = process.argv.includes("--dry-run");
const BRAVE = process.env.BRAVE_API_KEY;

const DIRECTORY = /bamgoodtime\.com\/(clubs|mahjong-clubs)|bambuddies|orderofthetile|mahjonggmaven|mahjong4friends|themahjongline|americanmahjonggassociation|wherethewindsblow|facebook\.com|instagram\.com|tiktok|youtube|google\.|linktr\.ee|eventbrite|meetup\.com|calendly|bookwhen/i;
const AGGREGATORS = /yelp\.|tripadvisor|mapquest|yellowpages|linkedin|wikipedia|nextdoor|patch\.com|pinterest|twitter\.com|x\.com\/|reddit|groupon|superpages|bbb\.org|manta\.com|chamberofcommerce|alignable|amazon\.|etsy\.|ebay\.|nationalmahjonggleague\.org|duckduckgo|bing\.com|evvnt|allevents|eventful|patreon|substack|medium\.com|apple\.com|goo\.gl|maps\./i;
const GENERIC = new Set("the a an and of at in on for with by mah mahj mahjong mahjongg jongg jong club clubs group society social league lessons lesson classes class library public parks rec recreation center community american play players friends fun nmjl open".split(" "));
const norm = (n) => String(n).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const own = (u) => u && /^https?:\/\//.test(u) && !DIRECTORY.test(u);

const rows = [
  ...q(`SELECT x.slug, x.name, x.website, x.sourceUrl, c.name AS city, c.state FROM Club x JOIN City c ON c.id = x.cityId WHERE x.status = 'NEEDS_REVIEW'`).map((o) => ({ ...o, type: "club" })),
  ...q(`SELECT x.slug, x.name, x.website, x.sourceUrl, c.name AS city, c.state FROM Instructor x JOIN City c ON c.id = x.cityId WHERE x.status = 'NEEDS_REVIEW'`).map((o) => ({ ...o, type: "instructor" })),
].filter((o) => !own(o.website) && !own(o.sourceUrl) && !/bamgoodtime\.com/.test(`${o.website}${o.sourceUrl}`))
  .sort((a, b) => a.slug.localeCompare(b.slug)).slice(offset, offset + limit);

// ---------- search ----------
const dead = new Set(); // search engines that answered a challenge page: not asked again in this run
const providers = (arg("provider") ?? (BRAVE ? "brave" : "bing,ddg")).split(",");
async function viaBrave(query) {
  const res = await fetch(`https://api.search.brave.com/res/v1/web/search?count=8&q=${encodeURIComponent(query)}`, { headers: { "X-Subscription-Token": BRAVE, accept: "application/json" } });
  if (res.status === 429) { await sleep(5000); throw new Error("rate limited"); }
  if (!res.ok) throw new Error(`Brave HTTP ${res.status}`);
  return ((await res.json()).web?.results ?? []).map((r) => r.url);
}
async function viaBing(query) {
  const res = await fetch(`https://www.bing.com/search?q=${encodeURIComponent(query)}&setlang=en-US&cc=US`, { headers: { "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36", accept: "text/html", "accept-language": "en-US,en;q=0.9" } });
  const html = await res.text();
  const hits = [...html.matchAll(/<li class="b_algo"[\s\S]*?<h2[^>]*><a[^>]*href="([^"]+)"/g)].map((m) => {
    const h = m[1].replace(/&amp;/g, "&");
    const u = h.match(/[?&]u=a1([^&]+)/); // Bing's click-tracking link: the target is base64 after "a1"
    if (!u) return h;
    try { return Buffer.from(decodeURIComponent(u[1]).replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8"); } catch { return h; }
  });
  if (!res.ok || (!hits.length && /captcha|unusual traffic|verify you are a human/i.test(html))) throw Object.assign(new Error(`Bing blocked (HTTP ${res.status})`), { blocked: true });
  return hits;
}
async function viaDdg(query) {
  const res = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, { headers: { "user-agent": UA, accept: "text/html" } });
  const html = await res.text();
  if (!res.ok || res.status === 202 || (/anomaly|unusual traffic|challenge/i.test(html) && !/result__a/.test(html))) throw Object.assign(new Error(`DuckDuckGo blocked (HTTP ${res.status})`), { blocked: true });
  return [...html.matchAll(/class="result__a"[^>]*href="([^"]+)"/g)].map((m) => {
    const h = m[1].replace(/&amp;/g, "&");
    const u = h.match(/uddg=([^&]+)/);
    return u ? decodeURIComponent(u[1]) : h.startsWith("//") ? `https:${h}` : h;
  });
}
const ENGINES = { brave: viaBrave, bing: viaBing, ddg: viaDdg };
const blockedAll = () => providers.every((p) => dead.has(p));
async function search(query) {
  await sleep(delay);
  let lastErr = new Error("no search engine");
  for (const p of providers) {
    if (dead.has(p)) continue;
    try {
      const urls = await ENGINES[p](query);
      if (urls.length || p === providers[providers.length - 1]) return urls;
    } catch (e) {
      lastErr = e;
      if (e.blocked) { dead.add(p); console.error(e.message); }
    }
  }
  throw lastErr;
}

// the owner's name without generic words: "Mahj & Main Co" -> ["main"], "Olive Tree KC" -> ["olive","tree"]
const words = (name) => norm(name).split(" ").filter((w) => w.length > 2 && !GENERIC.has(w));

async function accept(o, url) {
  let html;
  try { html = await get(url); } catch { return null; }
  const text = lines(html).join(" ").toLowerCase();
  if (!/mah[\s-]?jong+g?/.test(text)) return null;
  const w = words(o.name.replace(/\(.*?\)/g, " "));
  const nameHit = w.length > 0 && w.filter((x) => text.includes(x)).length >= Math.min(w.length, 2);
  const cityHit = text.includes(o.city.toLowerCase());
  return nameHit && (cityHit || w.length >= 2) ? true : null;
}

const found = [];
let tried = 0;
for (const o of rows) {
  if (blockedAll()) break;
  tried++;
  const query = `"${o.name.replace(/\(.*?\)/g, "").trim()}" ${o.city} ${o.state} mahjong`;
  let urls;
  try { urls = await search(query); } catch (e) { console.error(`${o.slug}: ${e.message}`); continue; }
  for (const raw of urls.slice(0, 5)) {
    let u; try { u = new URL(raw); } catch { continue; }
    if (DIRECTORY.test(u.href) || AGGREGATORS.test(u.href)) continue;
    const site = u.origin + (u.pathname.length > 1 && u.pathname.split("/").length <= 3 ? u.pathname.replace(/\/$/, "") : "");
    if (await accept(o, site).catch(() => null)) { found.push({ type: o.type, slug: o.slug, name: o.name, city: o.city, state: o.state, website: site, query }); break; }
  }
  if (tried % 25 === 0) console.error(`searched ${tried}/${rows.length}, sites found ${found.length}`);
}

console.log(`# Own-site search ${today}\n\n- Owners without a readable own site in this slice: ${rows.length}; searched: ${tried}${blockedAll() ? " (stopped: every search engine blocked this IP; set BRAVE_API_KEY)" : ""}\n- Sites found: ${found.length}${found.length ? "\n" + found.map((f) => `  - ${f.name} (${f.city}, ${f.state}) [${f.type}]: ${f.website}`).join("\n") : ""}`);
if (found.length === 0) process.exit(3);
if (!dry) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/sites.json`, JSON.stringify(found, null, 1) + "\n");
  console.log(`- Output: ${outDir}`);
}
process.exit(0);
