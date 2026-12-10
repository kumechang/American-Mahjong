import Link from "next/link";

// Links from the listing pages to the guides a newcomer needs next. They give the guides in /learn links from the pages that carry
// most of the site's traffic (every city, state, group and teacher page).
const GUIDES = [
  { href: "/learn/how-to-read-the-nmjl-card", label: "How to read the NMJL card" },
  { href: "/learn/your-first-class-or-open-play", label: "Your first class or open play" },
  { href: "/learn/buying-a-mahjong-set", label: "Buying a set" },
  { href: "/learn/common-beginner-mistakes", label: "Common beginner mistakes" },
  { href: "/learn/american-mahjong-lesson-costs", label: "What it costs" },
  { href: "/learn/how-to-find-a-mahjong-group", label: "Finding a group" },
  { href: "/learn/american-mahjong-faq", label: "FAQ" },
];

export function GuideLinks({ className = "mt-3 text-sm text-zinc-600 dark:text-zinc-400" }: { className?: string }) {
  return (
    <p className={className}>
      More guides:{" "}
      {GUIDES.map((g, i) => (
        <span key={g.href}>
          {i > 0 && " · "}
          <Link href={g.href} className="underline hover:no-underline">
            {g.label}
          </Link>
        </span>
      ))}
      .
    </p>
  );
}
