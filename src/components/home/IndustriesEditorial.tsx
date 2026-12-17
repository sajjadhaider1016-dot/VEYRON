import Link from "next/link";
import { industries } from "@/content/industries";

/** Section 5: industries as an editorial index. Each row opens into its applications on hover/focus. */
export function IndustriesEditorial() {
  return (
    <section aria-labelledby="industries-title" className="relative border-t hairline py-24 md:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <p className="label text-dim lg:col-span-3">[ 06 ] — Industries</p>
          <div className="lg:col-span-9">
            <h2 id="industries-title" className="display text-[clamp(2.2rem,5vw,4.6rem)] text-fg">
              Built for the places where <span className="silver">information piles up.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Practical applications for teams that run on email, documents and recurring reporting.
            </p>
          </div>
        </div>

        <ol className="mt-16 border-t hairline md:mt-24">
          {industries.map((ind, i) => {
            const inner = (
              <>
                <div className="grid items-baseline gap-4 py-8 md:grid-cols-12 md:py-10">
                  <span className="font-mono text-xs text-dim md:col-span-1">0{i + 1}</span>
                  <h3 className="display text-[clamp(2rem,5.4vw,5rem)] text-fg/85 transition-[color,transform] duration-700 ease-out-expo group-hover:translate-x-3 group-hover:text-fg group-focus-visible:text-fg md:col-span-8">
                    {ind.name}
                  </h3>
                  <span className="label hidden text-right text-dim transition-colors duration-500 group-hover:text-cyan md:col-span-3 md:block">
                    {ind.href ? "Explore →" : "Applications"}
                  </span>
                </div>
                <div className="grid overflow-hidden transition-[grid-template-rows] duration-700 ease-out-expo md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-within:grid-rows-[1fr]">
                  <div className="min-h-0">
                    <div className="grid gap-6 pb-10 md:grid-cols-12">
                      <dl className="space-y-4 md:col-span-5 md:col-start-2">
                        <div className="border-l border-bad/50 pl-4">
                          <dt className="label text-bad/80">Problem</dt>
                          <dd className="mt-1.5 leading-relaxed text-muted">{ind.problem}</dd>
                        </div>
                        <div className="border-l border-cyan/60 pl-4">
                          <dt className="label text-cyan">Solution</dt>
                          <dd className="mt-1.5 leading-relaxed text-fg/85">{ind.solution}</dd>
                        </div>
                      </dl>
                      <ul className="space-y-2 md:col-span-5 md:col-start-8">
                        {ind.applications.map((a) => (
                          <li key={a} className="flex gap-3 text-sm text-silver">
                            <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-cyan" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <span aria-hidden className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-blue to-cyan transition-[width] duration-1000 ease-out-expo group-hover:w-full" />
              </>
            );
            return (
              <li key={ind.key} className="group relative border-b hairline">
                  {ind.href ? (
                    <Link href={ind.href} className="block outline-offset-[-2px]">
                      {inner}
                    </Link>
                  ) : (
                    <div tabIndex={0} className="outline-offset-[-2px]">
                      {inner}
                    </div>
                  )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
