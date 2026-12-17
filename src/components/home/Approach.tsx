const steps = [
  { name: "Discover", body: "Understand the workflow, the data, the people involved and what success looks like. Decide honestly whether AI is the right tool." },
  { name: "Design", body: "Define inputs, outputs, validation rules, review points and the architecture, with real examples as the test set." },
  { name: "Engineer", body: "Build in small, testable increments: models for understanding, deterministic code for anything that must be exact." },
  { name: "Deploy", body: "Roll out with human review switched on, monitoring in place and a clear owner for every workflow." },
  { name: "Improve", body: "Measure corrections and outcomes, refine prompts and rules, and expand only when the system has earned trust." },
];

export function Approach() {
  return (
    <ol className="relative mt-16 grid gap-0 md:mt-24 lg:grid-cols-5">
      <span aria-hidden className="absolute left-[11px] top-3 h-[calc(100%-1.5rem)] w-px bg-gradient-to-b from-blue via-cyan/60 to-transparent lg:left-0 lg:top-[11px] lg:h-px lg:w-full lg:bg-gradient-to-r" />
      {steps.map((s, i) => (
        <li key={s.name} className="relative pb-12 pl-12 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-14">
          <span aria-hidden className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-cyan/60 bg-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          </span>
          <p className="font-mono text-xs text-dim">0{i + 1}</p>
          <h3 className="mt-2 text-2xl font-medium tracking-tight text-fg">{s.name}</h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
