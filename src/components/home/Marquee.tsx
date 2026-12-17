const items = [
  "Document intelligence",
  "Autonomous agents",
  "Workflow automation",
  "Source-referenced output",
  "Deterministic calculation",
  "Human approval",
  "Model-agnostic",
];

/** Full-bleed kinetic band between story sections. Decorative; content is repeated in the page. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center">
          <span className="display whitespace-nowrap px-8 text-[clamp(1.8rem,4vw,3.6rem)] text-fg/90">{t}</span>
          <svg viewBox="0 0 32 32" className="h-5 w-5 text-cyan" aria-hidden>
            <path d="M4.5 6.5h5.8L16 19.4l5.7-12.9h5.8L18.6 26h-5.2z" fill="currentColor" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative overflow-hidden border-y hairline bg-ink-2 py-6 md:py-8">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-2 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-2 to-transparent" />
    </div>
  );
}
