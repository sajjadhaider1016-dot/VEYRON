import Image from "next/image";
import Link from "next/link";
import { work } from "@/content/portfolio";

/**
 * verified selected projects as an asymmetric mosaic. The lead
 * tile carries a real screenshot from the project's own repository. Every
 * tile is labelled by kind. No client work is claimed.
 */
export function SelectedWork() {
  const lead = work.find((w) => w.image)!;
  const rest = work.filter((w) => w.slug !== lead.slug && w.slug !== "vyron-ops").slice(0, 4);
  return (
    <section aria-labelledby="work-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label flex items-center gap-3 border-t border-fg pt-4 text-muted">
              <span className="text-blue">05</span>
              Selected projects
            </p>
            <h2 id="work-title" className="mt-6 font-display text-[clamp(2.3rem,4.8vw,4.6rem)] font-medium leading-[1] tracking-[-0.04em] text-fg">
              Built, not <span className="text-blue">just described.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="leading-relaxed text-muted">
              Products, platforms, research and experiments by the VYRON founder, each labelled for what it is. Client case
              studies will appear only with permission.
            </p>
            <Link href="/work" className="group mt-5 inline-flex items-center gap-2 text-[0.9rem] text-fg">
              All work
              <span aria-hidden className="text-blue transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {/* Lead tile with a real screenshot */}
          <Link
            href={`/work#${lead.slug}`}
            className="group relative overflow-hidden rounded-[3px] border border-line bg-ink-2 lg:col-span-8 lg:row-span-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={lead.image!.src}
                alt={lead.image!.alt}
                width={lead.image!.width}
                height={lead.image!.height}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="h-full w-full object-cover object-left-top opacity-85 transition-transform duration-[1.6s] ease-out-expo group-hover:scale-[1.03]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
              <div className="flex flex-wrap gap-2 text-[0.75rem]">
                <span className="label rounded-[2px] border border-blue/50 px-2.5 py-1 text-blue">{lead.kind}</span>
                <span className="label rounded-[2px] border border-line-strong bg-ink px-2.5 py-1 text-fg">{lead.status}</span>
              </div>
              <h3 className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium tracking-[-0.04em] text-fg">{lead.name}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-silver">{lead.summary}</p>
              <p className="mt-3 max-w-xl text-[0.8rem] text-dim">Screenshot from the project&apos;s repository. {lead.note}</p>
            </div>
          </Link>

          {/* Supporting tiles: index cards with a large mono numeral */}
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:row-span-2 lg:grid-cols-1">
            {rest.map((w, i) => (
              <li key={w.slug}>
                <Link
                  href={`/work#${w.slug}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[3px] border border-line p-6 transition-colors duration-500 hover:border-blue/40 hover:bg-ink-2"
                >
                  <span aria-hidden className="absolute -right-2 -top-6 font-display text-[6rem] font-medium leading-none tracking-[-0.06em] text-fg/[0.06]">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <p className="text-[0.75rem] text-blue">{w.kind}</p>
                  <div className="mt-6">
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-fg">{w.name}</h3>
                    <p className="mt-2 line-clamp-2 text-[0.88rem] leading-relaxed text-muted">{w.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
