import type { Metadata } from "next";
import { photos } from "@/content/media";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { CtaBand } from "@/components/ui/CtaBand";
import { ApproachTimeline as Approach } from "@/components/home/ApproachTimeline";
import { additionalOfferings, services } from "@/content/services";
import { SystemDiagram } from "@/components/solutions/SystemDiagram";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Solutions",
  description:
    "VYRON AI Solutions: AI automation, AI agents, document intelligence and custom AI development for startups, SMBs, agencies and enterprise teams, built with validation and human review.",
  path: "/solutions",
});

const engagement = [
  { title: "Discovery", body: "A focused review of one workflow: inputs, outputs, volumes, systems and risks. Ends with a written recommendation, including when AI is not the right answer." },
  { title: "Pilot", body: "A working version on real examples with review switched on, so you can judge accuracy and value before a larger commitment." },
  { title: "Implementation", body: "Production build with integrations, monitoring, documentation and handover to the people who will use it." },
  { title: "Support", body: "Optional monthly support for monitoring, model and prompt updates, and incremental improvements." },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        image={photos.towersUpward}
        index="S/00"
        crumbs={[{ name: "Solutions", path: "/solutions" }]}
        label="VYRON AI Solutions"
        visual={<SystemDiagram />}
        title={
          <>
            Custom AI systems, engineered for <span className="silver">real operations.</span>
          </>
        }
        intro={
          <p>
            We design and build AI automation, agents, document intelligence and custom AI software around the way your business already works. Each system
            is scoped to a clear outcome, tested on your own examples and delivered with human review built in.
          </p>
        }
      />

      <section className="border-t hairline" aria-label="Solution areas">
        <ul>
          {services.map((s, i) => (
            <li key={s.slug} className={`border-b hairline ${i % 2 ? "bg-ink-2" : ""}`}>
              <Link href={`/solutions/${s.slug}`} className="group container-x grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-center">
                <div className={`lg:col-span-6 ${i % 2 ? "lg:order-2 lg:col-start-7" : ""}`}>
                  <p className="label flex items-center gap-3 text-dim">
                    <span className="text-cyan">0{i + 1}</span> Solution
                  </p>
                  <h2 className="display mt-6 text-[clamp(2.4rem,5.4vw,5rem)] text-fg transition-transform duration-700 ease-out-expo group-hover:translate-x-2">
                    {s.name}
                  </h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{s.summary}</p>
                  <span className="label mt-10 inline-flex items-center gap-3 text-fg">
                    <span className="border-b border-line-strong pb-1 group-hover:border-cyan">Explore {s.name}</span>
                    <span aria-hidden className="text-cyan transition-transform duration-500 group-hover:translate-x-1.5">→</span>
                  </span>
                </div>
                <ul className={`border-t hairline lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
                  {s.features.slice(0, 5).map((f, j) => (
                    <li key={f.title} className="flex items-center gap-4 border-b hairline py-4">
                      <span className="font-mono text-[0.65rem] text-dim">{String(j + 1).padStart(2, "0")}</span>
                      <Icon name={f.icon} className="h-4 w-4 shrink-0 text-cyan" />
                      <span className="text-fg/90">{f.title}</span>
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Section aria-labelledby="offerings-title">
        <SectionHeader
          label="Service catalog"
          title={<span id="offerings-title">Smaller pieces of work, too.</span>}
          intro={
            <p>
              Focused offerings inside the four services. Timelines, complexity and pricing models for each service are on the{" "}
              <Link href="/pricing" className="text-fg underline underline-offset-4 hover:text-cyan">
                pricing page
              </Link>
              .
            </p>
          }
        />
        <ul className="mt-14 grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-4">
          {additionalOfferings.map((o) => (
            <li key={o.name} className="border-b border-r hairline p-6">
              <h3 className="font-display text-lg font-normal tracking-[-0.03em] text-fg">{o.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{o.body}</p>
              <Link href={`/solutions/${o.service}`} className="label mt-5 inline-block text-dim hover:text-cyan">
                {services.find((s) => s.slug === o.service)?.name} →
              </Link>
            </li>
          ))}
          <li className="border-b border-r hairline bg-ink-2 p-6">
            <h3 className="font-display text-lg font-normal tracking-[-0.03em] text-fg">Not sure where to start?</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">Book a free discovery call and we will point to the simplest useful first step.</p>
            <Link href="/contact?call=1" className="label mt-5 inline-block text-cyan">
              Request a call →
            </Link>
          </li>
        </ul>
      </Section>

      <Section aria-labelledby="engagement-title">
        <SectionHeader
          label="How engagements work"
          title={<span id="engagement-title">Start small. Prove value. Then scale.</span>}
          intro={<p>Every project moves through the same stages, so you can stop at any point with something useful in hand.</p>}
        />
        <ol className="mt-16 grid md:grid-cols-2 lg:grid-cols-4">
          {engagement.map((e, i) => (
            <li key={e.title} className="relative border-t hairline py-8 pr-8">
              <span aria-hidden className="absolute -top-px left-0 h-px bg-cyan" style={{ width: `${(i + 1) * 25}%` }} />
              <p className="mega text-6xl text-transparent [-webkit-text-stroke:1px_rgba(201,206,216,0.35)]">0{i + 1}</p>
              <h3 className="display mt-6 text-2xl text-fg">{e.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{e.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="process-title">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader label="Our approach" title={<span id="process-title">From first conversation to production.</span>} className="!grid-cols-1 [&>div]:!col-span-full" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Approach />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
