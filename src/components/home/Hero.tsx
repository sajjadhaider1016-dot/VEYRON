"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { CoreStage } from "@/components/core/CoreStage";
import { Magnetic } from "@/components/ui/Magnetic";

const ease = [0.16, 1, 0.3, 1] as const;

function MaskLine({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={`block ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, delay: delay + i * 0.06, ease }}
          >
            {w}
            {"\u00a0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** What the core stands for: the four disciplines, labelled like instrument readouts. */
const readouts = [
  { k: "AI Agents", v: "Plan, act, hand off" },
  { k: "Automation", v: "Intake to output" },
  { k: "Documents", v: "Extract with sources" },
  { k: "Custom AI", v: "Built for production" },
];

/**
 * Section 01. The VYRON Intelligence Core: copy on the left, the 3D sculpture
 * on the right. The canvas fills the section; the sculpture is framed to the
 * right on wide screens and above the copy on portrait screens.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.55], [0, -50]);

  return (
    <section ref={ref} className="relative isolate h-[100svh] min-h-[44rem] overflow-hidden bg-ink" aria-labelledby="hero-title">
      <CoreStage className="-z-20" />
      {/* Readability: darken behind the copy only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,11,18,0.94)_0%,rgba(8,11,18,0.75)_30%,rgba(8,11,18,0)_58%)] max-lg:bg-[linear-gradient(180deg,rgba(8,11,18,0)_30%,rgba(8,11,18,0.85)_58%,rgba(8,11,18,0.97)_80%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      <motion.div
        style={reduce ? undefined : { opacity: copyOpacity, y: copyY }}
        className="container-x relative flex h-full flex-col justify-end pb-24 pt-28 lg:justify-center lg:pb-16"
      >
        <div className="max-w-[46rem]">
          <motion.p
            className="label mb-8 flex items-center gap-3 text-blue-soft"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
          >
            <span aria-hidden className="h-px w-8 bg-blue-soft" />
            AI Technology Company
          </motion.p>
          <h1 id="hero-title" className="display text-[clamp(2.7rem,5.2vw,5.6rem)] text-fg">
            <MaskLine text="Intelligence that" delay={0.25} />
            <MaskLine text="moves business" delay={0.4} />
            <MaskLine text="forward." delay={0.55} className="text-blue-soft" />
          </h1>
          <motion.p
            className="mt-8 max-w-[31rem] text-base leading-relaxed text-muted md:text-[1.12rem]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease }}
          >
            We build intelligent software, AI agents, and automation systems that transform how businesses operate.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-3 xs:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05, ease }}
          >
            <Magnetic>
              <ButtonLink href="/solutions">Explore Our Solutions</ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="/contact?call=1" variant="ghost">
                Book a Discovery Call
              </ButtonLink>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      {/* Instrument readouts along the bottom edge (desktop) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-8 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.4 }}
      >
        <div className="container-x grid grid-cols-12 items-end gap-8">
          <div className="col-span-3 flex items-center gap-3">
            <span className="relative block h-10 w-6 rounded-full border border-line-strong">
              <span className="absolute left-1/2 top-2 h-2 w-px -translate-x-1/2 animate-[scroll-cue_2.2s_ease-in-out_infinite] bg-fg motion-reduce:animate-none" />
            </span>
            <span className="label text-dim">Scroll</span>
          </div>
          {readouts.map((r, i) => (
            <div key={r.k} className={`col-span-2 border-t border-line-strong pt-3 ${i === 0 ? "col-start-5" : ""}`}>
              <p className="label text-blue-soft">
                0{i + 1} / {r.k}
              </p>
              <p className="mt-1 text-sm text-muted">{r.v}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
