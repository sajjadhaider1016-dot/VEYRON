import { BackgroundVideo } from "@/components/media/BackgroundVideo";
import { Reveal } from "@/components/ui/Reveal";
import { deliveryProcess } from "@/content/services";
import { videos } from "@/content/media";
import { principles } from "./Principles";

/**
 * Section 8: engineering methodology. A film band sets the scene, then the
 * six delivery stages run as an ascending elevation track, followed by the
 * principles as a compact ledger.
 */
export function Engineering() {
  return (
    <section aria-labelledby="approach-title" className="relative">
      {/* Film band */}
      <div className="relative isolate overflow-hidden">
        <div aria-hidden className="absolute inset-0 -z-20">
          <BackgroundVideo video={videos.engineerCode} />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,5,10,0.95)_0%,rgba(3,5,10,0.75)_45%,rgba(3,5,10,0.35)_100%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink to-transparent" />
        <div className="container-x py-32 md:py-48">
          <p className="flex items-center gap-3 text-[0.8rem] text-silver">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#6fb8ff]" aria-hidden />
            Engineering methodology
          </p>
          <h2 id="approach-title" className="mt-6 max-w-[15ch] font-display text-[clamp(2.4rem,5.4vw,5.4rem)] font-light leading-[0.98] tracking-[-0.045em] text-fg">
            Models for understanding. <span className="font-serif italic font-normal text-blue-soft">Code for certainty.</span>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-silver">
            AI models are powerful and fallible. The system around them decides whether they can be trusted. Every VYRON
            engagement follows the same six stages.
          </p>
        </div>
      </div>

      {/* Elevation track */}
      <div className="container-x pb-10">
        <ol className="grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line md:grid-cols-3 xl:grid-cols-6">
          {deliveryProcess.map((s, i) => (
            <li key={s.step} className="bg-ink-2">
              <Reveal delay={i * 0.05} className="relative flex h-full flex-col p-6 xl:min-h-[22rem]">
                <span className="font-mono text-[0.7rem] text-blue-soft">STAGE 0{i + 1}</span>
                {/* Elevation bar: rises with each stage */}
                <span aria-hidden className="mt-6 hidden h-24 items-end xl:flex">
                  <span className="w-1.5 rounded-full bg-gradient-to-t from-volt/30 to-cyan shadow-[0_0_14px_rgba(111,184,255,0.5)]" style={{ height: `${28 + i * 14}%` }} />
                </span>
                <h3 className="mt-6 font-display text-2xl font-light tracking-[-0.03em] text-fg">{s.step}</h3>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {/* Principles ledger */}
      <div className="container-x pb-28 pt-16 md:pb-40">
        <p className="text-[0.8rem] text-dim">Principles we will not trade away</p>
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
