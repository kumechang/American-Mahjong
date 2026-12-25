# City Page Content & SEO Policy

This is the policy for city pages (`/cities/[slug]`) as the site scales
from ~9-10 cities to many more. It was written before that scale-up,
specifically so growth doesn't outrun trustworthiness. It complements
`docs/DATA_COLLECTION.md` (how data is researched and verified) and
`docs/VOICE_AND_TONE.md` (how Learn articles are written) — this doc
covers what a city page itself must contain and how it must render.

The core tension named by every reviewer below: **it will always be
faster to publish more, thinner cities than fewer, trustworthy ones.**
Every rule here exists to hold that line. When in doubt, don't publish
yet — a missing city page costs nothing; a hollow or misleading one
costs the site's credibility the first time a reader hits a closed
venue or stale listing.

## 1. Title & meta description

Stop using one fixed template for every city (`American Mahjong in
{City}` for all of them is a duplicate-title signal to Google at
scale). Build title/description from which data types the city
actually has — never claim a category with zero ACTIVE rows:

- Has lessons (a teacher, a club that offers lessons, or a lesson event) and clubs: `American Mahjong Lessons & Clubs in {City}, {State}`, with ` — {M} Events` when there are events and it fits
- Has lessons only (instructors): `American Mahjong Lessons in {City}, {State}`
- Has clubs but nothing that backs "lessons": `American Mahjong Clubs in {City}, {State}`

Why "Lessons" first: the searches that reach city pages are "mahjong lessons in {city}", "learn mahjong in {city}" and "classes near me" (Search Console, 2026-11-05); the old titles ("American Mahjong in {City} — 2 Clubs") contained none of those words. "Lessons" is claimed only when the page has something that backs it.

City titles are set without the site-wide " | American Mahjong Guide" suffix and kept to 60 characters (Bing's site scan flags titles over about 65; the suffix alone is 25). When the full form is longer, it falls back to `American Mahjong in {City}, {State}`, then `Mahjong in {City}, {State}`.

Meta description is 150-160 characters (Bing's SEO report flags shorter ones as "too short"; Google cuts at about 160). It starts with what is ACTIVE, `{N} beginner-friendly American Mahjong club{s} in {City}, {State}{, plus {M} upcoming events if any}`, and `fillDescription` (`src/lib/seo.ts`) adds the smallest set of true filler sentences ("Find lessons, classes, venues and times." only when the page has lessons; "Listings are checked against each group's own page.", ...) that reaches 150. Fillers name no data type that might be empty.
Never say "clubs, lessons, and events" if one of those is empty.

## 2. Every city page needs real, unique content — not just a data list

A city page that's three data-driven lists and nothing else is a
doorway page once there are dozens of them, and it's also just not
useful to a reader. Two required blocks, sourced from the same
research already done for `docs/DATA_COLLECTION.md` (this is
editorial compression of facts already verified, not new research):

**Intro paragraph (60-100 words, required before publish).** Not
scenery or population stats. It should answer, in order: (1) is this a
real, active scene or a sparse one — set honest expectations; (2) is
there a dominant local format (e.g. "most groups here meet at
community centers, not private clubs"); (3) one concrete, specific
detail that couldn't be copy-pasted to another city. A generic "Austin
has a vibrant mahjong scene!" fails both the SEO-uniqueness bar and
the reader-trust bar for the same reason: it's not actually about
Austin.

**"What to expect your first visit" block.** The single highest-value
addition for this audience (primarily women 40+, many total
beginners, often nervous about walking into a stranger's game): do you
need to bring your own set, is it cash-only, do newcomers sit out a
round first. If the city has zero confirmed beginner-lesson listings,
say so directly ("no dedicated beginner class currently confirmed in
{City} — see our Learn section to get started before your first
game") rather than padding the page or silently omitting it.

## 3. Wording policy: informational, not reviewy

`beginner_friendly`, `social_play`, etc. are boolean flags sourced from
a club's own materials during research — not a firsthand visit, not a
review, not the site's own judgment. The copy must never read as an
endorsement the site hasn't earned:

- Filter-chip badges (Beginner Friendly, Social, Free, etc.) stay as
  short labels — that's fine, they're filters on stated facts.
- Anywhere this appears in prose, attribute it to the source: "Listed
  as beginner-friendly by the club — they say newcomers are welcome
  and no experience is required," not "great for beginners."
- Never add star ratings, "best of," "top-rated," or "most welcoming."
  The site hasn't visited these clubs and doesn't get to imply it has.

## 4. Trust and freshness signals

`lastVerifiedAt` and `sourceUrl` already exist on every Club/
Instructor/Event row but currently render nowhere on the page — that's
a rendering gap to close before scaling:

- Every card shows a small metadata line: `Verified {Mon YYYY} ·
  Source` (linking `sourceUrl`).
- At 90+ days past `lastVerifiedAt` (the existing reverification
  cadence from `docs/DATA_COLLECTION.md`), don't silently keep
  rendering it as current and don't hard-pull it either — add a
  visible qualifier: "Details last confirmed {date} — please verify
  before visiting." Reserve actual removal for confirmed `INACTIVE`,
  which the status gate already handles.
- Add a short About/methodology page (linked from every city page
  footer) stating: who runs the site, that listings come from
  primary-source research and are never scraped or fabricated, that
  inclusion means "we confirmed this exists," not "we've played there
  and vouch for it," and how to report an error.

## 5. Listing order: lead with the easiest on-ramp

Don't render clubs/events in alphabetical or database order. Lead with
a single "best next step" for a total beginner, then show everything
else below in a clearly separate "All clubs & events" section.
Priority for that top slot: (a) a beginner-friendly lesson happening
within 7 days > (b) a beginner-friendly, free/low-cost open play
within 7 days > (c) any beginner-friendly listing regardless of date.
This trades a little editorializing for solving the actual reason a
nervous first-timer closes the tab: being handed 9 undifferentiated
options with no idea how to weigh them.

## 6. Heading structure

Single `<h1>`: `American Mahjong in {City}, {State}`. Fixed `<h2>`
order, each rendered only if its data exists — never an empty section
with "no results" text: `Getting Started in {City}` → `Clubs &
Lessons in {City}` → `Upcoming Events in {City}` → `Nearby Cities`.
Individual club/instructor/event names are `<h3>`. If a card ever gets
its own sub-details, those are `<h4>`, never a second `<h3>` tier
disguised as bold text.

## 7. Internal linking

- ≥2 contextual links per city page into the Learn section (e.g. link
  "the Charleston" in the intro to `/learn/charleston`), not one
  generic footer link.
- ≥2 links to nearby published cities ("Nearby Cities" section).
- **Publish minimum:** don't publish an isolated new city with no
  nearby published cities to link to — either hold it until 2-3 cities
  in that region are ready, or launch as a batch. An isolated page
  with no internal links in or out is the clearest doorway-page
  signal there is.

## 8. JSON-LD

Current implementation (BreadcrumbList, `["SportsActivityLocation",
"LocalBusiness"]` per club, `Event` per event) is solid. Additions:

- Add `openingHoursSpecification` to LocalBusiness where known.
- Add `organizer` (the club) to Event entries, and `image` where
  available — Search Console often suppresses Event rich results for
  missing `image`.
- Add `ItemList` wrapping the club listing once there's real payoff
  (helps list-page eligibility).
- Do **not** add `FAQPage` with boilerplate 2-question FAQs purely for
  the schema — only once a page has a real FAQ (3+ genuine questions).
  Do **not** add `Review`/`AggregateRating` without real, sourced
  ratings — fabricated rating schema is a manual-action risk.

## 9. URL/slug

Current `/cities/{city-slug}` pattern is sound short-term, but
`{city}-{state-abbr}` (e.g. `/cities/austin-tx`) should be adopted
**before** two same-named cities in different states exist — retrofitting
later means redirects. This needs a deliberate decision + migration
before the next batch of cities, not a silent change to already-live
URLs (they're indexed and linked from the sitemap).

## 10. Accessibility (applies to the shared template, so a gap here multiplies across every city)

- Verify every text/background color pair used in the template against
  a contrast checker (WebAIM or browser DevTools) in both light and
  dark mode — once per pairing, not per city. `zinc-400` on
  `zinc-900`/black is the likely failure point for dark-mode secondary
  text (check `text-sm`/`text-xs` badge and filter-pill text
  specifically); `zinc-600` on white and white-on-`emerald-700` are
  lower risk but still worth a one-time check, including hover/unpressed
  button states.
- `ClubFilterList`'s filter buttons need `role="group"` with an
  accessible label (not just `aria-pressed` on each button), plus a
  visually-hidden `aria-live="polite"` region announcing the result
  count on every filter change, since filtering changes visible
  content without a page navigation.
- No link text is ever "click here," "read more," or a bare URL.
  Repeated-pattern links (club website, city cross-links) must include
  the entity/destination name in the accessible text — e.g. "Visit
  {club.name}'s website," "Clubs in {city}" — fixed once at the
  template/component level, inherited by every generated page.
- If club/instructor photos are added later, require a non-empty
  `alt_text` field in the CSV pipeline now (`docs/DATA_COLLECTION.md`)
  so it's structurally required, not retrofitted. Decorative images
  get explicit `alt=""`, never an omitted attribute.
- Run an automated scanner (e.g. axe DevTools) against one generated
  city page before the template is duplicated across all cities.

## 11. Publish checklist

Data-verification items (status, source, 90-day cadence) are already
covered in `docs/DATA_COLLECTION.md`. This is the additional bar
before a new city goes live:

- [ ] Title/description reflect only data types actually present
- [ ] Unique 60-100 word intro with a real, city-specific fact
- [ ] "What to expect your first visit" block present (or an honest
      gap disclosure if there's nothing beginner-accessible yet)
- [ ] Beginner-friendliness wording is attributed to the source, not
      phrased as the site's own endorsement
- [ ] Every card shows a "last verified" date and source link
- [ ] Listing order leads with the single best beginner on-ramp
- [ ] H1/H2/H3 structure matches policy order
- [ ] ≥2 contextual links to Learn articles
- [ ] ≥2 links to nearby published cities (or held for batch launch)
- [ ] JSON-LD validates; no fabricated ratings or boilerplate FAQ
- [ ] **≥5 ACTIVE listings, or don't publish yet** — a thin city
      (2-3 unverified-feeling listings) should wait, same as Phoenix
      was held back per the 2026-09-28 note in `DATA_COLLECTION.md`,
      rather than shipping just to grow the city count

## 12. Area pages (nearby towns on one page)

A town with too few groups for its own page can be folded into a nearby city's page (`data/city-areas.txt`, `City.areaId`):

- Only towns of the same metro (about 30 miles or less) go together. The page keeps the hub city's name and URL; the towns are named on each card ("Elmhurst") and in a line under the heading ("Also covers nearby …").
- The five-row rule is counted over the whole area. Each town's rows keep their own town in the database, so addresses and JSON-LD `addressLocality` stay true.
- A folded town has no page of its own: `/cities/<town>` answers with a permanent redirect (308) to the hub, it is not in the sitemap or the city lists, and it is never published itself.
- The same group or teacher filed under two towns of one area is shown once (the copy is set to INACTIVE).
- The hub's intro is written for the whole area (`data/area-intros.json`), same rules as §2.
- To change the grouping: edit `data/city-areas.txt`, then `node scripts/city-areas-sql.mjs --out=migrations/NNNN_….sql` (without `--alter`) and review the SQL. The first grouping is migration 0284.

**Staying published.** Five rows are needed to publish. Once published, a city (or area, §12) stays while it has at least three groups and teachers, even when its upcoming sessions expire and the total drops under five: sessions come and go every week, groups do not. Below three groups and five rows for fourteen days in a row (three days until 2026-11-30, when Search Console showed Google meeting 404s on pages that were back a week later), `scripts/auto-import.mjs` unpublishes it, and republishes it when it is back over either bar. (Rule added 2026-11-16 after eight cities dropped out in a week.)


## 13. State pages (2026-12-01)

`/states/<state>` (for example `/states/texas`) lists the state's published city pages and, under "More places to play", the verified groups and teachers in towns that have no page of their own (unpublished, and not folded into a published area page). Its purpose is search: queries such as "american mahjong texas" and group names in small towns, which the five-row rule keeps off city pages.

- A state gets a page when `src/content/state-intros.ts` has an introduction for it (60-100 words, no counts or dates, last sentence for a beginner, only towns that appear in the listings) and the state has at least five ACTIVE groups and teachers (`MIN_STATE_GROUPS` in `src/lib/states.ts`). Below that the URL answers 404 and the sitemap leaves it out.
- Every city page links up to its state page, and the state headings on `/cities` link to it. The sitemap lists state pages with the newest update of their groups as lastmod, so IndexNow sends them when their groups change.
- Adding a state: write the intro first (use only towns and venues the database shows), then the page and the sitemap follow.

## 14. Group and teacher pages (2026-12-01)

`/groups/<slug>` (clubs) and `/teachers/<slug>` (teachers) give one verified group its own page, for searches by name (Search Console, 2026-11: the queries that got clicks named a group). A page stands when the row is ACTIVE, its description (clubs) or notes (teachers) has at least 100 characters, and it has a website or, for clubs, a venue address (`src/lib/groups.ts`); anything thinner answers 404 and stays out of the sitemap.

- The page repeats what the city card says (description, schedule, price, venue address, website, verified date) and adds the group's upcoming events and a few neighbours in the same area. It carries no phone or email.
- City cards show "Details and dates" (clubs) or "Details" (teachers); the state page's "More places to play" links a group's name to its page, so groups in towns without a city page get an indexable page of their own.
- The sitemap lists these pages with the row's updatedAt as lastmod.

## 15. Answer-first text and structured data for assistants (2026-12-04)

For people who ask a chat assistant "where can I play American mahjong near me", and for the assistants that read the page:

- Every city page opens with one sentence of counts and the date it was last checked ("7 American Mahjong clubs, 7 teachers, 10 upcoming events in Houston, TX. Listings last checked November 2026."), built from the rows shown on the page.
- City and state pages end with "Common questions" (`src/lib/faq.ts`): questions made from the page's own data (where to play, beginner classes, the next event), shown on the page and repeated as FAQPage structured data from the same strings. A question is left out when the page has no data for it. The FAQ guide in /learn carries FAQPage data too.
- Group and teacher pages end with "Common questions" too (`clubFaq()` and `teacherFaq()` in `src/lib/faq.ts`): up to 8 questions for a club and 5 for a teacher, each made from a flag or field the row really has (beginner-friendly, lessons, open play, women-only, free, online, venue, next event). A question the data does not support is left out, so the count varies; a page with fewer than 3 questions shows no FAQ. Flags are worded as the group's own statement ("is listed as beginner-friendly", "according to the group's own materials"), never as a rating. No price, phone or email goes in; a schedule that contains a "$" is not quoted (the page's Price row carries it). The "women-only" question appears only when the flag is true; its absence is never turned into "open to everyone".
- The home page has a static `HOME_FAQ` (who the site is for, American Mahjong only, how listings are verified, how a group gets listed), built from `llms.txt`, `/about` and the FAQ guide. It names no counts or dates. Any Learn guide can carry its own `faq` array (`LearnTopic.faq`), shown before "Ready to play?" with FAQPage data from the same strings; `buying-a-mahjong-set` has one, using only facts from the guide (no prices, no products).
- City, state, group and teacher pages carry WebPage structured data with `dateModified` (the newest lastVerifiedAt or updatedAt among the rows shown).
- `/llms.txt` (route `src/app/llms.txt/route.ts`) describes the site for language-model crawlers: what is listed, how to answer "near X", where the guides and state pages are, and a request to quote the "last checked" date. It reads no database. robots.txt allows every user agent, and a check with the GPTBot, ClaudeBot, PerplexityBot and OAI-SearchBot user agents returned 200 on 2026-12-04.
- Not code: assistants cite pages that other sites mention. Links from library, JCC and club pages and from local forums matter more than anything above.

## 16. How new pages get crawled (2026-12-22)

Search Console showed 321 URLs as "Discovered - currently not indexed" and impressions near zero from 2026-12-14. The export of those 321 (2026-12-22) says every one has never been fetched by Googlebot (last crawl 1970-01-01): they are not pages Google read and found thin, they are pages it has not got to. The count jumped from 7 to 324 on 2026-12-08 and has stayed there. What the 321 have in common is their place in the link tree, not their text:

- Cities: 15 of 129 (12%), all published in the last two weeks; no city page that earns impressions is among them.
- A group or teacher under a city page that is itself not yet crawled: 26 of 27. Without any city page (only a state page above it): 69 of 97 (71%). Under a city page that was already crawled: about 45%.
- State pages: 25 of 32 (added 2026-12-01, so three weeks old), and 4 of the guides added 2026-12-10.
- Text length, recent events, aggregator websites (Eventbrite, Meetup) and position in the sitemap do not separate them: 54% of groups with 250+ characters are unindexed, 51% of those under 150.

So the lever is a link from a page Google already visits often. Done here:

- The home page lists every state page ("Browse American Mahjong by state"): home -> state -> city -> group is three clicks instead of a state page that only the city pages and /cities point to.
- **Nearby Cities** (`src/lib/nearby.ts`): the next cities after this one in the state's alphabetical list, wrapping around, instead of the first six of the state on every page; a city with fewer than three neighbours in its state is filled from bordering states, and a city picked that way links back. Before, 32 city pages had no link from any other city page (San Francisco, Seattle, Tampa ...); now each has at least one.
- **Sitemap: unchanged, lists every page.** A narrowing rule was measured and not applied (group and teacher pages with events, 250+ characters, or 150+ characters without a city page; cities with five rows or two groups: it would drop 91 of 402 groups, 92 of 132 teachers, 6 of 129 cities). The unindexed pages did not differ by it (176 of 311 kept pages and 40 of 91 dropped pages are unindexed), so it would not have reached the cause. It stays in the audit script as a candidate if Google later crawls the pages and judges them thin.
- `node scripts/sitemap-audit.mjs [--gsc=export.csv]` reproduces the numbers, writes the candidate list, and cross-tabs a Search Console export by feature. Run it after each new export, and before changing a threshold.
