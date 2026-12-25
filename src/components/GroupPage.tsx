import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { eq, and, ne, asc, gte, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { cities, clubs, instructors, events } from "@/db/schema";
import { SITE_URL } from "@/lib/site";
import { stateName } from "@/lib/us-states";
import { STATE_PAGE_CODES, stateSlug } from "@/lib/states";
import { groupHasPage, teacherHasPage, groupPath, teacherPath, firstSentence } from "@/lib/groups";
import { todayEventDate } from "@/lib/city-counts";
import { splitPrice } from "@/lib/format";
import { fillDescription } from "@/lib/seo";
import { EventList } from "@/components/EventList";
import { VerifiedNote } from "@/components/VerifiedNote";
import { GuideLinks } from "@/components/GuideLinks";
import { FaqSection } from "@/components/FaqSection";
import { clubFaq, teacherFaq } from "@/lib/faq";
import { latestDate, webPageJsonLd } from "@/lib/page-meta";

export type GroupKind = "club" | "teacher";

const chip = "rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300";
const chipGreen = "rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200";

export async function getGroup(kind: GroupKind, slug: string) {
  const db = await getDb();
  const [row] =
    kind === "club"
      ? await db.select().from(clubs).where(and(eq(clubs.slug, slug), eq(clubs.status, "ACTIVE"))).limit(1)
      : await db.select().from(instructors).where(and(eq(instructors.slug, slug), eq(instructors.status, "ACTIVE"))).limit(1);
  if (!row) return null;
  const ok = kind === "club" ? groupHasPage(row as typeof clubs.$inferSelect) : teacherHasPage(row as typeof instructors.$inferSelect);
  if (!ok) return null;

  const [town] = await db.select().from(cities).where(eq(cities.id, row.cityId)).limit(1);
  if (!town) return null;
  const [hub] = town.areaId ? await db.select().from(cities).where(eq(cities.id, town.areaId)).limit(1) : [town];
  const areaIds = hub
    ? [hub.id, ...(await db.select({ id: cities.id }).from(cities).where(eq(cities.areaId, hub.id))).map((c) => c.id)]
    : [town.id];

  const upcoming = await db
    .select()
    .from(events)
    .where(
      and(
        kind === "club" ? eq(events.clubId, row.id) : eq(events.instructorId, row.id),
        eq(events.status, "ACTIVE"),
        gte(events.eventDate, todayEventDate()),
      ),
    )
    .orderBy(asc(events.eventDate), asc(events.startTime))
    .limit(12);

  const [otherClubs, otherTeachers] = await Promise.all([
    db.select().from(clubs).where(and(inArray(clubs.cityId, areaIds), eq(clubs.status, "ACTIVE"), ne(clubs.id, kind === "club" ? row.id : ""))).orderBy(asc(clubs.name)).limit(40),
    db.select().from(instructors).where(and(inArray(instructors.cityId, areaIds), eq(instructors.status, "ACTIVE"), ne(instructors.id, kind === "teacher" ? row.id : ""))).orderBy(asc(instructors.name)).limit(40),
  ]);
  const others = [
    ...otherClubs.filter((c) => groupHasPage(c)).map((c) => ({ name: c.name, href: groupPath(c.slug) })),
    ...otherTeachers.filter((t) => teacherHasPage(t)).map((t) => ({ name: t.name, href: teacherPath(t.slug) })),
  ].slice(0, 6);

  return { kind, row, town, hub: hub ?? town, upcoming, others };
}

type Group = NonNullable<Awaited<ReturnType<typeof getGroup>>>;

export function groupMetadata(g: Group | null): Metadata {
  if (!g) return {};
  const { row, town, kind } = g;
  const text = kind === "club" ? (row as typeof clubs.$inferSelect).description : (row as typeof instructors.$inferSelect).notes;
  const lead = `${row.name}: American Mahjong ${kind === "club" ? "club" : "lessons"} in ${town.name}, ${town.state}`;
  const description = fillDescription(
    lead,
    [`${firstSentence(text ?? "", 90)}.`, "Schedule, venue and how to join.", "Checked against the group's own page.", "Upcoming dates when listed."],
  );
  return {
    title: { absolute: `${row.name} | American Mahjong in ${town.name}, ${town.state}` },
    description,
    alternates: { canonical: `${SITE_URL}${kind === "club" ? groupPath(row.slug) : teacherPath(row.slug)}` },
  };
}

export async function GroupPageView({ kind, slug }: { kind: GroupKind; slug: string }) {
  const g = await getGroup(kind, slug);
  if (!g) notFound();
  const { row, town, hub, upcoming, others } = g;
  const club = kind === "club" ? (row as typeof clubs.$inferSelect) : null;
  const teacher = kind === "teacher" ? (row as typeof instructors.$inferSelect) : null;
  const text = club?.description ?? teacher?.notes ?? "";
  const { main, price } = splitPrice(club?.schedule ?? null);
  const url = `${SITE_URL}${kind === "club" ? groupPath(row.slug) : teacherPath(row.slug)}`;
  const cityHref = hub.published ? `/cities/${hub.slug}` : null;
  const hasStatePage = STATE_PAGE_CODES.includes(town.state);
  const faq = club ? clubFaq(club, upcoming) : teacherFaq(teacher!, `${town.name}, ${town.state}`, upcoming);

  const jsonLd = [
    webPageJsonLd({ name: `${row.name} | American Mahjong in ${town.name}, ${town.state}`, path: kind === "club" ? groupPath(row.slug) : teacherPath(row.slug), description: firstSentence(text, 160), dateModified: latestDate([row, ...upcoming]) }),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Cities", item: `${SITE_URL}/cities` },
        ...(hasStatePage ? [{ "@type": "ListItem", position: 3, name: stateName(town.state), item: `${SITE_URL}/states/${stateSlug(town.state)}` }] : []),
        { "@type": "ListItem", position: hasStatePage ? 4 : 3, name: row.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: row.name,
      url: row.website ?? url,
      description: text,
      ...(club?.address ? { address: { "@type": "PostalAddress", streetAddress: club.address, addressLocality: town.name, addressRegion: town.state, addressCountry: "US" } } : { areaServed: `${town.name}, ${town.state}` }),
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      {jsonLd.map((entry, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }} />
      ))}

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/cities" className="underline hover:no-underline">Cities</Link>
        {hasStatePage && (
          <>
            {" / "}
            <Link href={`/states/${stateSlug(town.state)}`} className="underline hover:no-underline">{stateName(town.state)}</Link>
          </>
        )}
        {cityHref && (
          <>
            {" / "}
            <Link href={cityHref} className="underline hover:no-underline">{hub.name}</Link>
          </>
        )}
      </nav>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{row.name}</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        American Mahjong {kind === "club" ? "club" : "lessons"} in {town.name}, {stateName(town.state)}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5 text-xs">
        {club?.beginnerFriendly && <span className={chipGreen}>Beginner Friendly</span>}
        {club?.lessonsAvailable && <span className={chip}>Lessons Available</span>}
        {club?.openPlay && <span className={chip}>Open Play</span>}
        {club?.socialPlay && <span className={chip}>Social</span>}
        {club?.free && <span className={chip}>Free</span>}
        {teacher?.beginnerLesson && <span className={chipGreen}>Beginner lessons</span>}
        {teacher?.privateLesson && <span className={chip}>Private lessons</span>}
        {teacher?.groupLesson && <span className={chip}>Group lessons</span>}
        {teacher?.onlineLesson && <span className={chip}>Online</span>}
      </div>

      <p className="mt-6 text-zinc-700 dark:text-zinc-300">{text}</p>

      <dl className="mt-6 space-y-3 text-sm">
        {club?.address && (
          <div>
            <dt className="font-medium">Where</dt>
            <dd className="text-zinc-600 dark:text-zinc-400">{club.address}</dd>
          </div>
        )}
        {main && (
          <div>
            <dt className="font-medium">When</dt>
            <dd className="text-zinc-600 dark:text-zinc-400">{main}</dd>
          </div>
        )}
        {price && (
          <div>
            <dt className="font-medium">Price</dt>
            <dd className="text-zinc-600 dark:text-zinc-400">{price}</dd>
          </div>
        )}
      </dl>

      {row.website && (
        <p className="mt-6">
          <a
            href={row.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full bg-jade-strong px-5 text-sm font-semibold text-white hover:opacity-90"
          >
            Visit {row.name}&apos;s website
          </a>
        </p>
      )}
      <VerifiedNote lastVerifiedAt={row.lastVerifiedAt} sourceUrl={row.sourceUrl} />
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        Times and places change, so check the group&apos;s own page before you go. New to the game? Read{" "}
        <Link href="/learn/what-is-american-mahjong" className="underline hover:no-underline">What Is American Mahjong?</Link> and the{" "}
        <Link href="/learn/beginner-guide" className="underline hover:no-underline">Beginner Guide</Link>.
      </p>
      <GuideLinks />

      {upcoming.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">Upcoming events</h2>
          <EventList events={upcoming} />
        </section>
      )}

      {(others.length > 0 || cityHref) && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">More American Mahjong in {hub.name}</h2>
          {others.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
              {others.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="underline hover:no-underline">{o.name}</Link>
                </li>
              ))}
            </ul>
          )}
          {cityHref && (
            <p className="mt-3 text-sm">
              <Link href={cityHref} className="underline hover:no-underline">All American Mahjong in {hub.name}</Link>
            </p>
          )}
        </section>
      )}

      <FaqSection items={faq} />
    </div>
  );
}
