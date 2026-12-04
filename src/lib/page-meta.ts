import { SITE_URL } from "@/lib/site";

// "Last checked" for a page: the newest lastVerifiedAt (or updatedAt) among the rows it shows.
export function latestDate(rows: { lastVerifiedAt?: string | null; updatedAt?: string | null }[]): string | null {
  let best = "";
  for (const r of rows) for (const v of [r.lastVerifiedAt, r.updatedAt]) if (v && v.slice(0, 10) > best) best = v.slice(0, 10);
  return best || null;
}

export function monthYear(date: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date.slice(0, 10)}T12:00:00Z`));
}

export function webPageJsonLd(opts: { name: string; path: string; description?: string; dateModified: string | null }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: opts.name,
    url: `${SITE_URL}${opts.path}`,
    ...(opts.description ? { description: opts.description } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    isPartOf: { "@type": "WebSite", name: "American Mahjong Guide", url: SITE_URL },
  };
}
