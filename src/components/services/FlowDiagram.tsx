import { cn } from "@/lib/utils";

/** A use-case flow drawn as connected steps. Horizontal on wide screens, vertical on narrow ones. */
export function FlowDiagram({ steps, className }: { steps: string[]; className?: string }) {
  return (
    <ol className={cn("flex flex-col gap-0 sm:flex-row sm:flex-wrap sm:items-stretch", className)}>
      {steps.map((s, i) => (
        <li key={s} className="flex items-center sm:flex-row">
          <span className="flex min-h-11 items-center gap-2.5 rounded-lg border border-white/10 bg-ink-800 px-3.5 py-2 text-[0.85rem] text-fg">
            <span className="t-label text-signal-400">{String(i + 1).padStart(2, "0")}</span>
            {s}
          </span>
          {i < steps.length - 1 ? (
            <span aria-hidden="true" className="mx-0 my-1 ml-6 h-4 w-px bg-signal-400/50 sm:mx-1.5 sm:my-0 sm:ml-1.5 sm:h-px sm:w-4" />
          ) : null}
        </li>
      ))}
    </ol>
  );
}
