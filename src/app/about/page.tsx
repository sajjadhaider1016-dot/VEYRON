import type { Metadata } from "next";
import { photos } from "@/content/media";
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
        image={photos.facadeNight}
        index="C/00"
        crumbs={[{ name: "About", path: "/about" }]}
        label="About VYRON"
        visual={
          <figure className="ticks border hairline bg-ink-2/70 p-6 md:p-8">
            <figcaption className="label mb-5 flex items-center justify-between text-dim">
              Company profile <Mark className="h-5 w-5" />
            </figcaption>
            <dl>
              {[
                ["Company", "VYRON"],
                ["Type", "AI technology company"],
                ["Leadership", "Founder-led"],
                ["Divisions", "AI Solutions · Products"],
                ["Flagship", "VYRON Ops (interactive demo)"],
                ["Stage", "Early — building carefully"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-t hairline py-3">
                  <dt className="label pt-0.5 text-dim">{k}</dt>
                  <dd className="text-sm text-fg">{v}</dd>
                </div>
              ))}
            </dl>
          </figure>
        }
        title={
          <>
            Making advanced AI <span className="silver">useful</span> in practical business environments.
          </>
        }
        intro={
          <p>
            VYRON is an emerging, founder-led AI technology company. We build intelligent products, autonomous agents and business
            automation systems — and we are honest about where we are: early, focused and building carefully.
          </p>
        }
      />

      <section className="relative isolate overflow-hidden border-t hairline" aria-label="Mission and vision">
        <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[50rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(57,123,255,0.12),transparent_65%)]" />
        <div className="container-x py-24 md:py-36">
          <p className="label text-cyan">Mission</p>
          <p className="display mt-6 max-w-[22ch] text-[clamp(2.2rem,5.4vw,5rem)] text-fg">
            Make intelligent technology practical, accessible, and <span className="silver">valuable for businesses.</span>
          </p>
          <div className="mt-20 grid md:mt-28 md:grid-cols-12">
            <div className="md:col-span-8 md:col-start-5">
              <p className="label text-cyan">Vision</p>
              <p className="display mt-6 text-[clamp(1.8rem,3.6vw,3.2rem)] text-silver">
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
        <div className="mt-16 grid border-t hairline md:grid-cols-2">
          {[
            ["VYRON AI Solutions", "Custom AI development and automation services: AI automation, AI agents and document intelligence, built around each client's workflows.", "/solutions"],
            ["VYRON Products", "Proprietary AI applications and SaaS products, starting with VYRON Ops for business email and document intelligence.", "/products"],
          ].map(([t, d, href]) => (
            <Link key={t} href={href} className="group border-b hairline py-10 transition-colors odd:md:border-r odd:md:pr-12 even:md:pl-12 hover:bg-white/[0.015]">
              <h3 className="display text-[clamp(1.8rem,3.4vw,3rem)] text-fg">{t}</h3>
              <p className="mt-4 max-w-md leading-relaxed text-muted">{d}</p>
              <span className="label mt-8 inline-flex items-center gap-2 text-fg">
                Explore <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="values-title">
        <SectionHeader label="Values" title={<span id="values-title">What we hold ourselves to.</span>} />
        <ol className="mt-16 grid border-t hairline md:grid-cols-2">
          {values.map((v, i) => (
            <li key={v.title} className={`grid grid-cols-[3rem_1fr] gap-4 border-b hairline py-8 ${i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}>
              <span className="font-mono text-xs text-cyan">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="flex items-center gap-3 font-display text-xl font-normal tracking-[-0.03em] text-fg md:text-2xl">
                  <Icon name={v.icon} className="h-5 w-5 text-cyan" />
                  {v.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{v.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="founder-title">
        <SectionHeader label="Leadership" title={<span id="founder-title">The founder.</span>} className="mb-16" />
        <FounderProfile />
      </Section>

      <Section aria-labelledby="commit-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-dim">Our commitments</p>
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
