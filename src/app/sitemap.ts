import type { MetadataRoute } from "next";
import { and, eq, gte, max, count } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { cities, clubs, instructors, events } from "@/db/schema";
import { SITE_URL } from "@/lib/site";
import { getAreaMap } from "@/lib/areas";
import { LEARN_TOPIC_META } from "@/content/learn";
import { memo } from "@/lib/memo";
import { STATE_PAGE_CODES, stateSlug, MIN_STATE_GROUPS } from "@/lib/states";
import { groupHasPage, teacherHasPage, groupInSitemap, cityInSitemap, SITEMAP_EVENT_LOOKBACK_DAYS, groupPath, teacherPath } from "@/lib/groups";
import { getCityCounts, todayEventDate } from "@/lib/city-counts";

// The D1 binding is only available at request time (in the Workers
// runtime), not during `next build`, so the city list below can't be
// baked in at build time — this route is rendered per request instead.
export const dynamic = "force-dynamic";

const STATIC_ROUTES = [
  "",
  "/learn",
  "/find",
  "/cities",
  "/shop",
  "/community",
  "/about",
  "/privacy",
  "/terms",
];

// The sitemap reads whole tables (every club, teacher, event); crawlers fetch it often, so it is kept for fifteen minutes per isolate.
export default function sitemap(): Promise<MetadataRoute.Sitemap> {
  return memo("sitemap", 15 * 60_000, buildSitemap);
}

async function buildSitemap(): Promise<MetadataRoute.Sitemap> {
  const db = await getDb();
  const publishedCities = await db
    .select({ id: cities.id, slug: cities.slug, updatedAt: cities.updatedAt })
    .from(cities)
    .where(eq(cities.published, true));

  // A city page changes when its rows change, not only when the City row does: use the newest update among its visible rows.
  const [clubStamps, instructorStamps, eventStamps] = await Promise.all(
    [clubs, instructors, events].map((t) =>
      db.select({ cityId: t.cityId, at: max(t.updatedAt) }).from(t).where(eq(t.status, "ACTIVE")).groupBy(t.cityId),
    ),
  );
  const areaOf = await getAreaMap(db); // a folded town's rows change its area page
  const newest = new Map<string, string>();
  for (const { cityId, at } of [...clubStamps, ...instructorStamps, ...eventStamps]) {
    const page = areaOf.get(cityId) ?? cityId;
    if (at && at > (newest.get(page) ?? "")) newest.set(page, at);
  }

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.6,
  }));

  const learnEntries: MetadataRoute.Sitemap = LEARN_TOPIC_META.map(
    ({ slug }) => ({
      url: `${SITE_URL}/learn/${slug}`,
      changeFrequency: "monthly",
      priority: 0.5,
    }),
  );

  // a city under the bar that keeps it published (src/lib/groups.ts) is left out until it is back over it
  const cityCounts = await getCityCounts(db, publishedCities.map((c) => c.id));
  const cityEntries: MetadataRoute.Sitemap = publishedCities.filter((c) => cityInSitemap(cityCounts.get(c.id)!)).map((city) => ({
    url: `${SITE_URL}/cities/${city.slug}`,
    lastModified: new Date(`${[city.updatedAt, newest.get(city.id) ?? ""].sort().at(-1)!.replace(" ", "T")}Z`),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  // A state page stands when its state has an introduction and enough verified groups and teachers (the same test the page itself makes).
  const [allCities, clubTotals, instructorTotals] = await Promise.all([
    db.select({ id: cities.id, state: cities.state, published: cities.published, areaId: cities.areaId }).from(cities),
    ...[clubs, instructors].map((t) => db.select({ cityId: t.cityId, n: count() }).from(t).where(eq(t.status, "ACTIVE")).groupBy(t.cityId)),
  ]);
  const stateOf = new Map(allCities.map((c) => [c.id, c.state]));
  const perState = new Map<string, number>();
  for (const { cityId, n } of [...clubTotals, ...instructorTotals]) {
    const st = stateOf.get(cityId);
    if (st) perState.set(st, (perState.get(st) ?? 0) + n);
  }
  // lastmod: the newest update among the state's groups and teachers (IndexNow sends only pages whose lastmod is recent)
  const stateNewest = new Map<string, string>();
  for (const { cityId, at } of [...clubStamps, ...instructorStamps]) {
    const st = stateOf.get(cityId);
    if (st && at && at > (stateNewest.get(st) ?? "")) stateNewest.set(st, at);
  }
  const stateEntries: MetadataRoute.Sitemap = STATE_PAGE_CODES.filter((code) => (perState.get(code) ?? 0) >= MIN_STATE_GROUPS).map((code) => ({
    url: `${SITE_URL}/states/${stateSlug(code)}`,
    ...(stateNewest.get(code) ? { lastModified: new Date(`${stateNewest.get(code)!.replace(" ", "T")}Z`) } : {}),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // single group and teacher pages, for searches by name (only rows with enough to say, see src/lib/groups.ts)
  // Only groups whose page has something of its own are listed (rule and reasons in src/lib/groups.ts); the other pages stay live and linked.
  const cutoff = todayEventDate(new Date(Date.now() - SITEMAP_EVENT_LOOKBACK_DAYS * 86_400_000));
  const eventOwners = await db
    .select({ clubId: events.clubId, instructorId: events.instructorId })
    .from(events)
    .where(and(eq(events.status, "ACTIVE"), gte(events.eventDate, cutoff)))
    .groupBy(events.clubId, events.instructorId);
  const clubsWithEvents = new Set(eventOwners.map((e) => e.clubId).filter(Boolean));
  const teachersWithEvents = new Set(eventOwners.map((e) => e.instructorId).filter(Boolean));
  const cityById = new Map(allCities.map((c) => [c.id, c]));
  // the page a town's rows belong to: its own, or the city it was folded into; true when that page is published
  const hasCityPage = (cityId: string) => {
    const town = cityById.get(cityId);
    const hub = town?.areaId ? cityById.get(town.areaId) ?? town : town;
    return Boolean(hub?.published);
  };
  const [clubRows, teacherRows] = await Promise.all([
    db.select({ id: clubs.id, cityId: clubs.cityId, slug: clubs.slug, status: clubs.status, description: clubs.description, website: clubs.website, address: clubs.address, updatedAt: clubs.updatedAt }).from(clubs).where(eq(clubs.status, "ACTIVE")),
    db.select({ id: instructors.id, cityId: instructors.cityId, slug: instructors.slug, status: instructors.status, notes: instructors.notes, website: instructors.website, updatedAt: instructors.updatedAt }).from(instructors).where(eq(instructors.status, "ACTIVE")),
  ]);
  const stamp = (at: string) => new Date(`${at.replace(" ", "T")}Z`);
  const groupEntries: MetadataRoute.Sitemap = [
    ...clubRows.filter((r) => groupHasPage(r) && groupInSitemap(r.description, { hasRecentEvents: clubsWithEvents.has(r.id), hasCityPage: hasCityPage(r.cityId) })).map((r) => ({ url: `${SITE_URL}${groupPath(r.slug)}`, lastModified: stamp(r.updatedAt), changeFrequency: "weekly" as const, priority: 0.5 })),
    ...teacherRows.filter((r) => teacherHasPage(r) && groupInSitemap(r.notes, { hasRecentEvents: teachersWithEvents.has(r.id), hasCityPage: hasCityPage(r.cityId) })).map((r) => ({ url: `${SITE_URL}${teacherPath(r.slug)}`, lastModified: stamp(r.updatedAt), changeFrequency: "weekly" as const, priority: 0.5 })),
  ];

  return [...staticEntries, ...learnEntries, ...stateEntries, ...cityEntries, ...groupEntries];
}
