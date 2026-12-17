import Link from "next/link";
import { articles, formatDate, readingTime } from "@/content/articles";

/** Section 7: research as an editorial table of contents. */
export function ResearchRows() {
  return (
    <section aria-labelledby="research-title" className="relative border-t hairline py-24 md:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="label text-dim">[ 07 ] — Research &amp; insights</p>
            <h2 id="research-title" className="display mt-8 text-[clamp(2.2rem,5vw,4.6rem)] text-fg">
              Notes on building <span className="silver">useful AI.</span>
            </h2>
          </div>
          <Link href="/research" className="label group inline-flex items-center gap-3 text-fg">
            <span className="border-b border-line-strong pb-1 group-hover:border-cyan">All research</span>
            <span aria-hidden className="text-cyan transition-transform duration-500 group-hover:translate-x-1.5">→</span>
          </Link>
        </div>
        <ul className="mt-16 border-t hairline md:mt-20">
          {articles.slice(0, 3).map((a, i) => (
            <li key={a.slug} className="border-b hairline">
              <Link href={`/research/${a.slug}`} className="group relative grid gap-4 py-8 md:grid-cols-12 md:items-center md:py-10">
                <span className="font-mono text-xs text-dim md:col-span-1">0{i + 1}</span>
                <span className="label text-cyan md:col-span-2">{a.category}</span>
                <span className="md:col-span-6">
                  <span className="block font-display text-[clamp(1.35rem,2.4vw,2rem)] font-semibold leading-tight tracking-tight text-fg transition-transform duration-700 ease-out-expo [font-stretch:108%] group-hover:translate-x-2">
                    {a.title}
                  </span>
                  <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-muted">{a.description}</span>
                </span>
                <span className="label text-dim md:col-span-3 md:text-right">
                  {formatDate(a.published)} · {readingTime(a)} min
                </span>
                <span aria-hidden className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-blue to-cyan transition-[width] duration-1000 ease-out-expo group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
