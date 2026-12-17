"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useId, useState } from "react";
import { ArrowLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";
import { AgentRunVisual, DocumentIntelligenceVisual, SystemArchitectureVisual } from "./CapabilityVisuals";

const EASE = [0.16, 1, 0.3, 1] as const;

const capabilities = [
  {
    key: "ai",
    division: "VYRON AI",
    title: "Agents and intelligent workflows",
    body: "AI agents, intelligent workflows, business automation and AI-powered operations, with people approving anything that matters.",
    uses: ["Inbound email triage and drafting", "Document intake and data entry", "Scheduled reporting", "Approval-based agents"],
    href: "/services/ai-automation",
    cta: "AI Automation",
    Visual: AgentRunVisual,
  },
  {
    key: "systems",
    division: "VYRON Systems",
    title: "Custom software and platforms",
    body: "Custom web applications, software platforms, backend systems, APIs and integrations, engineered to be secure and maintainable.",
    uses: ["Client portals", "Internal management systems", "SaaS platforms and dashboards", "APIs and integrations"],
    href: "/services/software-development",
    cta: "Custom Software Development",
    Visual: SystemArchitectureVisual,
  },
  {
    key: "intelligence",
    division: "VYRON Intelligence",
    title: "Document and knowledge intelligence",
    body: "AI-powered document processing, information retrieval, business intelligence and decision support that cites its sources.",
    uses: ["Contract and form extraction", "Search across company knowledge", "Research synthesis", "Decision-support summaries"],
    href: "/services/ai-integration",
    cta: "AI Integration",
    Visual: DocumentIntelligenceVisual,
  },
] as const;

/**
 * Three capability areas as an interactive index: choosing one on the left
 * changes the illustration on the right. Implemented as an ARIA tab list
 * (arrow keys move between tabs). On small screens every capability is shown
 * in sequence instead, each with its own illustration.
 */
export function Capabilities() {
  const [active, setActive] = useState(0);
  const reduce = usePrefersReducedMotion();
  const id = useId();
  const current = capabilities[active]!;

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = (i + dir + capabilities.length) % capabilities.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="section relative bg-ink-900">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow index="02">Capabilities</Eyebrow>
            <h2 id="capabilities-title" className="t-display-l mt-6">
              Three disciplines. <span className="serif-accent text-signal-300">One system.</span>
            </h2>
          </div>
          <p className="t-lead self-end text-fg-muted lg:col-span-5 lg:col-start-8">
            Most problems need more than one of these. A document workflow needs extraction, an application to review it and an integration
            to file it. We design them together.
          </p>
        </div>

        {/* Desktop: interactive index */}
        <div className="mt-20 hidden gap-12 lg:grid lg:grid-cols-12">
          <div role="tablist" aria-orientation="vertical" aria-label="Capabilities" className="col-span-5 flex flex-col border-t border-white/10">
            {capabilities.map((c, i) => {
              const selected = i === active;
              return (
                <div key={c.key} className="border-b border-white/10">
                  <button
                    id={`${id}-tab-${i}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`${id}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className="group flex w-full items-baseline gap-5 py-7 text-left"
                  >
                    <span className={cn("t-label transition-colors", selected ? "text-signal-400" : "text-fg-subtle")}>0{i + 1}</span>
                    <span className="flex-1">
                      <span className={cn("block text-[2rem] font-medium tracking-[-0.03em] transition-colors duration-300", selected ? "text-fg" : "text-fg-subtle group-hover:text-fg-muted")}>
                        {c.division}
                      </span>
                      <span className={cn("mt-1 block text-[0.95rem] transition-colors", selected ? "text-fg-muted" : "text-fg-subtle")}>{c.title}</span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {selected ? (
                      <motion.div
                        key="detail"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-[3.25rem]">
                          <p className="text-[0.98rem] leading-relaxed text-fg-muted">{c.body}</p>
                          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2">
                            {c.uses.map((u) => (
                              <li key={u} className="flex items-start gap-2 text-[0.875rem] text-fg-muted">
                                <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-signal-400" />
                                {u}
                              </li>
                            ))}
                          </ul>
                          <ArrowLink href={c.href} className="mt-6 text-fg">
                            {c.cta}
                          </ArrowLink>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="relative col-span-7 min-h-[30rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.key}
                className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.99 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <current.Visual />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile and tablet: sequential */}
        <div className="mt-14 space-y-16 lg:hidden">
          {capabilities.map((c, i) => (
            <article key={c.key} aria-labelledby={`${id}-m-${i}`}>
              <p className="t-label text-signal-400">0{i + 1}</p>
              <h3 id={`${id}-m-${i}`} className="mt-3 text-[1.9rem] font-medium tracking-[-0.03em]">
                {c.division}
              </h3>
              <p className="mt-1 text-fg-muted">{c.title}</p>
              <div className="mt-6 min-h-[22rem] sm:h-[26rem] [&>div]:h-auto sm:[&>div]:h-full">
                <c.Visual />
              </div>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-fg-muted">{c.body}</p>
              <ul className="mt-4 space-y-1.5">
                {c.uses.map((u) => (
                  <li key={u} className="flex items-start gap-2 text-[0.9rem] text-fg-muted">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-signal-400" />
                    {u}
                  </li>
                ))}
              </ul>
              <ArrowLink href={c.href} className="mt-5 text-fg">
                {c.cta}
              </ArrowLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
