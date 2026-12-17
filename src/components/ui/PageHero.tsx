import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import type { View } from "@/content/world";

/** A framed still of the VYRON world with a technical caption. */
export function WorldPlate({ view, className = "", aspect = "aspect-[4/5]", priority = true, sizes = "(min-width:1024px) 42vw, 100vw" }: { view: View; className?: string; aspect?: string; priority?: boolean; sizes?: string }) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden rounded-[3px] bg-ink-2 ${aspect}`}>
        <Image
          src={view.src}
          alt={view.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="animate-[plate-in_1.6s_var(--ease-out-expo)_both] object-cover motion-reduce:animate-none"
        />
        <span aria-hidden className="absolute left-3 top-3 h-3 w-3 border-l border-t border-fg/40" />
        <span aria-hidden className="absolute right-3 top-3 h-3 w-3 border-r border-t border-fg/40" />
        <span aria-hidden className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-fg/40" />
        <span aria-hidden className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-fg/40" />
      </div>
      <figcaption className="label mt-3 flex items-center justify-between gap-4 text-dim">
        <span>
          <span className="text-blue">■</span> VYRON world · {view.district}
        </span>
        <Link href="/" className="link-draw hidden hover:text-fg sm:inline">
          Enter the live scene
        </Link>
      </figcaption>
    </figure>
  );
}

type Variant = "editorial" | "blueprint" | "launch";

/**
 * Shared hero for inner pages, set on the 12-column grid. Three compositions so pages
 * don't repeat each other:
 * - editorial: headline on the left, a framed world still (or a page visual) on the right
 * - blueprint: headline with a specification panel, then a wide world still (services)
 * - launch: oversized product name, then a wide world still or product visual (products)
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
  view,
}: {
  crumbs: Crumb[];
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  variant?: Variant;
  /** Short reference shown in the top row, e.g. "S/01". */
  index?: string;
  /** Optional page-specific visual shown beside the headline (editorial) or below it (launch). */
  visual?: ReactNode;
  /** Optional rendered view of the VYRON world. */
  view?: View;
}) {
  const hud = (
    <div className="flex items-center justify-between gap-6 border-b border-line pb-4">
      <Breadcrumbs items={crumbs} />
      {index && <p className="label hidden text-dim md:block">{index}</p>}
    </div>
  );
  const eyebrow = (
    <p className="label flex items-center gap-3 text-muted">
      <span aria-hidden className="h-1.5 w-1.5 bg-blue" />
      {label}
    </p>
  );
  const lead = (size: string) => (
    <>
      <div className="reveal-up">{eyebrow}</div>
      <h1 className={`display reveal-up mt-7 text-fg [animation-delay:80ms] ${size}`}>{title}</h1>
      {intro && <div className="reveal-up mt-8 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:160ms] md:text-xl">{intro}</div>}
      {children && <div className="reveal-up mt-10 flex flex-col gap-3 [animation-delay:240ms] xs:flex-row">{children}</div>}
    </>
  );

  if (variant === "launch") {
    return (
      <section className="relative pb-16 pt-28 md:pb-24 md:pt-32">
        <div className="container-x">
          {hud}
          <div className="grid gap-10 pt-14 md:pt-20 lg:grid-cols-12">
            <div className="lg:col-span-12">
              <div className="reveal-up">{eyebrow}</div>
              <h1 className="mega reveal-up mt-7 text-[clamp(3.6rem,12vw,11rem)] text-fg [animation-delay:80ms]">{title}</h1>
            </div>
            {intro && <div className="reveal-up max-w-xl text-lg leading-relaxed text-muted [animation-delay:160ms] md:text-xl lg:col-span-6 lg:col-start-7">{intro}</div>}
            {children && <div className="reveal-up flex flex-col gap-3 [animation-delay:240ms] xs:flex-row lg:col-span-6 lg:col-start-7">{children}</div>}
          </div>
          {visual ? (
            <div className="mt-16 md:mt-24">{visual}</div>
          ) : view ? (
            <WorldPlate view={view} aspect="aspect-[16/10] md:aspect-[21/9]" sizes="100vw" className="mt-16 md:mt-24" />
          ) : null}
        </div>
      </section>
    );
  }

  if (variant === "blueprint") {
    return (
      <section className="relative pb-16 pt-28 md:pb-24 md:pt-32">
        <div className="container-x">
          {hud}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-14 pt-14 md:pt-20 lg:grid-cols-12">
            <div className="lg:col-span-8">{lead("text-[clamp(2.7rem,6.4vw,6.2rem)]")}</div>
            {aside && (
              <div className="reveal-up [animation-delay:200ms] lg:col-span-4 lg:self-end">
                <div className="border-t border-fg pt-6">{aside}</div>
              </div>
            )}
          </div>
          {view && <WorldPlate view={view} aspect="aspect-[16/10] md:aspect-[21/8]" sizes="100vw" className="mt-16 md:mt-20" />}
        </div>
      </section>
    );
  }

  const side = visual ?? (view ? <WorldPlate view={view} /> : aside);
  return (
    <section className="relative pb-16 pt-28 md:pb-24 md:pt-32">
      <div className="container-x">
        {hud}
        <div className={`grid grid-cols-[minmax(0,1fr)] gap-14 pt-14 md:pt-20 ${side ? "lg:grid-cols-12 lg:items-end" : ""}`}>
          <div className={side ? "lg:col-span-7" : "max-w-[72rem]"}>
            {lead(side ? "text-[clamp(2.6rem,5.4vw,5.4rem)]" : "text-[clamp(2.8rem,7.4vw,7.4rem)]")}
          </div>
          {side && <div className="reveal-up [animation-delay:200ms] lg:col-span-5">{side}</div>}
        </div>
      </div>
    </section>
  );
}
