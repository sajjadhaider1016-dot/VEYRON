/** Architecture diagram: business inputs → VYRON system layers → reviewed outputs. */
export function SystemDiagram() {
  const inputs = ["Email", "PDFs", "Forms", "Spreadsheets"];
  const layers = [
    { k: "Intelligence", v: "read · classify · extract" },
    { k: "Agents", v: "plan · use tools · draft" },
    { k: "Automation", v: "route · validate · update" },
  ];
  const outputs = ["CRM", "Reports", "Accounts", "Tasks"];
  return (
    <figure className="ticks relative min-w-0 border hairline bg-ink-2/70 p-4 sm:p-6 md:p-8" aria-label="Diagram: business inputs flow through VYRON intelligence, agents and automation layers, then through human review into business systems">
      <figcaption className="label mb-6 flex justify-between text-dim">
        <span>System architecture</span>
        <span className="text-cyan">● live</span>
      </figcaption>
      <div className="grid grid-cols-[1fr_1.5fr_1fr] items-stretch gap-2 text-[0.6rem] sm:gap-3 sm:text-[0.7rem]">
        <ul className="flex flex-col justify-between gap-2">
          {inputs.map((i) => (
            <li key={i} className="border hairline px-2.5 py-2 font-mono uppercase tracking-wider text-muted">{i}</li>
          ))}
        </ul>
        <div className="relative flex flex-col gap-2 border border-blue/50 bg-blue/[0.06] p-2.5">
          <span className="label absolute -top-2.5 left-2.5 bg-ink-2 px-1.5 text-[0.55rem] text-blue-soft">VYRON system</span>
          {layers.map((l) => (
            <div key={l.k} className="flex-1 border hairline bg-ink/70 px-2.5 py-2">
              <p className="font-display text-sm font-semibold text-fg [font-stretch:110%]">{l.k}</p>
              <p className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-wider text-dim">{l.v}</p>
            </div>
          ))}
          <div className="bg-fg px-2.5 py-1.5 text-center font-mono text-[0.58rem] uppercase tracking-[0.16em] text-ink">Human review</div>
        </div>
        <ul className="flex flex-col justify-between gap-2">
          {outputs.map((o) => (
            <li key={o} className="border border-cyan/30 px-2.5 py-2 font-mono uppercase tracking-wider text-cyan/90">{o}</li>
          ))}
        </ul>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-8 top-1/2 h-px overflow-hidden">
        <span className="block h-px w-16 animate-[signal_4.5s_linear_infinite] bg-gradient-to-r from-transparent via-cyan to-transparent" />
      </div>
    </figure>
  );
}
