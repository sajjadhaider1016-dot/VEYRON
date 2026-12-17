import Link from "next/link";
import { services } from "@/content/services";

/** "What we build" — three editorial rows, each linking to its service page. */
export function Capabilities() {
  return (
    <ul className="mt-16 border-t hairline md:mt-24">
      {services.map((s, i) => (
        <li key={s.slug} className="border-b hairline">
          <Link
            href={`/solutions/${s.slug}`}
            className="group relative grid grid-cols-[auto_1fr_auto] items-start gap-x-5 gap-y-4 py-10 md:grid-cols-12 md:items-center md:gap-8 md:py-14"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-blue/[0.08] via-blue/[0.03] to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
            />
            <span className="font-mono text-sm text-dim md:col-span-1">0{i + 1}</span>
            <span className="md:col-span-5">
              <span className="block text-[clamp(1.75rem,3.6vw,3rem)] font-medium leading-none tracking-tight text-fg transition-colors group-hover:text-white">
                {s.capability}
              </span>
              <span className="eyebrow mt-3 block">{s.name}</span>
            </span>
            <span className="col-span-3 col-start-2 max-w-md leading-relaxed text-muted md:col-span-5 md:col-start-auto">
              {s.summary}
            </span>
            <span className="col-start-3 row-start-1 flex h-12 w-12 items-center justify-center justify-self-end rounded-full border border-line-strong text-fg transition-all duration-500 ease-out-expo group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink md:col-span-1 md:col-start-auto md:row-start-auto">
              <svg viewBox="0 0 16 16" className="h-4 w-4 -rotate-45 transition-transform duration-500 group-hover:rotate-0" aria-hidden>
                <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="sr-only">Learn about {s.name}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
