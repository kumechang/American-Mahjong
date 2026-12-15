// Shared helpers and site adapters for the event crawler (crawl-events.mjs) and
// the club discovery crawler (discover-clubs.mjs). Plain HTTP, polite by design:
// one request per host per second, an identifying User-Agent, a page cap per run.

import { execFileSync } from "node:child_process";

export const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
export const today = arg("today") ?? new Date().toISOString().slice(0, 10);
export const UA = "Mozilla/5.0 (compatible; MahjongMapBot/1.0; +https://mahjong-map.com/about)";
const MAX_PAGES = Number(process.env.MAX_PAGES ?? 1500);

export const q = (sql) =>
  JSON.parse(
    execFileSync("npx", ["wrangler", "d1", "execute", "DB", "--local", "--json", "--command", sql], { encoding: "utf8", maxBuffer: 80e6 }).replace(/^[^[]*/, ""),
  )[0].results;

// ---------- helpers ----------
export const decode = (s) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, " ");
export const lines = (html) =>
  decode(html.replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, "\n"))
    .split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
export const csvCell = (v) => {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export const MONTHS = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
export const pad = (n) => String(n).padStart(2, "0");
export function to24(h, m, ap) {
  let hh = Number(h) % 12;
  if (/p/i.test(ap)) hh += 12;
  return `${pad(hh)}:${m}`;
}
export function guessType(name) {
  if (/league|tournament/i.test(name)) return "TOURNAMENT";
  if (/101|102|103|lesson|class|learn|beginner|intro|course/i.test(name)) return "LESSON";
  if (/open play|guided play|drop-in|mahj night|game night|play/i.test(name)) return "OPEN_PLAY";
  if (/social|party|mixer|brunch|happy hour|ween/i.test(name)) return "SOCIAL";
  return "OTHER";
}

// listings that are enquiry forms or placeholders, not sessions people can attend
export const NOT_A_SESSION = /inquiry|date request|host a private|private (lesson|session|event|party)|gift card|rental|fantasy football|lunch bunch|gives back|['’]s home\b|private residence/i;
export const OTHER_STYLES = /riichi|hong kong|chinese|singapore|taiwan|japanese/i;
const lastFetch = new Map();
let pagesFetched = 0;
export const pages = () => pagesFetched;
export async function get(url) {
  if (pagesFetched >= MAX_PAGES) throw new Error("page cap reached");
  const rawHost = new URL(url).host;
  const host = /(^|\.)bamgoodtime\.com$/.test(rawHost) ? "bamgoodtime.com" : rawHost; // one polite queue for all its club sites
  // reserve the next slot for this host before waiting, so parallel callers queue up one second apart
  const slot = Math.max(Date.now(), (lastFetch.get(host) ?? 0) + 1000);
  lastFetch.set(host, slot);
  if (slot > Date.now()) await new Promise((r) => setTimeout(r, slot - Date.now()));
  pagesFetched++;
  // a busy site answers 429/5xx or stalls now and then: try up to three times (2 s, then 5 s apart) before giving up
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, attempt === 1 ? 2000 : 5000));
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 20000);
    try {
      const res = await fetch(url, { headers: { "user-agent": UA, accept: "text/html" }, signal: ctl.signal, redirect: "follow" });
      if (res.ok) return await res.text();
      lastErr = new Error(`HTTP ${res.status}`);
      if (res.status !== 429 && res.status < 500) throw lastErr; // 404, 403 and the like will not change
    } catch (e) {
      if (e === lastErr) throw e;
      lastErr = e; // timeout or connection error
    } finally {
      clearTimeout(t);
    }
  }
  throw lastErr;
}

// ---------- adapters: return [{name,date,time,venue,price,url,type}] ----------
export async function bamGoodTime(origin) {
  const html = await get(`${origin}/events`);
  const out = [];
  const seen = new Set(); // the page links each event twice (card + title)
  const re = /<a\b[^>]*href="(\/events\/[0-9a-f-]{36})"[^>]*>([\s\S]*?)<\/a>/gi;
  let m;
  while ((m = re.exec(html))) {
    const l = lines(m[2]);
    const di = l.findIndex((x) => /^[A-Z][a-z]+day, [A-Z][a-z]+ \d{1,2}, \d{4}/.test(x));
    if (di < 1) continue;
    const d = l[di].match(/^[A-Za-z]+, ([A-Za-z]+) (\d{1,2}), (\d{4})(?: [•·] (\d{1,2}):(\d{2}) ([AP]M))?/);
    if (!d || !MONTHS[d[1].toLowerCase()]) continue;
    // the time may sit on the same line ("... • 5:30 PM") or on its own lines ("•", "5:30 PM")
    let j = di + 1;
    let hh = d[4], mm = d[5], ap = d[6];
    if (!hh) {
      if (/^[•·]$/.test(l[j] ?? "")) j++;
      // the card shows either "6:00 PM" or a range "6:00 PM - 8:00 PM" (the range appeared in late October 2026)
      const t = (l[j] ?? "").match(/^(\d{1,2}):(\d{2}) ([AP]M)(?:\s*[-\u2013]\s*\d{1,2}:\d{2} [AP]M)?$/);
      if (t) { [, hh, mm, ap] = t; j++; }
    }
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    if (l.some((x) => /^(event )?(cancel+ed|postponed)\b/i.test(x)) || /\b(cancel+ed|postponed)\b/i.test(l[di - 1])) continue; // a cancelled session is not a listing
    // after the time: [•] [host club] location, then the price. The location is the last line before the price.
    let end = j;
    while (end < l.length && !/^\$/.test(l[end]) && !/^(part of:?|series|free)$/i.test(l[end])) end++;
    const cands = l.slice(j, end).filter((x) => !/^[•·]$/.test(x) && !/spots? left|^(full|waitlist|sold out|open|register externally|external)\b/i.test(x));
    const venue = cands.at(-1) ?? "";
    // private homes are never published (no home addresses on the site)
    if (/\b(home|residence)\b|private house/i.test(cands.join(" ")) && !/(nursing|senior|retirement|assisted)/i.test(venue)) continue;
    const price = l.slice(j).map((x) => x.match(/^\$(\d+(?:\.\d{2})?)/)).find(Boolean);
    out.push({
      name: l[di - 1],
      date: `${d[3]}-${pad(MONTHS[d[1].toLowerCase()])}-${pad(d[2])}`,
      time: hh ? to24(hh, mm, ap) : "",
      venue,
      price: price ? Number(price[1]) : null,
      url: origin + m[1],
      type: /lesson/i.test(l[di - 2] ?? "") ? "LESSON" : /open play/i.test(l[di - 2] ?? "") ? "OPEN_PLAY" : guessType(l[di - 1]),
    });
  }
  return out;
}

export async function bookwhen(account) {
  const html = await get(`https://bookwhen.com/${account}`);
  const out = [];
  const re = /data-event="ev-[a-z0-9]+-(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})\d{2}"[\s\S]*?<button[^>]*>([^<]+)<\/button>/gi;
  let m;
  while ((m = re.exec(html))) {
    const name = decode(m[6]).replace(/\s+/g, " ").trim();
    if (!name) continue;
    out.push({
      name,
      date: `${m[1]}-${m[2]}-${m[3]}`,
      time: `${m[4]}:${m[5]}`,
      venue: "",
      price: null,
      url: `https://bookwhen.com/${account}`,
      type: guessType(name),
    });
  }
  return out;
}

// Calendly: each event type is a recurring offer; its open slots are the sessions.
export async function calendly(url) {
  const [profile, slug] = new URL(url).pathname.split("/").filter(Boolean);
  if (!profile || !slug) return [];
  const api = "https://calendly.com/api/booking/event_types";
  const type = JSON.parse(await get(`${api}/lookup?event_type_slug=${encodeURIComponent(slug)}&profile_slug=${encodeURIComponent(profile)}`));
  if (!type.uuid) return [];
  const out = [];
  const tz = type.availability_timezone ?? "America/New_York";
  for (let from = Date.parse(today); from < Date.parse(today) + 120 * 864e5; from += 31 * 864e5) {
    const a = new Date(from).toISOString().slice(0, 10);
    const b = new Date(Math.min(from + 30 * 864e5, Date.parse(today) + 120 * 864e5)).toISOString().slice(0, 10);
    const r = JSON.parse(await get(`${api}/${type.uuid}/calendar/range?timezone=${encodeURIComponent(tz)}&diagnostics=false&range_start=${a}&range_end=${b}`));
    for (const day of r.days ?? []) {
      for (const sp of day.spots ?? []) {
        const m = String(sp.start_time).match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/);
        if (!m || sp.status !== "available") continue;
        out.push({
          name: type.name,
          date: m[1],
          time: m[2],
          venue: type.name.includes("@") ? type.name.split("@").pop().trim() : "",
          price: null,
          url: `https://calendly.com/${profile}/${slug}/${m[1]}T${m[2].slice(0, 2)}`,
          type: guessType(type.name),
        });
      }
    }
  }
  return out;
}

// Linktree: no events of its own, but it links to the booking pages.
export async function linktree(url) {
  const html = await get(url);
  const links = [...new Set([...html.matchAll(/https:\/\/calendly\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_-]+)/g)].map((m) => `https://calendly.com/${m[1]}/${m[2]}`))];
  const out = [];
  out.links = links;
  return out;
}

// Meetup: the group's events page embeds its events (title, local start, venue, status).
export async function meetup(groupUrl) {
  const slug = new URL(groupUrl).pathname.split("/").filter(Boolean)[0];
  const html = await get(`https://www.meetup.com/${slug}/events/`);
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return [];
  const ap = JSON.parse(m[1]).props?.pageProps?.__APOLLO_STATE__ ?? {};
  const mahjongGroup = /mah/i.test(slug); // a general community group lists everything it does
  const out = [];
  for (const [k, e] of Object.entries(ap)) {
    if (!k.startsWith("Event:") || e.status !== "ACTIVE" || e.eventType !== "PHYSICAL") continue;
    const title = String(e.title ?? "");
    if (OTHER_STYLES.test(title) || (!mahjongGroup && !/mah[\s-]?j/i.test(title))) continue;
    const dm = String(e.dateTime).match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/);
    if (!dm) continue;
    const v = ap[e.venue?.__ref] ?? {};
    const venue = v.name && v.name !== "Online event" ? [v.name, v.address, v.city, v.state].filter(Boolean).join(", ") : "";
    const fee = Number(e.feeSettings?.amount);
    out.push({ name: title, date: dm[1], time: dm[2], venue, price: Number.isFinite(fee) && fee > 0 ? fee : null, url: e.eventUrl, type: guessType(title) });
  }
  return out;
}

// WordPress "The Events Calendar": a documented JSON API. Returns null when the site doesn't offer it.
export async function tribe(siteUrl) {
  const origin = new URL(siteUrl).origin;
  if (/eventbrite|active\.com|facebook|instagram|meetup|google\./i.test(origin)) return null;
  const out = [];
  out.complete = true;
  for (let page = 1; page <= 3; page++) {
    let data;
    try {
      data = JSON.parse(await get(`${origin}/wp-json/tribe/events/v1/events?search=mah&start_date=${today}&per_page=50&page=${page}`));
    } catch {
      return page === 1 ? null : out;
    }
    if (!Array.isArray(data?.events)) return page === 1 ? null : out;
    for (const e of data.events) {
      const title = decode(String(e.title ?? "")).trim();
      const text = `${title} ${e.description ?? ""}`;
      const dm = String(e.start_date ?? "").match(/^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})/);
      if (!dm || e.all_day || !/mah[\s-]?j/i.test(title) || OTHER_STYLES.test(text.slice(0, 400))) continue;
      const v = e.venue && !Array.isArray(e.venue) ? e.venue : {};
      const venue = v.venue ? [decode(v.venue), v.address, v.city, v.stateprovince ?? v.state].filter(Boolean).join(", ") : "";
      const cost = Number(String(e.cost ?? "").replace(/[^0-9.]/g, ""));
      out.push({ name: title, date: dm[1], time: dm[2], venue, price: /free/i.test(String(e.cost)) ? 0 : Number.isFinite(cost) && cost > 0 ? cost : null, url: e.url, type: guessType(title) });
    }
    if (page >= (data.total_pages ?? 1)) break;
  }
  return out;
}

export async function eventbriteOrg(url) {
  const html = await get(url);
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return [];
  const data = JSON.parse(m[1]).props?.pageProps ?? {};
  const out = [];
  // organizer page: upcomingEvents[]; collection page: serverData.events_in_collection.upcoming.events[]
  for (const e of data.upcomingEvents ?? []) {
    if (e.is_cancelled || e.is_online_event || !e.start_date || OTHER_STYLES.test(String(e.name))) continue;
    const v = e.primary_venue;
    const a = v?.address ?? {};
    const venue = v?.name ? [v.name, a.address_1, a.city, [a.region, a.postal_code].filter(Boolean).join(" ")].filter(Boolean).join(", ") : "";
    const price = Number(e.ticket_availability?.minimum_ticket_price?.major_value);
    out.push({
      name: String(e.name),
      date: e.start_date,
      time: /^\d{2}:\d{2}/.test(e.start_time ?? "") ? e.start_time.slice(0, 5) : "",
      venue,
      price: e.ticket_availability?.is_free ? 0 : Number.isFinite(price) ? price : null,
      url: e.url,
      type: guessType(String(e.name)),
    });
  }
  for (const e of data.serverData?.events_in_collection?.upcoming?.events ?? []) {
    const local = e.start?.local;
    if (!local || e.online_event || e.status === "canceled" || OTHER_STYLES.test(String(e.name?.text ?? e.name))) continue;
    const v = e.primary_venue ?? e.venue;
    out.push({
      name: String(e.name?.text ?? e.name),
      date: local.slice(0, 10),
      time: local.slice(11, 16),
      venue: v?.name ? [v.name, v.address?.localized_address_display].filter(Boolean).join(", ") : "",
      price: e.is_free ? 0 : null,
      url: e.url,
      type: guessType(String(e.name?.text ?? e.name)),
    });
  }
  return out;
}

// US state -> IANA time zone (the zone most of the state is in), to turn a UTC timestamp (2026-12-09T21:00:00.000Z) into local date and time
const STATE_TZ = Object.fromEntries([
  ...["CT","DE","DC","FL","GA","IN","KY","ME","MD","MA","MI","NH","NJ","NY","NC","OH","PA","RI","SC","VT","VA","WV"].map((x) => [x, "America/New_York"]),
  ...["AL","AR","IL","IA","LA","MN","MS","MO","OK","WI","KS","NE","SD","ND","TX","TN"].map((x) => [x, "America/Chicago"]),
  ...["CO","ID","MT","NM","UT","WY"].map((x) => [x, "America/Denver"]), ["AZ", "America/Phoenix"],
  ...["CA","NV","OR","WA"].map((x) => [x, "America/Los_Angeles"]), ["AK", "America/Anchorage"], ["HI", "Pacific/Honolulu"],
]);
export function utcToLocal(iso, state) {
  const tz = STATE_TZ[state];
  const d = new Date(iso);
  if (!tz || Number.isNaN(d.getTime())) return null;
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(d).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

export async function jsonLd(url, state) {
  const html = await get(url);
  const first = jsonLdFromHtml(html, url, state);
  if (first.length || !/mah/i.test(html)) return first;
  // the schedule often lives on a subpage ("Events", "Classes", "Calendar"): follow up to three such links from the home page
  const out = [];
  const origin = new URL(url).origin;
  for (const m of html.matchAll(/href="([^"#?]*(?:event|calendar|schedule|class|workshop|lesson)[^"#?]*)"/gi)) {
    let u; try { u = new URL(m[1], url).toString(); } catch { continue; }
    if (u.startsWith(origin) && u !== url && !/\.(jpe?g|png|gif|pdf|css|js|ics)(\?|$)/i.test(u) && !out.includes(u)) out.push(u);
    if (out.length >= 3) break;
  }
  for (const u of out) {
    try { const sub = jsonLdFromHtml(await get(u), u, state); if (sub.length) return sub; } catch { /* 404 and the like */ }
  }
  // a calendar feed linked from the home page
  const feed = (html.match(/(?:href|src)="((?:webcal:|https?:)[^"]*\.ics[^"]*)"/i) ?? [])[1];
  if (feed) { try { const ev = await icsEvents(feed.replace(/&amp;/g, "&")); if (ev.length) return ev; } catch { /* unreadable feed */ } }
  return first;
}
export function jsonLdFromHtml(html, url, state) {
  const out = [];
  const walk = (n) => {
    if (Array.isArray(n)) return n.forEach(walk);
    if (!n || typeof n !== "object") return;
    const t = [].concat(n["@type"] ?? []).join(" ");
    if (/Event/.test(t) && n.name) {
      const orgUrl = [].concat(n.organizer ?? []).map((o) => o?.url).find((u) => typeof u === "string" && /eventbrite\.[a-z.]+\/o\//.test(u));
      if (orgUrl) out.organizer = orgUrl;
    }
    if (/Event/.test(t) && n.startDate && n.name) {
      const sd = String(n.startDate);
      // a UTC timestamp is converted with the state's time zone; without a known state it is skipped as before
      const local = /Z$/.test(sd) ? utcToLocal(sd, state) : null;
      const dm = local ? [sd, local.date, local.time] : sd.match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/);
      const text = `${n.name} ${n.description ?? ""}`;
      // a calendar page lists everything the venue does: keep American-style mahjong only,
      // and skip UTC timestamps (the local date and time can't be recovered from them)
      if (dm && /mah[\s-]?j/i.test(text) && !/riichi|hong kong|chinese|singapore|taiwan|japanese/i.test(text) && (!/Z$/.test(sd) || local)) {
        const loc = decode(String(n.location?.name ?? ""));
        const price = [].concat(n.offers ?? []).map((o) => Number(o?.price ?? o?.lowPrice)).find((p) => Number.isFinite(p));
        out.push({ name: decode(String(n.name)), date: dm[1], time: dm[2] ?? "", venue: loc, price: price ?? null, url: typeof n.url === "string" ? n.url : url, type: guessType(String(n.name)) });
      }
    }
    Object.values(n).forEach(walk);
  };
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { walk(JSON.parse(m[1])); } catch { /* ignore broken JSON-LD */ }
  }
  return out;
}



// ---------- sites that only show their schedule after JavaScript runs ----------
// A headless Chromium (playwright-core) loads the page, then the schedule is read from JSON-LD
// or, failing that, from dated blocks of text. Same politeness as get(): 1 page per host per second,
// the shared page cap, an identifying User-Agent. Owners are listed in data/browser-sources.json.
let browserPromise = null;
async function browser() {
  browserPromise ??= (async () => {
    const { chromium } = await import("playwright-core");
    const args = ["--no-sandbox"];
    // only for sandboxes whose outbound TLS is re-signed by an egress proxy: trust that one CA by its key hash
    if (process.env.CA_SPKI) args.push(`--ignore-certificate-errors-spki-list=${process.env.CA_SPKI}`);
    return chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined, proxy: process.env.PW_PROXY ? { server: process.env.PW_PROXY } : undefined, args });
  })();
  return browserPromise;
}
export async function closeBrowser() {
  if (browserPromise) await (await browserPromise).close().catch(() => {});
  browserPromise = null;
}
export async function render(url) {
  if (pagesFetched >= MAX_PAGES) throw new Error("page cap reached");
  const host = new URL(url).host;
  // reserve the next slot for this host before waiting, so parallel callers queue up one second apart
  const slot = Math.max(Date.now(), (lastFetch.get(host) ?? 0) + 1000);
  lastFetch.set(host, slot);
  if (slot > Date.now()) await new Promise((r) => setTimeout(r, slot - Date.now()));
  pagesFetched++;
  const page = await (await browser()).newPage({ userAgent: "MahjongMapBot/1.0 (+https://mahjong-map.com/about)" }); // honest, but without the "Mozilla/5.0 (compatible; ...)" prefix some firewalls block outright
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(3000);
    const html = await page.content();
    const text = await page.evaluate(() => document.body.innerText);
    return { html, lines: text.split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean) };
  } finally {
    await page.close();
  }
}

const DATE_RE = /(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)\.? +(\d{1,2})(?:st|nd|rd|th)?,? +(\d{4})/gi;
const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const HAS_DATE = new RegExp(DATE_RE.source, "i");
const iso = (m, d, y) => `${y}-${pad(MONTHS[Object.keys(MONTHS).find((k) => k.startsWith(m.toLowerCase().slice(0, 3)))])}-${pad(d)}`;
// Dated blocks of text: "<title> / <date or date range> / <time> / <weekdays>". A range with weekdays is expanded
// into its sessions inside the crawl window. Only blocks that talk about mahjong, with an explicit year and a start time.
export function datedTextEvents(lines, url, horizon) {
  const out = [];
  for (let i = 1; i < lines.length; i++) {
    const ds = [...lines[i].matchAll(DATE_RE)];
    if (!ds.length || lines[i].length > 80) continue;
    const near = lines.slice(Math.max(0, i - 2), i + 6).join(" ");
    if (!/mah/i.test(near) || OTHER_STYLES.test(near)) continue;
    let ti = i - 1;
    while (ti > 0 && (/^(register|read more|view|more info|details)/i.test(lines[ti]) || HAS_DATE.test(lines[ti]))) ti--;
    let title = lines[ti] ?? "";
    if (/^mah\W*jong+g?\W*(class|club)?$/i.test(title) && ti > 0) title = lines[i - 1];
    title = title.replace(/\s*[–-]\s*(starts?|starting)\b.*$/i, "").trim();
    const letters = [...title].filter((c) => /[A-Za-z]/.test(c));
    if (letters.length && letters.filter((c) => c === c.toUpperCase()).length / letters.length > 0.7) title = title.toLowerCase().replace(/(^|[\s(\-–])([a-z])/g, (m, a, b) => a + b.toUpperCase());
    const tm = lines.slice(i, i + 4).join(" ").match(/(\d{1,2}):(\d{2}) ?([AP]M)/i);
    if (!tm || !title || title.length > 90) continue;
    const time = to24(tm[1], tm[2], tm[3]);
    const days = [...new Set([...lines.slice(i + 1, i + 5).join(" ").matchAll(/\b(Sun|Mon|Tues?|Wed(?:nes)?|Thu(?:rs?)?|Fri|Sat(?:ur)?)(?:day)?s?\b/gi)].map((m) => WEEKDAYS.indexOf(m[1].toLowerCase().slice(0, 3))))];
    const start = iso(ds[0][1], ds[0][2], ds[0][3]);
    const end = ds[1] ? iso(ds[1][1], ds[1][2], ds[1][3]) : start;
    const push = (date) => out.push({ name: title, date, time, venue: "", price: null, url, type: /open play/i.test(title) ? "OPEN_PLAY" : /class|course|lesson/i.test(near) ? "LESSON" : guessType(title) });
    if (end === start || !days.length) { push(start); continue; }
    let n = 0;
    for (let t = Date.parse(start < today ? today : start); t <= Date.parse(end) && n < 40; t += 864e5) {
      const date = new Date(t).toISOString().slice(0, 10);
      if (horizon && date > horizon) break;
      if (days.includes(new Date(t).getUTCDay())) { push(date); n++; }
    }
  }
  return out;
}

export async function browserEvents(url, horizon) {
  const { html, lines: text } = await render(url);
  const ld = jsonLdFromHtml(html, url);
  return ld.length ? ld : datedTextEvents(text, url, horizon);
}

// Calendar widget used by several studios' own sites (The Mahjong Society, The Lucky Sparrow, MahjongRVA ...). Each entry reads, after HTML is
// flattened to lines: "Oct" "13" <title> "Tuesday, October 13, 2026" "6:00 PM" "8:00 PM" [<venue>] "(map)" "Google Calendar" "ICS" <description> "View Event →".
// A page like that is the owner's own event list, so every entry counts (no "mahjong" word needed in the title).
export function widgetEvents(t, url) {
  const out = [];
  for (let i = 1; i < t.length - 3; i++) {
    const d = t[i].match(/^(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day, ([A-Z][a-z]+) (\d{1,2}), (\d{4})$/);
    if (!d || !MONTHS[d[1].toLowerCase()] || !/^\d{1,2}:\d\d [AP]M$/.test(t[i + 1])) continue;
    let j = i + 2;
    if (/^\d{1,2}:\d\d [AP]M$/.test(t[j])) j++;
    const venue = t[j] && !/^(\(map\)|Google Calendar|ICS)$/.test(t[j]) ? t[j] : "";
    const desc = [];
    for (let k = j; k < t.length && t[k] !== "View Event →" && desc.length < 60; k++) desc.push(t[k]);
    const m1 = t[i + 1].match(/(\d{1,2}):(\d\d) ([AP]M)/);
    const price = (desc.join(" ").match(/\$(\d+(?:\.\d\d)?)/) ?? [])[1];
    out.push({ name: t[i - 1], desc: desc.join(" ").slice(0, 400), date: `${d[3]}-${pad(MONTHS[d[1].toLowerCase()])}-${pad(d[2])}`, time: to24(m1[1], m1[2], m1[3]), venue: decode(venue), price: price ? Number(price) : null, url, type: /open play|guided play|social|mixer/i.test(t[i - 1]) ? "OPEN_PLAY" : /101|102|103|class|lesson|learn|beginner|intro|strategy/i.test(`${t[i - 1]} ${desc.slice(0, 8).join(" ")}`) ? "LESSON" : guessType(t[i - 1]) });
  }
  return out;
}
// all=false: the page belongs to an organisation that does more than mahjong, so keep only entries that mention it
export async function widgetCalendar(url, all = false, include = "") {
  const inc = include ? new RegExp(include, "i") : null; // an organiser active in several cities: keep only the entries for this one
  const ev = widgetEvents(lines(await get(url)), url).filter((e) => !inc || inc.test(e.name));
  // a multi-week league is sold as one ticket: keep its price on the first session only
  const firstSeen = new Set();
  for (const e of ev) { if (e.price >= 150) { const k = `${e.name}|${e.price}`; if (firstSeen.has(k)) e.price = null; else firstSeen.add(k); } }
  const out = ev.filter((e) => all || (/mah/i.test(`${e.name} ${e.desc}`) && !OTHER_STYLES.test(`${e.name} ${e.desc.slice(0, 200)}`)));
  out.complete = out.length > 0; // the whole calendar was read, so an event of ours missing from it has gone
  return out;
}


// ---------- iCalendar (.ics / webcal:) feeds ----------
// Times with a TZID (or a UTC time on a feed that declares X-WR-TIMEZONE) become local times; all-day entries, cancelled
// entries and anything else we cannot place in a local time are skipped. Weekly rules (BYDAY, INTERVAL, COUNT, UNTIL) are
// expanded inside the crawl window; other recurrence rules are skipped rather than guessed.
const icsUnescape = (v) => v.replace(/\\n/gi, " ").replace(/\\([,;\\])/g, "$1").replace(/\s+/g, " ").trim();
function localParts(utcMs, tz) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const p = Object.fromEntries(f.formatToParts(new Date(utcMs)).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}
export function parseIcs(text, url, horizon, all = false) {
  const raw = text.replace(/\r\n?/g, "\n").replace(/\n[ \t]/g, "").split("\n");
  const calTz = (raw.find((l) => /^X-WR-TIMEZONE:/i.test(l)) ?? "").split(":")[1]?.trim();
  const out = [];
  let skipped = 0; // recurrence rules we cannot expand: the feed is then not a complete list
  let ev = null;
  for (const line of raw) {
    if (line === "BEGIN:VEVENT") { ev = { ex: [] }; continue; }
    if (line === "END:VEVENT") {
      const e = ev; ev = null;
      if (!e?.start || /CANCELLED/i.test(e.status ?? "")) continue;
      const text2 = `${e.name} ${e.desc ?? ""}`;
      if (!all && !/mah/i.test(text2)) continue;
      if (OTHER_STYLES.test(text2.slice(0, 400))) continue;
      const dates = [];
      if (e.rrule) {
        const r = Object.fromEntries(e.rrule.split(";").map((x) => x.split("=")));
        if (r.FREQ !== "WEEKLY") { if (!r.FREQ) dates.push(e.start.date); else skipped++; }
        else {
          const days = (r.BYDAY ?? "").split(",").filter(Boolean).map((d) => ["SU", "MO", "TU", "WE", "TH", "FR", "SA"].indexOf(d.slice(-2)));
          const startMs = Date.parse(e.start.date), until = r.UNTIL ? Date.parse(`${r.UNTIL.slice(0, 4)}-${r.UNTIL.slice(4, 6)}-${r.UNTIL.slice(6, 8)}`) : Infinity;
          const step = Number(r.INTERVAL ?? 1); let n = 0;
          for (let t = startMs; t <= Math.min(until, Date.parse(horizon ?? "2100-01-01")) && n < 400; t += 864e5) {
            const wk = Math.floor((t - startMs) / 864e5 / 7);
            const dow = new Date(t).getUTCDay();
            if (wk % step === 0 && (days.length ? days.includes(dow) : dow === new Date(startMs).getUTCDay())) { n++; if (r.COUNT && n > Number(r.COUNT)) break; dates.push(new Date(t).toISOString().slice(0, 10)); }
          }
        }
      } else dates.push(e.start.date);
      for (const date of dates) {
        if (date < today || (horizon && date > horizon) || e.ex.includes(date)) continue;
        out.push({ name: icsUnescape(e.name), date, time: e.start.time, venue: decode(icsUnescape(e.loc ?? "")), price: null, url: e.url || url, type: /open play|guided play|social|mixer/i.test(e.name) ? "OPEN_PLAY" : /101|102|103|class|lesson|learn|beginner|intro|strategy|workshop/i.test(text2.slice(0, 300)) ? "LESSON" : guessType(e.name) });
      }
      continue;
    }
    if (!ev) continue;
    const m = line.match(/^([A-Z-]+)((?:;[^:]*)*):(.*)$/);
    if (!m) continue;
    const [, key, params, val] = m;
    if (key === "SUMMARY") ev.name = val;
    else if (key === "DESCRIPTION") ev.desc = icsUnescape(val).slice(0, 400);
    else if (key === "LOCATION") ev.loc = val;
    else if (key === "URL") ev.url = val;
    else if (key === "STATUS") ev.status = val;
    else if (key === "RRULE") ev.rrule = val;
    else if (key === "EXDATE") for (const d of val.split(",")) ev.ex.push(`${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`);
    else if (key === "DTSTART") {
      const d = val.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})\d{2})?(Z)?$/);
      if (!d || /VALUE=DATE(?!-)/.test(params) || !d[4]) continue; // all-day
      if (d[6]) { // UTC: only usable when the feed names its time zone
        if (!calTz) continue;
        try { ev.start = localParts(Date.UTC(+d[1], +d[2] - 1, +d[3], +d[4], +d[5]), calTz); } catch { /* unknown zone */ }
      } else ev.start = { date: `${d[1]}-${d[2]}-${d[3]}`, time: `${d[4]}:${d[5]}` };
    }
  }
  out.complete = out.length > 0 && skipped === 0;
  return out;
}
export async function icsEvents(url, horizon, all = false) {
  return parseIcs(await get(url.replace(/^webcal:/i, "https:")), url, horizon, all);
}

// CSV text -> [{header: value}]; quoted cells, doubled quotes and newlines inside quotes are handled.
export function parseCsv(text) {
  const rows = []; let row = [], cell = "", inQ = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQ) { if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') inQ = false; else cell += ch; }
    else if (ch === '"') inQ = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else if (ch !== "\r") cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return (head ? body.filter((r) => r.length === head.length) : []).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

// A place a visitor can actually go to: a named business or a street address. Not a town ("Carlisle PA or surrounding area"),
// a price note ("Free (donations welcome)"), a registration placeholder, or a house. Used before an event may go ACTIVE.
export function venueOk(venue, cityName = "") {
  const v = String(venue ?? "").replace(/\s+/g, " ").trim();
  if (v.length < 4 || !/[A-Za-z]{3}/.test(v)) return false;
  const homeTest = v.replace(/\b(coffee|tea|opera|ale|brew|steak|play|pancake|public|beer|bake|pie|waffle|burger|pizza|wine) ?houses?\b/gi, "$1"); // a "Coffee House" is a business, not someone's house
  if (/^(free|tbd|tba|online|virtual|zoom|to be announced|location)\b|donation|surrounding area|registration|will be (shared|sent|provided)|address (given|provided|sent)|private|cruise|\bship\b|icon of the sea|\b(home|residence|house)\b|apartment|\bapt\b|airbnb/i.test(homeTest)) return false;
  const hasNumber = /\d/.test(v);
  // only a town (and maybe a state): "Carlisle PA", "Shippensburg", "Mechanicsburg, PA"
  const bare = v.replace(/,?\s*\b[A-Z]{2}\b$/, "").replace(/,\s*United States$/i, "").trim();
  if (!hasNumber && (bare.split(" ").length <= 2 && bare === cityName || /^[A-Z][a-z]+(?: [A-Z][a-z]+)?$/.test(bare) && v !== bare && !/\b(library|cafe|club|bar|brewing|brewery|hall|center|centre|studio|park|church|temple|synagogue|hotel|inn|lodge|resort|restaurant|kitchen|pub|tavern|market|school|museum|garden)\b/i.test(v))) return false;
  return true;
}
