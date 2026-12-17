"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useRef } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { deliveryProcess } from "@/content/services";

/**
 * Five-stage delivery process. A hairline fills as the section scrolls
 * through the viewport, so the sequence reads as one continuous path.
 */
export function Process({ index = "06" }: { index?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section aria-labelledby="process-title" className="section relative overflow-hidden bg-ink-950">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow index={index}>Process</Eyebrow>
            <h2 id="process-title" className="t-display-l mt-6">
              A clear path from <span className="serif-accent text-signal-300">question to system.</span>
            </h2>
          </div>
          <p className="t-lead self-end text-fg-muted lg:col-span-5 lg:col-start-8">
            Every engagement follows the same five stages. You always know what is happening, what comes next and what you will receive.
          </p>
        </div>

        <div ref={ref} className="relative mt-20">
          {/* Track */}
          <div aria-hidden="true" className="absolute left-[11px] top-0 h-full w-px bg-white/10 lg:left-0 lg:top-[11px] lg:h-px lg:w-full" />
          <motion.div
            aria-hidden="true"
            className="absolute left-[11px] top-0 h-full w-px origin-top bg-signal-400 lg:hidden"
            style={{ scaleY: reduce ? 1 : progress }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-[11px] hidden h-px w-full origin-left bg-signal-400 lg:block"
            style={{ scaleX: reduce ? 1 : progress }}
          />
          <ol className="relative grid gap-12 lg:grid-cols-5 lg:gap-8">
            {deliveryProcess.map((step) => (
              <li key={step.n} className="relative pl-12 lg:pl-0 lg:pt-14">
                <span aria-hidden="true" className="absolute left-0 top-0 flex size-[23px] items-center justify-center rounded-full border border-signal-400/60 bg-ink-950">
                  <span className="size-1.5 rounded-full bg-signal-400" />
                </span>
                <p className="t-label text-signal-400">{step.n}</p>
                <h3 className="mt-3 text-[1.6rem] font-medium tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
