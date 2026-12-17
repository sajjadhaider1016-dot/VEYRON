"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export type HeadingLine = { text: string; accent?: boolean };

/**
 * Editorial headline that rises line by line from a mask. The full text is
 * always in the DOM (and in the accessible name), so search engines and
 * screen readers read it normally. With reduced motion, MotionConfig removes
 * the rise, so the text is simply shown.
 */
export function SplitHeading({
  lines,
  as = "h1",
  className,
  delay = 0.1,
  animateOnMount = false,
}: {
  lines: HeadingLine[];
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
  /** Animate immediately (hero) instead of when scrolled into view. */
  animateOnMount?: boolean;
}) {
  const Tag = as;
  const render = (line: HeadingLine): ReactNode => (line.accent ? <span className="serif-accent">{line.text}</span> : line.text);

  const trigger = animateOnMount ? { animate: "show" } : { whileInView: "show", viewport: { once: true, amount: 0.5 } };

  return (
    <Tag className={className}>
      <motion.span className="block" initial="hidden" {...trigger} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: delay } } }}>
        {lines.map((l, i) => (
          <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className="block will-change-transform"
              variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.05, ease: EASE } } }}
            >
              {render(l)}{" "}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
