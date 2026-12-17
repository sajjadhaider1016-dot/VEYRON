import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { Process } from "@/components/home/Process";
import { FinalCta } from "@/components/home/FinalCta";
import { AgentRunVisual, DocumentIntelligenceVisual, SystemArchitectureVisual } from "@/components/home/CapabilityVisuals";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI automation, custom software development and AI integration from VYRON: intelligent workflows, web applications, APIs, document intelligence and retrieval systems.",
  alternates: { canonical: "/services" },
};

const visuals = [AgentRunVisual, SystemArchitectureVisual, DocumentIntelligenceVisual];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        eyebrow="Services"
        size="xl"
        lines={[{ text: "Three ways we" }, { text: "move work", accent: false }, { text: "forward.", accent: true }]}
        lead="AI automation, custom software and AI integration. Each can stand alone; most projects combine them. Every engagement starts with understanding the process before choosing the technology."
      />

      <section aria-label="Service areas" className="bg-ink-900 pb-[clamp(5rem,10vw,9rem)]">
        <div className="container-x space-y-[clamp(5rem,10vw,9rem)]">
          {services.map((s, i) => {
            const Visual = visuals[i]!;
            const flip = i % 2 === 1;
            return (
              <Reveal key={s.slug} as="article" className="grid items-center gap-10 border-t border-white/10 pt-12 lg:grid-cols-12 lg:gap-14">
                <div className={cn("lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
                  <p className="t-label text-signal-400">
                    0{i + 1} · {s.division}
                  </p>
                  <h2 className="t-display-m mt-4">{s.name}</h2>
                  <p className="mt-5 text-[1.05rem] leading-relaxed text-fg-muted">{s.short}</p>
                  <ul className="mt-7 grid gap-2.5">
                    {s.solutions.slice(0, 5).map((sol) => (
                      <li key={sol.title} className="flex items-start gap-3 border-t border-white/8 pt-2.5 text-[0.95rem] text-fg">
                        <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-signal-400" />
                        {sol.title}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group mt-9 inline-flex items-center gap-3 text-[1.05rem] font-medium"
                  >
                    <span className="border-b border-white/25 pb-1 group-hover:border-signal-400">Explore {s.name}</span>
                    <span className="flex size-9 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:bg-fg group-hover:text-ink-900">
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </span>
                  </Link>
                </div>
                <div className={cn("h-[24rem] sm:h-[28rem] lg:col-span-7", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-6")}>
                  <Visual />
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <Process index="04" />
      <FinalCta />
    </>
  );
}
