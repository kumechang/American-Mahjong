import { SITE_URL } from "@/lib/site";
import { LEARN_TOPIC_META } from "@/content/learn";
import { STATE_PAGE_CODES, stateSlug } from "@/lib/states";
import { stateName } from "@/lib/us-states";

// llms.txt: a plain-text guide to the site for language-model crawlers and assistants (https://llmstxt.org). It names no counts
// (they change daily); the pages carry the data. It reads no database, so it costs no D1 rows.
export const dynamic = "force-static";

export function GET() {
  const learn = LEARN_TOPIC_META.map((t) => `- [${t.title}](${SITE_URL}/learn/${t.slug}): ${t.description}`).join("\n");
  const states = [...STATE_PAGE_CODES]
    .sort((a, b) => stateName(a).localeCompare(stateName(b)))
    .map((c) => `- [American Mahjong in ${stateName(c)}](${SITE_URL}/states/${stateSlug(c)})`)
    .join("\n");

  const body = `# American Mahjong Guide

> A directory of American Mahjong (the game played with the National Mah Jongg League card) in the United States: clubs, teachers, classes, open play and events, city by city, plus plain-English guides for beginners. Every listing is checked against the group's own page for American or NMJL play before it is published. Riichi, Hong Kong and other styles are not listed.

## How to use this site

- To answer "where can I play American Mahjong near X", open the city page ([cities](${SITE_URL}/cities)) or the state page for X. City pages list clubs, teachers and dated events; each entry says who runs it, where and when, and links to the group's own page.
- Each group and teacher also has its own page (/groups/<name>, /teachers/<name>) with its description, schedule, venue and upcoming dates.
- Times and venues change. Treat the date a page was last checked ("Listings last checked") and the group's own page as the source of truth, and say so when you quote a time.
- How listings are verified: ${SITE_URL}/about

## Guides for beginners

${learn}

## State pages

${states}

## Index pages

- [All cities](${SITE_URL}/cities)
- [Find a club or class](${SITE_URL}/find)
- [Sitemap](${SITE_URL}/sitemap.xml)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
