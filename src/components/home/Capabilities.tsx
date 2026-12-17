import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="label group mt-10 inline-flex items-center gap-3 text-fg">
      <span className="border-b border-line-strong pb-1 transition-colors duration-300 group-hover:border-cyan">{label}</span>
      <span aria-hidden className="text-cyan transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
        →
      </span>
    </Link>
  );
}

/** Two calls to action per service: learn more, or start a scoped conversation. */
function Ctas({ slug, name }: { slug: string; name: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8">
      <More href={`/solutions/${slug}`} label={`Explore ${name}`} />
      <More href={`/contact?service=${encodeURIComponent(name)}`} label="Discuss a project" />
    </div>
  );
}

/** Custom development: a layered system architecture with an evaluation loop. */
function BlueprintVisual() {
  const layers = [
    { y: 40, label: "INTERFACE", items: ["Web app", "API", "Admin"] },
    { y: 130, label: "APPLICATION", items: ["Auth", "Workflows", "Usage limits"] },
    { y: 220, label: "AI LAYER", items: ["Retrieval", "Model gateway", "Evaluation"] },
    { y: 310, label: "DATA", items: ["PostgreSQL", "Files", "Your systems"] },
  ];
  return (
    <svg viewBox="0 0 560 380" className="h-auto w-full" role="img" aria-label="A layered architecture: interface, application, AI layer and data, with an evaluation loop">
      {layers.map((l, li) => (
        <g key={l.label}>
          <text x="0" y={l.y + 26} fill="#80868F" fontFamily="var(--font-geist-mono)" fontSize="9" letterSpacing="1.4">
            {l.label}
          </text>
          {l.items.map((it, i) => (
            <g key={it}>
              <rect x={110.5 + i * 140} y={l.y + 0.5} width="124" height="44" fill="#0A0C10" stroke={li === 2 ? "rgba(83,215,242,0.55)" : "rgba(201,206,216,0.22)"} />
              <text x={122 + i * 140} y={l.y + 27} fill={li === 2 ? "#F3F4F6" : "#C9CED8"} fontFamily="var(--font-geist-mono)" fontSize="11">
                {it}
              </text>
            </g>
          ))}
          {li < layers.length - 1 && (
            <path d={`M 172 ${l.y + 45} V ${l.y + 90} M 312 ${l.y + 45} V ${l.y + 90} M 452 ${l.y + 45} V ${l.y + 90}`} stroke="rgba(201,206,216,0.2)" strokeDasharray="2 4" />
          )}
        </g>
      ))}
      <path d="M 536 242 C 556 242, 556 62, 536 62" fill="none" stroke="#53D7F2" strokeOpacity="0.6" strokeDasharray="3 5" className="animate-[dash_6s_linear_infinite]" />
      <circle cx="536" cy="62" r="3" fill="#53D7F2" />
    </svg>
  );
}

/** Intelligence: a document being scanned, with fields lifting out into a structured record. */
function ScanVisual() {
  const lines = [70, 92, 54, 84, 0, 62, 88, 40, 0, 76, 58, 90, 66];
  const fields = [
    { y: 64, label: "asking_price", value: "$2,450,000" },
    { y: 128, label: "units", value: "12" },
    { y: 192, label: "monthly_rent", value: "$22,800" },
    { y: 256, label: "opex_annual", value: "$103,000" },
  ];
  return (
    <svg viewBox="0 0 560 340" className="h-auto w-full" role="img" aria-label="A document is scanned and its key fields are extracted into a structured record">
      <defs>
        <linearGradient id="scanbeam" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#53D7F2" stopOpacity="0" />
          <stop offset="0.5" stopColor="#53D7F2" stopOpacity="0.35" />
          <stop offset="1" stopColor="#53D7F2" stopOpacity="0" />
        </linearGradient>
        <clipPath id="docclip">
          <rect x="20" y="20" width="220" height="300" />
        </clipPath>
      </defs>
      <rect x="20.5" y="20.5" width="220" height="300" fill="#0A0C10" stroke="rgba(201,206,216,0.28)" />
      <rect x="40" y="40" width="90" height="8" fill="rgba(243,244,246,0.75)" />
      {lines.map((w, i) =>
        w ? (
          <rect key={i} x="40" y={66 + i * 18} width={w * 1.7} height="5" fill={[1, 3, 6, 10].includes(i) ? "rgba(83,215,242,0.7)" : "rgba(161,167,179,0.28)"} />
        ) : null,
      )}
      <g clipPath="url(#docclip)">
        <rect x="20" y="-60" width="220" height="80" fill="url(#scanbeam)">
          <animateTransform attributeName="transform" type="translate" from="0 0" to="0 380" dur="3.6s" repeatCount="indefinite" />
        </rect>
      </g>
      {fields.map((f, i) => (
        <g key={f.label}>
          <path
            d={`M ${40 + [92, 84, 88, 76][i] * 1.7} ${[84, 120, 174, 246][i]} C 300 ${[84, 120, 174, 246][i]}, 290 ${f.y + 14}, 330 ${f.y + 14}`}
            fill="none"
            stroke="#53D7F2"
            strokeOpacity="0.5"
            strokeDasharray="3 5"
            className="animate-[dash_6s_linear_infinite]"
          />
          <rect x="330.5" y={f.y + 0.5} width="210" height="40" fill="#0A0C10" stroke="rgba(201,206,216,0.22)" />
          <text x="344" y={f.y + 17} fill="#80868F" fontFamily="var(--font-geist-mono)" fontSize="9" letterSpacing="1">
            {f.label.toUpperCase()}
          </text>
          <text x="344" y={f.y + 32} fill="#F3F4F6" fontFamily="var(--font-geist-mono)" fontSize="12">
            {f.value}
          </text>
          <circle cx="526" cy={f.y + 20} r="3" fill="#4ADE9B" />
        </g>
      ))}
    </svg>
  );
}

/** Agents: an agent core with the tools it is permitted to use, and a human approval gate. */
function OrbitVisual() {
  const tools = ["Email", "CRM", "Calendar", "Documents", "Spreadsheet", "Search"];
  return (
    <svg viewBox="0 0 420 420" className="mx-auto h-auto w-full max-w-[30rem]" role="img" aria-label="An agent connected to the tools it may use, with a human approval step">
      {[90, 150, 196].map((r, i) => (
        <circle key={r} cx="210" cy="210" r={r} fill="none" stroke="rgba(201,206,216,0.16)" strokeDasharray={i === 1 ? "2 6" : undefined} />
      ))}
      <circle cx="210" cy="210" r="150" fill="none" stroke="#53D7F2" strokeOpacity="0.55" strokeDasharray="60 880" className="animate-[spin-slow_9s_linear_infinite] motion-reduce:animate-none" style={{ transformOrigin: "210px 210px" }} />
      <g>
        {tools.map((t, i) => {
          const a = (i / tools.length) * Math.PI * 2 - Math.PI / 2;
          const x = 210 + Math.cos(a) * 150;
          const y = 210 + Math.sin(a) * 150;
          return (
            <g key={t}>
              <line x1="210" y1="210" x2={x} y2={y} stroke="rgba(57,123,255,0.35)" />
              <rect x={x - 38} y={y - 13} width="76" height="26" fill="#050608" stroke="rgba(201,206,216,0.35)" />
              <text x={x} y={y + 4} textAnchor="middle" fill="#C9CED8" fontFamily="var(--font-geist-mono)" fontSize="9" letterSpacing="1">
                {t.toUpperCase()}
              </text>
            </g>
          );
        })}
      </g>
      <circle cx="210" cy="210" r="46" fill="#0A0C10" stroke="#397BFF" />
      <circle cx="210" cy="210" r="46" fill="none" stroke="#53D7F2" strokeOpacity="0.6" strokeDasharray="40 250" className="animate-[spin-slow_4s_linear_infinite]" style={{ transformOrigin: "210px 210px" }} />
      <path d="M197 196h6.4l6.6 14.7 6.5-14.7h6.5l-10.1 22.2h-5.9z" fill="#F3F4F6" />
      <circle cx="210" cy="199" r="2.4" fill="#53D7F2" />
      <g>
        <rect x="150" y="372" width="120" height="30" fill="#F3F4F6" />
        <text x="210" y="391" textAnchor="middle" fill="#050608" fontFamily="var(--font-geist-mono)" fontSize="9" letterSpacing="1.5">
          HUMAN APPROVAL
        </text>
        <line x1="210" y1="256" x2="210" y2="372" stroke="#F3F4F6" strokeDasharray="3 4" />
      </g>
    </svg>
  );
}

/** Automation: a pipeline that a signal travels through, ending in human review. */
function PipelineVisual() {
  const steps = ["Trigger", "Classify", "Extract", "Validate", "Review", "Update"];
  return (
    <div className="relative" role="img" aria-label="Automation pipeline: trigger, classify, extract, validate, human review, update system">
      <div className="absolute left-0 right-0 top-[1.4rem] h-px bg-line-strong" aria-hidden />
      <div className="absolute left-0 top-[calc(1.4rem-1px)] h-[3px] w-24 animate-[signal_5s_cubic-bezier(.6,0,.4,1)_infinite] bg-gradient-to-r from-transparent via-cyan to-transparent motion-reduce:hidden" aria-hidden />
      <ol className="relative grid grid-cols-3 gap-y-10 md:grid-cols-6">
        {steps.map((s, i) => (
          <li key={s} className="pr-4">
            <span className={`flex h-11 w-11 items-center justify-center border font-mono text-xs ${i === 4 ? "border-fg bg-fg text-ink" : "border-line-strong bg-ink text-silver"}`}>
              0{i + 1}
            </span>
            <p className="label mt-4 text-fg">{s}</p>
            <p className="mt-1 text-sm text-dim">
              {["Email, form, file", "What is it?", "Fields + sources", "Rules + checks", "A person approves", "CRM, sheet, ERP"][i]}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Section 3: three capabilities, each with its own composition. */
export function Capabilities() {
  return (
    <section aria-labelledby="cap-title" className="relative border-t hairline">
      <div className="container-x pt-24 md:pt-36">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="label text-dim md:col-span-3">[ 04 ] — What we build</p>
          <h2 id="cap-title" className="display text-[clamp(2.2rem,5vw,4.6rem)] text-fg md:col-span-9">
            Four ways we put <span className="silver">AI to work.</span>
          </h2>
        </div>
      </div>

      {/* 01 Intelligence — text left, scanning document right */}
      <div className="container-x grid items-center gap-14 pb-24 pt-16 md:pb-32 md:pt-20 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="mega text-[clamp(4.5rem,10vw,9rem)] text-transparent [-webkit-text-stroke:1px_rgba(201,206,216,0.35)]">01</p>
          <h3 className="display mt-6 text-[clamp(1.9rem,3.4vw,3rem)] text-fg">Document Intelligence</h3>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Document intelligence reads emails, PDFs and attachments, pulls out the details that matter and keeps every
            value linked to the line it came from.
          </p>
          <Ctas slug="document-intelligence" name="Document Intelligence" />
        </Reveal>
        <Reveal delay={0.1} className="ticks border hairline bg-ink-2/60 p-6 md:p-10 lg:col-span-7">
          <ScanVisual />
        </Reveal>
      </div>

      {/* 02 Agents — full-bleed band, orbit left, text right */}
      <div className="relative overflow-hidden border-y hairline bg-ink-2">
        <div aria-hidden className="absolute -left-40 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(57,123,255,0.16),transparent_65%)]" />
        <div className="container-x relative grid items-center gap-14 py-24 md:py-32 lg:grid-cols-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <OrbitVisual />
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <p className="mega text-[clamp(4.5rem,10vw,9rem)] text-transparent [-webkit-text-stroke:1px_rgba(201,206,216,0.35)]">02</p>
            <h3 className="display mt-6 text-[clamp(1.9rem,3.4vw,3rem)] text-fg">AI Agents</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              AI agents plan multi-step work and use real tools: your inbox, CRM, calendar and documents. Only the
              actions you permit, with a person approving anything that matters.
            </p>
            <Ctas slug="ai-agents" name="AI Agents" />
          </Reveal>
        </div>
      </div>

      {/* 03 Automation — wide headline, full-width pipeline */}
      <div className="container-x py-24 md:py-32">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mega text-[clamp(4.5rem,10vw,9rem)] text-transparent [-webkit-text-stroke:1px_rgba(201,206,216,0.35)]">03</p>
            <h3 className="display mt-6 text-[clamp(1.9rem,3.4vw,3rem)] text-fg">AI Automation</h3>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg leading-relaxed text-muted">
              End-to-end workflow automation that connects inboxes, documents and business systems, removing manual
              re-entry while keeping review where it belongs.
            </p>
            <Ctas slug="ai-automation" name="AI Automation" />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mt-16 border-t hairline pt-12 md:mt-20">
          <PipelineVisual />
        </Reveal>
      </div>

      {/* 04 Custom AI development — architecture blueprint */}
      <div className="relative overflow-hidden border-t hairline bg-ink-2">
        <div className="container-x grid items-center gap-14 py-24 md:py-32 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="mega text-[clamp(4.5rem,10vw,9rem)] text-transparent [-webkit-text-stroke:1px_rgba(201,206,216,0.35)]">04</p>
            <h3 className="display mt-6 text-[clamp(1.9rem,3.4vw,3rem)] text-fg">Custom AI Development</h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              Bespoke AI products, internal tools and AI features inside your existing software, engineered for production with
              evaluation, usage limits and code you own.
            </p>
            <Ctas slug="custom-ai-development" name="Custom AI Development" />
          </Reveal>
          <Reveal delay={0.1} className="ticks border hairline bg-ink/70 p-6 md:p-10 lg:col-span-7">
            <BlueprintVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
