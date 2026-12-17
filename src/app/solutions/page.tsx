import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { CtaBand } from "@/components/ui/CtaBand";
import { Approach } from "@/components/home/Approach";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Solutions",
  description:
    "VYRON AI Solutions: custom AI automation, AI agents and document intelligence for startups, SMBs, agencies and enterprise teams, built with validation and human review.",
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
        crumbs={[{ name: "Solutions", path: "/solutions" }]}
        label="VYRON AI Solutions"
        title={
          <>
            Custom AI systems, engineered for <span className="serif-accent text-cyan">real operations.</span>
          </>
        }
        intro={
          <p>
            We design and build AI automation, agents and document intelligence around the way your business already works. Each system
            is scoped to a clear outcome, tested on your own examples and delivered with human review built in.
          </p>
        }
      />

      <section className="border-t hairline" aria-label="Solution areas">
        <div className="container-x">
          <ul className="grid lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug} className={`border-b hairline lg:border-b-0 ${i < 2 ? "lg:border-r" : ""}`}>
                <Link href={`/solutions/${s.slug}`} className="group flex h-full flex-col py-12 lg:px-10 lg:py-16 lg:first:pl-0">
                  <span className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line-strong text-cyan transition-colors group-hover:border-cyan">
                      <Icon name={s.icon} className="h-6 w-6" />
                    </span>
                    <span className="font-mono text-xs text-dim">0{i + 1}</span>
                  </span>
                  <h2 className="mt-10 text-3xl font-medium tracking-tight text-fg">{s.name}</h2>
                  <p className="mt-4 leading-relaxed text-muted">{s.summary}</p>
                  <ul className="mt-8 space-y-2.5 text-sm text-fg/85">
                    {s.features.slice(0, 5).map((f) => (
                      <li key={f.title} className="flex gap-2.5">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                        {f.title}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 pt-10 text-sm text-fg">
                    Explore {s.name}
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section aria-labelledby="engagement-title">
        <SectionHeader
          label="How engagements work"
          title={<span id="engagement-title">Start small. Prove value. Then scale.</span>}
          intro={<p>Every project moves through the same stages, so you can stop at any point with something useful in hand.</p>}
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border hairline bg-line md:grid-cols-2 lg:grid-cols-4">
          {engagement.map((e, i) => (
            <div key={e.title} className="bg-ink p-8">
              <p className="font-mono text-xs text-cyan">Stage 0{i + 1}</p>
              <h3 className="mt-5 text-xl font-medium text-fg">{e.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{e.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="process-title">
        <SectionHeader label="Our approach" title={<span id="process-title">Discover → Design → Engineer → Deploy → Improve</span>} />
        <Approach />
      </Section>

      <CtaBand />
    </>
  );
}
