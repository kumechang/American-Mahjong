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
