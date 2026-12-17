"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const steps = [
  { name: "Discover", body: "Understand the workflow, the data, the people involved and what success looks like. Decide honestly whether AI is the right tool." },
  { name: "Architect", body: "Define inputs, outputs, validation rules, review points and the architecture, with real examples as the test set." },
  { name: "Build", body: "Build in small, testable increments: models for understanding, deterministic code for anything that must be exact." },
  { name: "Integrate", body: "Connect to the tools you already use through their APIs, exports or shared inboxes, with the narrowest permissions possible." },
  { name: "Deploy", body: "Roll out with human review switched on, monitoring in place and a clear owner for every workflow." },
  { name: "Improve", body: "Measure corrections and outcomes, refine prompts and rules, and expand only when the system has earned trust." },
];

/** A vertical engineering timeline whose spine draws itself as you scroll. */
export function ApproachTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <ol ref={ref} className="relative">
      <span aria-hidden className="absolute bottom-0 left-[0.45rem] top-0 w-px bg-line" />
      <motion.span
        aria-hidden
        style={reduce ? undefined : { scaleY }}
        className="absolute bottom-0 left-[0.45rem] top-0 w-px origin-top bg-gradient-to-b from-cyan via-blue to-blue/0"
      />
      {steps.map((s, i) => (
        <li key={s.name} className="relative grid gap-3 pb-14 pl-12 last:pb-0 md:grid-cols-[5.5rem_1fr] md:gap-6">
          <span aria-hidden className="absolute left-0 top-2 h-[0.95rem] w-[0.95rem] border border-cyan/70 bg-ink">
            <span className="absolute inset-[3px] bg-cyan" />
          </span>
          <p className="font-mono text-xs text-dim">STEP 0{i + 1}</p>
          <div>
            <h3 className="display text-[clamp(1.7rem,3vw,2.6rem)] text-fg">{s.name}</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-muted">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
