import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/Section";
import { principles } from "./Principles";

const pillars = [
  { k: "Engineering first", v: "Models handle understanding. Calculations, rules and validation run in tested code, so results are reproducible and explainable." },
  { k: "Practical AI", v: "We start from a workflow and a measurable outcome, not a model. If AI is not the right tool, we say so." },
  { k: "Custom, not configured", v: "Systems are designed around how your business already works and the tools you already use. You own the code." },
  { k: "Long-term partnership", v: "Launch is the start. Optional support covers monitoring, model updates and improvements as your needs grow." },
];

/** Section 08: why VYRON. Four pillars, then the engineering principles as a ledger. */
export function WhyVyron() {
  return (
    <section aria-labelledby="why-title" className="relative border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeader index="08" label="Why VYRON" title={<span id="why-title">Built like engineering, not like a demo.</span>} />
        <div className="mt-16 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.06} className="group relative bg-ink p-8 transition-colors duration-500 hover:bg-ink-2 md:p-10">
              <span aria-hidden className="absolute left-0 top-0 h-px w-0 bg-cyan transition-[width] duration-700 ease-out-expo group-hover:w-full" />
              <p className="font-mono text-[0.7rem] text-cyan">0{i + 1}</p>
              <h3 className="display mt-10 text-[1.6rem] text-fg">{p.k}</h3>
              <p className="mt-4 leading-relaxed text-muted">{p.v}</p>
            </Reveal>
          ))}
        </div>
        <dl className="mt-16 grid gap-x-12 md:grid-cols-2">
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
