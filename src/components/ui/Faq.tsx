import { JsonLd } from "@/components/ui/JsonLd";

export type FaqItem = { q: string; a: string };

/** Accessible FAQ built on native <details>, plus FAQPage structured data. */
export function Faq({ items, withSchema = true }: { items: FaqItem[]; withSchema?: boolean }) {
  return (
    <>
      <div className="border-t border-fg">
        {items.map((item, i) => (
          <details
            key={item.q}
            className="group border-b border-line"
          >
            <summary className="flex cursor-pointer list-none items-center gap-5 py-6 text-left font-display text-[1.1rem] font-medium tracking-[-0.015em] text-fg transition-colors hover:text-blue md:text-xl [&::-webkit-details-marker]:hidden">
              <span className="font-mono text-[0.66rem] tracking-[0.18em] text-dim">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">{item.q}</span>
              <span
                aria-hidden
                className="relative flex h-8 w-8 shrink-0 items-center justify-center before:absolute before:h-px before:w-3.5 before:bg-fg after:absolute after:h-3.5 after:w-px after:bg-fg after:transition-transform after:duration-500 group-open:after:scale-y-0"
              />
            </summary>
            <p className="max-w-3xl pb-7 pl-10 leading-relaxed text-muted">{item.a}</p>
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
