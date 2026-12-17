"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Inbox, Cpu, ScanText, GitBranch, DatabaseZap, Play, RotateCcw, ShieldCheck, AlertTriangle } from "lucide-react";
import { runWorkflow, samples, type Sample } from "@/lib/demo/workflow";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

const stages = [
  { key: "inquiry", title: "Business inquiry", icon: Inbox },
  { key: "processing", title: "AI processing", icon: Cpu },
  { key: "extraction", title: "Information extraction", icon: ScanText },
  { key: "decision", title: "Intelligent decision", icon: GitBranch },
  { key: "update", title: "System update", icon: DatabaseZap },
] as const;

/**
 * Interactive demonstration of an inbound-message workflow. Everything runs
 * in the browser on sample (or edited) text with simple rules; no AI model
 * or external system is called, and the interface states this.
 */
export function WorkflowDemo() {
  const reduce = usePrefersReducedMotion();
  const [sampleId, setSampleId] = useState(samples[0]!.id);
  const [body, setBody] = useState(samples[0]!.body);
  const [stage, setStage] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | null>(null);

  const sample: Sample = useMemo(() => {
    const base = samples.find((s) => s.id === sampleId) ?? samples[0]!;
    return { ...base, body };
  }, [sampleId, body]);
  const result = useMemo(() => runWorkflow(sample), [sample]);

  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current);
  }, []);

  const choose = (s: Sample) => {
    if (timer.current) window.clearInterval(timer.current);
    setRunning(false);
    setSampleId(s.id);
    setBody(s.body);
    setStage(0);
  };

  const run = () => {
    if (timer.current) window.clearInterval(timer.current);
    if (reduce) {
      setStage(stages.length - 1);
      return;
    }
    setStage(0);
    setRunning(true);
    let i = 0;
    timer.current = window.setInterval(() => {
      i += 1;
      setStage(i);
      if (i >= stages.length - 1) {
        if (timer.current) window.clearInterval(timer.current);
        setRunning(false);
      }
    }, 900);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-850">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-5 py-3.5">
        <p className="t-label flex items-center gap-2 text-warn">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-warn" />
          Demonstration · sample data · runs in your browser with simple rules, no AI model is called
        </p>
        <div role="group" aria-label="Choose a sample message" className="flex gap-1.5">
          {samples.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={s.id === sampleId}
              onClick={() => choose(s)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[0.8rem] transition-colors",
                s.id === sampleId ? "border-signal-400/60 bg-signal-500/15 text-fg" : "border-white/10 text-fg-muted hover:text-fg",
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline */}
      <ol className="grid grid-cols-5 border-b border-white/8" aria-label="Workflow stages">
        {stages.map((s, i) => {
          const reached = i <= stage;
          const current = i === stage;
          return (
            <li key={s.key} className="relative">
              <button
                type="button"
                onClick={() => {
                  if (timer.current) window.clearInterval(timer.current);
                  setRunning(false);
                  setStage(i);
                }}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "flex h-full w-full flex-col items-center gap-2 px-1 py-4 text-center transition-colors sm:flex-row sm:items-center sm:gap-3 sm:px-4 sm:text-left",
                  current ? "bg-white/[0.04]" : "hover:bg-white/[0.02]",
                )}
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
                    reached ? "border-signal-400/70 bg-signal-500/20 text-signal-300" : "border-white/10 text-fg-subtle",
                  )}
                >
                  <s.icon aria-hidden="true" className="size-4" strokeWidth={1.75} />
                </span>
                <span className={cn("text-[0.7rem] leading-tight sm:text-[0.82rem]", reached ? "text-fg" : "text-fg-subtle")}>
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </span>
              </button>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px bg-signal-400 transition-[width] duration-700 ease-[var(--ease-out-expo)]"
                style={{ width: reached ? "100%" : "0%" }}
              />
            </li>
          );
        })}
      </ol>

      <div className="grid lg:grid-cols-[1fr_1.15fr]">
        {/* Input */}
        <div className="border-b border-white/8 p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="space-y-1 text-[0.82rem]">
            <p className="text-fg-subtle">
              From <span className="text-fg-muted">{sample.from}</span>
            </p>
            <p className="text-fg-subtle">
              Subject <span className="text-fg">{sample.subject}</span>
            </p>
          </div>
          <label htmlFor="demo-body" className="t-label mt-4 block text-fg-subtle">
            Message (you can edit it)
          </label>
          <textarea
            id="demo-body"
            value={body}
            maxLength={1500}
            onChange={(e) => {
              setBody(e.target.value);
              setStage(0);
            }}
            rows={11}
            className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-ink-900 p-3.5 font-mono text-[0.8rem] leading-relaxed text-fg-muted focus:border-signal-400/60 focus:outline-none"
          />
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={run}
              disabled={running}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-signal-500 px-4 text-[0.875rem] font-medium text-white transition-colors hover:bg-signal-400 disabled:opacity-60"
            >
              <Play aria-hidden="true" className="size-3.5" fill="currentColor" />
              {running ? "Running…" : "Run the workflow"}
            </button>
            <button
              type="button"
              onClick={() => choose(sample)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/12 px-4 text-[0.875rem] text-fg-muted hover:text-fg"
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="relative min-h-[14rem] p-5 sm:p-6 lg:min-h-[24rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${stage}-${sampleId}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <p className="t-label text-signal-400">
                Step {stage + 1} of 5 · {stages[stage]!.title}
              </p>

              {stage === 0 ? (
                <div className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-fg-muted">
                  <p>A message arrives in a shared inbox. Today, someone has to open it, decide what it is, copy the details into another system and route it.</p>
                  <p>Press <strong className="font-medium text-fg">Run the workflow</strong> to see each step, or select a step above.</p>
                </div>
              ) : null}

              {stage === 1 ? (
                <div className="mt-4">
                  <p className="text-[0.95rem] text-fg-muted">Classified as</p>
                  <p className="mt-1 text-[1.6rem] font-medium tracking-[-0.02em] text-fg">{result.category}</p>
                  <div className="mt-4">
                    <div className="flex justify-between text-[0.8rem] text-fg-subtle">
                      <span>Confidence</span>
                      <span className="font-mono text-fg-muted">{result.confidence.toFixed(2)}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8">
                      <div className={cn("h-full rounded-full", result.confidence >= 0.7 ? "bg-signal-400" : "bg-warn")} style={{ width: `${result.confidence * 100}%` }} />
                    </div>
                  </div>
                  <p className="t-label mt-5 text-fg-subtle">Signals found</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {result.signals.length ? (
                      result.signals.map((s) => (
                        <li key={s} className="rounded-md border border-white/10 px-2 py-1 font-mono text-[0.75rem] text-fg-muted">
                          {s}
                        </li>
                      ))
                    ) : (
                      <li className="text-[0.85rem] text-fg-subtle">None. This message would go to a person.</li>
                    )}
                  </ul>
                  <p className="mt-5 text-[0.8rem] leading-relaxed text-fg-subtle">
                    In production this step uses a language model with a fixed set of categories and returns a validated, structured answer.
                  </p>
                </div>
              ) : null}

              {stage === 2 ? (
                <dl className="mt-4 space-y-2">
                  {result.extracted.map((e) => (
                    <div key={e.field} className="rounded-lg border border-white/8 bg-ink-900/60 px-3.5 py-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-[0.78rem] text-fg-subtle">{e.field}</dt>
                        <span className={cn("t-label", e.source ? "text-ok" : "text-warn")}>{e.source ? "source linked" : "not found"}</span>
                      </div>
                      <dd className="mt-0.5 text-[0.92rem] text-fg">{e.value}</dd>
                      {e.source ? <dd className="mt-1 truncate font-mono text-[0.72rem] text-fg-subtle" title={e.source}>“{e.source}”</dd> : null}
                    </div>
                  ))}
                </dl>
              ) : null}

              {stage === 3 ? (
                <div className="mt-4 space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-white/8 px-3.5 py-3">
                      <p className="text-[0.78rem] text-fg-subtle">Priority</p>
                      <p className={cn("mt-0.5 text-[1.05rem]", result.decision.priority === "High" ? "text-warn" : "text-fg")}>{result.decision.priority}</p>
                    </div>
                    <div className="rounded-lg border border-white/8 px-3.5 py-3">
                      <p className="text-[0.78rem] text-fg-subtle">Route to</p>
                      <p className="mt-0.5 text-[1.05rem] text-fg">{result.decision.route}</p>
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/8 px-3.5 py-3">
                    <p className="text-[0.78rem] text-fg-subtle">Proposed action</p>
                    <p className="mt-0.5 text-fg">{result.decision.action}</p>
                  </div>
                  <div
                    className={cn(
                      "flex gap-3 rounded-lg px-3.5 py-3",
                      result.decision.needsReview ? "border border-warn/30 bg-warn/[0.06]" : "border border-ok/30 bg-ok/[0.06]",
                    )}
                  >
                    {result.decision.needsReview ? (
                      <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-warn" />
                    ) : (
                      <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-ok" />
                    )}
                    <div>
                      <p className="text-[0.9rem] text-fg">{result.decision.needsReview ? "Sent to a person for review" : "Ready, with a final human check"}</p>
                      <ul className="mt-1 space-y-0.5 text-[0.8rem] text-fg-muted">
                        {result.decision.reasons.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : null}

              {stage === 4 ? (
                <div className="mt-4">
                  <p className="text-[0.95rem] text-fg-muted">
                    Record prepared in <span className="text-fg">{result.update.system}</span>
                  </p>
                  <div className="mt-3 overflow-hidden rounded-lg border border-white/10">
                    <table className="w-full text-left text-[0.85rem]">
                      <caption className="sr-only">Prepared record</caption>
                      <tbody>
                        {Object.entries(result.update.record).map(([k, v]) => (
                          <tr key={k} className="border-b border-white/8 last:border-0">
                            <th scope="row" className="w-1/3 bg-white/[0.02] px-3.5 py-2.5 font-normal text-fg-subtle">
                              {k}
                            </th>
                            <td className="px-3.5 py-2.5 text-fg">{v || "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-4 text-[0.8rem] leading-relaxed text-fg-subtle">
                    Nothing is written anywhere in this demonstration. In a real deployment the record is created through the system&apos;s API and
                    every step is logged.
                  </p>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
