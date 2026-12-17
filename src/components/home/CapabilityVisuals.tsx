
/** Custom development: a layered system architecture with an evaluation loop. */
export function BlueprintVisual() {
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
          <text x="0" y={l.y + 26} fill="#7B8598" fontFamily="var(--font-jetbrains)" fontSize="9" letterSpacing="1.4">
            {l.label}
          </text>
          {l.items.map((it, i) => (
            <g key={it}>
              <rect x={110.5 + i * 140} y={l.y + 0.5} width="124" height="44" fill="#070B13" stroke={li === 2 ? "rgba(111,184,255,0.55)" : "rgba(178,196,232,0.22)"} />
              <text x={122 + i * 140} y={l.y + 27} fill={li === 2 ? "#F5F7FB" : "#C3CAD8"} fontFamily="var(--font-jetbrains)" fontSize="11">
                {it}
              </text>
            </g>
          ))}
          {li < layers.length - 1 && (
            <path d={`M 172 ${l.y + 45} V ${l.y + 90} M 312 ${l.y + 45} V ${l.y + 90} M 452 ${l.y + 45} V ${l.y + 90}`} stroke="rgba(178,196,232,0.2)" strokeDasharray="2 4" />
          )}
        </g>
      ))}
      <path d="M 536 242 C 556 242, 556 62, 536 62" fill="none" stroke="#6FB8FF" strokeOpacity="0.6" strokeDasharray="3 5" className="animate-[dash_6s_linear_infinite]" />
      <circle cx="536" cy="62" r="3" fill="#6FB8FF" />
    </svg>
  );
}

/** Intelligence: a document being scanned, with fields lifting out into a structured record. */
export function ScanVisual() {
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
          <stop offset="0" stopColor="#6FB8FF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#6FB8FF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#6FB8FF" stopOpacity="0" />
        </linearGradient>
        <clipPath id="docclip">
          <rect x="20" y="20" width="220" height="300" />
        </clipPath>
      </defs>
      <rect x="20.5" y="20.5" width="220" height="300" fill="#070B13" stroke="rgba(178,196,232,0.28)" />
      <rect x="40" y="40" width="90" height="8" fill="rgba(243,244,246,0.75)" />
      {lines.map((w, i) =>
        w ? (
          <rect key={i} x="40" y={66 + i * 18} width={w * 1.7} height="5" fill={[1, 3, 6, 10].includes(i) ? "rgba(111,184,255,0.7)" : "rgba(161,167,179,0.28)"} />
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
            stroke="#6FB8FF"
            strokeOpacity="0.5"
            strokeDasharray="3 5"
            className="animate-[dash_6s_linear_infinite]"
          />
          <rect x="330.5" y={f.y + 0.5} width="210" height="40" fill="#070B13" stroke="rgba(178,196,232,0.22)" />
          <text x="344" y={f.y + 17} fill="#7B8598" fontFamily="var(--font-jetbrains)" fontSize="9" letterSpacing="1">
            {f.label.toUpperCase()}
          </text>
          <text x="344" y={f.y + 32} fill="#F5F7FB" fontFamily="var(--font-jetbrains)" fontSize="12">
            {f.value}
          </text>
          <circle cx="526" cy={f.y + 20} r="3" fill="#4ADE9B" />
        </g>
      ))}
    </svg>
  );
}

/** Agents: an agent core with the tools it is permitted to use, and a human approval gate. */
export function OrbitVisual() {
  const tools = ["Email", "CRM", "Calendar", "Documents", "Spreadsheet", "Search"];
  return (
    <svg viewBox="0 0 420 420" className="mx-auto h-auto w-full max-w-[30rem]" role="img" aria-label="An agent connected to the tools it may use, with a human approval step">
      {[90, 150, 196].map((r, i) => (
        <circle key={r} cx="210" cy="210" r={r} fill="none" stroke="rgba(178,196,232,0.16)" strokeDasharray={i === 1 ? "2 6" : undefined} />
      ))}
      <circle cx="210" cy="210" r="150" fill="none" stroke="#6FB8FF" strokeOpacity="0.55" strokeDasharray="60 880" className="animate-[spin-slow_9s_linear_infinite] motion-reduce:animate-none" style={{ transformOrigin: "210px 210px" }} />
      <g>
        {tools.map((t, i) => {
          const a = (i / tools.length) * Math.PI * 2 - Math.PI / 2;
          const x = 210 + Math.cos(a) * 150;
          const y = 210 + Math.sin(a) * 150;
          return (
            <g key={t}>
              <line x1="210" y1="210" x2={x} y2={y} stroke="rgba(61,123,255,0.35)" />
              <rect x={x - 38} y={y - 13} width="76" height="26" fill="#050608" stroke="rgba(178,196,232,0.35)" />
              <text x={x} y={y + 4} textAnchor="middle" fill="#C3CAD8" fontFamily="var(--font-jetbrains)" fontSize="9" letterSpacing="1">
                {t.toUpperCase()}
              </text>
            </g>
          );
        })}
      </g>
      <circle cx="210" cy="210" r="46" fill="#070B13" stroke="#3D7BFF" />
      <circle cx="210" cy="210" r="46" fill="none" stroke="#6FB8FF" strokeOpacity="0.6" strokeDasharray="40 250" className="animate-[spin-slow_4s_linear_infinite]" style={{ transformOrigin: "210px 210px" }} />
      <path d="M197 196h6.4l6.6 14.7 6.5-14.7h6.5l-10.1 22.2h-5.9z" fill="#F5F7FB" />
      <circle cx="210" cy="199" r="2.4" fill="#6FB8FF" />
      <g>
        <rect x="150" y="372" width="120" height="30" fill="#F5F7FB" />
        <text x="210" y="391" textAnchor="middle" fill="#050608" fontFamily="var(--font-jetbrains)" fontSize="9" letterSpacing="1.5">
          HUMAN APPROVAL
        </text>
        <line x1="210" y1="256" x2="210" y2="372" stroke="#F5F7FB" strokeDasharray="3 4" />
      </g>
    </svg>
  );
}

/** Automation: a pipeline that a signal travels through, ending in human review. */
export function PipelineVisual() {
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

