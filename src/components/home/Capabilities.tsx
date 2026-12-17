"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { BlueprintVisual, OrbitVisual, PipelineVisual, ScanVisual } from "./CapabilityVisuals";
import { photos, type Photo } from "@/content/media";

type Cap = { slug: string; name: string; line: string; body: string; proof: string[]; visual: ReactNode; photo: Photo };

const caps: Cap[] = [
  {
    slug: "ai-agents",
    name: "AI Agents",
    line: "Plan, use tools, hand off.",
    body: "Agents that plan multi-step work and use real tools such as your inbox, CRM, calendar and documents. Only the actions you permit, with a person approving anything that matters.",
    proof: ["Scoped tool permissions", "Approval gates", "Full action log"],
    visual: <OrbitVisual />,
    photo: photos.serverRack,
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    line: "Inbox to report, end to end.",
    body: "Workflow automation that connects inboxes, documents and business systems, removing manual re-entry while keeping review where it belongs.",
    proof: ["Classification and routing", "System integrations", "Exception queues"],
    visual: <PipelineVisual />,
    photo: photos.dashboardScreens,
  },
  {
    slug: "document-intelligence",
    name: "Document Intelligence",
    line: "Every value keeps its source.",
    body: "Reads emails, PDFs and attachments, pulls out the details that matter and keeps every value linked to the line it came from.",
    proof: ["Field extraction", "Source references", "Validation in code"],
    visual: <ScanVisual />,
    photo: photos.cardCatalog,
  },
  {
    slug: "custom-ai-development",
    name: "Custom AI Development",
    line: "Your product, production-grade.",
    body: "Bespoke AI products, internal tools and AI features inside your existing software, engineered with evaluation, usage limits and code you own.",
    proof: ["Model-agnostic gateway", "Evaluation harness", "Code handover"],
    visual: <BlueprintVisual />,
    photo: photos.codeDarkLaptop,
  },
];

/**
 * Section 3: a capability atlas. A sticky index on the left tracks which
 * composition is in view on the right. Each composition is its own diagram.
 */
export function Capabilities() {
  const [active, setActive] = useState(0);
  const panels = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    panels.current.forEach((p) => p && io.observe(p));
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="cap-title" className="relative isolate">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent,rgba(13,19,32,0.7)_20%,rgba(13,19,32,0.7)_80%,transparent)]" />
      <div className="container-x grid gap-14 py-28 md:py-40 lg:grid-cols-12">
        {/* Sticky index */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="flex items-center gap-3 text-[0.8rem] text-dim">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_#6fb8ff]" aria-hidden />
              Capabilities
            </p>
            <h2 id="cap-title" className="mt-6 font-display text-[clamp(2.3rem,4.6vw,4.4rem)] font-light leading-[1] tracking-[-0.045em] text-fg">
              Four ways we put <span className="font-serif italic font-normal text-blue-soft">AI to work.</span>
            </h2>
            <ol className="mt-12 hidden lg:block">
              {caps.map((c, i) => (
                <li key={c.slug}>
                  <a
                    href={`#cap-${c.slug}`}
                    className={`group flex items-center gap-5 py-3 transition-colors duration-500 ${active === i ? "text-fg" : "text-dim hover:text-silver"}`}
                  >
                    <span
                      aria-hidden
                      className={`h-px transition-all duration-700 ease-out-expo ${active === i ? "w-14 bg-cyan shadow-[0_0_10px_#6fb8ff]" : "w-6 bg-line-strong"}`}
                    />
                    <span className="font-mono text-xs">0{i + 1}</span>
                    <span className="font-display text-2xl font-light tracking-[-0.03em]">{c.name}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Compositions */}
        <div className="space-y-24 md:space-y-32 lg:col-span-7">
          {caps.map((c, i) => (
            <article
              key={c.slug}
              id={`cap-${c.slug}`}
              data-index={i}
              ref={(el) => void (panels.current[i] = el)}
              className="group scroll-mt-28"
              aria-labelledby={`cap-${c.slug}-title`}
            >
              <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-inset ring-line">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={c.photo.src}
                    alt={c.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
                  <div aria-hidden className="absolute inset-0 bg-[rgba(20,40,90,0.25)] mix-blend-multiply" />
                </div>
                {/* How it works, as a diagram over the photograph */}
                <div className="relative -mt-24 px-4 pb-4 md:-mt-40 md:px-8 md:pb-8">
                  <div className="rounded-2xl border border-white/10 bg-ink/80 p-4 backdrop-blur-md md:p-6">{c.visual}</div>
                </div>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
                <div>
                  <p className="font-mono text-xs text-blue-soft">0{i + 1} / {c.line}</p>
                  <h3 id={`cap-${c.slug}-title`} className="mt-3 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-light tracking-[-0.035em] text-fg">
                    {c.name}
                  </h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted">{c.body}</p>
                </div>
                <ul className="flex flex-wrap gap-2 md:max-w-[14rem] md:flex-col">
                  {c.proof.map((p) => (
                    <li key={p} className="rounded-full border border-line px-3 py-1 text-[0.78rem] text-silver">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-[0.9rem]">
                <Link href={`/solutions/${c.slug}`} className="group inline-flex items-center gap-2 text-fg">
                  Explore {c.name}
                  <span aria-hidden className="text-cyan transition-transform duration-500 group-hover:translate-x-1">→</span>
                </Link>
                <Link href={`/contact?service=${encodeURIComponent(c.name)}`} className="group inline-flex items-center gap-2 text-muted hover:text-fg">
                  Discuss a project
                  <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
