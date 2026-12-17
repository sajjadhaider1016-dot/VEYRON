import type { ReactNode } from "react";
import Image from "next/image";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import type { CoreView } from "@/content/core";

/** The Intelligence Core still, set to the right of the headline (or centred behind it). */
function Backdrop({ image, align = "left" }: { image: CoreView; align?: "left" | "center" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className={`absolute top-0 h-full ${
          align === "center" ? "left-1/2 w-[min(70rem,140vw)] -translate-x-1/2 opacity-25" : "right-[-4%] w-[min(50rem,80vw)] opacity-70 max-lg:opacity-25"
        }`}
      >
        <Image src={image.src} alt="" fill priority sizes="60vw" className="animate-[fade-zoom_1.6s_var(--ease-out-expo)_both] object-contain object-center motion-reduce:animate-none" />
      </div>
      <div
        className={`absolute inset-0 ${
          align === "center"
            ? "bg-[radial-gradient(ellipse_60%_60%_at_50%_45%,rgba(8,11,18,0.35),rgba(8,11,18,0.95))]"
            : "bg-[linear-gradient(90deg,rgba(8,11,18,1)_0%,rgba(8,11,18,0.9)_42%,rgba(8,11,18,0.15)_75%)] max-lg:bg-[linear-gradient(180deg,rgba(8,11,18,0.7),rgba(8,11,18,0.95))]"
        }`}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}

type Variant = "editorial" | "blueprint" | "launch";

/** Architectural backdrop shared by inner-page heroes: light shaft, column guides and a perspective floor. */
function Atmosphere({ shaft = "right" }: { shaft?: "right" | "center" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className={`absolute top-0 h-[120%] w-[38rem] bg-[linear-gradient(180deg,rgba(96,165,250,0.22),rgba(37,99,235,0.06)_45%,transparent_75%)] [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)] ${
          shaft === "center" ? "left-1/2 -translate-x-1/2" : "right-[6%]"
        }`}
      />
      <div className={`absolute top-0 h-full w-px bg-gradient-to-b from-cyan via-cyan/20 to-transparent ${shaft === "center" ? "left-1/2" : "right-[calc(6%+19rem)]"}`} />
      <div className="absolute inset-x-0 bottom-0 h-56 origin-bottom [background-image:linear-gradient(to_right,rgba(148,170,214,0.10)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,170,214,0.10)_1px,transparent_1px)] [background-size:72px_36px] [mask-image:linear-gradient(to_top,black,transparent)] [transform:perspective(500px)_rotateX(60deg)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
    </div>
  );
}

/**
 * Shared hero for inner pages. Three compositions so pages don't repeat each other:
 * - editorial: oversized light headline beside an optional visual, under a light shaft
 * - blueprint: technical composition with a specification panel (services)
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
  image,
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
  /** Optional Intelligence Core still used as the hero visual. */
  image?: CoreView;
}) {
  const hud = (
    <div className="flex items-center justify-between gap-6">
      <Breadcrumbs items={crumbs} />
      {index && <p className="label hidden text-dim md:block">{index}</p>}
    </div>
  );
  const eyebrow = (
    <p className="label flex items-center gap-3 text-silver">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_3px_rgba(37,99,235,0.8)]" />
      {label}
    </p>
  );

  if (variant === "launch") {
    return (
      <section className="relative isolate overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
        {image && !visual ? <Backdrop image={image} align="center" /> : <Atmosphere shaft="center" />}
        <div className="container-x">
          {hud}
          <div className="pt-16 text-center md:pt-24">
            <div className="flex justify-center">{eyebrow}</div>
            <h1 className="mega silver mx-auto mt-8 pb-2 text-[clamp(3.6rem,13vw,12rem)]">{title}</h1>
            {intro && <div className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-silver md:text-xl">{intro}</div>}
            {children && <div className="mt-10 flex flex-col justify-center gap-3 xs:flex-row">{children}</div>}
          </div>
          {visual && <div className="mt-16 md:mt-24">{visual}</div>}
        </div>
      </section>
    );
  }

  if (variant === "blueprint") {
    return (
      <section className="relative isolate overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
        {image && !aside && !visual ? <Backdrop image={image} /> : <Atmosphere />}
        <div aria-hidden className="absolute inset-0 -z-10 [background-image:radial-gradient(rgba(148,170,214,0.16)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_60%_60%_at_70%_40%,black,transparent)]" />
        <div className="container-x">
          {hud}
          <div className="relative mt-16 grid grid-cols-[minmax(0,1fr)] gap-14 md:mt-24 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {eyebrow}
              <h1 className="display mt-8 text-[clamp(2.7rem,6.6vw,6.4rem)] text-fg">{title}</h1>
              {intro && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-silver md:text-xl">{intro}</div>}
              {children && <div className="mt-10 flex flex-col gap-3 xs:flex-row">{children}</div>}
            </div>
            {aside && (
              <div className="lg:col-span-4 lg:self-end">
                <div className="ticks bg-ink-2/80 p-6 shadow-[inset_0_0_0_1px_rgba(148,170,214,0.16)] backdrop-blur-sm md:p-8">{aside}</div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative isolate overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
      {image && !aside && !visual ? <Backdrop image={image} /> : <Atmosphere />}
      <div className="container-x">
        {hud}
        <div className={`mt-16 grid grid-cols-[minmax(0,1fr)] gap-14 md:mt-24 ${aside || visual ? "lg:grid-cols-12 lg:items-end" : ""}`}>
          <div className={aside || visual ? "lg:col-span-7" : "max-w-[72rem]"}>
            {eyebrow}
            <h1 className={`display mt-8 text-fg ${aside || visual ? "text-[clamp(2.6rem,5.6vw,5.6rem)]" : "text-[clamp(2.8rem,7.6vw,7.6rem)]"}`}>{title}</h1>
            {intro && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-silver md:text-xl">{intro}</div>}
            {children && <div className="mt-10 flex flex-col gap-3 xs:flex-row">{children}</div>}
          </div>
          {(aside || visual) && <div className="lg:col-span-5">{visual ?? aside}</div>}
        </div>
      </div>
    </section>
  );
}
