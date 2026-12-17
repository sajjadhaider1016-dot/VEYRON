"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { BackgroundVideo } from "@/components/media/BackgroundVideo";
import { videos } from "@/content/media";

const ease = [0.16, 1, 0.3, 1] as const;

function MaskLine({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={`block ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.2, delay: delay + i * 0.07, ease }}
          >
            {w}
            {"\u00a0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const readouts = [
  { k: "AI Agents", v: "Plan, act, hand off" },
  { k: "Automation", v: "Intake to output" },
  { k: "Documents", v: "Extract with sources" },
  { k: "Custom AI", v: "Built for production" },
];

/** Cinematic opener: full-bleed aerial film under the headline. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.6], [0, -60]);

  return (
    <section ref={ref} className="relative isolate h-[100svh] min-h-[40rem] overflow-hidden" aria-labelledby="hero-title">
      <motion.div aria-hidden style={reduce ? undefined : { scale: mediaScale, y: mediaY }} className="absolute inset-0 -z-20">
        <BackgroundVideo video={videos.towerClouds} priority />
      </motion.div>
      {/* Grade and readability scrims */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(3,5,10,0.92)_0%,rgba(3,5,10,0.7)_38%,rgba(3,5,10,0.2)_70%,rgba(3,5,10,0.35)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(3,5,10,0.55)_0%,rgba(3,5,10,0.6)_40%,rgba(3,5,10,0.95)_75%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_80%_20%,rgba(61,123,255,0.18),transparent_70%)] mix-blend-screen" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />

      <motion.div
        style={reduce ? undefined : { opacity: copyOpacity, y: copyY }}
        className="container-x relative flex h-full flex-col justify-end pb-16 pt-28 lg:justify-center lg:pb-24"
      >
        <div className="max-w-[48rem]">
          <motion.p
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-2 pr-4 text-[0.8rem] text-silver backdrop-blur-md"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
          >
            <span className="rounded-full bg-volt/25 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-blue-soft">VYRON</span>
            AI engineering company
          </motion.p>
          <h1 id="hero-title" className="display text-[clamp(2.7rem,6vw,6.4rem)] text-fg">
            <MaskLine text="AI Systems" delay={0.25} />
            <MaskLine text="That Move" delay={0.4} />
            <MaskLine text="Business Forward." delay={0.55} className="volt" />
          </h1>
          <motion.p
            className="mt-8 max-w-[34rem] text-base leading-relaxed text-silver md:text-[1.15rem]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95, ease }}
          >
            We engineer intelligent products, autonomous agents and business automation systems for businesses ready to work
            smarter.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-3 xs:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease }}
          >
            <ButtonLink href="/solutions">Explore Solutions</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Start a Project
            </ButtonLink>
          </motion.div>
        </div>
      </motion.div>

      {/* Capability rail along the bottom edge (desktop) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 hidden lg:block" aria-hidden>
        <div className="container-x grid grid-cols-4 gap-8">
          {readouts.map((r, i) => (
            <div key={r.k} className="border-t border-white/20 pt-3">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-blue-soft">
                0{i + 1} / {r.k}
              </p>
              <p className="mt-1 text-sm text-silver">{r.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
