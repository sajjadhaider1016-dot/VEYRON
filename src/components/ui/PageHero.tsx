import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

/** Shared hero for inner pages: breadcrumbs, label, editorial H1, intro and optional aside. */
export function PageHero({
  crumbs,
  label,
  title,
  intro,
  aside,
  children,
}: {
  crumbs: Crumb[];
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-48">
      <div aria-hidden className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div
        aria-hidden
        className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-blue/20 blur-[140px]"
      />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className={`mt-10 grid gap-12 ${aside ? "lg:grid-cols-12 lg:items-end" : ""}`}>
          <div className={aside ? "lg:col-span-7" : "max-w-5xl"}>
            <p className="eyebrow mb-6 text-cyan">{label}</p>
            <h1 className="display text-[clamp(2.5rem,6.4vw,5.6rem)] text-fg">{title}</h1>
            {intro && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{intro}</div>}
            {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
