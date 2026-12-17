import Link from "next/link";
import { work } from "@/content/portfolio";

/** Section 8: selected work, labelled by kind. No client work is claimed. */
export function SelectedWork() {
  const items = work.filter((w) => w.slug !== "vyron-ops").slice(0, 5);
  return (
    <section aria-labelledby="work-title" className="relative border-t hairline py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="label text-dim">[ 08 ] — Selected work</p>
            <h2 id="work-title" className="display mt-8 text-[clamp(2.2rem,5vw,4.6rem)] text-fg">
              Built, not <span className="silver">just described.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Products, platforms and research by the VYRON founder, each labelled for what it is. Client case studies will be added
              only with permission.
            </p>
          </div>
          <Link href="/work" className="label group inline-flex items-center gap-3 text-fg">
            <span className="border-b border-line-strong pb-1 group-hover:border-cyan">All work</span>
            <span aria-hidden className="text-cyan">→</span>
          </Link>
        </div>
        <ul className="mt-16 border-t hairline">
          {items.map((w, i) => (
            <li key={w.slug}>
              <Link href={`/work#${w.slug}`} className="group relative grid gap-3 border-b hairline py-7 md:grid-cols-12 md:items-baseline md:py-9">
                <span className="font-mono text-xs text-dim md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[clamp(1.6rem,3vw,2.6rem)] text-fg/90 transition-[color,transform] duration-700 ease-out-expo group-hover:translate-x-2 group-hover:text-fg md:col-span-4">
                  {w.name}
                </span>
                <span className="leading-relaxed text-muted md:col-span-5">{w.summary}</span>
                <span className="label text-cyan md:col-span-2 md:text-right">{w.kind}</span>
                <span aria-hidden className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-blue to-cyan transition-[width] duration-1000 ease-out-expo group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
