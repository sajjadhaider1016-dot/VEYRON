import { cn } from "@/lib/utils";

/**
 * Typographic cover for projects that have no public screenshots. It is an
 * abstract composition generated from the project's slug, never a fake
 * interface, so it cannot be mistaken for a product screenshot.
 */
function hash(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967295;
  };
}

export function ProjectPlate({
  slug,
  title,
  kind,
  className,
  tone = "dark",
}: {
  slug: string;
  title: string;
  kind: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  const rnd = hash(slug);
  const angle = 18 + Math.round(rnd() * 30);
  // Architectural hatch: two families of parallel lines converging like the V mark.
  const offset = rnd() * 20;
  const lines = Array.from({ length: 14 }, (_, i) => i * 4.2 + offset);
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "relative isolate flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-xl p-6 sm:p-8",
        dark ? "bg-ink-800 text-fg" : "bg-paper-2 text-graphite",
        className,
      )}
      role="img"
      aria-label={`${title}: abstract cover graphic (no public screenshots available)`}
    >
      <svg aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full" viewBox="0 0 100 62.5" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`g-${slug}`} x1="0" x2="1" y1="0" y2="1" gradientTransform={`rotate(${angle})`}>
            <stop offset="0" stopColor="#527bff" stopOpacity={dark ? 0.35 : 0.22} />
            <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="100" height="62.5" fill={`url(#g-${slug})`} />
        <g stroke={dark ? "#a9bbff" : "#3a5ef0"} strokeWidth="0.18" opacity={dark ? 0.35 : 0.4}>
          {lines.map((x, i) => (
            <line key={`a${i}`} x1={x + 20} y1="-2" x2={x + 42} y2="64" />
          ))}
          {lines.map((x, i) => (
            <line key={`b${i}`} x1={x + 58} y1="-6" x2={x + 40} y2="64" opacity="0.6" />
          ))}
        </g>
      </svg>
      <span className={cn("t-label", dark ? "text-fg-muted" : "text-graphite-muted")}>{kind}</span>
      <span className="text-[clamp(1.75rem,4vw,3.25rem)] font-medium leading-none tracking-[-0.04em]">{title}</span>
    </div>
  );
}
