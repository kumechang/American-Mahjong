import { US_STATE_NAMES } from "@/lib/us-states";
import { STATE_INTROS } from "@/content/state-intros";

/** "TX" -> "texas", "DC" -> "district-of-columbia" */
export function stateSlug(code: string): string {
  return (US_STATE_NAMES[code] ?? code).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** "texas" -> "TX"; only states that have an introduction written (see src/content/state-intros.ts) */
export function stateCodeFromSlug(slug: string): string | null {
  return Object.keys(STATE_INTROS).find((code) => stateSlug(code) === slug) ?? null;
}

/** States that have a page of their own */
export const STATE_PAGE_CODES = Object.keys(STATE_INTROS);

/** A state page stands once the state has this many verified groups and teachers (thin pages stay unpublished, like city pages). */
export const MIN_STATE_GROUPS = 5;
