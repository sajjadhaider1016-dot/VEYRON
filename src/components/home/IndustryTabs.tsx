"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { industries } from "@/content/industries";

/** Accessible tabs (WAI-ARIA pattern with arrow-key navigation). */
export function IndustryTabs() {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = industries[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = industries.length;
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-12 lg:gap-16">
      <div role="tablist" aria-label="Industries" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-5 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:hairline lg:pb-0">
        {industries.map((ind, i) => {
          const selected = i === active;
          return (
            <button
              key={ind.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKey}
              className={`group flex shrink-0 items-center gap-4 rounded-full border px-4 py-2.5 text-left text-sm transition-colors lg:rounded-none lg:border-0 lg:border-b lg:hairline lg:px-0 lg:py-6 lg:text-2xl lg:tracking-tight ${
                selected ? "border-blue/60 bg-blue/10 text-fg lg:bg-transparent" : "border-line text-muted hover:text-fg"
              }`}
            >
              <span className={`hidden font-mono text-xs lg:inline ${selected ? "text-cyan" : "text-dim"}`}>0{i + 1}</span>
              <span className="flex-1">{ind.name}</span>
              <span
                aria-hidden
                className={`hidden h-px bg-gradient-to-r from-blue to-cyan transition-all duration-500 lg:block ${selected ? "w-16" : "w-0"}`}
              />
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${active}`}
        className="glass relative min-h-[22rem] overflow-hidden rounded-2xl p-7 md:p-10 lg:col-span-7"
      >
        <div aria-hidden className="grid-bg absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line-strong text-cyan">
              <Icon name={current.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-6 text-2xl font-medium tracking-tight text-fg md:text-3xl">{current.name}</h3>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">{current.summary}</p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {current.applications.map((a) => (
                <li key={a} className="flex gap-3 text-[0.95rem] text-fg/90">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  {a}
                </li>
              ))}
            </ul>
            {current.href && (
              <Link href={current.href} className="mt-8 inline-flex items-center gap-2 text-sm text-fg underline-offset-[6px] hover:underline">
                Explore {current.key === "real-estate" ? "real estate" : "business"} applications
                <span aria-hidden>→</span>
              </Link>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
