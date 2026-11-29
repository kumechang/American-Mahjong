#!/usr/bin/env node
// Sorts the rows of AI inbox runs (clubs.csv / instructors.csv / events.csv) against the database and drafts the migration,
// so the review is "check the table" instead of "read every CSV".
//
//   node scripts/inbox-draft.mjs --runs=2026-11-11-0003,2026-11-10-1711   folders under data/inbox (nested layout is fine)
//   node scripts/inbox-draft.mjs --branches                                every open origin/inbox/* branch (fetched into a temp dir)
//   node scripts/inbox-draft.mjs --runs=... --no-verify                    skip the quote check (no network)
//   node scripts/inbox-draft.mjs --runs=... --out=/tmp/draft               write draft.md + draft.sql + CSVs there
//
// Each owner row lands in exactly one class:
//   PROMOTE  the site already has this owner (matched by own-site host or name) as NEEDS_REVIEW and the row is ACTIVE with a quote
//   NEW      not on the site yet, city is on the site, row is ACTIVE with a quote
//   DUP      the site already has it ACTIVE (nothing to do)  /  DUP-OF: the report says it duplicates another owner
//   RETIRE   the row says INACTIVE and the site has it ACTIVE or NEEDS_REVIEW
//   LEAD     not on the site and not ACTIVE: goes in as NEEDS_REVIEW (a lead), nothing is published
//   KNOWN    not ACTIVE, and the site already has it (as NEEDS_REVIEW / INACTIVE): left alone
//   HOLD     ACTIVE in the CSV, but a rule blocks it (see "why"): no quote / quote not found on the page / member-only wording /
//            private-home venue / city not on the site / skip list / directory-only source
// Quotes (20+ characters, in "..." inside description / notes / schedule) that mention American / NMJL are fetched from the
// row's own pages and compared as plain words: found = verified. Not found, or page unreadable, means HOLD.
// Nothing is written to the database; draft.sql is only a starting point for the numbered migration, and a person still
// decides on city publication, intros and anything under HOLD.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { arg, q, parseCsv, csvCell, closeBrowser, venueOk } from "./lib/crawl-lib.mjs";
import { inboxBranchRoots } from "./lib/inbox-branches.mjs";
import { pageText, quoteFound, quotesIn, AMERICAN_WORDING } from "./lib/quote-check.mjs";

const verify = !process.argv.includes("--no-verify");
const outDir = arg("out") ?? mkdtempSync(join(tmpdir(), "inbox-draft-"));
mkdirSync(outDir, { recursive: true });

// ---------- inputs ----------
const roots = []; // [{run, dir}]
if (arg("runs")) for (const r of arg("runs").split(",").map((x) => x.trim()).filter(Boolean)) roots.push({ run: r, dir: join("data/inbox", r) });
if (process.argv.includes("--branches") || roots.length === 0) {
  roots.push(...inboxBranchRoots());
}
if (roots.length === 0) { console.error("no inbox runs found (use --runs=<folder,...> or --branches)"); process.exit(3); }

function* walk(dir) {
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}

const read = (p) => parseCsv(readFileSync(p, "utf8").replace(/^﻿/, ""));
// city names the research server invents (data/city-aliases.txt): "<name>, ST > <city>, ST"
const ALIAS = new Map();
if (existsSync("data/city-aliases.txt")) for (const l of readFileSync("data/city-aliases.txt", "utf8").split("\n")) {
  const m = l.trim().match(/^([^#].*?), ([A-Z]{2}) > (.+?), ([A-Z]{2})$/);
  if (m) ALIAS.set(`${m[1].toLowerCase()}|${m[2]}`, { city: m[3], state: m[4] });
}
const aliased = (r) => { const a = ALIAS.get(`${String(r.city ?? "").toLowerCase()}|${r.state}`); if (a) { r.city = a.city; r.state = a.state; } return r; };
const found = { clubs: [], instructors: [], events: [], reports: [] };
for (const { run, dir } of roots) {
  for (const p of walk(dir)) {
    const f = basename(p);
    if (f === "report.md") { found.reports.push({ run, path: p, text: readFileSync(p, "utf8") }); continue; }
    const kind = { "clubs.csv": "clubs", "instructors.csv": "instructors", "events.csv": "events" }[f];
    if (!kind) continue;
    const folder = basename(dirname(p));
    for (const r of read(p)) found[kind].push(aliased({ ...r, _run: run, _folder: folder }));
  }
}

// ---------- database ----------
const norm = (s) => String(s ?? "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").replace(/\b(the|mahjong|mah jongg|mahjongg|mah jong|mahj|club|llc|inc)\b/g, " ").replace(/\s+/g, " ").trim();
const SHARED_HOST = /(^|\.)(bamgoodtime\.com|eventbrite\.[a-z.]+|meetup\.com|facebook\.com|instagram\.com|linktr\.ee|bookwhen\.com|calendly\.com|simpletix\.com|tickettailor\.com|active\.com|mahjong4friends\.com|themahjongline\.com|bambuddies\.org|mahjonggmaven\.com|orderofthetile\.com|youtube\.com|google\.com|substack\.com|axios\.com|patch\.com)$/i;
const hostOf = (u) => { try { const h = new URL(u).hostname.replace(/^www\./, ""); return SHARED_HOST.test(h) ? null : h; } catch { return null; } };
const DIRECTORY = /bamgoodtime\.com\/(clubs|mahjong-clubs)|bambuddies|orderofthetile|mahjonggmaven|mahjong4friends|themahjongline|americanmahjonggassociation|wherethewindsblow|facebook\.com|instagram\.com/i;

const cities = q(`SELECT name, state, slug, published FROM City`);
const cityByKey = new Map(cities.map((c) => [`${c.name.toLowerCase()}|${c.state}`, c]));
const owners = [
  ...q(`SELECT x.slug, x.name, x.address, x.website, x.sourceUrl, x.status, c.name AS city, c.state, c.slug AS citySlug, 'club' AS type FROM Club x JOIN City c ON c.id = x.cityId`),
  ...q(`SELECT x.slug, x.name, x.website, x.sourceUrl, x.status, c.name AS city, c.state, c.slug AS citySlug, 'instructor' AS type FROM Instructor x JOIN City c ON c.id = x.cityId`),
];
const byHost = new Map(), byName = new Map();
for (const o of owners) {
  for (const u of [o.website, o.sourceUrl]) { const h = hostOf(u); if (h && !byHost.has(`${o.type}|${h}`)) byHost.set(`${o.type}|${h}`, o); }
  const k = `${o.type}|${norm(o.name)}`;
  if (norm(o.name) && !byName.has(k)) byName.set(k, o);
}
// A street address as "<number> <first street word> <state>" ("115 E. Prospect Avenue, Danville, CA" -> "115 prospect ca"): the same place written two ways
const DIR = /^(n|s|e|w|ne|nw|se|sw|north|south|east|west)$/;
const addrKey = (addr, state) => {
  const m = String(addr ?? "").match(/\b(\d{1,6})\s+([A-Za-z0-9.'’ -]+?)(?:,|$)/);
  if (!m) return null;
  const w = m[2].toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((x) => x && !DIR.test(x))[0];
  return w && state ? `${m[1]} ${w} ${state}` : null;
};
// "City, ST" at the end of an address, as the page prints it
const addrCity = (addr) => { const m = String(addr ?? "").match(/,\s*([A-Za-z.' -]+?),?\s+([A-Z]{2})\b(?:\s+\d{5}(?:-\d{4})?)?\s*$/); return m ? { city: m[1].trim(), state: m[2] } : null; };
const tokens = (s) => new Set(norm(s).split(" ").filter((w) => w.length > 2 && !/^(and|for|play|open|class|classes|lessons?|american|beginner|intro|introduction|program|center|library|public|senior|community|games?)$/.test(w)));
const similar = (a, b) => { const A = tokens(a), B = tokens(b); if (!A.size || !B.size) return false; let n = 0; for (const w of A) if (B.has(w)) n++; return n >= 2 && n / Math.min(A.size, B.size) >= 0.6; };
const byAddr = new Map();
for (const o of owners) { const k = o.type === "club" ? addrKey(o.address, o.state) : null; if (k && !byAddr.has(k)) byAddr.set(k, o); }
const dbEvents = new Set(q(`SELECT lower(coalesce(c.name, i.name, '')) AS owner, e.eventDate AS d, coalesce(e.startTime, '') AS t FROM Event e LEFT JOIN Club c ON c.id = e.clubId LEFT JOIN Instructor i ON i.id = e.instructorId WHERE e.eventDate >= date('now', '-1 day')`).map((e) => `${norm(e.owner)}|${e.d}|${e.t}`));

const skipList = existsSync("data/promote-skip.txt") ? readFileSync("data/promote-skip.txt", "utf8").split("\n").map((l) => l.trim().toLowerCase()).filter((l) => l && !l.startsWith("#")) : [];
const slugOf = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const skipped = (citySlug, name) => skipList.some((s) => s === citySlug || s === String(name).toLowerCase() || s === `${citySlug}/${String(name).toLowerCase()}`);

// "X is DUPLICATE_OF Y" lines in the reports, by owner name
const dupNames = new Set();
for (const r of found.reports) for (const l of r.text.split("\n")) {
  const m = l.match(/^\s*-\s*(.+?)\s*(?:\[(?:club|instructor)\])?\s*[—-]+\s*DUPLICATE_OF/i);
  if (m) dupNames.add(norm(m[1]));
}

const MEMBER_ONLY = /\bmembers? only\b|\bmembership (is )?required\b|\bfor members\b|\bprivate (group|club)\b|\binvitation only\b|\binvite[- ]only\b|\bmember-only\b/i;
const HOME = /\b(private )?(home|residence|house)\b.{0,30}\b(address|venue|location|host)/i;

// ---------- classify owners ----------
const rows = [];
for (const type of ["club", "instructor"]) {
  for (const r of found[type === "club" ? "clubs" : "instructors"]) {
    const status = (r.status ?? "").toUpperCase();
    const text = [r.description, r.notes, r.schedule].filter(Boolean).join(" ");
    const site = [r.website, r.source_url].find((u) => u && /^https?:\/\//.test(u) && !DIRECTORY.test(u));
    let match = byHost.get(`${type}|${hostOf(r.website)}`) ?? byHost.get(`${type}|${hostOf(r.source_url)}`) ?? byName.get(`${type}|${norm(r.name)}`);
    let matchHow = "";
    if (!match && type === "club") { const o = byAddr.get(addrKey(r.address, r.state)); if (o && similar(o.name, r.name) || o && o.city.toLowerCase() === String(r.city).toLowerCase()) { match = o; matchHow = "same address"; } }
    if (!match) { const o = owners.find((x) => x.type === type && x.state === r.state && x.city.toLowerCase() === String(r.city ?? "").toLowerCase() && similar(x.name, r.name)); if (o) { match = o; matchHow = "similar name"; } }
    const city = cityByKey.get(`${(r.city ?? "").toLowerCase()}|${r.state}`);
    const row = { type, matchHow, run: r._run, name: r.name, city: r.city, state: r.state, status, match, cityKnown: !!city, why: [], raw: r, site, text };
    if (dupNames.has(norm(r.name)) && !match) row.cls = "DUP-OF";
    else if (status !== "ACTIVE") {
      if (status === "INACTIVE") row.cls = match && match.status !== "INACTIVE" ? "RETIRE" : "SKIP";
      else row.cls = match ? (match.status === "ACTIVE" ? "DUP" : "KNOWN") : "LEAD";
    } else if (match?.status === "ACTIVE") row.cls = "DUP";
    else row.cls = match ? "PROMOTE" : "NEW";

    if (row.cls === "PROMOTE" || row.cls === "NEW") {
      const cs = match?.citySlug ?? slugOf(r.city ?? "");
      if (skipped(cs, r.name)) row.why.push("on promote-skip list");
      if (!row.cityKnown && !match) row.why.push(`city not on the site (${r.city}, ${r.state})`);
      if (MEMBER_ONLY.test(text)) row.why.push("member-only wording");
      if (HOME.test(text) || HOME.test(r.address ?? "")) row.why.push("possible private-home venue");
      if (!site) row.why.push("no own page (directory / social only)");
      const qs = [r.evidence_quote, ...quotesIn(text)].filter((x) => x && AMERICAN_WORDING.test(x)); // the evidence_quote column first, then quotes inside the text
      row.quotes = qs;
      if (qs.length === 0) row.why.push("no quote of an American / NMJL sentence");
      if (row.why.length === 0 && verify) {
        const pages = [...new Set([r.evidence_url, r.website, r.source_url].filter((u) => u && /^https?:\/\//.test(u) && !DIRECTORY.test(u)))];
        let ok = false, unreadable = 0;
        for (const u of pages) {
          const t = await pageText(u);
          if (t.how === "none") { unreadable++; continue; }
          if (qs.some((x) => quoteFound(t.text, x))) { ok = true; row.verifiedOn = u; break; }
          if (t.how === "plain") { const b = await pageText(u, true); if (b.how === "browser" && qs.some((x) => quoteFound(b.text, x))) { ok = true; row.verifiedOn = `${u} (rendered)`; break; } }
        }
        if (!ok) row.why.push(unreadable === pages.length ? "pages unreadable for the quote check (check by hand)" : "quote NOT found on the page");
      }
      if (row.why.length) row.cls = "HOLD";
    }
    rows.push(row);
  }
}

// The same owner often comes back in several runs: keep one row per owner (the best class, then the latest run).
{
  const rank = { SAME: 9, PROMOTE: 0, NEW: 0, HOLD: 1, RETIRE: 2, LEAD: 3, KNOWN: 4, "DUP-OF": 4, DUP: 5, SKIP: 6 };
  const groups = new Map();
  for (const r of rows) {
    const h = hostOf(r.raw.website) ?? hostOf(r.raw.source_url);
    const k = `${r.type}|${r.match?.slug ?? (r.type === "club" && addrKey(r.raw.address, r.state) ? `addr|${addrKey(r.raw.address, r.state)}` : h ? `host|${h}|${r.state}` : `${norm(r.name)}|${(r.city ?? "").toLowerCase()}`)}`;
    (groups.get(k) ?? groups.set(k, []).get(k)).push(r);
  }
  for (const g of groups.values()) {
    const best = g.reduce((a, b) => (rank[b.cls] <= rank[a.cls] ? b : a));
    for (const r of g) if (r !== best) r.cls = "SAME";
  }
}

// ---------- events ----------
const promoted = new Map(rows.filter((r) => ["PROMOTE", "NEW"].includes(r.cls)).map((r) => [norm(r.name), r]));
const evRows = [];
for (const e of found.events) {
  const ownerName = e.club_name || e.instructor_name;
  const key = norm(ownerName);
  const active = owners.find((o) => norm(o.name) === key && o.status === "ACTIVE");
  const dupKey = `${key}|${e.event_date}|${e.start_time ?? ""}`;
  let cls, why = "";
  if (!ownerName) { cls = "HOLD"; why = "no owner"; }
  else if (dbEvents.has(dupKey)) cls = "DUP";
  else if ((e.status ?? "").toUpperCase() !== "ACTIVE") cls = "LEAD";
  else if (!venueOk(e.venue, e.city)) { cls = "HOLD"; why = "venue is not a place"; }
  else if (active) cls = "ADD";
  else if (promoted.has(key)) cls = "ADD";
  else { cls = "HOLD"; why = "owner is neither ACTIVE nor promoted in this batch"; }
  evRows.push({ cls, why, e, ownerName });
}

// ---------- outputs ----------
const tally = (arr) => arr.reduce((m, r) => (m[r.cls] = (m[r.cls] ?? 0) + 1, m), {});
const md = [];
md.push(`# Inbox draft (${roots.map((r) => r.run).join(", ")})`, "");
md.push(`Owners: ${JSON.stringify(tally(rows))}  ·  Events: ${JSON.stringify(tally(evRows))}  ·  quote check: ${verify ? "on" : "off"}`, "");
const order = ["PROMOTE", "NEW", "HOLD", "RETIRE", "DUP-OF", "LEAD", "KNOWN", "DUP", "SKIP", "SAME"];
md.push("| class | type | name | city | matches site | why / quote |", "|---|---|---|---|---|---|");
for (const cls of order) for (const r of rows.filter((x) => x.cls === cls)) {
  const m = r.match ? `${r.match.name} (${r.match.status})${r.matchHow ? ` [${r.matchHow}]` : ""}` : "—";
  const detail = r.why.length ? r.why.join("; ") : r.verifiedOn ? `verified on ${r.verifiedOn}` : r.quotes?.[0] ? `“${r.quotes[0].slice(0, 90)}”` : "";
  md.push(`| ${cls} | ${r.type} | ${r.name} | ${r.city}, ${r.state} | ${m} | ${detail.replace(/\|/g, "/")} |`);
}
md.push("", "## Events", "", "| class | owner | date | time | venue | why |", "|---|---|---|---|---|---|");
for (const r of evRows.filter((x) => x.cls !== "DUP")) md.push(`| ${r.cls} | ${r.ownerName ?? ""} | ${r.e.event_date} | ${r.e.start_time ?? ""} | ${(r.e.venue ?? "").slice(0, 50)} | ${r.why} |`);

// rows whose city is not on the site, or whose own address names another town (the server invents places: "Peninsula, CA", "Florida, FL")
{
  const odd = [];
  for (const r of rows) {
    if (["SAME", "SKIP", "DUP"].includes(r.cls)) continue;
    const a = addrCity(r.raw.address);
    const known = r.match || cityByKey.has(`${String(r.city ?? "").toLowerCase()}|${r.state}`);
    const differs = a && (a.state !== r.state || norm(a.city) !== norm(r.city));
    if (!known || differs) odd.push(`| ${r.cls} | ${r.name} | ${r.city}, ${r.state}${known ? "" : " (not on the site)"} | ${a ? `${a.city}, ${a.state}${cityByKey.has(`${a.city.toLowerCase()}|${a.state}`) ? "" : " (not on the site)"}` : "—"} |`);
  }
  if (odd.length) md.push("", "## City check (filed under / its address says)", "", "| class | name | filed under | address says |", "|---|---|---|---|", ...odd, "", "A city that is not on the site is created unpublished by import-csv.mjs; fix a wrong town with data/city-aliases.txt or by editing the CSV before importing.");
}

// cities that would reach five ACTIVE rows
const addByCity = new Map();
for (const r of rows.filter((x) => x.cls === "NEW" || x.cls === "PROMOTE")) { const c = r.match ? r.match.citySlug : slugOf(r.city); addByCity.set(c, (addByCity.get(c) ?? 0) + 1); }
if (addByCity.size) {
  const act = q(`SELECT c.slug, c.published, (SELECT count(*) FROM Club WHERE cityId = c.id AND status = 'ACTIVE') + (SELECT count(*) FROM Instructor WHERE cityId = c.id AND status = 'ACTIVE') + (SELECT count(*) FROM Event WHERE cityId = c.id AND status = 'ACTIVE' AND eventDate >= date('now')) AS n FROM City c`);
  md.push("", "## Cities touched", "", "| city | now | after draft | published |", "|---|---|---|---|");
  for (const [slug, add] of addByCity) { const c = act.find((x) => x.slug === slug); md.push(`| ${slug} | ${c?.n ?? "?"} | ${(c?.n ?? 0) + add}+ | ${c?.published ? "yes" : "no"} |`); }
}

// unpublished cities one or two rows short of five: where one more verified row publishes a page (counted over the whole area, like the site)
{
  const near = q(`SELECT c.slug, c.name, c.state,
    (SELECT count(*) FROM Club WHERE status = 'ACTIVE' AND cityId IN (SELECT t.id FROM City t WHERE t.id = c.id OR t.areaId = c.id)) +
    (SELECT count(*) FROM Instructor WHERE status = 'ACTIVE' AND cityId IN (SELECT t.id FROM City t WHERE t.id = c.id OR t.areaId = c.id)) +
    (SELECT count(*) FROM Event WHERE status = 'ACTIVE' AND eventDate >= date('now') AND cityId IN (SELECT t.id FROM City t WHERE t.id = c.id OR t.areaId = c.id)) AS n,
    (SELECT count(*) FROM Club WHERE status = 'NEEDS_REVIEW' AND cityId = c.id) AS leads
    FROM City c WHERE c.published = 0 AND c.areaId IS NULL`).filter((c) => c.n >= 3 && c.n <= 4).sort((a, b) => b.n - a.n || b.leads - a.leads);
  if (near.length) md.push("", `## One or two rows short of five (${near.length} cities)`, "", "| city | ACTIVE rows | leads waiting |", "|---|---|---|", ...near.slice(0, 30).map((c) => `| ${c.name}, ${c.state} | ${c.n} | ${c.leads} |`));
}

// draft CSVs (+ SQL through import-csv.mjs)
const takeOwner = (r) => {
  const o = { ...r.raw };
  if (r.match) { o.name = r.match.name; o.city = r.match.city; o.state = r.match.state; }
  delete o._run; delete o._folder;
  return o;
};
const write = (name, header, list) => {
  if (!list.length) return null;
  const p = join(outDir, name);
  writeFileSync(p, [header.join(","), ...list.map((o) => header.map((h) => csvCell(o[h] ?? "")).join(","))].join("\n") + "\n");
  return p;
};
const pick = (cls, type) => rows.filter((r) => r.type === type && cls.includes(r.cls)).map(takeOwner);
const clubsCsv = write("clubs.csv", Object.keys(found.clubs[0] ?? { name: 1 }).filter((k) => !k.startsWith("_")), [...pick(["PROMOTE", "NEW"], "club"), ...pick(["LEAD"], "club").map((o) => ({ ...o, status: "NEEDS_REVIEW" }))]);
const instCsv = write("instructors.csv", Object.keys(found.instructors[0] ?? { name: 1 }).filter((k) => !k.startsWith("_")), [...pick(["PROMOTE", "NEW"], "instructor"), ...pick(["LEAD"], "instructor").map((o) => ({ ...o, status: "NEEDS_REVIEW" }))]);
const evList = evRows.filter((r) => r.cls === "ADD").map((r) => {
  const o = { ...r.e }; delete o._run; delete o._folder;
  const m = promoted.get(norm(r.ownerName)); const a = owners.find((x) => norm(x.name) === norm(r.ownerName));
  const owner = m?.match ?? a; if (owner) { o.city = owner.city; o.state = owner.state; }
  return o;
});
const evCsv = write("events.csv", Object.keys(found.events[0] ?? { name: 1 }).filter((k) => !k.startsWith("_")), evList);
const args = [clubsCsv && `--clubs=${clubsCsv}`, instCsv && `--instructors=${instCsv}`, evCsv && `--events=${evCsv}`].filter(Boolean);
let sql = "";
if (args.length) {
  try { execFileSync("node", ["scripts/import-csv.mjs", ...args, `--out=${join(outDir, "import.sql")}`], { stdio: "pipe" }); sql = readFileSync(join(outDir, "import.sql"), "utf8"); }
  catch (e) { md.push("", `⚠ import-csv.mjs failed: ${(e.stderr?.toString() || e.message).slice(0, 600)}`); }
}
const retire = rows.filter((r) => r.cls === "RETIRE" && r.match).map((r) => `-- UPDATE ${r.type === "club" ? "Club" : "Instructor"} SET status = 'INACTIVE', updatedAt = CURRENT_TIMESTAMP WHERE slug = '${r.match.slug}'; -- ${r.name}: ${r.text.slice(0, 120).replace(/\n/g, " ")}`);
writeFileSync(join(outDir, "draft.sql"), `-- Draft from inbox runs: ${roots.map((r) => r.run).join(", ")}\n-- PROMOTE / NEW / LEAD owners and ADD events go in through import.sql (upsert on slug). Retirements are commented: review, then uncomment.\n${retire.join("\n")}\n${sql}`);
writeFileSync(join(outDir, "draft.md"), md.join("\n") + "\n");
console.log(md.join("\n"));
console.log(`\nWritten to ${outDir}: draft.md, draft.sql${clubsCsv ? ", clubs.csv" : ""}${instCsv ? ", instructors.csv" : ""}${evCsv ? ", events.csv" : ""}`);
await closeBrowser();
process.exit(0);
