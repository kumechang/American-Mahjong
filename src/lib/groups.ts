// Pages for single groups (/groups/<slug>) and teachers (/teachers/<slug>), meant for searches by name. A page stands only when the row
// has enough to say: ACTIVE, a description of at least MIN_TEXT characters, and a website or a venue address (a name alone would be a thin page).
export const MIN_TEXT = 100;

type Pageable = { status: string; website?: string | null; address?: string | null };

export function groupHasPage(row: Pageable & { description?: string | null }): boolean {
  return row.status === "ACTIVE" && (row.description ?? "").trim().length >= MIN_TEXT && Boolean(row.website?.trim() || row.address?.trim());
}

export function teacherHasPage(row: Pageable & { notes?: string | null }): boolean {
  return row.status === "ACTIVE" && (row.notes ?? "").trim().length >= MIN_TEXT && Boolean(row.website?.trim());
}

// Sitemap rule (2026-12-22). A group or teacher page that only repeats the one-sentence description already shown on the city card
// is the thinnest page on the site, and 534 of them were submitted at once on 2026-12-01. They stay live and linked (the city card
// and state page still point to them), but are listed in the sitemap only when the page has something of its own:
//  - events dated in the last SITEMAP_EVENT_LOOKBACK_DAYS days or later (the page lists them), or
//  - a description of at least SITEMAP_MIN_TEXT characters, or
//  - no city page for its area (the group page is then the only page that tells its story) and at least SITEMAP_MIN_TEXT_NO_CITY characters.
export const SITEMAP_MIN_TEXT = 250;
export const SITEMAP_MIN_TEXT_NO_CITY = 150;
export const SITEMAP_EVENT_LOOKBACK_DAYS = 30;

export function groupInSitemap(text: string | null | undefined, ctx: { hasRecentEvents: boolean; hasCityPage: boolean }): boolean {
  const len = (text ?? "").trim().length;
  return ctx.hasRecentEvents || len >= SITEMAP_MIN_TEXT || (!ctx.hasCityPage && len >= SITEMAP_MIN_TEXT_NO_CITY);
}

// A city page is advertised in the sitemap while it has five rows (groups, teachers and upcoming events), or at least two groups and
// teachers: the lowest bar at which auto-import keeps a page published (docs/CITY_PAGE_POLICY.md §12, "Staying published"; two groups
// is the bar for pages that earn impressions). A city under both is waiting to be unpublished, so it is not sent to Google meanwhile.
export const SITEMAP_CITY_MIN_ROWS = 5;
export const SITEMAP_CITY_MIN_GROUPS = 2;
export function cityInSitemap(c: { clubCount: number; instructorCount: number; eventCount: number }): boolean {
  const groups = c.clubCount + c.instructorCount;
  return groups >= SITEMAP_CITY_MIN_GROUPS || groups + c.eventCount >= SITEMAP_CITY_MIN_ROWS;
}

export const groupPath = (slug: string) => `/groups/${slug}`;
export const teacherPath = (slug: string) => `/teachers/${slug}`;

/** First sentence of a text, cut at a word near `max` characters */
export function firstSentence(text: string, max = 110): string {
  const t = text.replace(/\s+/g, " ").trim();
  const m = t.match(/^(.+?[.!?])(\s|$)/);
  let s = m ? m[1] : t;
  if (s.length > max) s = s.slice(0, max).replace(/\s+\S*$/, "");
  return s.replace(/[.!?]+$/, "");
}
