// A small in-memory cache for results that are expensive to compute and may be a few minutes old. A Worker isolate keeps module state
// between requests, so the first request after the TTL pays and the rest are free. Used for whole-table aggregates (city counts, the
// sitemap): D1's free plan allows 5,000,000 rows read per day, and these scans read every club, teacher and event on each call.
const store = new Map<string, { at: number; value: Promise<unknown> }>();

export function memo<T>(key: string, ttlMs: number, fn: () => Promise<T>): Promise<T> {
  const hit = store.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return hit.value as Promise<T>;
  const value = fn();
  store.set(key, { at: Date.now(), value });
  value.catch(() => store.delete(key)); // never keep a failure
  return value;
}
