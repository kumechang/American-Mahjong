import { faqJsonLd, type Faq } from "@/lib/faq";

// Visible questions and answers plus the FAQPage structured data built from the same strings.
export function FaqSection({ items, heading = "Common questions" }: { items: Faq[]; heading?: string }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(items)) }} />
      <h2 className="text-xl font-semibold">{heading}</h2>
      <dl className="mt-4 space-y-4">
        {items.map((i) => (
          <div key={i.q}>
            <dt className="font-medium">{i.q}</dt>
            <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{i.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
