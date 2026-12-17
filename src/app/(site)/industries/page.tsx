import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/home/FinalCta";
import { industries } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description: "VYRON works with professional services firms, consultancies and agencies on AI automation, custom software and AI integration.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries", href: "/industries" }]}
        eyebrow="Industries"
        size="xl"
        lines={[{ text: "Focused on firms" }, { text: "that sell", accent: false }, { text: "expertise.", accent: true }]}
        lead="Our first focus is businesses where knowledge, documents and client communication are the work: professional services, consulting and agencies. Other growing businesses with repetitive operations are welcome too."
      />
      <section aria-label="Industries" className="bg-ink-900 pb-[clamp(5rem,10vw,9rem)]">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.slug} delay={i * 0.08}>
              <Link
                href={`/industries/${ind.slug}`}
                className="group flex h-full min-h-[30rem] flex-col justify-between rounded-2xl border border-white/10 bg-ink-850 p-8 transition-colors duration-500 hover:border-white/25 hover:bg-ink-800"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="t-label text-signal-400">0{i + 1}</span>
                    <ArrowUpRight aria-hidden="true" className="size-5 text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                  </div>
                  <h2 className="mt-10 text-[2.2rem] font-medium leading-none tracking-[-0.04em]">{ind.name}</h2>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-fg-muted">{ind.short}</p>
                </div>
                <ul className="mt-10 space-y-2 border-t border-white/10 pt-6">
                  {ind.challenges.slice(0, 4).map((c) => (
                    <li key={c.title} className="flex items-center gap-2.5 text-[0.9rem] text-fg-muted">
                      <span aria-hidden="true" className="size-1 rounded-full bg-signal-400" />
                      {c.title}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCta title="Not on the list? If your team repeats the same work every week," accent="let's talk." />
    </>
  );
}
