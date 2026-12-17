"use client";

import Link from "next/link";
import { useState } from "react";
import { SectionHeader } from "@/components/ui/Section";

type Node = { key: string; name: string; short: string; body: string; href: string; cta: string; x: number; y: number };

/** Five capabilities arranged around the VYRON core (SVG coordinates, 1000 × 600 stage). */
const nodes: Node[] = [
  {
    key: "custom",
    name: "Custom AI Development",
    short: "Products and features",
    body: "Bespoke AI products and features, built with evaluation, usage limits and code you own. The foundation the other capabilities run on.",
    href: "/solutions/custom-ai-development",
    cta: "Explore custom AI development",
    x: 500,
    y: 78,
  },
  {
    key: "agents",
    name: "AI Agents",
    short: "Plan, act, hand off",
    body: "Software that plans a sequence of steps, uses your tools and hands off to a person before anything important happens.",
    href: "/solutions/ai-agents",
    cta: "Explore AI agents",
    x: 858,
    y: 228,
  },
  {
    key: "automation",
    name: "Business Automation",
    short: "Intake to output",
    body: "Emails, forms and files classified, extracted, checked and routed into the systems you already use, with review where it matters.",
    href: "/solutions/ai-automation",
    cta: "Explore business automation",
    x: 724,
    y: 508,
  },
  {
    key: "documents",
    name: "Document Intelligence",
    short: "Extract with sources",
    body: "Fields pulled from PDFs, contracts and attachments, each one linked to the exact line it came from so anyone can check it.",
    href: "/solutions/document-intelligence",
    cta: "Explore document intelligence",
    x: 276,
    y: 508,
  },
  {
    key: "products",
    name: "AI Software Products",
    short: "VYRON Ops and more",
    body: "Our own software: VYRON Ops with a working demo, and InsightDocs and PDFora, which are in development.",
    href: "/products",
    cta: "See our products",
    x: 142,
    y: 228,
  },
];

const C = { x: 500, y: 300 };

function Glyph({ k, active }: { k: string; active: boolean }) {
  const s = active ? "#93C5FD" : "#94A3B8";
  switch (k) {
    case "custom":
      return <path d="M-10 -6 L-16 0 L-10 6 M10 -6 L16 0 L10 6 M4 -10 L-4 10" fill="none" stroke={s} strokeWidth="1.6" />;
    case "agents":
      return (
        <g fill="none" stroke={s} strokeWidth="1.6">
          <circle cx="-9" cy="6" r="3.5" />
          <circle cx="9" cy="6" r="3.5" />
          <circle cx="0" cy="-9" r="3.5" />
          <path d="M-7 3 L-2 -6 M7 3 L2 -6 M-5 6 H5" />
        </g>
      );
    case "automation":
      return <path d="M-14 -6 H6 L1 -11 M14 6 H-6 L-1 11" fill="none" stroke={s} strokeWidth="1.6" />;
    case "documents":
      return (
        <g fill="none" stroke={s} strokeWidth="1.6">
          <path d="M-9 -13 H4 L10 -7 V13 H-9 Z" />
          <path d="M-4 -2 H5 M-4 3 H5 M-4 8 H1" />
        </g>
      );
    default:
      return (
        <g fill="none" stroke={s} strokeWidth="1.6">
          <rect x="-12" y="-12" width="10" height="10" />
          <rect x="2" y="-12" width="10" height="10" />
          <rect x="-12" y="2" width="10" height="10" />
          <rect x="2" y="2" width="10" height="10" />
        </g>
      );
  }
}

/**
 * Section 03: the intelligence ecosystem. Five capabilities connected to one
 * core and to each other, drawn on a plane tilted in perspective. Hovering or
 * focusing a capability lights its connections and shows its detail.
 */
export function Ecosystem() {
  const [active, setActive] = useState(0);
  const a = nodes[active];
  return (
    <section aria-labelledby="eco-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionHeader
          index="03"
          label="The intelligence ecosystem"
          title={<span id="eco-title">One system, five connected capabilities.</span>}
          intro="We build integrated systems, not isolated tools. Agents read documents, automations call agents, and everything reports into software you can inspect."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Stage */}
          <div className="relative lg:col-span-8 [perspective:1600px]">
            <div className="origin-center transition-transform duration-1000 ease-out-expo md:[transform:rotateX(22deg)]">
              <svg viewBox="0 0 1000 600" className="h-auto w-full" role="img" aria-label="Diagram: five capabilities connected to the VYRON core">
                <defs>
                  <radialGradient id="eco-core" cx="50%" cy="50%" r="50%">
                    <stop offset="0" stopColor="#2563EB" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#2563EB" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Plane grid */}
                <g stroke="rgba(148,163,184,0.08)">
                  {Array.from({ length: 11 }, (_, i) => (
                    <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="600" />
                  ))}
                  {Array.from({ length: 7 }, (_, i) => (
                    <line key={`h${i}`} x1="0" y1={i * 100} x2="1000" y2={i * 100} />
                  ))}
                </g>
                {/* Perimeter: every capability connects to its neighbours */}
                <polygon points={nodes.map((n) => `${n.x},${n.y}`).join(" ")} fill="none" stroke="rgba(148,163,184,0.18)" strokeDasharray="3 6" />
                {/* Spokes */}
                {nodes.map((n, i) => (
                  <g key={n.key}>
                    <line x1={C.x} y1={C.y} x2={n.x} y2={n.y} stroke={i === active ? "#60A5FA" : "rgba(148,163,184,0.25)"} strokeWidth={i === active ? 1.6 : 1} className="transition-[stroke] duration-500" />
                    <line
                      x1={C.x}
                      y1={C.y}
                      x2={n.x}
                      y2={n.y}
                      stroke="#93C5FD"
                      strokeWidth="2"
                      strokeDasharray="10 340"
                      className="animate-[eco-flow_3.2s_linear_infinite] motion-reduce:hidden"
                      style={{ animationDelay: `${i * -0.64}s`, opacity: i === active ? 1 : 0.35 }}
                    />
                  </g>
                ))}
                {/* Core */}
                <circle cx={C.x} cy={C.y} r="120" fill="url(#eco-core)" />
                <polygon points="500,252 542,276 542,324 500,348 458,324 458,276" fill="#0D1220" stroke="#60A5FA" strokeWidth="1.5" />
                <text x={C.x} y={C.y + 5} textAnchor="middle" className="fill-[#F8FAFC] font-mono text-[13px] tracking-[0.2em]">
                  VYRON
                </text>
              </svg>

              {/* Nodes as real, focusable links positioned over the SVG */}
              <ul className="absolute inset-0">
                {nodes.map((n, i) => (
                  <li key={n.key} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${n.x / 10}%`, top: `${n.y / 6}%` }}>
                    <Link
                      href={n.href}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-describedby="eco-detail"
                      className={`group flex flex-col items-center gap-2 rounded-sm text-center outline-offset-4 transition-transform duration-500 ease-out-expo hover:-translate-y-1 ${i === active ? "-translate-y-1" : ""}`}
                    >
                      <span
                        className={`grid h-14 w-14 place-items-center border bg-ink-2 transition-colors duration-500 md:h-16 md:w-16 ${i === active ? "border-cyan" : "border-line-strong"}`}
                      >
                        <svg viewBox="-20 -20 40 40" className="h-7 w-7" aria-hidden>
                          <Glyph k={n.key} active={i === active} />
                        </svg>
                      </span>
                      <span className={`hidden whitespace-nowrap text-[0.82rem] transition-colors sm:block ${i === active ? "text-fg" : "text-muted"}`}>{n.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detail */}
          <div id="eco-detail" aria-live="polite" className="border-t border-line-strong pt-6 lg:col-span-4">
            <p className="label text-cyan">
              0{active + 1} / 05 · {a.short}
            </p>
            <h3 className="display mt-4 text-[clamp(1.8rem,3vw,2.6rem)] text-fg">{a.name}</h3>
            <p className="mt-4 leading-relaxed text-muted">{a.body}</p>
            <Link href={a.href} className="group mt-8 inline-flex items-center gap-2 text-[0.95rem] text-fg">
              {a.cta}
              <span aria-hidden className="text-cyan transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <ol className="mt-10 grid grid-cols-5 gap-1" aria-label="Capabilities">
              {nodes.map((n, i) => (
                <li key={n.key}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show ${n.name}`}
                    aria-pressed={i === active}
                    className={`block h-1 w-full transition-colors duration-500 ${i === active ? "bg-cyan" : "bg-line-strong hover:bg-muted"}`}
                  />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
