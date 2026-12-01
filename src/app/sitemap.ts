import type { MetadataRoute } from "next";
import { eq, max, count } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { cities, clubs, instructors, events } from "@/db/schema";
import { SITE_URL } from "@/lib/site";
import { getAreaMap } from "@/lib/areas";
import { LEARN_TOPIC_META } from "@/content/learn";
import { STATE_PAGE_CODES, stateSlug, MIN_STATE_GROUPS } from "@/lib/states";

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

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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

  const cityEntries: MetadataRoute.Sitemap = publishedCities.map((city) => ({
    url: `${SITE_URL}/cities/${city.slug}`,
    lastModified: new Date(`${[city.updatedAt, newest.get(city.id) ?? ""].sort().at(-1)!.replace(" ", "T")}Z`),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  // A state page stands when its state has an introduction and enough verified groups and teachers (the same test the page itself makes).
  const [allCities, clubTotals, instructorTotals] = await Promise.all([
    db.select({ id: cities.id, state: cities.state }).from(cities),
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

  return [...staticEntries, ...learnEntries, ...stateEntries, ...cityEntries];
}
