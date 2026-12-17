"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { SectionHeader } from "@/components/ui/Section";

const steps = [
  { name: "Discover", line: "Understand the business and its challenges.", detail: "A free discovery call, then a short paid discovery for larger work: the workflow, data, systems and what success looks like." },
  { name: "Architect", line: "Design the right intelligent solution.", detail: "A written design: components, data flow, model choices, review points, risks and an estimate you can hold us to." },
  { name: "Engineer", line: "Build and integrate the system.", detail: "Iterative build with a demo at each milestone, connected to your tools with the narrowest permissions the task allows." },
  { name: "Deploy", line: "Launch and test the solution.", detail: "Tested on real examples, released to your environment or a managed one, with monitoring, logging and a rollback path." },
  { name: "Optimize", line: "Improve performance and reliability.", detail: "Review real results, tune thresholds and prompts, and extend the system under an optional support plan." },
] as const;

function Step({ s, i, progress }: { s: (typeof steps)[number]; i: number; progress: MotionValue<number> }) {
  const at = i / (steps.length - 1);
  const lit = useTransform(progress, [Math.max(0, at - 0.12), Math.min(1, at + 0.001)], [0, 1]);
  const color = useTransform(lit, [0, 1], ["rgba(148,163,184,0.35)", "rgba(147,197,253,1)"]);
  return (
    <li className="relative pl-12 lg:pl-0 lg:pt-14">
      <motion.span
        aria-hidden
        style={{ borderColor: color }}
        className="absolute left-0 top-1 grid h-7 w-7 place-items-center border bg-ink font-mono text-[0.66rem] text-fg lg:left-0 lg:top-0"
      >
        {i + 1}
      </motion.span>
      <h3 className="display text-[1.7rem] text-fg">{s.name}</h3>
      <p className="mt-2 text-[0.98rem] text-silver">{s.line}</p>
      <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{s.detail}</p>
    </li>
  );
}

/** Section 06: how we engineer. A five-stage track that fills as it scrolls into view. */
export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = scrollYProgress;
  const width = useTransform(progress, [0, 1], ["0%", "100%"]);
  const height = useTransform(progress, [0, 1], ["0%", "100%"]);
  return (
    <section aria-labelledby="process-title" className="relative border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="06"
          label="How we engineer"
          title={<span id="process-title">Five stages, every one visible to you.</span>}
          intro="The same sequence on every engagement, so you always know what has been decided, what is being built and what comes next."
        />
        <div ref={ref} className="relative mt-16 md:mt-24">
          {/* Track: horizontal on desktop, vertical on mobile */}
          <div aria-hidden className="absolute left-[13px] top-0 h-full w-px bg-line lg:left-0 lg:top-[13px] lg:h-px lg:w-full">
            <motion.span style={reduce ? { width: "100%", height: "100%" } : { width: "100%", height }} className="absolute left-0 top-0 block w-px bg-cyan lg:hidden" />
            <motion.span style={reduce ? { width: "100%" } : { width }} className="absolute left-0 top-0 hidden h-px bg-cyan lg:block" />
          </div>
          <ol className="relative grid gap-12 lg:grid-cols-5 lg:gap-8">
            {steps.map((s, i) => (
              <Step key={s.name} s={s} i={i} progress={progress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
