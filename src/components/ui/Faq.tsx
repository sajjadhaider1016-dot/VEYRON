import { JsonLd } from "@/components/ui/JsonLd";

export type FaqItem = { q: string; a: string };

/** Accessible FAQ built on native <details>, plus FAQPage structured data. */
export function Faq({ items, withSchema = true }: { items: FaqItem[]; withSchema?: boolean }) {
  return (
    <>
      <div className="divide-y divide-line border-y hairline">
        {items.map((item) => (
          <details key={item.q} className="group py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg text-fg [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <span
                aria-hidden
                className="relative h-4 w-4 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-px before:w-4 before:bg-cyan after:absolute after:left-1/2 after:top-0 after:h-4 after:w-px after:bg-cyan after:transition-transform group-open:after:scale-y-0"
              />
            </summary>
            <p className="max-w-3xl pb-6 leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
      {withSchema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((i) => ({
              "@type": "Question",
              name: i.q,
              acceptedAnswer: { "@type": "Answer", text: i.a },
            })),
          }}
        />
      )}
    </>
  );
}
