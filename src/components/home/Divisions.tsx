import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { products } from "@/content/products";
import { services } from "@/content/services";

/** Section 3: company positioning — two divisions, side by side. */
export function Divisions() {
  const built = products.filter((p) => p.href);
  return (
    <section aria-labelledby="divisions-title" className="relative border-t hairline py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="label text-dim lg:col-span-3">[ 03 ] — Two divisions</p>
          <h2 id="divisions-title" className="display text-[clamp(2.2rem,5vw,4.6rem)] text-fg lg:col-span-9">
            One company. <span className="silver">Products and solutions.</span>
          </h2>
        </div>

        <div className="mt-16 grid border-l border-t hairline md:mt-24 lg:grid-cols-2">
          {[
            {
              k: "Division 01",
              name: "VYRON Products",
              body: "Software we design, build and own. Each product starts from a problem seen in real document and operations work, and is marked by its real stage.",
              items: built.map((p) => ({ label: p.name, meta: p.status, href: p.href! })),
              cta: { label: "Explore products", href: "/products" },
              accent: "from-cyan",
            },
            {
              k: "Division 02",
              name: "VYRON AI Solutions",
              body: "Custom AI systems for other businesses: scoped, engineered and handed over with documentation, or supported under a monthly plan.",
              items: services.map((s) => ({ label: s.name, meta: s.catalog.complexity, href: `/solutions/${s.slug}` })),
              cta: { label: "Explore solutions", href: "/solutions" },
              accent: "from-blue",
            },
          ].map((d, i) => (
            <Reveal key={d.name} delay={i * 0.08} className="group relative border-b border-r hairline p-7 md:p-12">
              <span aria-hidden className={`absolute left-0 top-0 h-px w-24 bg-gradient-to-r ${d.accent} to-transparent transition-[width] duration-1000 ease-out-expo group-hover:w-full`} />
              <p className="label text-dim">{d.k}</p>
              <h3 className="display mt-6 text-[clamp(2rem,3.8vw,3.4rem)] text-fg">{d.name}</h3>
              <p className="mt-5 max-w-lg leading-relaxed text-muted">{d.body}</p>
              <ul className="mt-10 border-t hairline">
                {d.items.map((it) => (
                  <li key={it.label}>
                    <Link href={it.href} className="group/row flex items-baseline justify-between gap-4 border-b hairline py-4">
                      <span className="font-display text-lg font-semibold tracking-tight text-fg/90 transition-colors [font-stretch:108%] group-hover/row:text-cyan">
                        {it.label}
                      </span>
                      <span className="label shrink-0 text-dim">{it.meta}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={d.cta.href} className="label mt-8 inline-flex items-center gap-3 text-fg hover:text-cyan">
                {d.cta.label} <span aria-hidden>→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
