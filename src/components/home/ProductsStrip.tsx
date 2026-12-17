import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/content/products";

/** Below the Ops showcase: the other verified products, with honest status. */
export function ProductsStrip() {
  const others = products.filter((p) => p.href && p.slug !== "vyron-ops");
  return (
    <section aria-label="More products" className="border-t hairline bg-ink-2">
      <div className="container-x grid md:grid-cols-2">
        {others.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08} className={`py-14 md:py-20 ${i === 0 ? "md:border-r md:pr-12" : "md:pl-12"} ${i > 0 ? "border-t hairline md:border-t-0" : ""}`}>
            <Link href={p.href!} className="group block">
              <div className="flex flex-wrap items-center gap-3">
                <span className="label border border-blue/50 px-2.5 py-1 text-blue-soft">{p.status}</span>
                <span className="label text-dim">{p.origin}</span>
              </div>
              <h3 className="display mt-8 text-[clamp(2.4rem,5vw,4.4rem)] text-fg transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
                {p.name}
              </h3>
              <p className="display mt-4 text-xl text-silver">{p.positioning}</p>
              <p className="mt-4 max-w-md leading-relaxed text-muted">{p.summary}</p>
              <span className="label mt-8 inline-flex items-center gap-3 text-fg group-hover:text-cyan">
                Product overview <span aria-hidden>→</span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
