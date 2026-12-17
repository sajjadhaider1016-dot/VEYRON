"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import {
  calculate,
  DEFAULT_ASSUMPTIONS,
  formatMetric,
  INPUT_LABELS,
  validateValue,
  type Assumptions,
  type FinanceResult,
  type MetricKey,
  type PropertyInputs,
} from "@/lib/finance";
import {
  DOCUMENT_TYPE_LABEL,
  extract,
  MAX_INPUT_CHARS,
  type ExtractedField,
  type ExtractionResult,
  type ListingExtraction,
} from "@/lib/ops/extract";
import { emailToText, sampleEmails } from "@/lib/ops/samples";
import { buildReport } from "@/lib/ops/report";

/* ------------------------------------------------------------------------- */
/* Types & helpers                                                           */
/* ------------------------------------------------------------------------- */

type ReviewStatus = "unprocessed" | "processing" | "needs_review" | "approved" | "changes_requested";
type ActivityEntry = { at: string; actor: "System" | "Reviewer"; text: string };
type Overrides = Partial<Record<keyof PropertyInputs, number>>;

type ItemState = {
  status: ReviewStatus;
  step: number;
  result: ExtractionResult | null;
  overrides: Overrides;
  activity: ActivityEntry[];
};

const STEPS: { label: string; icon: IconName }[] = [
  { label: "Received", icon: "email" },
  { label: "Classified", icon: "tag" },
  { label: "Extracted", icon: "extract" },
  { label: "Validated", icon: "shield" },
  { label: "Calculated", icon: "chart" },
  { label: "Report drafted", icon: "report" },
];

const STATUS_META: Record<ReviewStatus, { label: string; cls: string }> = {
  unprocessed: { label: "Not processed", cls: "border-line-strong text-muted" },
  processing: { label: "Processing", cls: "border-cyan/50 text-cyan" },
  needs_review: { label: "Needs review", cls: "border-warn/50 text-warn" },
  approved: { label: "Approved", cls: "border-ok/50 text-ok" },
  changes_requested: { label: "Changes requested", cls: "border-bad/50 text-bad" },
};

const ROUTING: Record<string, string> = {
  property_listing: "Acquisitions — deal review",
  invoice: "Accounts payable",
  scheduling: "Calendar requests",
  general: "General inbox",
};

const LISTING_INPUT_KEYS: (keyof PropertyInputs)[] = ["askingPrice", "units", "monthlyRent", "otherIncome", "operatingExpenses"];

const timeNow = () => new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

const emptyItem = (): ItemState => ({ status: "unprocessed", step: -1, result: null, overrides: {}, activity: [] });

function listingInputs(listing: ListingExtraction, overrides: Overrides): PropertyInputs {
  const pick = (k: keyof PropertyInputs) => (overrides[k] !== undefined ? overrides[k]! : (listing[k].value as number | null));
  return {
    askingPrice: pick("askingPrice"),
    units: pick("units"),
    monthlyRent: pick("monthlyRent"),
    otherIncome: pick("otherIncome"),
    operatingExpenses: pick("operatingExpenses"),
  };
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/* ------------------------------------------------------------------------- */
/* Main component                                                            */
/* ------------------------------------------------------------------------- */

export function OpsDemo() {
  const [mode, setMode] = useState<"inbox" | "paste">("inbox");
  const [selectedId, setSelectedId] = useState(sampleEmails[0].id);
  const [items, setItems] = useState<Record<string, ItemState>>({});
  const [assumptions, setAssumptions] = useState<Assumptions>(DEFAULT_ASSUMPTIONS);
  const [tab, setTab] = useState<"data" | "financials" | "report" | "activity">("data");
  const [highlight, setHighlight] = useState<number[]>([]);
  const [pasteText, setPasteText] = useState("");
  const [pasteError, setPasteError] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const key = mode === "inbox" ? selectedId : "__paste";
  const item = items[key] ?? emptyItem();
  const email = sampleEmails.find((e) => e.id === selectedId)!;
  const sourceText = mode === "inbox" ? emailToText(email) : (item.result?.lines.join("\n") ?? pasteText);
  const sourceLines = sourceText.split("\n");

  const update = (k: string, fn: (s: ItemState) => ItemState) =>
    setItems((prev) => ({ ...prev, [k]: fn(prev[k] ?? emptyItem()) }));

  const log = (k: string, actor: ActivityEntry["actor"], text: string) =>
    update(k, (s) => ({ ...s, activity: [{ at: timeNow(), actor, text }, ...s.activity] }));

  const finance: FinanceResult | null = useMemo(() => {
    if (!item.result?.listing) return null;
    return calculate(listingInputs(item.result.listing, item.overrides), assumptions);
  }, [item.result, item.overrides, assumptions]);

  const blockingErrors = finance?.issues.filter((i) => i.severity === "error") ?? [];

  /* Run the deterministic pipeline with a staged visual progression. */
  const run = (k: string, result: ExtractionResult) => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setHighlight([]);
    setTab("data");
    update(k, () => ({
      ...emptyItem(),
      status: "processing",
      step: 0,
      activity: [{ at: timeNow(), actor: "System", text: "Message received for processing." }],
    }));
    const stepMs = reduced ? 0 : 420;
    const notes = [
      `Classified as “${DOCUMENT_TYPE_LABEL[result.classification.type]}” (rule-based, keywords: ${result.classification.matchedKeywords.slice(0, 4).join(", ") || "none"}).`,
      result.listing || result.invoice
        ? `Extracted ${countFound(result)} fields with source references.`
        : "No extraction template for this message type.",
      "Validated required fields, types and ranges.",
      result.listing ? "Calculated financial metrics with deterministic formulas." : "No calculations required.",
      `Report drafted and routed to “${ROUTING[result.classification.type]}”.`,
    ];
    STEPS.slice(1).forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => {
          update(k, (s) => ({
            ...s,
            result: i === 0 ? result : s.result,
            step: i + 1,
            status: i === STEPS.length - 2 ? "needs_review" : "processing",
            activity: [{ at: timeNow(), actor: "System", text: notes[i] }, ...s.activity],
          }));
        }, stepMs * (i + 1)),
      );
    });
  };

  const processSample = () => run(selectedId, extract(emailToText(email)));

  const analysePaste = async () => {
    setPasteError(null);
    const text = pasteText.trim();
    if (text.length < 20) {
      setPasteError("Paste at least a few lines of listing or email text.");
      return;
    }
    try {
      const res = await fetch("/api/ops/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "The extraction service returned an error.");
      run("__paste", data.result as ExtractionResult);
    } catch (e) {
      setPasteError(e instanceof Error ? e.message : "Could not reach the extraction service.");
    }
  };

  const setOverride = (field: keyof PropertyInputs, value: number | undefined, label: string) => {
    update(key, (s) => {
      const overrides = { ...s.overrides };
      if (value === undefined) delete overrides[field];
      else overrides[field] = value;
      return {
        ...s,
        overrides,
        status: s.status === "approved" ? "needs_review" : s.status,
        activity: [
          {
            at: timeNow(),
            actor: "Reviewer",
            text: value === undefined ? `Cleared reviewer value for ${label}.` : `Entered ${label}: ${value.toLocaleString("en-US")}.`,
          },
          ...s.activity,
        ],
      };
    });
  };

  const setDecision = (status: ReviewStatus, text: string) => {
    update(key, (s) => ({ ...s, status, activity: [{ at: timeNow(), actor: "Reviewer", text }, ...s.activity] }));
  };

  const done = item.step >= STEPS.length - 1;

  return (
    <div className="glass overflow-hidden rounded-2xl">
      {/* Window bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline px-4 py-3 md:px-5">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </span>
          <span className="text-sm font-medium text-fg">VYRON Ops</span>
          <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.14em] text-dim sm:inline">Demo workspace</span>
        </div>
        <div className="flex flex-wrap gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em]">
          <span className="rounded-full border border-warn/40 px-2.5 py-1 text-warn">Sample data</span>
          <span className="rounded-full border border-line-strong px-2.5 py-1 text-muted">Rule-based extraction · no AI model connected</span>
        </div>
      </div>

      {/* Mode switch */}
      <div className="flex gap-1 border-b hairline px-4 pt-3 md:px-5" role="tablist" aria-label="Demo input">
        {(
          [
            ["inbox", "Sample inbox"],
            ["paste", "Paste your own text"],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m);
              setHighlight([]);
            }}
            className={`-mb-px border-b-2 px-3 pb-2.5 text-sm transition-colors ${
              mode === m ? "border-cyan text-fg" : "border-transparent text-muted hover:text-fg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[17rem_minmax(0,1fr)_minmax(0,1.25fr)]">
        {/* Inbox / paste input */}
        <aside className="border-b hairline lg:border-b-0 lg:border-r" aria-label={mode === "inbox" ? "Sample inbox" : "Text input"}>
          {mode === "inbox" ? (
            <ul className="flex gap-2 overflow-x-auto p-3 lg:block lg:space-y-1.5 lg:overflow-visible">
              {sampleEmails.map((e) => {
                const st = items[e.id]?.status ?? "unprocessed";
                const active = e.id === selectedId;
                return (
                  <li key={e.id} className="w-64 shrink-0 lg:w-auto">
                    <button
                      onClick={() => {
                        setSelectedId(e.id);
                        setHighlight([]);
                        setTab("data");
                      }}
                      aria-current={active ? "true" : undefined}
                      className={`w-full rounded-xl border px-3.5 py-3 text-left transition-colors ${
                        active ? "border-blue/50 bg-blue/10" : "border-transparent hover:border-line hover:bg-white/[0.02]"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs text-muted">{e.from}</span>
                        <span className="shrink-0 font-mono text-[0.65rem] text-dim">{e.received}</span>
                      </span>
                      <span className="mt-1 block truncate text-sm text-fg">{e.subject}</span>
                      <span className="mt-1 block truncate text-xs text-dim">{e.preview}</span>
                      <span className={`mt-2 inline-block rounded-full border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider ${STATUS_META[st].cls}`}>
                        {STATUS_META[st].label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="p-4">
              <label htmlFor="ops-paste" className="text-sm text-fg">
                Listing or email text
              </label>
              <p id="ops-paste-help" className="mt-1 text-xs leading-relaxed text-dim">
                Processed by the rule-based extractor on the server. Text is not stored. Do not paste personal or confidential data.
              </p>
              <textarea
                id="ops-paste"
                aria-describedby="ops-paste-help ops-paste-error"
                value={pasteText}
                maxLength={MAX_INPUT_CHARS}
                onChange={(e) => setPasteText(e.target.value)}
                rows={12}
                placeholder={"Property: Example Court\nAsking price: $1,200,000\nUnits: 6\nTotal monthly rent: $9,600\nOperating expenses (annual): $38,000"}
                className="mt-3 w-full resize-y rounded-xl border border-line-strong bg-ink/60 p-3 font-mono text-xs leading-relaxed text-fg placeholder:text-dim focus:border-cyan focus:outline-none"
              />
              {pasteError && (
                <p id="ops-paste-error" role="alert" className="mt-2 text-xs text-bad">
                  {pasteError}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={analysePaste} className="h-10 rounded-full bg-fg px-5 text-sm font-medium text-ink hover:bg-white">
                  Analyse text
                </button>
                <button
                  onClick={() => setPasteText(emailToText(sampleEmails[1]))}
                  className="h-10 rounded-full border border-line-strong px-4 text-sm text-fg hover:border-fg/60"
                >
                  Load example
                </button>
              </div>
            </div>
          )}
        </aside>

        {/* Source message */}
        <section className="min-w-0 border-b hairline lg:border-b-0 lg:border-r" aria-label="Source message">
          <div className="flex items-center justify-between gap-3 border-b hairline px-4 py-3">
            <div className="min-w-0">
              <p className="eyebrow">Source</p>
              <p className="mt-1 truncate text-sm text-fg">{mode === "inbox" ? email.subject : "Pasted text"}</p>
            </div>
            {mode === "inbox" && (
              <button
                onClick={processSample}
                disabled={item.status === "processing"}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-ink transition-colors hover:bg-white disabled:opacity-60"
              >
                <Icon name="pulse" className="h-4 w-4" />
                {item.result ? "Re-run" : "Process message"}
              </button>
            )}
          </div>
          {mode === "inbox" && email.attachment && (
            <div className="flex items-center gap-2 border-b hairline px-4 py-2.5 text-xs text-muted">
              <Icon name="document" className="h-4 w-4 text-cyan" />
              <span className="truncate">{email.attachment.name}</span>
              <span className="shrink-0 text-dim">· {email.attachment.label}</span>
            </div>
          )}
          <pre className="max-h-[26rem] overflow-auto p-2 font-mono text-[0.72rem] leading-relaxed text-muted lg:max-h-[34rem]" tabIndex={0} aria-label="Message text with line numbers">
            {(sourceText ? sourceLines : ["Paste text on the left and choose “Analyse text”."]).map((line, i) => (
              <span
                key={i}
                id={`src-line-${i}`}
                className={`flex gap-3 rounded px-2 transition-colors ${highlight.includes(i) ? "bg-cyan/15 text-fg" : ""}`}
              >
                <span className="w-6 shrink-0 select-none text-right text-dim">{i + 1}</span>
                <span className="whitespace-pre-wrap break-words">{line || " "}</span>
              </span>
            ))}
          </pre>
        </section>

        {/* Results */}
        <section className="min-w-0" aria-label="Processing results">
          {/* Pipeline */}
          <ol className="grid grid-cols-3 gap-px border-b hairline bg-line sm:grid-cols-6" aria-label="Processing steps">
            {STEPS.map((s, i) => {
              const state = item.step >= i ? "done" : item.step === i - 1 && item.status === "processing" ? "active" : "idle";
              return (
                <li key={s.label} className="flex flex-col items-center gap-1.5 bg-ink-2 px-1 py-3 text-center">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-300 ${
                      state === "done" ? "border-cyan bg-cyan/15 text-cyan" : state === "active" ? "border-cyan/60 text-cyan animate-pulse" : "border-line-strong text-dim"
                    }`}
                  >
                    <Icon name={state === "done" ? "check" : s.icon} className="h-3.5 w-3.5" />
                  </span>
                  <span className={`text-[0.65rem] leading-tight ${state === "done" ? "text-fg" : "text-dim"}`}>{s.label}</span>
                  <span className="sr-only">{state === "done" ? "complete" : state === "active" ? "in progress" : "pending"}</span>
                </li>
              );
            })}
          </ol>

          {!item.result ? (
            <div className="flex min-h-[22rem] flex-col items-center justify-center gap-3 p-8 text-center">
              <Icon name="sparkle" className="h-7 w-7 text-cyan" />
              <p className="max-w-xs text-sm text-muted">
                {mode === "inbox"
                  ? "Choose a message and select “Process message” to run the pipeline."
                  : "Paste listing or email text and select “Analyse text”."}
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline px-4 py-3">
                <div>
                  <p className="eyebrow">Classification</p>
                  <p className="mt-1 text-sm text-fg">
                    {DOCUMENT_TYPE_LABEL[item.result.classification.type]}
                    <span className="text-dim"> → {ROUTING[item.result.classification.type]}</span>
                  </p>
                </div>
                <span className={`rounded-full border px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wider ${STATUS_META[item.status].cls}`} aria-live="polite">
                  {STATUS_META[item.status].label}
                </span>
              </div>

              <div role="tablist" aria-label="Result views" className="flex gap-1 overflow-x-auto border-b hairline px-3">
                {(
                  [
                    ["data", "Extracted data"],
                    ["financials", "Financials"],
                    ["report", "Report"],
                    ["activity", "Activity"],
                  ] as const
                ).map(([t, label]) => (
                  <button
                    key={t}
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    disabled={t === "financials" && !item.result?.listing}
                    className={`-mb-px shrink-0 border-b-2 px-3 py-2.5 text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                      tab === t ? "border-cyan text-fg" : "border-transparent text-muted hover:text-fg"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="max-h-[34rem] overflow-auto p-4" role="tabpanel">
                {tab === "data" && (
                  <DataView
                    result={item.result}
                    overrides={item.overrides}
                    done={done}
                    onSource={(lines) => {
                      setHighlight(lines);
                      if (lines[0] !== undefined) document.getElementById(`src-line-${lines[0]}`)?.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
                    }}
                    onOverride={setOverride}
                  />
                )}
                {tab === "financials" && finance && item.result.listing && (
                  <FinancialsView finance={finance} assumptions={assumptions} setAssumptions={setAssumptions} listing={item.result.listing} />
                )}
                {tab === "report" && (
                  <ReportView
                    report={buildReport({
                      title: mode === "inbox" ? email.subject : "Pasted text",
                      source: mode === "inbox" ? email : null,
                      result: item.result,
                      overrides: item.overrides,
                      finance,
                      assumptions,
                      status: STATUS_META[item.status].label,
                      activity: item.activity,
                    })}
                    filename={`vyron-ops-${key === "__paste" ? "pasted" : key}-report.md`}
                  />
                )}
                {tab === "activity" && <ActivityView activity={item.activity} />}
              </div>

              {/* Review & approval */}
              <ReviewBar
                key={key + item.status}
                status={item.status}
                done={done}
                blocking={item.result.listing ? blockingErrors.map((e) => e.message) : []}
                onApprove={() => setDecision("approved", "Approved the extracted record and report.")}
                onRequestChanges={() => setDecision("changes_requested", "Requested changes before approval.")}
                onReopen={() => setDecision("needs_review", "Reopened for review.")}
              />
            </>
          )}
        </section>
      </div>
    </div>
  );
}

function countFound(r: ExtractionResult) {
  const fields = r.listing ? Object.values(r.listing) : r.invoice ? Object.values(r.invoice) : [];
  return fields.filter((f) => f.value !== null).length;
}

/* ------------------------------------------------------------------------- */
/* Sub-views                                                                 */
/* ------------------------------------------------------------------------- */

const METHOD_BADGE = {
  direct: { label: "Stated", cls: "border-cyan/40 text-cyan" },
  derived: { label: "Derived", cls: "border-blue/50 text-blue-soft" },
  missing: { label: "Missing", cls: "border-bad/50 text-bad" },
};

function formatFieldValue(f: ExtractedField) {
  if (f.value === null) return "Not found";
  if (typeof f.value === "string") return f.value;
  if (f.key === "units") return String(f.value);
  if (f.key === "advertisedCapRate") return `${(f.value * 100).toFixed(2)}%`;
  return formatMetric(f.value, "currency");
}

function DataView({
  result,
  overrides,
  done,
  onSource,
  onOverride,
}: {
  result: ExtractionResult;
  overrides: Overrides;
  done: boolean;
  onSource: (lines: number[]) => void;
  onOverride: (field: keyof PropertyInputs, value: number | undefined, label: string) => void;
}) {
  const fields: ExtractedField[] = result.listing ? Object.values(result.listing) : result.invoice ? Object.values(result.invoice) : [];
  if (!fields.length)
    return (
      <div className="rounded-xl border hairline p-5 text-sm leading-relaxed text-muted">
        <p className="text-fg">No extraction template for “{DOCUMENT_TYPE_LABEL[result.classification.type]}”.</p>
        <p className="mt-2">
          The message was classified and routed to <span className="text-fg">{ROUTING[result.classification.type]}</span>. In a production setup, a
          person in that queue would pick it up. Nothing was extracted, so nothing can be wrong.
        </p>
      </div>
    );
  return (
    <div className={`space-y-2 transition-opacity ${done ? "opacity-100" : "opacity-60"}`}>
      {result.warnings.map((w) => (
        <p key={w} className="rounded-lg border border-warn/40 bg-warn/5 px-3 py-2 text-xs text-warn">
          {w}
        </p>
      ))}
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Extracted fields with their source</caption>
        <thead className="font-mono text-[0.62rem] uppercase tracking-wider text-dim">
          <tr>
            <th scope="col" className="pb-2 font-normal">Field</th>
            <th scope="col" className="pb-2 font-normal">Value</th>
            <th scope="col" className="pb-2 text-right font-normal">Source</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {fields.map((f) => {
            const isInput = (LISTING_INPUT_KEYS as string[]).includes(f.key) && !!result.listing;
            const override = isInput ? overrides[f.key as keyof PropertyInputs] : undefined;
            const badge = METHOD_BADGE[f.method];
            return (
              <tr key={f.key} className="align-top">
                <th scope="row" className="py-2.5 pr-3 font-normal text-muted">
                  {f.label}
                  {f.note && <span className="mt-0.5 block text-[0.7rem] leading-snug text-dim">{f.note}</span>}
                </th>
                <td className="py-2.5 pr-3">
                  <span className={f.value === null && override === undefined ? "text-dim" : "text-fg"}>
                    {override !== undefined ? (f.key === "units" ? String(override) : formatMetric(override, "currency")) : formatFieldValue(f)}
                  </span>
                  <span className="mt-1 flex flex-wrap gap-1.5">
                    <span className={`rounded-full border px-1.5 py-px font-mono text-[0.58rem] uppercase tracking-wider ${badge.cls}`}>{badge.label}</span>
                    {override !== undefined && (
                      <span className="rounded-full border border-warn/50 px-1.5 py-px font-mono text-[0.58rem] uppercase tracking-wider text-warn">Reviewer value</span>
                    )}
                  </span>
                  {isInput && done && <OverrideEditor field={f.key as keyof PropertyInputs} label={f.label} hasValue={override !== undefined} onOverride={onOverride} />}
                </td>
                <td className="py-2.5 text-right">
                  {f.sources.length ? (
                    <button
                      onClick={() => onSource(f.sources.map((s) => s.line))}
                      className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 font-mono text-[0.65rem] text-cyan hover:border-cyan/60"
                      aria-label={`Show source for ${f.label}: line ${f.sources.map((s) => s.line + 1).join(", ")}`}
                    >
                      <Icon name="link" className="h-3 w-3" />
                      L{f.sources.map((s) => s.line + 1).join(", L")}
                    </button>
                  ) : (
                    <span className="font-mono text-[0.65rem] text-dim">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function OverrideEditor({
  field,
  label,
  hasValue,
  onOverride,
}: {
  field: keyof PropertyInputs;
  label: string;
  hasValue: boolean;
  onOverride: (field: keyof PropertyInputs, value: number | undefined, label: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const id = `ov-${field}`;
  if (!open)
    return (
      <span className="mt-1.5 flex gap-3">
        <button onClick={() => setOpen(true)} className="text-[0.7rem] text-muted underline underline-offset-2 hover:text-fg">
          {hasValue ? "Edit verified value" : "Enter verified value"}
        </button>
        {hasValue && (
          <button onClick={() => onOverride(field, undefined, label)} className="text-[0.7rem] text-muted underline underline-offset-2 hover:text-fg">
            Clear
          </button>
        )}
      </span>
    );
  const submit = () => {
    const n = Number(val.replace(/[$,\s]/g, ""));
    const e = val.trim() === "" ? `${label} is required.` : validateValue(field, n);
    if (e) {
      setErr(e);
      return;
    }
    onOverride(field, n, label);
    setOpen(false);
    setVal("");
    setErr(null);
  };
  return (
    <span className="mt-2 block">
      <label htmlFor={id} className="sr-only">
        Verified {label}
      </label>
      <span className="flex gap-1.5">
        <input
          id={id}
          inputMode="decimal"
          autoFocus
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          aria-invalid={!!err}
          aria-describedby={err ? `${id}-err` : undefined}
          placeholder="e.g. 48000"
          className="h-8 w-28 rounded-md border border-line-strong bg-ink px-2 text-xs text-fg focus:border-cyan focus:outline-none"
        />
        <button onClick={submit} className="h-8 rounded-md bg-fg px-2.5 text-xs font-medium text-ink">
          Save
        </button>
        <button onClick={() => setOpen(false)} className="h-8 rounded-md border border-line px-2 text-xs text-muted">
          Cancel
        </button>
      </span>
      {err && (
        <span id={`${id}-err`} role="alert" className="mt-1 block text-[0.7rem] text-bad">
          {err}
        </span>
      )}
    </span>
  );
}

const ASSUMPTION_FIELDS: { key: keyof Assumptions; suffix: string; step: string }[] = [
  { key: "vacancyRatePct", suffix: "%", step: "0.5" },
  { key: "downPaymentPct", suffix: "%", step: "1" },
  { key: "interestRatePct", suffix: "%", step: "0.125" },
  { key: "amortizationYears", suffix: "yrs", step: "1" },
  { key: "closingCostsPct", suffix: "%", step: "0.5" },
];

const METRIC_GROUPS: { title: string; keys: MetricKey[] }[] = [
  { title: "Income", keys: ["grossPotentialRent", "vacancyLoss", "effectiveGrossIncome", "operatingExpenses", "netOperatingIncome"] },
  { title: "Valuation", keys: ["capRate", "grossRentMultiplier", "expenseRatio", "pricePerUnit"] },
  { title: "Financing & cash flow", keys: ["loanAmount", "monthlyDebtService", "annualDebtService", "annualCashFlow", "monthlyCashFlow", "cashInvested", "cashOnCash", "dscr"] },
];

function FinancialsView({
  finance,
  assumptions,
  setAssumptions,
  listing,
}: {
  finance: FinanceResult;
  assumptions: Assumptions;
  setAssumptions: (a: Assumptions) => void;
  listing: ListingExtraction;
}) {
  const [draft, setDraft] = useState<Record<string, string>>(() =>
    Object.fromEntries(Object.entries(assumptions).map(([k, v]) => [k, String(v)])),
  );
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const errorsIssues = finance.issues.filter((i) => i.severity === "error" && !(i.field in assumptions));
  const warnings = finance.issues.filter((i) => i.severity === "warning");
  const calcCap = finance.metrics.capRate.value;
  const adv = listing.advertisedCapRate.value;

  const change = (k: keyof Assumptions, raw: string) => {
    setDraft((d) => ({ ...d, [k]: raw }));
    const n = Number(raw);
    const err = raw.trim() === "" ? `${INPUT_LABELS[k]} is required.` : validateValue(k, n);
    setErrors((e) => ({ ...e, [k]: err }));
    if (!err) setAssumptions({ ...assumptions, [k]: n });
  };

  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="eyebrow mb-3">Assumptions (editable)</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
          {ASSUMPTION_FIELDS.map(({ key, suffix, step }) => (
            <div key={key}>
              <label htmlFor={`as-${key}`} className="block text-[0.68rem] leading-tight text-muted">
                {INPUT_LABELS[key]}
              </label>
              <div className="relative mt-1">
                <input
                  id={`as-${key}`}
                  type="number"
                  step={step}
                  value={draft[key]}
                  onChange={(e) => change(key, e.target.value)}
                  aria-invalid={!!errors[key]}
                  aria-describedby={errors[key] ? `as-${key}-err` : undefined}
                  className={`h-9 w-full rounded-md border bg-ink pl-2 pr-9 text-sm text-fg focus:outline-none ${errors[key] ? "border-bad" : "border-line-strong focus:border-cyan"}`}
                />
                <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[0.68rem] text-dim">{suffix}</span>
              </div>
              {errors[key] && (
                <p id={`as-${key}-err`} role="alert" className="mt-1 text-[0.68rem] leading-tight text-bad">
                  {errors[key]}
                </p>
              )}
            </div>
          ))}
        </div>
      </fieldset>

      {errorsIssues.length > 0 && (
        <div className="rounded-xl border border-bad/40 bg-bad/5 p-3 text-xs leading-relaxed text-bad" role="status">
          <p className="font-medium">Some metrics cannot be calculated:</p>
          <ul className="mt-1 list-disc pl-4">
            {errorsIssues.map((i) => (
              <li key={i.message}>{i.message}</li>
            ))}
          </ul>
          <p className="mt-1 text-bad/80">Enter a verified value in “Extracted data”. VYRON never estimates missing figures.</p>
        </div>
      )}
      {warnings.map((w) => (
        <p key={w.message} className="rounded-xl border border-warn/40 bg-warn/5 p-3 text-xs text-warn">
          {w.message}
        </p>
      ))}

      {METRIC_GROUPS.map((g) => (
        <div key={g.title}>
          <p className="eyebrow mb-2">{g.title}</p>
          <dl className="grid gap-px overflow-hidden rounded-xl border hairline bg-line sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
            {g.keys.map((k) => {
              const m = finance.metrics[k];
              const highlightKey = k === "netOperatingIncome" || k === "capRate" || k === "annualCashFlow";
              return (
                <div key={k} className="bg-ink-2 px-3 py-2.5">
                  <dt className="flex items-center justify-between gap-2 text-[0.7rem] text-muted">
                    <span>{m.label}</span>
                  </dt>
                  <dd className={`mt-0.5 text-base ${m.value === null ? "text-dim" : highlightKey ? "font-medium text-cyan" : "text-fg"} ${m.value !== null && m.value < 0 ? "!text-bad" : ""}`}>
                    {formatMetric(m.value, m.format)}
                  </dd>
                  <dd className="text-[0.65rem] text-dim">
                    {m.value === null && m.blockedBy.length ? `Needs: ${m.blockedBy.map((b) => INPUT_LABELS[b]).join(", ")}` : m.formula}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      ))}

      {adv !== null && calcCap !== null && (
        <p className="rounded-xl border hairline p-3 text-xs leading-relaxed text-muted">
          Advertised cap rate <span className="text-fg">{(adv * 100).toFixed(2)}%</span> vs calculated{" "}
          <span className="text-fg">{(calcCap * 100).toFixed(2)}%</span>
          {Math.abs(adv - calcCap) >= 0.0025
            ? ". The difference is worth checking: advertised figures often use different vacancy or expense assumptions."
            : ". The figures are consistent."}
        </p>
      )}

      <div>
        <p className="eyebrow mb-2">Assumptions applied</p>
        <ul className="space-y-1 text-xs leading-relaxed text-muted">
          {finance.assumptionNotes.map((n) => (
            <li key={n}>· {n}</li>
          ))}
        </ul>
        <p className="mt-3 text-[0.7rem] leading-relaxed text-dim">
          For illustration only. Not financial, investment or tax advice. Verify all figures with the source documents and a qualified professional.
        </p>
      </div>
    </div>
  );
}

function ReportView({ report, filename }: { report: string; filename: string }) {
  const [copied, setCopied] = useState(false);
  const download = () => {
    const blob = new Blob([report], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(report);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button onClick={download} className="inline-flex h-9 items-center gap-2 rounded-full bg-fg px-4 text-xs font-medium text-ink hover:bg-white">
          <Icon name="report" className="h-3.5 w-3.5" /> Download report (.md)
        </button>
        <button onClick={copy} className="inline-flex h-9 items-center gap-2 rounded-full border border-line-strong px-4 text-xs text-fg hover:border-fg/60">
          {copied ? "Copied" : "Copy to clipboard"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? "Report copied to clipboard" : ""}
        </span>
      </div>
      <pre className="whitespace-pre-wrap break-words rounded-xl border hairline bg-ink/70 p-4 font-mono text-[0.72rem] leading-relaxed text-fg/90">{report}</pre>
    </div>
  );
}

function ActivityView({ activity }: { activity: ActivityEntry[] }) {
  if (!activity.length) return <p className="text-sm text-muted">No activity yet.</p>;
  return (
    <ol className="relative space-y-4 border-l border-line pl-5">
      {activity.map((a, i) => (
        <li key={i} className="relative">
          <span className={`absolute -left-[1.42rem] top-1.5 h-2 w-2 rounded-full ${a.actor === "Reviewer" ? "bg-warn" : "bg-cyan"}`} aria-hidden />
          <p className="font-mono text-[0.65rem] uppercase tracking-wider text-dim">
            {a.at} · {a.actor}
          </p>
          <p className="mt-0.5 text-sm text-fg/90">{a.text}</p>
        </li>
      ))}
    </ol>
  );
}

function ReviewBar({
  status,
  done,
  blocking,
  onApprove,
  onRequestChanges,
  onReopen,
}: {
  status: ReviewStatus;
  done: boolean;
  blocking: string[];
  onApprove: () => void;
  onRequestChanges: () => void;
  onReopen: () => void;
}) {
  const [checked, setChecked] = useState(false);
  if (!done) return null;
  if (status === "approved" || status === "changes_requested")
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 border-t hairline bg-ink/40 px-4 py-3 text-sm">
        <p className={status === "approved" ? "text-ok" : "text-bad"}>
          {status === "approved" ? "Approved by reviewer. In production this would be saved and routed onward." : "Changes requested. The item stays out of downstream systems."}
        </p>
        <button onClick={onReopen} className="h-9 rounded-full border border-line-strong px-4 text-xs text-fg hover:border-fg/60">
          Reopen
        </button>
      </div>
    );
  return (
    <div className="space-y-3 border-t hairline bg-ink/40 px-4 py-3">
      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
        <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#53D7F2]" />
        I have checked the extracted values against the source.
      </label>
      {blocking.length > 0 && <p className="text-xs text-bad">Approval is blocked until required values are provided: {blocking.join(" ")}</p>}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={onApprove}
          disabled={!checked || blocking.length > 0}
          className="h-9 rounded-full bg-fg px-4 text-xs font-medium text-ink hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Approve
        </button>
        <button onClick={onRequestChanges} className="h-9 rounded-full border border-line-strong px-4 text-xs text-fg hover:border-fg/60">
          Request changes
        </button>
      </div>
    </div>
  );
}
