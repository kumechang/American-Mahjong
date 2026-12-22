#!/usr/bin/env node
// What do the pages Search Console lists as unindexed have in common? Replays migrations/*.sql into a throwaway SQLite file (no wrangler
// needed) and writes one CSV row per group, teacher and city page with the features below. `inSitemap` is a CANDIDATE narrowing rule
// (events in the last 30 days or 250+ characters, 150+ without a city page; cities with five rows or two groups): it was measured on
// 2026-12-22 and NOT applied, because the unindexed pages did not differ by it (docs/CITY_PAGE_POLICY.md §16). The sitemap itself lists everything.
//   node scripts/sitemap-audit.mjs [--out=/tmp/sitemap-audit] [--today=2026-12-22] [--gsc=not-indexed.csv]
// --gsc: a Search Console "Discovered / Crawled - currently not indexed" export (any CSV whose first column is the URL). Adds the column
// `unindexed` and prints, for each feature, how many of its pages are in that list: the features that separate the two are the ones to
// act on.
import { DatabaseSync } from "node:sqlite";
import { readFileSync, readdirSync, writeFileSync, mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { groupHasPage, teacherHasPage } from "../src/lib/groups.ts";
import { pickNearbyCities } from "../src/lib/nearby.ts";

const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const today = arg("today") ?? new Date().toISOString().slice(0, 10);
const outDir = arg("out") ?? "/tmp/sitemap-audit";
const SITE = "https://mahjong-map.com";

const tmp = mkdtempSync(join(tmpdir(), "audit-"));
const db = new DatabaseSync(join(tmp, "m.db"));
for (const f of readdirSync("migrations").filter((f) => f.endsWith(".sql")).sort()) db.exec(readFileSync(join("migrations", f), "utf8"));
const all = (sql, ...p) => db.prepare(sql).all(...p);

// candidate rule, see the header
const groupInSitemap = (text, { hasRecentEvents, hasCityPage }) => hasRecentEvents || text.length >= 250 || (!hasCityPage && text.length >= 150);
const cityInSitemap = (c) => c.clubCount + c.instructorCount >= 2 || c.clubCount + c.instructorCount + c.eventCount >= 5;
const cutoff = new Date(Date.parse(today) - 30 * 86_400_000).toISOString().slice(0, 10);
const cities = all("select * from City");
const byId = new Map(cities.map((c) => [c.id, c]));
const hubOf = (id) => { const c = byId.get(id); return c?.areaId ? byId.get(c.areaId) ?? c : c; };
const clubs = all("select * from Club where status='ACTIVE'");
const teachers = all("select * from Instructor where status='ACTIVE'");
const recent = new Set(all("select clubId, instructorId from Event where status='ACTIVE' and eventDate >= ?", `${cutoff} 00:00:00`).flatMap((e) => [e.clubId && `c:${e.clubId}`, e.instructorId && `t:${e.instructorId}`]).filter(Boolean));
const upcoming = all("select cityId, count(*) n from Event where status='ACTIVE' and eventDate >= ? group by cityId", `${today} 00:00:00`);

const unindexed = new Set();
if (arg("gsc")) for (const line of readFileSync(arg("gsc"), "utf8").split("\n").slice(1)) { const u = line.split(",")[0].trim().replace(/^"|"$/g, ""); if (u) unindexed.add(u.replace(/^https?:\/\/(www\.)?mahjong-map\.com/, "")); }

const rows = [];
const AGG = /eventbrite|meetup|active\.com|facebook|instagram/;
for (const [kind, list] of [["group", clubs], ["teacher", teachers]]) {
  for (const r of list) {
    const text = ((kind === "group" ? r.description : r.notes) ?? "").trim();
    const has = kind === "group" ? groupHasPage(r) : teacherHasPage(r);
    if (!has) continue;
    const hub = hubOf(r.cityId);
    const ev = recent.has(`${kind === "group" ? "c" : "t"}:${r.id}`);
    const path = `/${kind === "group" ? "groups" : "teachers"}/${r.slug}`;
    rows.push({ url: path, type: kind, name: r.name, city: `${hub.name}, ${hub.state}`, textLen: text.length, recentEvents: ev, cityPage: !!hub.published, aggregatorSite: AGG.test(r.website ?? ""), inSitemap: groupInSitemap(text, { hasRecentEvents: ev, hasCityPage: !!hub.published }) });
  }
}
const rowsByHub = new Map();
const bump = (id, k, n = 1) => { const h = hubOf(id).id; const c = rowsByHub.get(h) ?? { clubCount: 0, instructorCount: 0, eventCount: 0 }; c[k] += n; rowsByHub.set(h, c); };
clubs.forEach((r) => bump(r.cityId, "clubCount")); teachers.forEach((r) => bump(r.cityId, "instructorCount")); upcoming.forEach((r) => bump(r.cityId, "eventCount", r.n));
const published = cities.filter((c) => c.published && !c.areaId).map(({ id, slug, name, state }) => ({ id, slug, name, state }));
const inbound = new Map(published.map((c) => [c.id, 0]));
for (const c of published) for (const n of pickNearbyCities(c, published)) inbound.set(n.id, inbound.get(n.id) + 1);
for (const c of cities.filter((c) => c.published && !c.areaId)) {
  const k = rowsByHub.get(c.id) ?? { clubCount: 0, instructorCount: 0, eventCount: 0 };
  rows.push({ url: `/cities/${c.slug}`, type: "city", name: c.name, city: `${c.name}, ${c.state}`, textLen: (c.intro ?? "").length, recentEvents: k.eventCount > 0, cityPage: true, aggregatorSite: false, inSitemap: cityInSitemap(k), groups: k.clubCount + k.instructorCount, events: k.eventCount, nearbyLinksIn: inbound.get(c.id) });
}
if (unindexed.size) for (const r of rows) r.unindexed = unindexed.has(r.url);

mkdirSync(outDir, { recursive: true });
const cols = ["url", "type", "name", "city", "textLen", "recentEvents", "cityPage", "aggregatorSite", "inSitemap", "groups", "events", "nearbyLinksIn", ...(unindexed.size ? ["unindexed"] : [])];
const csv = (v) => (v === undefined ? "" : `"${String(v).replace(/"/g, '""')}"`);
writeFileSync(join(outDir, "pages.csv"), [cols.join(","), ...rows.map((r) => cols.map((c) => csv(r[c])).join(","))].join("\n"));
writeFileSync(join(outDir, "candidate-dropped.txt"), rows.filter((r) => !r.inSitemap).map((r) => `${SITE}${r.url}`).join("\n") + "\n");

const n = (f) => rows.filter(f).length;
console.log(`date ${today}; pages with their own URL: ${rows.length}`);
for (const t of ["group", "teacher", "city"]) console.log(`${t}: ${n((r) => r.type === t)} -> kept ${n((r) => r.type === t && r.inSitemap)}, dropped ${n((r) => r.type === t && !r.inSitemap)}`);
if (unindexed.size) {
  console.log(`\nunindexed list: ${unindexed.size} URLs, ${n((r) => r.unindexed)} of them are pages above`);
  const feature = { "in sitemap (kept)": (r) => r.inSitemap, "dropped": (r) => !r.inSitemap, "recent events": (r) => r.recentEvents, "text < 150": (r) => r.type !== "city" && r.textLen < 150, "text 150-249": (r) => r.type !== "city" && r.textLen >= 150 && r.textLen < 250, "text >= 250": (r) => r.type !== "city" && r.textLen >= 250, "has city page": (r) => r.type !== "city" && r.cityPage, "no city page": (r) => r.type !== "city" && !r.cityPage, "aggregator site": (r) => r.aggregatorSite };
  for (const t of ["group", "teacher", "city"]) for (const [label, f] of Object.entries(feature)) { const tot = n((r) => r.type === t && f(r)); if (tot) console.log(`  ${t.padEnd(7)} ${label.padEnd(18)} ${String(n((r) => r.type === t && f(r) && r.unindexed)).padStart(4)} / ${tot}`); }
}
console.log(`\nwrote ${outDir}/pages.csv and candidate-dropped.txt`);
