/** Horizontal (desktop) / vertical (mobile) workflow illustration with animated signal. */
export function Workflow({ steps, label }: { steps: { label: string; detail: string }[]; label: string }) {
  return (
    <figure className="ticks relative overflow-hidden border hairline bg-ink-2/70 p-6 md:p-10">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />
      <figcaption className="label relative mb-8 text-dim">{label}</figcaption>
      <ol className="relative grid gap-6 md:grid-cols-5 md:gap-4">
        <span aria-hidden className="absolute left-[15px] top-4 h-[calc(100%-2rem)] w-px bg-line-strong md:left-4 md:right-4 md:top-[15px] md:h-px md:w-auto" />
        <span aria-hidden className="absolute left-[15px] top-4 hidden h-px w-24 animate-[signal_4s_linear_infinite] bg-gradient-to-r from-transparent via-cyan to-transparent md:block" />
        {steps.map((s, i) => (
          <li key={s.label} className="relative flex gap-4 md:flex-col md:gap-5">
            <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border border-cyan/50 bg-ink-2 font-mono text-[0.7rem] text-cyan">
              {i + 1}
            </span>
            <span>
              <span className="block font-display text-lg font-semibold tracking-tight text-fg [font-stretch:108%]">{s.label}</span>
              <span className="mt-1 block text-sm leading-snug text-muted">{s.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
