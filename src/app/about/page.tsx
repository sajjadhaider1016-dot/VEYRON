import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { CtaBand } from "@/components/ui/CtaBand";
import { FounderProfile } from "@/components/about/FounderProfile";
import { Mark } from "@/components/brand/Logo";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "VYRON is an emerging, founder-led AI technology company focused on making advanced AI practical, accessible and valuable for businesses.",
  path: "/about",
});

const values: { title: string; body: string; icon: IconName }[] = [
  { title: "Practical innovation", body: "New technology is only valuable when it solves a real problem. We start from the workflow, not the model.", icon: "target" },
  { title: "Engineering excellence", body: "Clear architecture, tested logic and maintainable code, so systems keep working after handover.", icon: "code" },
  { title: "Transparency", body: "We explain what a system does, what it cannot do and where its answers come from. No black boxes.", icon: "eye" },
  { title: "Reliability", body: "Deterministic calculations, validation and monitoring for anything a business depends on.", icon: "shield" },
  { title: "Responsible AI", body: "Human approval for consequential actions, data minimisation and honest communication about limits.", icon: "scale" },
  { title: "Customer outcomes", body: "Success is measured in time saved, errors avoided and decisions improved — not in features shipped.", icon: "chart" },
];

const commitments = [
  "We do not publish testimonials, client logos or metrics we cannot verify.",
  "We tell you when AI is not the right tool for a problem.",
  "We label demonstrations, sample data and unreleased products clearly.",
  "We keep calculations in code and people in control of important decisions.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        label="About VYRON"
        title={
          <>
            Making advanced AI <span className="serif-accent text-cyan">useful</span> in practical business environments.
          </>
        }
        intro={
          <p>
            VYRON is an emerging, founder-led AI technology company. We build intelligent products, autonomous agents and business
            automation systems — and we are honest about where we are: early, focused and building carefully.
          </p>
        }
      />

      <section className="border-t hairline py-24 md:py-32" aria-label="Mission and vision">
        <div className="container-x">
        <div className="grid gap-px overflow-hidden rounded-2xl border hairline bg-line md:grid-cols-2">
          <div className="relative bg-ink p-10 md:p-14">
            <p className="eyebrow text-cyan">Mission</p>
            <p className="display mt-6 text-[clamp(1.8rem,3.2vw,2.8rem)] text-fg">
              Make intelligent technology practical, accessible, and valuable for businesses.
            </p>
          </div>
          <div className="relative overflow-hidden bg-ink p-10 md:p-14">
            <Mark className="absolute -bottom-10 -right-10 h-56 w-56 opacity-[0.07]" variant="mono" />
            <p className="eyebrow text-cyan">Vision</p>
            <p className="display mt-6 text-[clamp(1.8rem,3.2vw,2.8rem)] text-fg">
              Build a future where intelligent systems make everyday business operations more capable.
            </p>
          </div>
        </div>
        </div>
      </section>

      <Section aria-labelledby="story-title">
        <SectionHeader
          label="Why VYRON exists"
          title={<span id="story-title">The gap between impressive AI and useful AI.</span>}
          intro={
            <>
              <p>
                AI models have become remarkably capable. Yet most businesses still struggle to turn them into dependable tools: answers
                arrive without sources, numbers cannot be trusted, and automations act without oversight.
              </p>
              <p className="mt-4">
                VYRON exists to close that gap. We combine AI where it is strong with conventional engineering where precision matters, and
                we design every system so people can see, check and control what it does.
              </p>
            </>
          }
        />
      </Section>

      <Section aria-labelledby="model-title">
        <SectionHeader label="Company model" title={<span id="model-title">Two parts, one standard.</span>} />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {[
            ["VYRON AI Solutions", "Custom AI development and automation services: AI automation, AI agents and document intelligence, built around each client's workflows.", "/solutions"],
            ["VYRON Products", "Proprietary AI applications and SaaS products, starting with VYRON Ops for business email and document intelligence.", "/products"],
          ].map(([t, d, href]) => (
            <Link key={t} href={href} className="group rounded-2xl border hairline p-10 transition-colors hover:border-blue/50 hover:bg-blue/[0.04]">
              <h3 className="text-2xl font-medium tracking-tight text-fg">{t}</h3>
              <p className="mt-4 leading-relaxed text-muted">{d}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm text-fg">
                Explore <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="values-title">
        <SectionHeader label="Values" title={<span id="values-title">What we hold ourselves to.</span>} />
        <div className="mt-16 grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="border-b border-r hairline p-8 md:p-10">
              <Icon name={v.icon} className="h-6 w-6 text-cyan" />
              <h3 className="mt-7 text-xl font-medium tracking-tight text-fg">{v.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="founder-title">
        <SectionHeader label="Leadership" title={<span id="founder-title">The founder.</span>} className="mb-16" />
        <FounderProfile />
      </Section>

      <Section aria-labelledby="commit-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Our commitments</p>
            <h2 id="commit-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              Trust is earned in the details.
            </h2>
          </div>
          <ul className="divide-y divide-line border-y hairline lg:col-span-7">
            {commitments.map((c) => (
              <li key={c} className="flex gap-4 py-5 text-lg text-fg/90">
                <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-cyan" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
