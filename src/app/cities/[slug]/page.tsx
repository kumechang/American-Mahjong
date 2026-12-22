import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { eq, and, asc, gte, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { cities, clubs, instructors, events } from "@/db/schema";
import { SITE_URL } from "@/lib/site";
import { ClubFilterList } from "@/components/ClubFilterList";
import { VerifiedNote } from "@/components/VerifiedNote";
import { CityHighlights } from "@/components/CityHighlights";
import { EventList } from "@/components/EventList";
import { todayEventDate } from "@/lib/city-counts";
import { fillDescription, DESCRIPTION_MIN, DESCRIPTION_MAX } from "@/lib/seo";
import { STATE_PAGE_CODES, stateSlug } from "@/lib/states";
import { stateName } from "@/lib/us-states";
import { teacherHasPage, teacherPath } from "@/lib/groups";
import { cityFaq } from "@/lib/faq";
import { FaqSection } from "@/components/FaqSection";
import { GuideLinks } from "@/components/GuideLinks";
import { latestDate, monthYear, webPageJsonLd } from "@/lib/page-meta";
import { pluralize } from "@/lib/format";
import { memo } from "@/lib/memo";
import { pickNearbyCities } from "@/lib/nearby";

// The D1 binding is only available at request time (in the Workers
// runtime), not during `next build`, so this route can't be statically
// prerendered or revalidated on a timer — it's rendered per request.
export const dynamic = "force-dynamic";

async function getCity(slug: string) {
  const db = await getDb();
  const [city] = await db
    .select()
    .from(cities)
    .where(eq(cities.slug, slug))
    .limit(1);

  if (!city) {
    return null;
  }

  // A town folded into a nearby city's area page has no page of its own: its URL redirects there (see the page below).
  if (city.areaId) {
    const [hub] = await db.select({ slug: cities.slug }).from(cities).where(eq(cities.id, city.areaId)).limit(1);
    return { ...city, redirectTo: hub?.slug ?? null, towns: [] as string[], clubs: [], instructors: [], events: [] };
  }

  // The page also shows the towns folded into it; every row keeps the name of its own town.
  const satellites = await db
    .select({ id: cities.id, name: cities.name, state: cities.state })
    .from(cities)
    .where(eq(cities.areaId, city.id))
    .orderBy(asc(cities.name));
  const ids = [city.id, ...satellites.map((s) => s.id)];
  const townOf = new Map(satellites.map((s) => [s.id, s.name]));
  const withTown = <T extends { cityId: string }>(row: T) => ({ ...row, town: townOf.get(row.cityId) ?? null });

  // Only ACTIVE rows are shown publicly — NEEDS_REVIEW means a researcher
  // wasn't fully confident in the data (docs/DATA_COLLECTION.md), and
  // INACTIVE means it's known stale. Both stay in the database (so the
  // work isn't lost and re-verification can flip them to ACTIVE) without
  // ever reaching this page.
  const [cityClubs, cityInstructors, cityEvents] = await Promise.all([
    db
      .select()
      .from(clubs)
      .where(and(inArray(clubs.cityId, ids), eq(clubs.status, "ACTIVE")))
      .orderBy(asc(clubs.name)),
    db
      .select()
      .from(instructors)
      .where(
        and(inArray(instructors.cityId, ids), eq(instructors.status, "ACTIVE")),
      )
      .orderBy(asc(instructors.name)),
    db
      .select()
      .from(events)
      .where(
        and(
          inArray(events.cityId, ids),
          eq(events.status, "ACTIVE"),
          gte(events.eventDate, todayEventDate()),
        ),
      )
      .orderBy(asc(events.eventDate))
      .limit(10),
  ]);

  return {
    ...city,
    redirectTo: null as string | null,
    towns: satellites.map((s) => s.name),
    clubs: cityClubs.map(withTown),
    instructors: cityInstructors.map(withTown),
    events: cityEvents.map(withTown),
  };
}

async function getNearbyCities(city: { id: string; slug: string; state: string }) {
  // every published city page (folded towns are never published); the choice itself is in src/lib/nearby.ts
  const published = await memo("nearby-cities", 10 * 60_000, async () => {
    const db = await getDb();
    return db.select({ id: cities.id, slug: cities.slug, name: cities.name, state: cities.state }).from(cities).where(eq(cities.published, true));
  });
  return pickNearbyCities(city, published);
}

// Per docs/CITY_PAGE_POLICY.md §1 — never claim a data type the city
// doesn't actually have any ACTIVE rows for.
function buildMetadataCopy(city: {
  name: string;
  state: string;
  clubs: { lessonsAvailable?: boolean | null; name?: string }[];
  instructors: unknown[];
  events: { eventType?: string | null }[];
}) {
  const hasClubs = city.clubs.length > 0;
  const hasInstructors = city.instructors.length > 0;
  const hasEvents = city.events.length > 0;
  // "Lessons" is claimed only when something on the page backs it: a teacher, a club that offers lessons, or a lesson event.
  const hasLessons = hasInstructors || city.clubs.some((c) => c.lessonsAvailable) || city.events.some((e) => e.eventType === "LESSON");

  // Searches are "mahjong lessons in {city}" / "learn mahjong in {city}" / "classes near me", so the title leads with Lessons
  // when the page has them. Bing flags titles over about 65 characters, and the site-wide " | American Mahjong Guide" suffix alone
  // is 25: city titles are set as-is (no suffix) and kept to 60 characters, falling back to shorter forms for long city names.
  const MAX_TITLE = 60;
  const place = `${city.name}, ${city.state}`;
  const eventsPart = hasEvents ? ` — ${city.events.length} Event${city.events.length === 1 ? "" : "s"}` : "";
  const headline = hasLessons && hasClubs ? "American Mahjong Lessons & Clubs" : hasLessons ? "American Mahjong Lessons" : hasClubs ? "American Mahjong Clubs" : "American Mahjong";
  const candidates = [`${headline} in ${place}${eventsPart}`, `${headline} in ${place}`, `American Mahjong in ${place}`, `Mahjong in ${place}`];
  const title = candidates.find((t) => t.length <= MAX_TITLE) ?? place;

  // People search for a group by its name ("charleston society fresno", "317 mahj collective" were the queries that got clicks), so the first
  // one or two club names go into the description when the text still fits.
  const shortName = (n: string) => n.replace(/\s*[(\u2014\u2013-].*$/, "").trim();
  const clubNames = [...new Set(city.clubs.map((c) => shortName((c as { name?: string }).name ?? "")).filter((n) => n.length >= 4 && n.length <= 32))].slice(0, 2);
  const eventsLead = hasEvents ? `, plus ${city.events.length} upcoming event${city.events.length === 1 ? "" : "s"}` : "";
  const leads: string[] = [];
  if (hasClubs) {
    const plain = `${city.clubs.length} beginner-friendly American Mahjong club${city.clubs.length === 1 ? "" : "s"} in ${place}`;
    for (let k = clubNames.length; k >= 1; k--) leads.push(`${plain}, including ${clubNames.slice(0, k).join(" and ")}`);
    leads.push(plain);
  } else if (hasInstructors) {
    leads.push(`American Mahjong lessons in ${place}`);
  } else {
    leads.push(`American Mahjong in ${place}`);
  }

  // The filler sentences name no data type that might be missing (lessons only when the page has them), so they stay true for every
  // city; they bring the description to 150-160 characters (Bing Webmaster Tools: "meta description too short").
  const fillers = [
    hasLessons ? "Find lessons, classes, venues and times." : "See venues, times and how to join.",
    "Listings are checked against each group's own page.",
    "See how to join and what to bring.",
    "Check dates before you go.",
    "Compare schedules and prices.",
    "Find the venue, the time and who to contact.",
  ];
  // the first lead (with the most club names) whose finished text lands in 150-160 characters; otherwise the longest text that fits
  const options = leads.map((l) => fillDescription(`${l}${eventsLead}`, fillers));
  const description = options.find((d) => d.length >= DESCRIPTION_MIN && d.length <= DESCRIPTION_MAX) ?? options.reduce((a, b) => (b.length > a.length ? b : a));
  return { title: { absolute: title }, description };
}

export async function generateMetadata({
  params,
}: PageProps<"/cities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const city = await getCity(slug);

  if (!city || city.redirectTo) {
    return {};
  }

  return buildMetadataCopy(city);
}

function formatEventDate(dateString: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(dateString));
}

type City = NonNullable<Awaited<ReturnType<typeof getCity>>>;

function buildBreadcrumbJsonLd(city: City) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Cities",
        item: `${SITE_URL}/cities`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: city.name,
        item: `${SITE_URL}/cities/${city.slug}`,
      },
    ],
  };
}

const EVENT_TYPE_PHRASES: Record<string, string> = {
  OPEN_PLAY: "American mahjong open play",
  LESSON: "American mahjong lesson",
  TOURNAMENT: "American mahjong tournament",
  SOCIAL: "American mahjong social",
  OTHER: "American mahjong event",
};

function originOf(url: string | null | undefined) {
  try {
    return url ? new URL(url).origin : undefined;
  } catch {
    return undefined;
  }
}

function buildEventsJsonLd(city: City) {
  return city.events.map((event) => {
    const club = city.clubs.find((club) => club.id === event.clubId);
    const teacher = city.instructors.find((i) => i.id === event.instructorId);
    const venueName = event.venue ?? club?.name ?? `${event.town ?? city.name}, ${city.state}`;

    // eventDate is stored as a naive "YYYY-MM-DD HH:MM:SS" string (midnight);
    // the real start/end live in startTime/endTime (local "HH:MM"). Without a
    // UTC offset Google reads the time in the venue's own time zone.
    const day = event.eventDate.slice(0, 10);
    const clock = (t: string | null) => (t && /^\d{1,2}:\d{2}/.test(t) ? t.slice(0, 5).padStart(5, "0") : null);
    const start = clock(event.startTime);
    const end = clock(event.endTime);

    const organizerName = club?.name ?? teacher?.name;
    const organizerUrl = club?.website ?? teacher?.website ?? originOf(event.registrationUrl) ?? originOf(event.sourceUrl);
    const phrase = EVENT_TYPE_PHRASES[event.eventType] ?? EVENT_TYPE_PHRASES.OTHER;
    const description = [
      `${phrase}${event.beginnerFriendly ? " for beginners" : ""} at ${venueName} in ${event.town ?? city.name}, ${city.state}`,
      organizerName ? `hosted by ${organizerName}` : null,
    ]
      .filter(Boolean)
      .join(", ")
      .concat(".");

    return {
      "@context": "https://schema.org",
      "@type": "Event",
      name: event.name,
      description,
      image: [`${SITE_URL}/og/og-default.jpg`],
      startDate: start ? `${day}T${start}` : day,
      ...(start && end && end > start ? { endDate: `${day}T${end}` } : {}),
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: {
        "@type": "Place",
        name: venueName,
        address: {
          "@type": "PostalAddress",
          addressLocality: event.town ?? city.name,
          addressRegion: city.state,
        },
      },
      ...(organizerName
        ? {
            organizer: {
              "@type": "Organization",
              name: organizerName,
              ...(organizerUrl ? { url: organizerUrl } : {}),
            },
          }
        : {}),
      // the teacher when there is one, otherwise the group running it
      ...(teacher || club
        ? { performer: teacher ? { "@type": "Person", name: teacher.name } : { "@type": "Organization", name: club!.name } }
        : {}),
      // Only a known price is stated: an unknown price must not read as "free".
      ...(event.registrationUrl && event.price != null
        ? {
            offers: {
              "@type": "Offer",
              url: event.registrationUrl,
              price: event.price,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
              validFrom: `${event.createdAt.slice(0, 10)}`,
            },
          }
        : {}),
    };
  });
}

function buildClubJsonLd(city: City, club: City["clubs"][number]) {
  return {
    "@context": "https://schema.org",
    "@type": ["SportsActivityLocation", "LocalBusiness"],
    name: club.name,
    ...(club.description ? { description: club.description } : {}),
    ...(club.website ? { url: club.website } : {}),
    ...(club.phone ? { telephone: club.phone } : {}),
    address: {
      "@type": "PostalAddress",
      ...(club.address ? { streetAddress: club.address } : {}),
      addressLocality: club.town ?? city.name,
      addressRegion: city.state,
    },
    ...(club.latitude != null && club.longitude != null
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: club.latitude,
            longitude: club.longitude,
          },
        }
      : {}),
    ...(club.free ? { isAccessibleForFree: true } : {}),
    ...(club.sourceUrl ? { sameAs: club.sourceUrl } : {}),
  };
}

function buildClubsJsonLd(city: City) {
  return city.clubs.map((club) => buildClubJsonLd(city, club));
}

// Wraps the club listing as an ItemList, per docs/CITY_PAGE_POLICY.md §8 —
// separate from the individual LocalBusiness entries above.
function buildClubsItemListJsonLd(city: City) {
  if (city.clubs.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: city.clubs.map((club, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: buildClubJsonLd(city, club),
    })),
  };
}

export default async function CityPage({
  params,
}: PageProps<"/cities/[slug]">) {
  const { slug } = await params;
  const city = await getCity(slug);

  if (city?.redirectTo) {
    permanentRedirect(`/cities/${city.redirectTo}`);
  }
  if (!city || !city.published) {
    notFound();
  }

  const nearbyCities = await getNearbyCities(city);

  const clubsItemList = buildClubsItemListJsonLd(city);
  const checked = latestDate([...city.clubs, ...city.instructors, ...city.events]);
  const faq = cityFaq(city.name, city.clubs, city.instructors, city.events);
  const summary = `${[
    city.clubs.length > 0 ? pluralize(city.clubs.length, "American Mahjong club") : null,
    city.instructors.length > 0 ? pluralize(city.instructors.length, "teacher") : null,
    city.events.length > 0 ? pluralize(city.events.length, "upcoming event") : null,
  ].filter(Boolean).join(", ")} in ${city.name}, ${city.state}${checked ? `. Listings last checked ${monthYear(checked)}.` : "."}`;
  const jsonLd = [
    webPageJsonLd({ name: `American Mahjong in ${city.name}`, path: `/cities/${city.slug}`, description: summary, dateModified: checked }),
    buildBreadcrumbJsonLd(city),
    ...(clubsItemList ? [clubsItemList] : []),
    ...buildClubsJsonLd(city),
    ...buildEventsJsonLd(city),
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 *:max-w-4xl">
      {jsonLd.map((entry, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
        />
      ))}

      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        American Mahjong in {city.name}
      </h1>
      <p className="mt-3 text-lg text-zinc-800 dark:text-zinc-200">{summary}</p>
      <p className="mt-3 text-zinc-600 dark:text-zinc-400">
        Clubs, lessons, and events near {city.name}, {city.state} — filter
        by beginner-friendly, free, lessons, open play, or social.
      </p>
      {STATE_PAGE_CODES.includes(city.state) && (
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          More groups across{" "}
          <Link href={`/states/${stateSlug(city.state)}`} className="underline hover:no-underline">
            American Mahjong in {stateName(city.state)}
          </Link>
          .
        </p>
      )}
      {city.towns.length > 0 && (
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Also covers nearby {city.towns.join(", ")}.
        </p>
      )}

      <CityHighlights
        clubs={city.clubs}
        instructors={city.instructors}
        eventCount={city.events.length}
        nextEventLabel={
          city.events[0] ? formatEventDate(city.events[0].eventDate) : null
        }
      />

      {city.intro && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">
            Getting Started in {city.name}
          </h2>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">{city.intro}</p>
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            New to the game? Read{" "}
            <Link
              href="/learn/what-is-american-mahjong"
              className="underline hover:no-underline"
            >
              What Is American Mahjong?
            </Link>{" "}
            and the{" "}
            <Link
              href="/learn/beginner-guide"
              className="underline hover:no-underline"
            >
              Beginner Guide
            </Link>{" "}
            before your first visit. Times and places change, so check the
            event page before you go.
          </p>
          <GuideLinks />
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Mahjong Clubs</h2>
        {city.clubs.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No clubs listed yet.</p>
        ) : (
          <div className="mt-4">
            <ClubFilterList clubs={city.clubs} />
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">American Mahjong Lessons</h2>
        {city.instructors.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            No instructors listed yet.
          </p>
        ) : (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {city.instructors.map((instructor) => (
              <li
                key={instructor.id}
                className="rounded-xl border border-line bg-surface p-5"
              >
                <h3 className="font-semibold">{instructor.name}</h3>
                {instructor.town && (
                  <p className="text-xs text-muted">{instructor.town}</p>
                )}
                <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                  {instructor.beginnerLesson && (
                    <span className="rounded-full bg-jade/10 px-2 py-0.5 text-jade-strong">
                      Beginner lessons
                    </span>
                  )}
                  {instructor.privateLesson && (
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      Private lessons
                    </span>
                  )}
                  {instructor.groupLesson && (
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      Group lessons
                    </span>
                  )}
                  {instructor.onlineLesson && (
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      Online
                    </span>
                  )}
                </div>
                {instructor.notes && (
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {instructor.notes}
                  </p>
                )}
                {teacherHasPage(instructor) && (
                  <p className="mt-1 text-sm">
                    <Link href={teacherPath(instructor.slug)} className="inline-flex min-h-10 items-center underline hover:no-underline">
                      Details
                    </Link>
                  </p>
                )}
                {instructor.website && (
                  <p className="mt-1 text-sm">
                    <a
                      href={instructor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center underline hover:no-underline"
                    >
                      Visit {instructor.name}&apos;s website
                    </a>
                  </p>
                )}
                <VerifiedNote
                  lastVerifiedAt={instructor.lastVerifiedAt}
                  sourceUrl={instructor.sourceUrl}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Upcoming Events</h2>
        {city.events.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            No upcoming events listed yet.
          </p>
        ) : (
          <EventList events={city.events} />
        )}
      </section>

      <FaqSection items={faq} />

      {nearbyCities.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">Nearby Cities</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {nearbyCities.map((nearby) => (
              <li key={nearby.slug}>
                <Link
                  href={`/cities/${nearby.slug}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-line bg-surface px-4 py-2 text-sm text-zinc-700 transition-colors hover:border-jade dark:text-zinc-300"
                >
                  {nearby.name}, {nearby.state}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
