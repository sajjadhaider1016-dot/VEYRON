"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

type Tag = "div" | "section" | "li" | "ul" | "article" | "header" | "p" | "figure" | "ol" | "dl";

/**
 * Fades and lifts content into view once. With `stagger`, direct children
 * wrapped in <RevealItem> animate in sequence. Reduced motion: MotionConfig
 * (reducedMotion="user") removes the movement and keeps a short fade. The
 * markup is identical on server and client, so hydration is stable.
 */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  stagger,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
  stagger?: number;
  amount?: number;
}) {
  const Cmp = motion[as];
  return (
    <Cmp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={
        stagger
          ? { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }
          : { hidden: item.hidden, show: { ...(item.show as object), transition: { duration: 0.9, ease: EASE, delay } } }
      }
    >
      {children}
    </Cmp>
  );
}

export function RevealItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: Tag }) {
  const Cmp = motion[as];
  return (
    <Cmp className={className} variants={item}>
      {children}
    </Cmp>
  );
}
