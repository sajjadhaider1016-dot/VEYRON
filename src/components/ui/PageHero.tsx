import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

type Variant = "editorial" | "blueprint" | "launch";

/** Large outline of the VYRON mark, used as an architectural backdrop. */
function MarkOutline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <path d="M4.5 6.5h5.8L16 19.4l5.7-12.9h5.8L18.6 26h-5.2z" fill="none" stroke="currentColor" strokeWidth="0.06" />
      <circle cx="16" cy="8.6" r="2.15" fill="none" stroke="currentColor" strokeWidth="0.06" />
    </svg>
  );
}

/** Crosshair marks for the technical "blueprint" composition. */
function Crosshair({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`h-6 w-6 text-silver/50 ${className}`}>
      <path d="M12 0v24M0 12h24" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/**
 * Shared hero for inner pages. Three compositions so pages don't repeat each other:
 * - editorial: oversized left-aligned headline over an architectural mark outline
 * - blueprint: technical grid with coordinates and a specification aside (services)
 * - launch: centred, monumental product-launch type (products)
 */
export function PageHero({
  crumbs,
  label,
  title,
  intro,
  aside,
  children,
  variant = "editorial",
  index,
  visual,
}: {
  crumbs: Crumb[];
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  variant?: Variant;
  /** Short reference shown in the HUD row, e.g. "S/01". */
  index?: string;
  /** Optional page-specific visual shown beside the headline (editorial) or below it (launch). */
  visual?: ReactNode;
}) {
  const hud = (
    <div className="flex items-center justify-between gap-6 border-b hairline pb-5">
      <Breadcrumbs items={crumbs} />
      <p className="label hidden text-dim md:block">
        {index ? `[ ${index} ] — ` : ""}
        {label}
      </p>
    </div>
  );

  if (variant === "launch") {
    return (
      <section className="relative isolate overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32">
        <div aria-hidden className="absolute left-1/2 top-[45%] -z-10 h-[56rem] w-[80rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_50%_45%_at_50%_50%,rgba(57,123,255,0.22),transparent_70%)]" />
        <div aria-hidden className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
        <div className="container-x">
          {hud}
          <div className="pt-16 text-center md:pt-24">
            <p className="label text-cyan md:hidden">{label}</p>
            <h1 className="mega mx-auto mt-4 text-[clamp(3.4rem,12vw,11.5rem)] text-fg md:mt-0">{title}</h1>
            {intro && <div className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{intro}</div>}
            {children && <div className="mt-10 flex flex-col justify-center gap-3 xs:flex-row">{children}</div>}
          </div>
          {visual && <div className="mt-16 md:mt-24">{visual}</div>}
        </div>
      </section>
    );
  }

  if (variant === "blueprint") {
    return (
      <section className="relative isolate overflow-hidden pb-20 pt-28 md:pb-28 md:pt-32">
        <div aria-hidden className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(57,123,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(57,123,255,0.07)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_95%)]" />
        <div aria-hidden className="grid-bg absolute inset-0 -z-10 [background-size:120px_120px] [mask-image:linear-gradient(to_bottom,black,transparent_95%)]" />
        <div className="container-x">
          {hud}
          <div className="relative mt-14 grid grid-cols-[minmax(0,1fr)] gap-14 md:mt-20 lg:grid-cols-12">
            <Crosshair className="absolute -left-3 -top-3 hidden lg:block" />
            <div className="lg:col-span-8">
              <p className="label text-cyan">{label}</p>
              <h1 className="display mt-6 text-[clamp(2.6rem,7vw,6.6rem)] text-fg">{title}</h1>
              {intro && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{intro}</div>}
              {children && <div className="mt-10 flex flex-col gap-3 xs:flex-row">{children}</div>}
            </div>
            {aside && (
              <div className="lg:col-span-4 lg:self-end">
                <div className="ticks border hairline bg-ink/80 p-6 backdrop-blur-sm md:p-8">{aside}</div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden pb-20 pt-28 md:pb-28 md:pt-32">
      <div aria-hidden className="absolute -right-[12%] top-10 -z-10 h-[44rem] w-[44rem] bg-[radial-gradient(circle,rgba(57,123,255,0.14),transparent_65%)]" />
      {!visual && (
        <MarkOutline className="pointer-events-none absolute -right-[16%] top-16 -z-10 hidden h-[46rem] w-[46rem] text-silver/15 lg:block" />
      )}
      <div className="container-x">
        {hud}
        <div className={`mt-14 grid grid-cols-[minmax(0,1fr)] gap-14 md:mt-24 ${aside || visual ? "lg:grid-cols-12 lg:items-end" : ""}`}>
          <div className={aside || visual ? "lg:col-span-7" : "max-w-[70rem]"}>
            <p className="label text-cyan">{label}</p>
            <h1 className={`display mt-6 text-fg ${aside || visual ? "text-[clamp(2.5rem,5.4vw,5.4rem)]" : "text-[clamp(2.6rem,7.2vw,7rem)]"}`}>{title}</h1>
            {intro && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{intro}</div>}
            {children && <div className="mt-10 flex flex-col gap-3 xs:flex-row">{children}</div>}
          </div>
          {(aside || visual) && <div className="lg:col-span-5">{visual ?? aside}</div>}
        </div>
      </div>
    </section>
  );
}
