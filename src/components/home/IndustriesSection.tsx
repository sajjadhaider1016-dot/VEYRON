import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { industries } from "@/content/industries";

export function IndustriesSection() {
  return (
    <section aria-labelledby="industries-title" className="on-light section">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow index="04">Industries</Eyebrow>
            <h2 id="industries-title" className="t-display-l mt-6">
              Built for firms that run on <span className="serif-accent">knowledge.</span>
            </h2>
          </div>
          <p className="t-lead self-end text-graphite-muted lg:col-span-5 lg:col-start-8">
            Our first focus is businesses where documents, client communication and repeatable processes take up time that should go to
            clients.
          </p>
        </div>

        <Reveal as="ul" stagger={0.1} className="mt-16 border-t border-graphite/15">
          {industries.map((ind, i) => (
            <RevealItem as="li" key={ind.slug} className="border-b border-graphite/15">
              <Link href={`/industries/${ind.slug}`} className="group grid gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-10">
                <span className="t-label text-graphite-muted lg:col-span-1 lg:pt-3">0{i + 1}</span>
                <span className="lg:col-span-4">
                  <span className="block text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em] transition-colors group-hover:text-signal-700">
                    {ind.name}
                  </span>
                  <span className="mt-3 block max-w-sm text-[0.95rem] leading-relaxed text-graphite-muted">{ind.short}</span>
                </span>
                <span className="lg:col-span-6">
                  <span className="t-label block text-graphite-muted">Where time goes</span>
                  <span className="mt-3 flex flex-wrap gap-2">
                    {ind.challenges.map((c) => (
                      <span key={c.title} className="rounded-full border border-graphite/15 px-3 py-1.5 text-[0.85rem] text-graphite">
                        {c.title}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="flex justify-end lg:col-span-1">
                  <span className="flex size-11 items-center justify-center rounded-full border border-graphite/20 transition-all duration-300 group-hover:border-graphite group-hover:bg-graphite group-hover:text-paper">
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                    <span className="sr-only">Read about {ind.name}</span>
                  </span>
                </span>
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
