import { ApproachTimeline } from "./ApproachTimeline";
import { principles } from "./Principles";

/** Section 6: the VYRON engineering approach — process timeline + non-negotiable principles. */
export function Engineering() {
  return (
    <section aria-labelledby="approach-title" className="relative border-t hairline bg-ink-2 py-24 md:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="label text-dim">[ 06 ] — Engineering approach</p>
            <h2 id="approach-title" className="display mt-8 text-[clamp(2.2rem,4.6vw,4.2rem)] text-fg">
              Models for understanding. <span className="silver">Code for certainty.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              AI models are powerful and fallible. The system around them decides whether they can be trusted. Every VYRON
              system follows the same path from first conversation to production.
            </p>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ApproachTimeline />
        </div>
      </div>

      <div className="container-x mt-24 md:mt-36">
        <p className="label mb-8 text-dim">Principles we will not trade away</p>
        <ul className="grid border-t hairline md:grid-cols-2">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className={`group grid grid-cols-[3rem_1fr] gap-4 border-b hairline py-8 md:py-10 ${i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}
            >
              <span className="font-mono text-xs text-cyan">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-fg [font-stretch:108%] md:text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
