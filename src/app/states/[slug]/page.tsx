import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { eq, and, asc, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { cities, clubs, instructors } from "@/db/schema";
import { SITE_URL } from "@/lib/site";
import { stateName } from "@/lib/us-states";
import { STATE_INTROS } from "@/content/state-intros";
import { stateCodeFromSlug, stateSlug, MIN_STATE_GROUPS } from "@/lib/states";
import { getCityCounts } from "@/lib/city-counts";
import { pluralize } from "@/lib/format";
import { fillDescription } from "@/lib/seo";
import { stateFaq } from "@/lib/faq";
import { FaqSection } from "@/components/FaqSection";
import { GuideLinks } from "@/components/GuideLinks";
import { latestDate, monthYear, webPageJsonLd } from "@/lib/page-meta";
import { groupHasPage, teacherHasPage, groupPath, teacherPath } from "@/lib/groups";

// The D1 binding is only available at request time, so this route is rendered per request (like the city pages).
export const dynamic = "force-dynamic";

async function getState(slug: string) {
  const code = stateCodeFromSlug(slug);
  if (!code) return null;
  const db = await getDb();
  const stateCities = await db.select().from(cities).where(eq(cities.state, code)).orderBy(asc(cities.name));
  const ids = stateCities.map((c) => c.id);
  if (ids.length === 0) return null;
  const byId = new Map(stateCities.map((c) => [c.id, c]));
  const hubOf = (id: string) => {
    const c = byId.get(id);
    return c?.areaId ? byId.get(c.areaId) ?? c : c;
  };
  const [stateClubs, stateInstructors] = await Promise.all([
    db.select().from(clubs).where(and(inArray(clubs.cityId, ids), eq(clubs.status, "ACTIVE"))).orderBy(asc(clubs.name)),
    db.select().from(instructors).where(and(inArray(instructors.cityId, ids), eq(instructors.status, "ACTIVE"))).orderBy(asc(instructors.name)),
  ]);
  if (stateClubs.length + stateInstructors.length < MIN_STATE_GROUPS) return null;

  const published = stateCities.filter((c) => c.published && !c.areaId);
  const counts = await getCityCounts(db, published.map((c) => c.id));
  // groups in towns that have no page of their own (unpublished, and not folded into a published area page)
  const elsewhere = [
    ...stateClubs.map((r) => ({ kind: "Club" as const, row: r })),
    ...stateInstructors.map((r) => ({ kind: "Teacher" as const, row: r })),
  ]
    .map((x) => ({ ...x, town: byId.get(x.row.cityId)!, hub: hubOf(x.row.cityId)! }))
    .filter((x) => !x.hub.published)
    .sort((a, b) => a.town.name.localeCompare(b.town.name) || a.row.name.localeCompare(b.row.name));
  const towns = new Set([...stateClubs, ...stateInstructors].map((r) => hubOf(r.cityId)?.id));
  const beginnerGroups =
    stateClubs.filter((c) => c.beginnerFriendly || c.lessonsAvailable).length + stateInstructors.filter((t) => t.beginnerLesson).length;
  return {
    code,
    name: stateName(code),
    beginnerGroups,
    checked: latestDate([...stateClubs, ...stateInstructors]),
    clubCount: stateClubs.length,
    instructorCount: stateInstructors.length,
    townCount: towns.size,
    published: published.map((c) => ({ ...c, ...counts.get(c.id)! })),
    elsewhere,
  };
}

type StateData = NonNullable<Awaited<ReturnType<typeof getState>>>;

function buildMetadata(s: StateData): Metadata {
  const title = `American Mahjong in ${s.name}: Clubs, Lessons & Open Play`;
  const lead = `Find American Mahjong clubs, teachers and open play in ${s.name}: ${pluralize(s.clubCount, "club")} and ${pluralize(s.instructorCount, "teacher")} in ${pluralize(s.townCount, "town")}`;
  const description = fillDescription(lead, [
    "Each listing is checked against the group's own page.",
    "Beginner-friendly options included.",
    "Browse by city.",
  ]);
  return { title: { absolute: title }, description, alternates: { canonical: `${SITE_URL}/states/${stateSlug(s.code)}` } };
}

export async function generateMetadata({ params }: PageProps<"/states/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const state = await getState(slug);
  return state ? buildMetadata(state) : {};
}

export default async function StatePage({ params }: PageProps<"/states/[slug]">) {
  const { slug } = await params;
  const state = await getState(slug);
  if (!state) notFound();

  const url = `${SITE_URL}/states/${stateSlug(state.code)}`;
  const otherTowns = [...new Set(state.elsewhere.map((x) => x.town.name))];
  const faq = stateFaq(state.name, state.published.map((c) => c.name), otherTowns, state.beginnerGroups, state.clubCount + state.instructorCount);
  const jsonLd = [
    webPageJsonLd({
      name: `American Mahjong in ${state.name}`,
      path: `/states/${stateSlug(state.code)}`,
      description: `${pluralize(state.clubCount, "club")} and ${pluralize(state.instructorCount, "teacher")} in ${pluralize(state.townCount, "town")}`,
      dateModified: state.checked,
    }),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Cities", item: `${SITE_URL}/cities` },
        { "@type": "ListItem", position: 3, name: state.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `American Mahjong cities in ${state.name}`,
      itemListElement: state.published.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: `${c.name}, ${state.code}`, url: `${SITE_URL}/cities/${c.slug}` })),
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      {jsonLd.map((entry, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }} />
      ))}

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/cities" className="underline hover:no-underline">Cities</Link> <span aria-hidden="true">/</span> {state.name}
      </nav>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">American Mahjong in {state.name}</h1>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        {pluralize(state.clubCount, "club")} and {pluralize(state.instructorCount, "teacher")} in {pluralize(state.townCount, "town")}, each
        checked against the group&apos;s own page.{state.checked ? ` Last checked ${monthYear(state.checked)}.` : ""}
      </p>
      <p className="mt-6 max-w-3xl text-zinc-700 dark:text-zinc-300">{STATE_INTROS[state.code]}</p>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        New to the game? Read{" "}
        <Link href="/learn/what-is-american-mahjong" className="underline hover:no-underline">What Is American Mahjong?</Link> and the{" "}
        <Link href="/learn/beginner-guide" className="underline hover:no-underline">Beginner Guide</Link> before your first visit.
      </p>
      <GuideLinks />

      {state.published.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">Cities in {state.name}</h2>
          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
            {state.published.map((city) => {
              const parts = [
                city.clubCount > 0 ? pluralize(city.clubCount, "club") : null,
                city.instructorCount > 0 ? pluralize(city.instructorCount, "teacher") : null,
                city.eventCount > 0 ? pluralize(city.eventCount, "upcoming event") : null,
              ].filter(Boolean);
              return (
                <li key={city.slug} className="border-b border-line">
                  <Link href={`/cities/${city.slug}`} className="block py-3 hover:bg-jade/5">
                    <span className="font-semibold text-jade-strong underline-offset-4 hover:underline">American Mahjong in {city.name}</span>
                    {parts.length > 0 && <span className="mt-0.5 block text-sm text-muted">{parts.join(", ")}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {state.elsewhere.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">More places to play in {state.name}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Groups and teachers in towns that do not have a page of their own yet. Times change, so check the group&apos;s own page before you go.
          </p>
          <ul className="mt-3 divide-y divide-line">
            {state.elsewhere.map(({ kind, row, town }) => {
              const detail = kind === "Club" ? (row as typeof clubs.$inferSelect).schedule : (row as typeof instructors.$inferSelect).notes;
              return (
                <li key={`${kind}-${row.id}`} className="py-3">
                  <p className="font-semibold">
                    {(kind === "Club" ? groupHasPage(row as typeof clubs.$inferSelect) : teacherHasPage(row as typeof instructors.$inferSelect)) ? (
                      <Link href={kind === "Club" ? groupPath(row.slug) : teacherPath(row.slug)} className="text-jade-strong underline-offset-4 hover:underline">{row.name}</Link>
                    ) : row.website ? (
                      <a href={row.website} rel="noopener noreferrer" className="text-jade-strong underline-offset-4 hover:underline">{row.name}</a>
                    ) : (
                      row.name
                    )}
                  </p>
                  <p className="text-sm text-muted">
                    {kind === "Club" ? "Club" : "Teacher"} · {town.name}, {state.code}
                  </p>
                  {detail && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{detail.length > 220 ? `${detail.slice(0, 217)}…` : detail}</p>}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <FaqSection items={faq} />
    </div>
  );
}
