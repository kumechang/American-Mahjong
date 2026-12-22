import { eq, count } from "drizzle-orm";
import type { getDb } from "@/lib/db";
import { cities, clubs, instructors } from "@/db/schema";
import { STATE_PAGE_CODES, MIN_STATE_GROUPS, stateSlug } from "@/lib/states";
import { stateName } from "@/lib/us-states";
import { memo } from "@/lib/memo";

type Db = Awaited<ReturnType<typeof getDb>>;

/** The states that have a page (an introduction and enough verified groups and teachers: the same test as /states/<state> and the sitemap). */
export function getStatePages(db: Db): Promise<{ code: string; name: string; slug: string; groups: number }[]> {
  return memo("state-pages", 10 * 60_000, async () => {
    const [clubRows, teacherRows] = await Promise.all(
      [clubs, instructors].map((t) =>
        db.select({ state: cities.state, n: count() }).from(t).innerJoin(cities, eq(t.cityId, cities.id)).where(eq(t.status, "ACTIVE")).groupBy(cities.state),
      ),
    );
    const perState = new Map<string, number>();
    for (const { state, n } of [...clubRows, ...teacherRows]) perState.set(state, (perState.get(state) ?? 0) + n);
    return STATE_PAGE_CODES.filter((code) => (perState.get(code) ?? 0) >= MIN_STATE_GROUPS)
      .map((code) => ({ code, name: stateName(code), slug: stateSlug(code), groups: perState.get(code)! }))
      .sort((a, b) => a.name.localeCompare(b.name));
  });
}
