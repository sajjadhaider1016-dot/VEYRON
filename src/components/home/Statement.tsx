"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

const TEXT =
  "Most businesses don't need more software. They need systems that read, reason and act — and show their work.";

function Word({ word, range, progress, accent }: { word: string; range: [number, number]; progress: MotionValue<number>; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={`inline-block pr-[0.22em] ${accent ? "silver" : ""}`}>
      {word}
    </motion.span>
  );
}

/** Section 2: a single oversized statement that lights up word by word as it scrolls through. */
export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const glowY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const words = TEXT.split(" ");
  const accents = new Set(["read,", "reason", "act", "show", "their", "work."]);

  return (
    <section id="statement" aria-labelledby="statement-title" className="relative isolate overflow-hidden py-28 md:py-44">
      <motion.div
        aria-hidden
        style={reduce ? undefined : { y: glowY }}
        className="absolute left-1/2 top-1/2 -z-10 h-[60rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(57,123,255,0.14),transparent_60%)]"
      />
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,black,transparent)]" />
      <div className="container-x">
        <div className="mb-12 flex items-center justify-between md:mb-20">
          <p className="label text-dim">[ 02 ] — The company</p>
          <p className="label hidden text-dim md:block">Founder-led · Product-driven · Engineering-first</p>
        </div>
        <div ref={ref}>
          <h2 id="statement-title" className="display max-w-[22ch] text-[clamp(2.2rem,6.4vw,6.6rem)] leading-[1.02] text-fg">
            {reduce
              ? TEXT
              : words.map((w, i) => (
                  <Word
                    key={i}
                    word={w}
                    progress={scrollYProgress}
                    range={[i / words.length, Math.min(1, (i + 2) / words.length)]}
                    accent={accents.has(w)}
                  />
                ))}
          </h2>
        </div>
        <div className="mt-16 grid gap-10 border-t hairline pt-10 md:mt-24 md:grid-cols-12">
          <p className="text-lg leading-relaxed text-muted md:col-span-6 md:col-start-7">
            VYRON is a founder-led AI technology company. We design and build AI automation, agents and document
            intelligence for businesses, and we are developing our own products, starting with VYRON Ops. Every system
            we ship does real work, cites its sources and keeps people in control.
          </p>
        </div>
      </div>
    </section>
  );
}
