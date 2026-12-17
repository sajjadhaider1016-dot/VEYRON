/** Horizontal (desktop) / vertical (mobile) workflow illustration with a travelling signal. */
export function Workflow({ steps, label }: { steps: { label: string; detail: string }[]; label: string }) {
  return (
    <figure className="relative overflow-hidden rounded-[3px] border border-line bg-ink-2 p-6 md:p-10">
      <figcaption className="label relative mb-8 text-dim">{label}</figcaption>
      <ol className="relative grid gap-6 md:grid-cols-5 md:gap-4">
        <span aria-hidden className="absolute left-[15px] top-4 h-[calc(100%-2rem)] w-px bg-line-strong md:left-4 md:right-4 md:top-[15px] md:h-px md:w-auto" />
        <span aria-hidden className="absolute left-[15px] top-4 hidden h-px w-24 animate-[signal_4s_linear_infinite] bg-gradient-to-r from-transparent via-blue to-transparent md:block" />
        {steps.map((s, i) => (
          <li key={s.label} className="relative flex gap-4 md:flex-col md:gap-5">
            <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center bg-fg font-mono text-[0.7rem] text-ink">
              {i + 1}
            </span>
            <span>
              <span className="block font-display text-xl font-medium tracking-[-0.02em] text-fg">{s.label}</span>
              <span className="mt-1 block text-sm leading-snug text-muted">{s.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
