import { Plus } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { faqJsonLd } from "@/lib/seo/jsonld";

/** Native <details> accordion: keyboard and screen-reader friendly with no script. */
export function Faq({ items, withSchema = true }: { items: { q: string; a: string }[]; withSchema?: boolean }) {
  return (
    <>
      <div className="border-t border-current/15">
        {items.map((f) => (
          <details key={f.q} className="group border-b border-current/15">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-[1.15rem] font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus aria-hidden="true" className="mt-1 size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} />
            </summary>
            <p className="max-w-3xl pb-7 text-[1rem] leading-relaxed opacity-75">{f.a}</p>
          </details>
        ))}
      </div>
      {withSchema ? <JsonLd data={faqJsonLd(items)} /> : null}
    </>
  );
}
