"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

/** Each entry is one word; `a` marks the words set in the serif accent. */
const WORDS: { w: string; a?: boolean }[] = [
  { w: "Most" }, { w: "businesses" }, { w: "don't" }, { w: "need" }, { w: "more" }, { w: "software." },
  { w: "They" }, { w: "need" }, { w: "systems" }, { w: "that" },
  { w: "read,", a: true }, { w: "reason", a: true }, { w: "and" }, { w: "act,", a: true },
  { w: "and" }, { w: "show" }, { w: "their" }, { w: "work." },
];

function Word({ word, accent, range, progress }: { word: string; accent?: boolean; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const blur = useTransform(progress, range, ["blur(6px)", "blur(0px)"]);
  return (
    <motion.span
      style={{ opacity, filter: blur }}
      className={`inline-block pr-[0.24em] ${accent ? "font-serif italic font-normal tracking-[-0.01em] text-blue-soft" : ""}`}
    >
      {word}
    </motion.span>
  );
}

/** Section 2: an oversized positioning statement that resolves word by word, set against a light horizon. */
export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 40%"] });
  const beam = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="statement" aria-labelledby="statement-title" className="relative isolate overflow-hidden py-32 md:py-48">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-blue/60 to-transparent" />
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-[34rem] w-[70rem] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgba(61,123,255,0.18),transparent_70%)]" />
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-2">
            <p className="flex items-center gap-3 text-[0.8rem] text-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#6fb8ff]" aria-hidden />
              Positioning
            </p>
            <div aria-hidden className="relative mt-8 hidden h-64 w-px bg-line lg:block">
              <motion.span style={reduce ? { height: "100%" } : { height: beam }} className="absolute left-0 top-0 w-px bg-gradient-to-b from-cyan to-volt shadow-[0_0_12px_#6fb8ff]" />
            </div>
          </div>
          <div ref={ref} className="lg:col-span-10">
            <h2 id="statement-title" className="font-display text-[clamp(2.3rem,6.2vw,6.8rem)] font-light leading-[1.02] tracking-[-0.045em] text-fg">
              {reduce
                ? WORDS.map((x) => x.w).join(" ")
                : WORDS.map((x, i) => (
                    <Word
                      key={i}
                      word={x.w}
                      accent={x.a}
                      progress={scrollYProgress}
                      range={[i / WORDS.length, Math.min(1, (i + 2.5) / WORDS.length)]}
                    />
                  ))}
            </h2>
            <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-2">
              <p className="text-lg leading-relaxed text-muted">
                VYRON is a founder-led AI engineering company. <span className="text-fg">VYRON Products</span> builds our own
                software. <span className="text-fg">VYRON AI Solutions</span> designs and builds custom AI systems for other
                businesses.
              </p>
              <p className="text-lg leading-relaxed text-muted">
                Every system we ship does real work, cites its sources, calculates in tested code and keeps a person in
                control of anything that matters.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
