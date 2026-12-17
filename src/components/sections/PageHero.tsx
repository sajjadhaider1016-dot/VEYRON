import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SplitHeading, type HeadingLine } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/**
 * Inner-page hero. Pages choose a tone (dark or light) and an optional aside
 * (visual, facts, actions) so each page keeps its own composition.
 */
export function PageHero({
  crumbs,
  eyebrow,
  lines,
  lead,
  aside,
  children,
  tone = "dark",
  size = "l",
}: {
  crumbs: Crumb[];
  eyebrow: string;
  lines: HeadingLine[];
  lead?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  tone?: "dark" | "light";
  size?: "xl" | "l";
}) {
  return (
    <section className={cn("relative overflow-hidden pb-[clamp(4rem,8vw,7rem)] pt-[calc(var(--header-h)+clamp(3rem,7vw,6rem))]", tone === "light" ? "on-light" : "bg-ink-900")}>
      {tone === "dark" ? (
        <div aria-hidden="true" className="absolute -top-40 right-[-10%] -z-0 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgba(82,123,255,0.12),transparent)]" />
      ) : null}
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className={cn("mt-12 grid gap-12", aside ? "lg:grid-cols-12 lg:gap-10" : "")}>
          <div className={aside ? "lg:col-span-7" : "max-w-5xl"}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SplitHeading animateOnMount lines={lines} className={cn("mt-6", size === "xl" ? "t-display-xl" : "t-display-l")} />
            {lead ? (
              <Reveal delay={0.35}>
                <div className={cn("t-lead mt-7 max-w-2xl", tone === "light" ? "text-graphite-muted" : "text-fg-muted")}>{lead}</div>
              </Reveal>
            ) : null}
            {children ? (
              <Reveal delay={0.5} className="mt-9">
                {children}
              </Reveal>
            ) : null}
          </div>
          {aside ? (
            <Reveal delay={0.3} className="lg:col-span-5">
              {aside}
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
