import { calculate, DEFAULT_ASSUMPTIONS, formatMetric } from "@/lib/finance";
import { extract } from "@/lib/ops/extract";
import { emailToText, sampleEmails } from "@/lib/ops/samples";

/**
 * Static illustration of the VYRON Ops pipeline for the homepage.
 * Values are the demo's sample listing; labelled as sample data.
 */
export function OpsPreview() {
  // Same deterministic pipeline as the live demo, run at build time on the sample listing.
  const l = extract(emailToText(sampleEmails[0])).listing!;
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
  const fields = [
    ["Property", l.propertyName.value ?? "—"],
    ["Asking price", formatMetric(l.askingPrice.value, "currency")],
    ["Units", String(l.units.value ?? "—")],
    ["Monthly rent (total)", formatMetric(l.monthlyRent.value, "currency")],
    ["Operating expenses", formatMetric(l.operatingExpenses.value, "currency")],
  ];
  return (
    <div className="relative" aria-label="Illustration of the VYRON Ops pipeline using sample data" role="img">
      <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-blue/15 blur-[100px]" />
      <div className="glass overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b hairline px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
            <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          </div>
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dim">VYRON Ops · sample data</span>
        </div>
        <div className="grid gap-px bg-line sm:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-ink-2 p-5">
            <p className="eyebrow mb-4">Incoming</p>
            <div className="space-y-2.5">
              {[
                ["Listing: 12-unit multifamily", "Broker", true],
                ["Invoice #4471 — maintenance", "Vendor", false],
                ["Re: viewing on Thursday", "Client", false],
              ].map(([s, from, active]) => (
                <div
                  key={s as string}
                  className={`rounded-lg border px-3 py-2.5 text-sm ${
                    active ? "border-blue/50 bg-blue/10 text-fg" : "border-line text-muted"
                  }`}
                >
                  <p className="truncate">{s}</p>
                  <p className="mt-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-dim">{from}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-wider text-cyan">
              <span className="h-1.5 w-1.5 animate-[pulse-dot_1.6s_ease-in-out_infinite] rounded-full bg-cyan" />
              Extracting listing fields
            </div>
          </div>
          <div className="bg-ink-2 p-5">
            <p className="eyebrow mb-4">Structured record</p>
            <dl className="divide-y divide-line text-sm">
              {fields.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right text-fg">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["NOI", formatMetric(r.metrics.netOperatingIncome.value, "currency")],
                ["Cap rate", formatMetric(r.metrics.capRate.value, "percent")],
                ["Status", "Review"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border hairline p-2.5">
                  <p className="font-mono text-[0.62rem] uppercase tracking-wider text-dim">{k}</p>
                  <p className={`mt-1 text-sm font-medium ${k === "Status" ? "text-warn" : "text-fg"}`}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
