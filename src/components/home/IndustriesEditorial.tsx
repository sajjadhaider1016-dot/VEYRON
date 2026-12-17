"use client";

import Link from "next/link";
import { useState } from "react";
import { industries } from "@/content/industries";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { photos, type Photo } from "@/content/media";

const industryPhoto: Record<string, Photo> = {
  "business-operations": photos.cityRiverDusk,
  "professional-services": photos.officeGlassCorridor,
  startups: photos.teamDeskOverhead,
  "digital-agencies": photos.agencyDesk,
  "real-estate": photos.modernHouseDusk,
};

/**
 * Section 6: industry applications. A large stage shows one industry's
 * problem and the system that answers it; a row of switches below picks the
 * industry. Distinct from the services spec sheet: this is a narrative stage.
 */
export function IndustriesEditorial() {
  const [sel, setSel] = useState(0);
  const ind = industries[sel];
  return (
    <section aria-labelledby="industries-title" className="relative isolate overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_80%_40%,rgba(61,123,255,0.12),transparent_70%)]" />
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[0.8rem] text-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#6fb8ff]" aria-hidden />
              Industry applications
            </p>
            <h2 id="industries-title" className="mt-6 font-display text-[clamp(2.3rem,4.8vw,4.6rem)] font-light leading-[1] tracking-[-0.045em] text-fg">
              Where information <span className="font-serif italic font-normal text-blue-soft">piles up,</span> we build.
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-muted lg:col-span-5">
            Practical applications for teams that run on email, documents and recurring reporting. No client names, no
            invented results: just the problem and how the system answers it.
          </p>
        </div>

        {/* Switches */}
        <div role="tablist" aria-label="Industries" className="mt-14 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          {industries.map((x, i) => (
            <button
              key={x.key}
              role="tab"
              aria-selected={sel === i}
              aria-controls="ind-panel"
              onClick={() => setSel(i)}
              className={`flex shrink-0 items-center gap-2.5 rounded-full border px-4 py-2.5 text-[0.88rem] transition-colors duration-300 ${
                sel === i ? "border-cyan/60 bg-volt/15 text-fg shadow-[0_0_24px_-6px_rgba(111,184,255,0.6)]" : "border-line text-muted hover:text-fg"
              }`}
            >
              <Icon name={x.icon} className="h-4 w-4" />
              {x.name}
            </button>
          ))}
        </div>

        {/* Stage */}
        <div id="ind-panel" role="tabpanel" className="chamfer relative mt-6 overflow-hidden bg-ink-2 ring-1 ring-inset ring-line">
          <div aria-hidden className="absolute inset-0 [background:repeating-linear-gradient(90deg,rgba(148,170,214,0.05)_0_1px,transparent_1px_64px)]" />
          <div className="relative grid lg:grid-cols-12">
            <div className="relative isolate min-h-[22rem] overflow-hidden border-b border-line p-7 md:p-12 lg:col-span-5 lg:border-b-0 lg:border-r">
              <Image
                key={ind.key}
                src={industryPhoto[ind.key].src}
                alt={industryPhoto[ind.key].alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="-z-10 animate-[fade-zoom_1.1s_var(--ease-out-expo)_both] motion-reduce:animate-none object-cover"
              />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/30" />
              <p className="font-mono text-xs text-silver">IND/0{sel + 1}</p>
              <h3 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-extralight leading-[0.95] tracking-[-0.05em] text-fg">
                {ind.name}
              </h3>
              <p className="mt-6 leading-relaxed text-silver">{ind.summary}</p>
              {ind.href && (
                <Link href={ind.href} className="group mt-10 inline-flex items-center gap-2 text-[0.9rem] text-fg">
                  Explore {ind.name.toLowerCase()}
                  <span aria-hidden className="text-cyan transition-transform duration-500 group-hover:translate-x-1">→</span>
                </Link>
              )}
            </div>
            <div className="p-7 md:p-12 lg:col-span-7">
              <div className="grid gap-6 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
                <div className="rounded-2xl border border-bad/25 bg-bad/[0.04] p-5">
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-bad/80">The problem</p>
                  <p className="mt-3 leading-relaxed text-silver">{ind.problem}</p>
                </div>
                <div aria-hidden className="hidden items-center md:flex">
                  <span className="beam h-px w-10" />
                </div>
                <div className="rounded-2xl border border-cyan/30 bg-volt/[0.06] p-5">
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-blue-soft">The system</p>
                  <p className="mt-3 leading-relaxed text-fg/90">{ind.solution}</p>
                </div>
              </div>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {ind.applications.map((a, i) => (
                  <li key={a} className="flex gap-3 text-[0.92rem] leading-relaxed text-muted">
                    <span className="mt-0.5 font-mono text-[0.7rem] text-cyan">{String(i + 1).padStart(2, "0")}</span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
