"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { WorldStage } from "@/components/world/WorldStage";
import { scrollState } from "@/lib/scroll-state";

const ease = [0.16, 1, 0.3, 1] as const;

/** Keep in sync with CHAPTERS in WorldScene. */
const STOPS = [0, 0.22, 0.44, 0.66, 0.88, 1];

const chapters = [
  {
    n: "01",
    name: "AI Agents",
    title: "Agents that do the work, inside limits you set.",
    body: "Software that plans a sequence of steps, uses your tools and hands off to a person before anything important happens.",
    href: "/solutions/ai-agents",
  },
  {
    n: "02",
    name: "AI Automation",
    title: "Work that flows from intake to output.",
    body: "Emails, forms and files are classified, extracted, checked and routed into the systems you already use.",
    href: "/solutions/ai-automation",
  },
  {
    n: "03",
    name: "Document Intelligence",
    title: "Every document read. Every value sourced.",
    body: "Fields pulled from PDFs and attachments, each one linked to the exact line it came from.",
    href: "/solutions/document-intelligence",
  },
  {
    n: "04",
    name: "Custom AI Development",
    title: "Production systems, engineered to last.",
    body: "Bespoke AI products and features with evaluation, usage limits and code you own.",
    href: "/solutions/custom-ai-development",
  },
];

function useWindow(p: MotionValue<number>, at: number) {
  // Each chapter fades in, holds, then clears before the next begins (stops are 0.22 apart).
  // Scroll-linked keyframes must stay inside [0, 1].
  const pts: [number, number][] = [
    [at - 0.1, 0],
    [at - 0.04, 1],
    [at + 0.04, 1],
    [at + 0.08, 0],
  ];
  const kept = pts.filter(([x]) => x >= 0 && x <= 1);
  return useTransform(
    p,
    kept.map(([x]) => x),
    kept.map(([, y]) => y),
  );
}

function Chapter({ c, p, at }: { c: (typeof chapters)[number]; p: MotionValue<number>; at: number }) {
  const o = useWindow(p, at);
  const y = useTransform(o, [0, 1], [40, 0]);
  return (
    <motion.div style={{ opacity: o, y }} className="pointer-events-none absolute inset-x-0 bottom-0 top-0 flex items-end pb-[12svh] lg:items-center lg:pb-0">
      <div className="container-x">
        <div className="max-w-[34rem] bg-ink/85 p-6 backdrop-blur-md md:bg-transparent md:p-0 md:backdrop-blur-0">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-blue">
            {c.n} / {c.name}
          </p>
          <h2 className="display mt-5 text-[clamp(2rem,4.2vw,3.9rem)] text-fg">{c.title}</h2>
          <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-muted">{c.body}</p>
          <Link href={c.href} className="pointer-events-auto mt-7 inline-flex items-center gap-2 border-b border-fg pb-1 text-[0.95rem] font-medium text-fg hover:border-blue hover:text-blue">
            Explore {c.name} <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * The homepage opens inside the VYRON world. The section is tall; the world
 * stays pinned while scrolling moves the camera through four districts.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    scrollState.world = v;
    const i = STOPS.reduce((best, s, k) => (Math.abs(s - v) < Math.abs(STOPS[best] - v) ? k : best), 0);
    setActive(i);
  });
  const introO = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.08], [0, -40]);
  const outroO = useTransform(scrollYProgress, [0.965, 1], [0, 1]);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.offsetTop + STOPS[i] * (el.offsetHeight - window.innerHeight);
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative h-[620svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <WorldStage />
        {/* Paper scrim on the reading side only */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(243,241,236,0.92)_0%,rgba(243,241,236,0.6)_32%,rgba(243,241,236,0)_58%)] max-md:bg-[linear-gradient(0deg,rgba(243,241,236,0.95)_0%,rgba(243,241,236,0.4)_45%,rgba(243,241,236,0)_70%)]" />

        {/* Opening */}
        <motion.div style={reduce ? undefined : { opacity: introO, y: introY }} className="absolute inset-0 flex items-end pb-[10svh] lg:items-center lg:pb-0">
          <div className="container-x">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-muted"
            >
              VYRON · AI engineering company
            </motion.p>
            <h1 id="hero-title" className="display mt-6 max-w-[13ch] text-[clamp(3rem,7.2vw,7.6rem)] text-fg">
              {["AI Systems That", "Move Business", "Forward."].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1.2, delay: 0.15 + i * 0.1, ease }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.65, ease }}
              className="mt-7 max-w-[30rem] text-[1.08rem] leading-relaxed text-muted"
            >
              We engineer intelligent products, autonomous agents and business automation systems for businesses ready to
              work smarter.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease }}
              className="mt-9 flex flex-col gap-3 xs:flex-row"
            >
              <ButtonLink href="/solutions">Explore Solutions</ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Start a Project
              </ButtonLink>
            </motion.div>
          </div>
        </motion.div>

        {chapters.map((c, i) => (
          <Chapter key={c.n} c={c} p={scrollYProgress} at={STOPS[i + 1]} />
        ))}

        {/* Closing frame */}
        <motion.div style={{ opacity: outroO }} className="pointer-events-none absolute inset-0 flex items-end pb-[12svh] lg:items-center lg:pb-0">
          <div className="container-x">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-blue">One world, four systems</p>
            <h2 className="display mt-5 max-w-[16ch] text-[clamp(2rem,4.6vw,4.2rem)] text-fg">Built as one company, delivered as one system.</h2>
          </div>
        </motion.div>

        {/* Journey index */}
        <nav aria-label="World districts" className="absolute bottom-8 right-5 hidden md:block lg:right-12">
          <ol className="flex flex-col gap-2.5 text-right">
            {["Overview", ...chapters.map((c) => c.name)].map((name, i) => (
              <li key={name}>
                <button
                  onClick={() => goTo(i)}
                  className={`group inline-flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.08em] transition-colors ${
                    active === i ? "text-fg" : "text-dim hover:text-fg"
                  }`}
                >
                  {name}
                  <span aria-hidden className={`h-px transition-all duration-500 ${active === i ? "w-10 bg-blue" : "w-4 bg-line-strong"}`} />
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {/* Scroll cue */}
        <motion.p style={reduce ? undefined : { opacity: introO }} className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-dim md:block">
          Scroll to enter the world
        </motion.p>
      </div>
    </section>
  );
}
