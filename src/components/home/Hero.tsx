"use client";

import { useRef } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { HeroCore } from "@/components/three/HeroCore";
import { scrollState } from "@/lib/scroll-state";

const ease = [0.16, 1, 0.3, 1] as const;

/** Splits a line into words that rise out of a mask, one after another. */
function MaskLine({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={`block ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, delay: delay + i * 0.06, ease }}
          >
            {w}
            {"\u00a0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    scrollState.hero = Math.min(1, Math.max(0, v * 1.6));
  });
  const copyOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.4], [0, -80]);
  const markY = useTransform(scrollYProgress, [0, 0.6], ["0%", "35%"]);
  const markOpacity = useTransform(scrollYProgress, [0.1, 0.55], [1, 0]);
  const veil = useTransform(scrollYProgress, [0.4, 0.62], [0, 1]);

  return (
    <section ref={ref} className="relative h-[175svh]" aria-labelledby="hero-title">
      <div className="sticky top-0 isolate h-[100svh] overflow-hidden">
        <HeroCore className="-z-10" />
        {/* Readability scrims */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-[5] bg-[linear-gradient(90deg,rgba(5,6,8,0.85)_0%,rgba(5,6,8,0.35)_38%,transparent_60%)] max-lg:bg-[linear-gradient(180deg,transparent_38%,rgba(5,6,8,0.9)_60%)]" />

        {/* HUD frame */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[4.5rem] hidden lg:block">
          <div className="container-x flex justify-between pt-6">
            <span className="label text-dim">[ 01 ] — Intelligence core</span>
            <span className="label text-dim">Applied AI · Agents · Automation</span>
          </div>
        </div>

        <motion.div
          style={reduce ? undefined : { opacity: copyOpacity, y: copyY }}
          className="container-x relative flex h-full flex-col justify-end pb-[24vw] pt-24 sm:pb-[22vw] lg:justify-center lg:pb-[11vw] lg:pt-16"
        >
          <div className="max-w-[44rem]">
            <motion.p
              className="label mb-6 flex items-center gap-3 text-silver"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <span className="h-1.5 w-1.5 animate-[pulse-dot_2.4s_ease-in-out_infinite] bg-cyan" aria-hidden />
              VYRON — AI products &amp; solutions
            </motion.p>
            <h1 id="hero-title" className="display text-[clamp(2.4rem,5.6vw,5.6rem)] text-fg">
              <span className="sr-only">VYRON. </span>
              <MaskLine text="Intelligence engineered" delay={0.25} />
              <MaskLine text="into the way" delay={0.4} />
              <MaskLine text="business works." delay={0.55} className="silver" />
            </h1>
            <motion.p
              className="mt-7 max-w-[34rem] text-base leading-relaxed text-muted md:text-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease }}
            >
              We build AI-powered products, intelligent agents and custom automation systems that help businesses simplify
              complex operations and move forward.
            </motion.p>
            <motion.div
              className="mt-9 flex flex-col gap-3 xs:flex-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.05, ease }}
            >
              <ButtonLink href="/solutions">Explore Our Solutions</ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Start a Project
              </ButtonLink>
            </motion.div>
          </div>
        </motion.div>

        {/* Monumental wordmark anchored to the bottom edge */}
        <motion.div
          aria-hidden
          style={reduce ? undefined : { y: markY, opacity: markOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 select-none"
        >
          <div className="container-x flex items-end justify-between">
            <motion.span
              className="mega silver block translate-y-[16%] text-[clamp(5rem,21.5vw,24rem)] opacity-95"
              initial={{ opacity: 0, letterSpacing: "0.04em" }}
              animate={{ opacity: 1, letterSpacing: "-0.045em" }}
              transition={{ duration: 1.8, delay: 0.1, ease }}
            >
              VYRON
            </motion.span>
          </div>
        </motion.div>

        <a
          href="#statement"
          className="label group absolute bottom-6 right-5 hidden items-center gap-3 text-dim hover:text-fg sm:right-8 lg:flex"
        >
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-line-strong" aria-hidden>
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scan_2.2s_ease-in-out_infinite] bg-cyan" />
          </span>
        </a>

        {/* Fade to black as the camera dives in */}
        <motion.div aria-hidden style={reduce ? { opacity: 0 } : { opacity: veil }} className="pointer-events-none absolute inset-0 bg-ink" />
      </div>
    </section>
  );
}
