import { Reveal } from "@/components/ui/Reveal";
import { deliveryProcess } from "@/content/services";
import { views } from "@/content/world";
import { WorldPlate } from "@/components/ui/PageHero";
import { principles } from "./Principles";

/**
 * Engineering methodology: the heading sits beside a still of the automation
 * district, then the six delivery stages run as an ascending elevation track,
 * followed by the principles as a compact ledger.
 */
export function Engineering() {
  return (
    <section aria-labelledby="approach-title" className="relative">
      {/* Heading set on the grid, beside a still of the automation district */}
      <div className="container-x pb-16 pt-28 md:pb-20 md:pt-40">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label flex items-center gap-3 border-t border-fg pt-4 text-muted">
              <span className="text-blue">06</span>
              Engineering methodology
            </p>
            <h2 id="approach-title" className="display mt-10 max-w-[14ch] text-[clamp(2.4rem,5vw,5rem)] text-fg">
              Models for understanding. <span className="text-blue">Code for certainty.</span>
            </h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted">
              AI models are powerful and fallible. The system around them decides whether they can be trusted. Every VYRON
              engagement follows the same six stages.
            </p>
          </div>
          <Reveal className="lg:col-span-6">
            <WorldPlate view={views.automation} aspect="aspect-[4/3]" priority={false} sizes="(min-width:1024px) 46vw, 100vw" />
          </Reveal>
        </div>
      </div>

      {/* Elevation track */}
      <div className="container-x pb-10">
        <ol className="grid gap-px overflow-hidden rounded-[3px] border border-line bg-line md:grid-cols-3 xl:grid-cols-6">
          {deliveryProcess.map((s, i) => (
            <li key={s.step} className="bg-ink transition-colors duration-500 hover:bg-ink-2">
              <Reveal delay={i * 0.05} className="relative flex h-full flex-col p-6 xl:min-h-[22rem]">
                <span className="font-mono text-[0.7rem] text-blue">STAGE 0{i + 1}</span>
                {/* Elevation bar: rises with each stage */}
                <span aria-hidden className="mt-6 hidden h-24 items-end xl:flex">
                  <span className="w-1.5 bg-fg" style={{ height: `${28 + i * 14}%` }} />
                </span>
                <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.025em] text-fg">{s.step}</h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {/* Principles ledger */}
      <div className="container-x pb-28 pt-16 md:pb-40">
        <p className="label text-dim">Principles we will not trade away</p>
        <dl className="mt-6 grid gap-x-12 md:grid-cols-2">
          {principles.map((p, i) => (
            <div key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-6">
              <span className="font-mono text-xs text-dim">P/0{i + 1}</span>
              <div>
                <dt className="text-lg font-medium tracking-[-0.01em] text-fg">{p.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{p.body}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
