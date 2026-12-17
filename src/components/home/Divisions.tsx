"use client";

import Link from "next/link";
import { useState } from "react";
import { additionalOfferings, services } from "@/content/services";

/**
 * Section 5: services and commercial offerings as an engineering spec sheet.
 * A selector on the left switches the spec shown on the right; everything is
 * plain links and buttons so it works with keyboard and without hover.
 */
export function Divisions() {
  const [sel, setSel] = useState(0);
  const s = services[sel];
  const rows = [
    { k: "Built for", v: s.catalog.idealCustomer },
    { k: "Scope", v: s.catalog.scope },
    { k: "Complexity", v: s.catalog.complexity },
    { k: "Timeline", v: s.catalog.timelineEstimate },
    { k: "Support", v: s.catalog.maintenance },
    { k: "Commercials", v: s.catalog.pricingModel },
  ];

  return (
    <section aria-labelledby="services-title" className="relative isolate py-28 md:py-40">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="flex items-center gap-3 text-[0.8rem] text-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#6fb8ff]" aria-hidden />
              Services and engagements
            </p>
            <h2 id="services-title" className="mt-6 max-w-[16ch] font-display text-[clamp(2.3rem,4.8vw,4.6rem)] font-light leading-[1] tracking-[-0.045em] text-fg">
              Engineered engagements, <span className="font-serif italic font-normal text-blue-soft">scoped honestly.</span>
            </h2>
          </div>
          <Link href="/pricing" className="group inline-flex items-center gap-2 text-[0.9rem] text-fg">
            How pricing works
            <span aria-hidden className="text-cyan transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="mt-16 grid overflow-hidden rounded-[2rem] border border-line lg:grid-cols-12">
          {/* Selector */}
          <div role="tablist" aria-label="Services" className="flex flex-col border-b border-line bg-white/[0.02] lg:col-span-5 lg:border-b-0 lg:border-r">
            {services.map((x, i) => (
              <button
                key={x.slug}
                role="tab"
                id={`svc-tab-${x.slug}`}
                aria-selected={sel === i}
                aria-controls="svc-panel"
                onClick={() => setSel(i)}
                className={`group relative flex items-center gap-5 border-b border-line px-6 py-6 text-left transition-colors duration-500 last:border-b-0 md:px-9 md:py-8 ${
                  sel === i ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                }`}
              >
                <span aria-hidden className={`absolute inset-y-0 left-0 w-[2px] transition-opacity duration-500 ${sel === i ? "bg-cyan opacity-100 shadow-[0_0_14px_#6fb8ff]" : "opacity-0"}`} />
                <span className={`font-mono text-xs ${sel === i ? "text-cyan" : "text-dim"}`}>S/0{i + 1}</span>
                <span className="flex-1">
                  <span className={`block font-display text-[clamp(1.3rem,2vw,1.75rem)] font-light tracking-[-0.03em] ${sel === i ? "text-fg" : "text-silver"}`}>
                    {x.name}
                  </span>
                  <span className="mt-1 block text-[0.85rem] text-dim">{x.capability}</span>
                </span>
                <span aria-hidden className={`grid h-8 w-8 place-items-center rounded-full border transition-all duration-500 ${sel === i ? "rotate-0 border-cyan/60 text-cyan" : "-rotate-45 border-line text-dim"}`}>
                  →
                </span>
              </button>
            ))}
          </div>

          {/* Spec */}
          <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${s.slug}`} className="relative p-6 md:p-10 lg:col-span-7">
            <div aria-hidden className="absolute right-0 top-0 h-60 w-60 bg-[radial-gradient(circle_at_top_right,rgba(61,123,255,0.2),transparent_70%)]" />
            <p className="relative max-w-xl text-lg leading-relaxed text-silver">{s.summary}</p>
            <dl className="relative mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {rows.map((r) => (
                <div key={r.k} className="bg-ink-2 p-5">
                  <dt className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-dim">{r.k}</dt>
                  <dd className="mt-2 text-[0.92rem] leading-relaxed text-fg/90">{r.v}</dd>
                </div>
              ))}
            </dl>
            <div className="relative mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[0.9rem]">
              <Link href={`/solutions/${s.slug}`} className="group inline-flex items-center gap-2 text-fg">
                Full {s.name} spec
                <span aria-hidden className="text-cyan transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
              <Link href={`/contact?service=${encodeURIComponent(s.name)}`} className="group inline-flex items-center gap-2 text-muted hover:text-fg">
                Request a discovery call
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Additional offerings as a tag field */}
        <div className="mt-14">
          <p className="text-[0.8rem] text-dim">Also delivered under these engagements</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {additionalOfferings.map((o) => (
              <li key={o.name}>
                <Link
                  href={`/solutions/${o.service}`}
                  title={o.body}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-4 py-2 text-[0.88rem] text-silver transition-colors hover:border-cyan/50 hover:text-fg"
                >
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
