// "Nearby Cities" links on a city page. The list used to be the first six published cities of the same state in alphabetical order,
// the same six on every page of that state: cities late in the alphabet (San Francisco, Seattle, Tampa ...) and every city that is
// alone in its state got no link from another city page. Now each page takes the next cities after it in the state's alphabetical
// list and wraps around, so every city is linked from as many pages as it links to; a city with fewer than three same-state
// neighbours is filled from bordering states.

export type NearbyCity = { id: string; slug: string; name: string; state: string };

export const NEARBY_LIMIT = 6;
export const NEARBY_MIN_SAME_STATE = 3;

// Bordering states (land borders, both directions), for the cities that have no or few neighbours in their own state.
const BORDERS: Record<string, string> = {
  AL: "FL GA MS TN", AR: "LA MO MS OK TN TX", AZ: "CA CO NM NV UT", CA: "AZ NV OR", CO: "AZ KS NE NM OK UT WY",
  CT: "MA NY RI", DC: "MD VA", DE: "MD NJ PA", FL: "AL GA", GA: "AL FL NC SC TN", IA: "IL MN MO NE SD WI",
  ID: "MT NV OR UT WA WY", IL: "IA IN KY MO WI", IN: "IL KY MI OH", KS: "CO MO NE OK", KY: "IL IN MO OH TN VA WV",
  LA: "AR MS TX", MA: "CT NH NY RI VT", MD: "DC DE PA VA WV", ME: "NH", MI: "IN OH WI", MN: "IA ND SD WI",
  MO: "AR IA IL KS KY NE OK TN", MS: "AL AR LA TN", MT: "ID ND SD WY", NC: "GA SC TN VA", ND: "MN MT SD",
  NE: "CO IA KS MO SD WY", NH: "MA ME VT", NJ: "DE NY PA", NM: "AZ CO OK TX UT", NV: "AZ CA ID OR UT",
  NY: "CT MA NJ PA VT", OH: "IN KY MI PA WV", OK: "AR CO KS MO NM TX", OR: "CA ID NV WA", PA: "DE MD NJ NY OH WV",
  RI: "CT MA", SC: "GA NC", SD: "IA MN MT ND NE WY", TN: "AL AR GA KY MO MS NC VA", TX: "AR LA NM OK",
  UT: "AZ CO ID NM NV WY", VA: "DC KY MD NC TN WV", VT: "MA NH NY", WA: "ID OR", WI: "IA IL MI MN",
  WV: "KY MD OH PA VA", WY: "CO ID MT NE SD UT",
};

const byName = (a: NearbyCity, b: NearbyCity) => a.name.localeCompare(b.name) || a.slug.localeCompare(b.slug);

/** Cities from bordering states for a city that has too few neighbours in its own state (rotating start, so the load is spread). */
function borderPicks(city: { id: string; state: string }, published: NearbyCity[], have: number): NearbyCity[] {
  const target = Math.min(NEARBY_LIMIT, NEARBY_MIN_SAME_STATE + 1);
  if (have >= NEARBY_MIN_SAME_STATE) return [];
  const border = new Set((BORDERS[city.state] ?? "").split(" ").filter(Boolean));
  const neighbours = published.filter((c) => border.has(c.state)).sort((a, b) => a.state.localeCompare(b.state) || byName(a, b));
  const start = neighbours.length ? hash(city.id) % neighbours.length : 0;
  const out: NearbyCity[] = [];
  for (let i = 0; i < neighbours.length && have + out.length < target; i++) out.push(neighbours[(start + i) % neighbours.length]);
  return out;
}

function sameStatePicks(city: { id: string; state: string }, published: NearbyCity[], limit: number): NearbyCity[] {
  const sameState = published.filter((c) => c.state === city.state).sort(byName);
  const at = sameState.findIndex((c) => c.id === city.id);
  const others = at < 0 ? sameState : [...sameState.slice(at + 1), ...sameState.slice(0, at)];
  return others.slice(0, limit);
}

/**
 * Up to `limit` cities to link from `city`, chosen from all published cities (without the towns folded into an area page):
 * the next cities in its state, then, for a city with few of those, cities of bordering states. A city picked that way also links
 * back (at most two extra links), so a city alone in its state is linked from the pages of its neighbours.
 */
export function pickNearbyCities(city: { id: string; state: string }, published: NearbyCity[], limit = NEARBY_LIMIT): NearbyCity[] {
  const own = sameStatePicks(city, published, limit);
  const picked = [...own, ...borderPicks(city, published, own.length)].slice(0, limit);
  const have = new Set(picked.map((c) => c.id));
  const back = published
    .filter((o) => o.id !== city.id && o.state !== city.state && !have.has(o.id))
    .filter((o) => borderPicks(o, published, sameStatePicks(o, published, limit).length).some((c) => c.id === city.id))
    .slice(0, 2);
  return [...picked, ...back];
}

// small stable hash so the starting point differs from city to city but never changes between requests
function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}
