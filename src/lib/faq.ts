// Question-and-answer blocks built from the page's own data (for people, and for assistants that quote a page: the visible text and
// the FAQPage structured data are the same strings). Only data the page really has goes in: no question is made for a city without clubs,
// without lessons or without events.
export type Faq = { q: string; a: string };

const list = (names: string[]) => (names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);
const more = (total: number, shown: number) => (total > shown ? `, and ${total - shown} more` : "");

type Named = { name: string; town?: string | null };
type ClubLike = Named & { beginnerFriendly?: boolean | null; lessonsAvailable?: boolean | null; openPlay?: boolean | null };
type TeacherLike = Named & { beginnerLesson?: boolean | null };
type EventLike = { name: string; eventDate: string; venue?: string | null };

// "3106 White Oak Dr, Houston, TX" -> "3106 White Oak Dr, Houston"; "Lucky Hare, 12 Main St" -> "Lucky Hare" (the place name when there is one)
function venueLabel(venue: string) {
  const parts = venue.split(",").map((p) => p.trim()).filter(Boolean);
  return /^\d/.test(parts[0]) && parts[1] ? `${parts[0]}, ${parts[1]}` : parts[0];
}

function dateLabel(eventDate: string) {
  const d = new Date(`${eventDate.slice(0, 10)}T12:00:00Z`);
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", timeZone: "UTC" }).format(d);
}

export function cityFaq(place: string, clubs: ClubLike[], teachers: TeacherLike[], events: EventLike[]): Faq[] {
  const out: Faq[] = [];
  const groups = [...clubs, ...teachers];
  if (groups.length > 0) {
    const names = groups.slice(0, 4).map((g) => g.name);
    out.push({
      q: `Where can I play American Mahjong in ${place}?`,
      a: `${place} has ${clubs.length === 1 ? "1 listed club" : `${clubs.length} listed clubs`}${teachers.length > 0 ? ` and ${teachers.length === 1 ? "1 teacher" : `${teachers.length} teachers`}` : ""}, including ${list(names)}${more(groups.length, names.length)}. Each listing is checked against the group's own page; times and venues change, so check before you go.`,
    });
  }
  const beginner = [...clubs.filter((c) => c.beginnerFriendly || c.lessonsAvailable), ...teachers.filter((t) => t.beginnerLesson)];
  if (beginner.length > 0) {
    const names = beginner.slice(0, 4).map((g) => g.name);
    out.push({
      q: `Are there beginner American Mahjong classes in ${place}?`,
      a: `Yes. ${list(names)}${more(beginner.length, names.length)} ${beginner.length === 1 ? "is" : "are"} listed as beginner-friendly or as offering lessons. If you have never played, start with a beginner class: most teach the card and the Charleston before a full game.`,
    });
  }
  if (events.length > 0) {
    const e = events[0];
    out.push({
      q: `When is the next American Mahjong event in ${place}?`,
      a: `The next listed event is ${e.name} on ${dateLabel(e.eventDate)}${e.venue ? ` at ${venueLabel(e.venue)}` : ""}. ${events.length > 1 ? `${events.length} upcoming events are listed on this page. ` : ""}Dates can change, so check the organiser's page before you go.`,
    });
  }
  return out;
}

export function stateFaq(
  state: string,
  cityNames: string[],
  otherTowns: string[],
  beginnerGroups: number,
  totalGroups: number,
): Faq[] {
  const out: Faq[] = [];
  if (cityNames.length > 0) {
    const shown = cityNames.slice(0, 6);
    out.push({
      q: `Where can I play American Mahjong in ${state}?`,
      a: `Groups and teachers are listed in ${list(shown)}${more(cityNames.length, shown.length)}. Each of these cities has a page with its clubs, lessons and upcoming events.`,
    });
  }
  if (beginnerGroups > 0) {
    out.push({
      q: `Is there beginner-friendly American Mahjong in ${state}?`,
      a: `Yes. ${beginnerGroups} of the ${totalGroups} groups and teachers listed in ${state} are marked as beginner-friendly or as offering lessons. A beginner class teaches the card and the Charleston before you play a full game.`,
    });
  }
  if (otherTowns.length > 0) {
    const shown = otherTowns.slice(0, 6);
    out.push({
      q: `Are there American Mahjong groups outside the big cities in ${state}?`,
      a: `Yes. Groups also meet in ${list(shown)}${more(otherTowns.length, shown.length)}. They are listed under "More places to play" on this page, with a link to each group's own page.`,
    });
  }
  return out;
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}
