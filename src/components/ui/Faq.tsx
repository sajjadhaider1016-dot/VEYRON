import { JsonLd } from "@/components/ui/JsonLd";

export type FaqItem = { q: string; a: string };

/** Accessible FAQ built on native <details>, plus FAQPage structured data. */
export function Faq({ items, withSchema = true }: { items: FaqItem[]; withSchema?: boolean }) {
  return (
    <>
      <div className="space-y-2">
        {items.map((item, i) => (
          <details
            key={item.q}
            className="group rounded-2xl bg-white/[0.02] px-5 shadow-[inset_0_0_0_1px_rgba(148,170,214,0.12)] transition-colors open:bg-white/[0.04] open:shadow-[inset_0_0_0_1px_rgba(111,184,255,0.35)] md:px-7"
          >
            <summary className="flex cursor-pointer list-none items-center gap-5 py-5 text-left text-[1.05rem] text-fg md:text-lg [&::-webkit-details-marker]:hidden">
              <span className="font-mono text-[0.66rem] tracking-[0.18em] text-dim">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">{item.q}</span>
              <span
                aria-hidden
                className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] before:absolute before:h-px before:w-3 before:bg-cyan after:absolute after:h-3 after:w-px after:bg-cyan after:transition-transform group-open:after:scale-y-0"
              />
            </summary>
            <p className="max-w-3xl pb-6 pl-10 leading-relaxed text-muted">{item.a}</p>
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
