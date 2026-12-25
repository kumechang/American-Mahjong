// Question-and-answer blocks built from the page's own data (for people, and for assistants that quote a page: the visible text and
// the FAQPage structured data are the same strings). Only data the page really has goes in: no question is made for a city without clubs,
// without lessons or without events.
import { splitPrice } from "@/lib/format";

export type Faq = { q: string; a: string };

const list = (names: string[]) => (names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);
const more = (total: number, shown: number) => (total > shown ? `, and ${total - shown} more` : "");

type Named = { name: string; town?: string | null };
type ClubLike = Named & { beginnerFriendly?: boolean | null; lessonsAvailable?: boolean | null; openPlay?: boolean | null };
type TeacherLike = Named & { beginnerLesson?: boolean | null };
type EventLike = { name: string; eventDate: string; venue?: string | null; beginnerFriendly?: boolean | null };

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

// A group or teacher page shows its FAQ only when there are at least this many questions: fewer would be boilerplate around one fact.
const MIN_GROUP_QUESTIONS = 3;

type ClubFaqInput = {
  name: string;
  address?: string | null;
  schedule?: string | null;
  beginnerFriendly?: boolean | null;
  lessonsAvailable?: boolean | null;
  openPlay?: boolean | null;
  womenOnly?: boolean | null;
  free?: boolean | null;
};

type TeacherFaqInput = {
  name: string;
  beginnerLesson?: boolean | null;
  privateLesson?: boolean | null;
  groupLesson?: boolean | null;
  onlineLesson?: boolean | null;
};

const NMJL_CHECK = "Each listing is checked against the group's own page for American or NMJL play";

// The next-event answer shared by club and teacher pages; the beginner sentence is added only when the event itself is marked so.
function nextEventAnswer(events: EventLike[], organiser: "organiser" | "teacher", withVenue: boolean) {
  const e = events[0];
  const venue = withVenue && e.venue ? ` at ${venueLabel(e.venue)}` : "";
  return (
    `The next listed event is ${e.name} on ${dateLabel(e.eventDate)}${venue}. ` +
    `${e.beginnerFriendly ? "It is marked beginner-friendly in its listing. " : ""}` +
    `${events.length > 1 ? `${events.length} upcoming events are listed on this page. ` : ""}` +
    `Dates can change, so check the ${organiser}'s page before you go.`
  );
}

export function clubFaq(club: ClubFaqInput, events: EventLike[]): Faq[] {
  const { name } = club;
  const out: Faq[] = [];
  out.push({
    q: `What kind of Mahjong is played at ${name}?`,
    a: `${name} is listed as an American Mahjong group, played with the National Mah Jongg League (NMJL) card. ${NMJL_CHECK}, so this suits players who want that style, not Riichi or Hong Kong mahjong.`,
  });

  // The schedule text is quoted only when it carries no price: a "Price:" part is split off, and a "$" left in the text keeps it out.
  const address = club.address?.trim();
  const main = splitPrice(club.schedule).main?.replace(/[.;,]\s*$/, "") ?? null;
  const priced = Boolean(main && /\$/.test(main));
  const schedule = main && !priced ? main : null;
  const check = "Times and venues change, so check the group's own page before you go.";
  if (address && schedule) {
    out.push({ q: `Where and when does ${name} meet?`, a: `${name} meets at ${address}. Its listed schedule is: ${schedule}. ${check}` });
  } else if (address && priced) {
    out.push({ q: `Where and when does ${name} meet?`, a: `${name} is at ${address}. The schedule is shown on this page. ${check}` });
  } else if (address) {
    out.push({ q: `Where does ${name} meet?`, a: `${name} is at ${address}. ${check}` });
  } else if (schedule) {
    out.push({ q: `When does ${name} meet?`, a: `The listed schedule for ${name} is: ${schedule}. ${check}` });
  }

  if (club.beginnerFriendly) {
    out.push({
      q: `Does ${name} welcome beginners?`,
      a: `Yes, according to the group's own materials: ${name} is listed as beginner-friendly. This suits someone new to American Mahjong; check the group's page for which sessions are meant for beginners, since some groups keep certain sessions for players who know the basics.`,
    });
  }
  if (club.lessonsAvailable) {
    out.push({
      q: `Does ${name} offer American Mahjong lessons?`,
      a: `Yes. ${name} is listed as offering lessons. A lesson suits someone who wants to learn the tiles and the card with a teacher before playing a full game.`,
    });
  }
  if (club.openPlay) {
    out.push({
      q: `Does ${name} have open play?`,
      a: `Yes. ${name} is listed as offering open play, a table where players who already know the game play together. If you have never played, start with a class, and check the group's page for what it asks of newcomers.`,
    });
  }
  if (club.womenOnly) {
    out.push({
      q: `Is ${name} a women-only group?`,
      a: `Yes. ${name} is listed as a women-only group, so it suits women looking for a women's table. Check the group's page for how to join.`,
    });
  }
  if (club.free) {
    out.push({
      q: `Is ${name} free to join?`,
      a: `${name} is listed as free. This suits someone who wants to try American Mahjong without paying; the group's own page says what the free part covers.`,
    });
  }
  if (events.length > 0) {
    out.push({ q: `When is the next event at ${name}?`, a: nextEventAnswer(events, "organiser", true) });
  }
  return out.length >= MIN_GROUP_QUESTIONS ? out : [];
}

export function teacherFaq(teacher: TeacherFaqInput, place: string, events: EventLike[]): Faq[] {
  const { name } = teacher;
  const out: Faq[] = [];
  out.push({
    q: `Does ${name} teach American Mahjong?`,
    a: `${name} is listed as an American Mahjong teacher in ${place}. Each listing is checked against the teacher's own page for American or NMJL play, so this suits people who want lessons in that style.`,
  });
  if (teacher.beginnerLesson) {
    out.push({
      q: `Does ${name} teach complete beginners?`,
      a: `Yes, according to the teacher's own page: ${name} is listed as offering beginner lessons. This suits someone who has never played American Mahjong.`,
    });
  }
  if (teacher.privateLesson || teacher.groupLesson) {
    const formats = teacher.privateLesson && teacher.groupLesson ? "both private and group lessons" : teacher.privateLesson ? "private lessons" : "group lessons";
    out.push({
      q: `Does ${name} give private or group lessons?`,
      a: `${name} is listed as offering ${formats}. The teacher's own page has the details.`,
    });
  }
  if (teacher.onlineLesson) {
    out.push({
      q: `Can I take lessons with ${name} online?`,
      a: `Yes. ${name} is listed as offering online lessons, so this suits someone who has no teacher nearby.`,
    });
  }
  if (events.length > 0) {
    out.push({ q: `When is the next class or event with ${name}?`, a: nextEventAnswer(events, "teacher", false) });
  }
  return out.length >= MIN_GROUP_QUESTIONS ? out : [];
}

// The home page: static answers taken from llms.txt, /about and the FAQ guide. No counts or dates, which change daily.
export const HOME_FAQ: Faq[] = [
  {
    q: "Where can I find an American Mahjong class for beginners near me?",
    a: "Open the page for your city or state on this site to see clubs, teachers and dated events, with the groups that say they welcome beginners or offer lessons marked. This suits someone who has never played and wants a class before joining a table.",
  },
  {
    q: "Does this site list Riichi, Chinese or Hong Kong mahjong clubs?",
    a: "No. This site lists American Mahjong only, the game played with the National Mah Jongg League (NMJL) card. It suits people looking for American Mahjong groups; Riichi, Hong Kong and other styles are not listed.",
  },
  {
    q: "What is the difference between American Mahjong and Chinese or Riichi mahjong?",
    a: "American Mahjong is played with a yearly card of hands, jokers and a tile-passing phase called the Charleston, and you cannot call a discard for a sequence. Chinese and Riichi mahjong have different tile sets, winning hands and scoring, so this matters for anyone choosing which class to join.",
  },
  {
    q: "I have never played American Mahjong. Where do I start?",
    a: "Read the beginner guide, then find a beginner class near you. This suits a complete beginner: learn the tiles and the card with a teacher, play a practice game, then try open play.",
  },
  {
    q: "Are there American Mahjong groups in my state?",
    a: 'Look for your state in "Browse American Mahjong by state" on this page, or search your city. This suits anyone starting from a state rather than a town; a state appears once enough verified groups are listed there.',
  },
  {
    q: "How do I know the listings are real and up to date?",
    a: "Every listing is researched from the group's own website or its official Eventbrite or Meetup page, and anything that cannot be verified stays off the site. This suits anyone who wants to check before driving to a venue: each card shows when it was last verified and links to its source. We have not visited in person, so check the group's page before you go.",
  },
  {
    q: "I run an American Mahjong club or teach it. How do I get listed or fix a listing?",
    a: "Use the contact on the About page to ask for a listing, a correction or a removal. This suits club hosts and teachers; a group with its own page showing American or NMJL play can be added.",
  },
];

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}
