import { calculate, DEFAULT_ASSUMPTIONS, formatMetric } from "@/lib/finance";
import { extract } from "@/lib/ops/extract";
import { emailToText, sampleEmails } from "@/lib/ops/samples";

/**
 * A static, faithful rendering of the VYRON Ops review screen.
 * Every value is produced by the same deterministic extractor and finance engine the live demo uses,
 * run on the fictional Harbor View sample listing.
 */
export function OpsInterface({ className = "" }: { className?: string }) {
  const sample = sampleEmails[0];
  const ex = extract(emailToText(sample));
  const l = ex.listing!;
  const r = calculate(
    {
      askingPrice: l.askingPrice.value,
      units: l.units.value,
      monthlyRent: l.monthlyRent.value,
      otherIncome: l.otherIncome.value,
      operatingExpenses: l.operatingExpenses.value,
    },
    DEFAULT_ASSUMPTIONS,
  );
  const m = r.metrics;

  const fields = [l.propertyName, l.askingPrice, l.units, l.monthlyRent, l.otherIncome, l.operatingExpenses];
  const fmt = (f: (typeof fields)[number]) =>
    typeof f.value === "number"
      ? f.key === "units"
        ? String(f.value)
        : formatMetric(f.value, "currency")
      : (f.value ?? "Missing");

  const sourceLines = new Map<number, string>();
  fields.forEach((f) => f.sources.forEach((s) => sourceLines.set(s.line, f.label)));
  const firstLine = Math.max(0, Math.min(...sourceLines.keys()) - 2);
  const excerpt = ex.lines.slice(firstLine, firstLine + 15).map((text, i) => ({ n: firstLine + i, text }));

  const waterfall = [
    { k: "GPR", v: m.grossPotentialRent.value ?? 0 },
    { k: "Vacancy", v: -(m.vacancyLoss.value ?? 0) },
    { k: "EGI", v: m.effectiveGrossIncome.value ?? 0 },
    { k: "OpEx", v: -(m.operatingExpenses.value ?? 0) },
    { k: "NOI", v: m.netOperatingIncome.value ?? 0 },
  ];
  const max = Math.max(...waterfall.map((w) => Math.abs(w.v)));

  return (
    <div
      className={`overflow-hidden border border-line-strong bg-[#08090c] text-left shadow-[0_60px_160px_-40px_rgba(57,123,255,0.35),0_0_0_1px_rgba(255,255,255,0.03)] ${className}`}
      role="img"
      aria-label={`VYRON Ops review screen with sample data: ${l.propertyName.value}, net operating income ${formatMetric(m.netOperatingIncome.value, "currency")}, cap rate ${formatMetric(m.capRate.value, "percent")}, awaiting human review.`}
    >
      {/* App bar */}
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 32 32" className="h-4 w-4" aria-hidden>
            <path d="M4.5 6.5h5.8L16 19.4l5.7-12.9h5.8L18.6 26h-5.2z" fill="#C9CED8" />
            <circle cx="16" cy="8.6" r="2.15" fill="#53D7F2" />
          </svg>
          <span className="label text-fg">VYRON Ops</span>
          <span className="label hidden text-dim sm:inline">/ Inbox / {l.propertyName.value}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="label border border-warn/40 px-2 py-1 text-warn">Awaiting review</span>
          <span className="label hidden border border-line px-2 py-1 text-dim sm:inline">Sample data</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[14rem_minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Inbox */}
        <div className="hidden border-r border-line md:block">
          <p className="label border-b border-line px-4 py-2.5 text-dim">Inbox · 4</p>
          {sampleEmails.map((e, i) => (
            <div key={e.id} className={`border-b border-line px-4 py-3 ${i === 0 ? "bg-blue/[0.08] shadow-[inset_2px_0_0_#397BFF]" : ""}`}>
              <div className="flex items-center justify-between gap-2">
                <p className={`truncate text-[0.72rem] ${i === 0 ? "text-fg" : "text-muted"}`}>{e.from.split(" — ")[0]}</p>
                <p className="shrink-0 font-mono text-[0.6rem] text-dim">{e.received.split(" ")[1]}</p>
              </div>
              <p className={`mt-1 line-clamp-2 text-[0.7rem] leading-snug ${i === 0 ? "text-silver" : "text-dim"}`}>{e.subject}</p>
            </div>
          ))}
        </div>

        {/* Source with highlighted lines */}
        <div className="hidden border-r border-line xl:block">
          <p className="label flex justify-between border-b border-line px-4 py-2.5 text-dim">
            <span>Source</span>
            <span className="text-cyan">{sourceLines.size} lines referenced</span>
          </p>
          <div className="py-2 font-mono text-[0.66rem] leading-[1.75]">
            {excerpt.map(({ n, text }) => {
              const hit = sourceLines.get(n);
              return (
                <div key={n} className={`flex gap-3 px-4 ${hit ? "bg-cyan/[0.07]" : ""}`}>
                  <span className="w-5 shrink-0 text-right text-dim/70">{n + 1}</span>
                  <span className={`truncate ${hit ? "text-fg" : "text-dim"}`}>{text || "\u00a0"}</span>
                  {hit && <span className="ml-auto shrink-0 text-cyan">◂ {hit.toLowerCase()}</span>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Record + metrics */}
        <div>
          <p className="label flex justify-between border-b border-line px-4 py-2.5 text-dim">
            <span>Structured record</span>
            <span>Property listing</span>
          </p>
          <dl className="px-4 py-1">
            {fields.map((f) => (
              <div key={f.key} className="flex items-center justify-between gap-3 border-b border-line/70 py-2 last:border-0">
                <dt className="text-[0.72rem] text-muted">{f.label}</dt>
                <dd className="flex items-center gap-2.5 text-right">
                  <span className={`text-[0.78rem] ${f.method === "missing" ? "text-warn" : "text-fg"}`}>{fmt(f)}</span>
                  <span className="w-9 font-mono text-[0.58rem] text-dim">
                    {f.sources[0] ? `L${f.sources[0].line + 1}` : f.method === "missing" ? "—" : "calc"}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <div className="grid grid-cols-3 border-y border-line">
            {[
              ["NOI", formatMetric(m.netOperatingIncome.value, "currency")],
              ["Cap rate", formatMetric(m.capRate.value, "percent")],
              ["DSCR", formatMetric(m.dscr.value, "ratio")],
            ].map(([k, v], i) => (
              <div key={k} className={`px-4 py-3 ${i ? "border-l border-line" : ""}`}>
                <p className="label text-[0.58rem] text-dim">{k}</p>
                <p className="mt-1 font-display text-lg font-semibold text-fg [font-stretch:110%]">{v}</p>
              </div>
            ))}
          </div>
          <div className="px-4 py-3">
            <p className="label mb-2 text-[0.58rem] text-dim">Income to NOI · annual</p>
            <div className="space-y-1.5">
              {waterfall.map((w) => (
                <div key={w.k} className="flex items-center gap-2">
                  <span className="w-12 font-mono text-[0.58rem] text-dim">{w.k}</span>
                  <span className="h-1.5 flex-1 bg-white/[0.04]">
                    <span
                      className={`block h-full ${w.v < 0 ? "bg-bad/60" : w.k === "NOI" ? "bg-cyan" : "bg-silver/50"}`}
                      style={{ width: `${(Math.abs(w.v) / max) * 100}%` }}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2 border-t border-line px-4 py-3">
            <span className="label flex-1 bg-fg py-2 text-center text-ink">Approve</span>
            <span className="label flex-1 border border-line-strong py-2 text-center text-fg">Request changes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
