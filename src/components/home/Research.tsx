import Link from "next/link";
import { articles } from "@/content/articles";
import { ArticleCover } from "@/components/insights/ArticleCover";

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** Section 10: research and insights as a magazine spread: one lead story and a column of briefs. */
export function Research() {
  // Lead with a cross-industry piece; industry-specific articles follow in the column.
  const lead = articles.find((a) => !a.slug.includes("real-estate")) ?? articles[0];
  const rest = articles.filter((a) => a.slug !== lead.slug);
  return (
    <section aria-labelledby="research-title" className="relative py-28 md:py-40">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="label flex items-center gap-3 text-silver">
              <span aria-hidden className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
              <span className="text-cyan">10</span>
              Insights
            </p>
            <h2 id="research-title" className="mt-6 font-display text-[clamp(2.3rem,4.8vw,4.6rem)] font-normal leading-[1] tracking-[-0.045em] text-fg">
              Notes from the <span className="text-blue-soft">workbench.</span>
            </h2>
          </div>
          <Link href="/insights" className="group inline-flex items-center gap-2 text-[0.9rem] text-fg">
            All research
            <span aria-hidden className="text-cyan transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <Link href={`/insights/${lead.slug}`} className="group lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem]">
              <ArticleCover category={lead.category} className="absolute inset-0 h-full w-full" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1 text-[0.75rem] text-silver ring-1 ring-inset ring-white/15 backdrop-blur">
                {lead.category}
              </span>
            </div>
            <p className="mt-6 text-[0.8rem] text-dim">{fmt(lead.published)}</p>
            <h3 className="mt-2 max-w-2xl font-display text-[clamp(1.7rem,2.8vw,2.5rem)] font-normal leading-[1.1] tracking-[-0.035em] text-fg transition-colors group-hover:text-blue-soft">
              {lead.title}
            </h3>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">{lead.description}</p>
          </Link>

          <ul className="lg:col-span-5">
            {rest.slice(0, 4).map((a) => (
              <li key={a.slug} className="border-t border-line first:border-t-0 lg:first:border-t">
                <Link href={`/insights/${a.slug}`} className="group grid grid-cols-[6.5rem_1fr] gap-5 py-6">
                  <div className="relative aspect-square overflow-hidden rounded-xl">
                    <ArticleCover category={a.category} className="absolute inset-0 h-full w-full" />
                  </div>
                  <div>
                    <p className="text-[0.75rem] text-blue-soft">
                      {a.category} <span className="text-dim">· {fmt(a.published)}</span>
                    </p>
                    <h3 className="mt-2 font-display text-lg font-normal leading-snug tracking-[-0.02em] text-fg transition-colors group-hover:text-blue-soft">
                      {a.title}
                    </h3>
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
