"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  complexityLevels,
  dataVolumes,
  dayRate,
  estimate,
  estimatorServices,
  formatMoney,
  type EstimateInput,
} from "@/content/pricing";

const chip =
  "inline-block border border-line-strong px-4 py-2 text-sm text-muted transition-colors peer-checked:border-cyan peer-checked:bg-cyan/10 peer-checked:text-fg peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan hover:text-fg";

/** Interactive project estimator. Effort ranges are planning estimates, not quotes. */
export function Estimator() {
  const [input, setInput] = useState<EstimateInput>({
    service: estimatorServices[0].key,
    complexity: "standard",
    integrations: 1,
    volume: "low",
    support: true,
  });
  const result = useMemo(() => estimate(input), [input]);
  const svc = estimatorServices.find((s) => s.key === input.service)!;
  const set = <K extends keyof EstimateInput>(k: K, v: EstimateInput[K]) => setInput((p) => ({ ...p, [k]: v }));
  const contactHref = `/contact?service=${encodeURIComponent(svc.contactService)}&estimate=${encodeURIComponent(result.summary)}`;

  return (
    <div className="grid border hairline lg:grid-cols-12">
      <form className="space-y-9 p-6 md:p-10 lg:col-span-7 lg:border-r lg:hairline" onSubmit={(e) => e.preventDefault()} aria-label="Project estimator">
        <fieldset>
          <legend className="label text-silver">1 · What do you need?</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {estimatorServices.map((s) => (
              <label key={s.key} className="cursor-pointer">
                <input type="radio" name="svc" className="peer sr-only" checked={input.service === s.key} onChange={() => set("service", s.key)} />
                <span className={chip}>{s.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="label text-silver">2 · Complexity</legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {complexityLevels.map((c) => (
              <label key={c.key} className="cursor-pointer">
                <input type="radio" name="cx" className="peer sr-only" checked={input.complexity === c.key} onChange={() => set("complexity", c.key)} />
                <span className={`${chip} block h-full`}>
                  <span className="block text-fg">{c.label}</span>
                  <span className="mt-1 block text-xs leading-snug text-dim">{c.detail}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="est-int" className="label text-silver">
            3 · Systems to integrate: <span className="text-cyan">{input.integrations}</span>
          </label>
          <input
            id="est-int"
            type="range"
            min={0}
            max={10}
            value={input.integrations}
            onChange={(e) => set("integrations", Number(e.target.value))}
            className="mt-4 block w-full accent-[#53D7F2]"
          />
          <p className="mt-2 text-xs text-dim">CRM, database, spreadsheet, email provider, internal API and so on.</p>
        </div>
        <fieldset>
          <legend className="label text-silver">4 · Data volume</legend>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {dataVolumes.map((v) => (
              <label key={v.key} className="cursor-pointer">
                <input type="radio" name="vol" className="peer sr-only" checked={input.volume === v.key} onChange={() => set("volume", v.key)} />
                <span className={`${chip} block h-full`}>
                  <span className="block text-fg">{v.label}</span>
                  <span className="mt-1 block text-xs leading-snug text-dim">{v.detail}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="flex items-start gap-3 text-[0.95rem] text-fg/90">
          <input type="checkbox" checked={input.support} onChange={(e) => set("support", e.target.checked)} className="mt-1 h-4 w-4 accent-[#53D7F2]" />
          <span>
            Ongoing support after launch
            <span className="block text-sm text-muted">Monitoring, fixes and model updates under a monthly plan.</span>
          </span>
        </label>
      </form>

      <div className="relative isolate overflow-hidden bg-ink-2 p-6 md:p-10 lg:col-span-5" aria-live="polite">
        <div aria-hidden className="absolute -right-24 -top-24 -z-10 h-80 w-80 bg-[radial-gradient(circle,rgba(57,123,255,0.22),transparent_65%)]" />
        <p className="label text-dim">Indicative estimate</p>
        <dl className="mt-8 space-y-8">
          <div>
            <dt className="label text-silver">Effort</dt>
            <dd className="mega mt-2 text-[clamp(2.6rem,5vw,4rem)] text-fg">
              {result.days[0]}–{result.days[1]}
              <span className="ml-3 font-mono text-sm font-normal tracking-normal text-dim">working days</span>
            </dd>
          </div>
          <div>
            <dt className="label text-silver">Timeline</dt>
            <dd className="display mt-2 text-3xl text-fg">
              {result.weeks[0]}–{result.weeks[1]} weeks
            </dd>
          </div>
          <div>
            <dt className="label text-silver">Implementation price</dt>
            <dd className="mt-2 text-lg text-fg">
              {result.cost ? `${formatMoney(result.cost[0])} – ${formatMoney(result.cost[1])}` : "Quoted after a discovery call"}
            </dd>
          </div>
          <div>
            <dt className="label text-silver">Priced separately</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">
              Hosting, AI API usage{result.support ? " and the monthly support plan" : ""}.
            </dd>
          </div>
        </dl>
        <p className="mt-8 border-t hairline pt-5 text-xs leading-relaxed text-dim">
          A planning estimate from typical effort for this kind of work, not a quote. The real scope, timeline and price are confirmed in
          writing after discovery{dayRate ? "" : ". No day rate is published yet"}.
        </p>
        <Link
          href={contactHref}
          className="mt-8 inline-flex h-13 w-full items-center justify-center gap-3 bg-fg px-7 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-white"
        >
          Send this estimate <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
