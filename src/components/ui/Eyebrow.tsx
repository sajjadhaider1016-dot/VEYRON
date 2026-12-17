import { cn } from "@/lib/utils";

/**
 * Technical label above a heading: an index and a short name in mono,
 * separated by a hairline. Sentence case; never shouted in capitals.
 */
export function Eyebrow({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("t-label flex items-center gap-3 text-fg-muted [.on-light_&]:text-graphite-muted", className)}>
      {index ? <span className="text-signal-400 [.on-light_&]:text-signal-600">{index}</span> : null}
      {index ? <span aria-hidden="true" className="h-px w-6 bg-current opacity-40" /> : null}
      <span>{children}</span>
    </p>
  );
}
