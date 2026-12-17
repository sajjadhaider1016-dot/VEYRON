import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Capabilities } from "@/components/home/Capabilities";
import { OpsPreview } from "@/components/home/OpsPreview";
import { IndustryTabs } from "@/components/home/IndustryTabs";
import { Approach } from "@/components/home/Approach";
import { Principles } from "@/components/home/Principles";
import { ArticleCard } from "@/components/research/ArticleCard";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/ui/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { articles } from "@/content/articles";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.tagline}` },
  description:
    "VYRON builds intelligent products, autonomous agents and business automation systems. Explore AI automation, AI agents, document intelligence and the VYRON Ops demo.",
  alternates: { canonical: "/" },
};

const problems = [
  { title: "Information overload", body: "Emails, attachments and documents arrive faster than teams can read, sort and act on them." },
  { title: "Manual re-entry", body: "Skilled people spend hours copying details between inboxes, spreadsheets and business systems." },
  { title: "Unverifiable answers", body: "Generic AI tools give fluent answers without showing where they came from or whether they are complete." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* 03 — Company introduction */}
      <Section id="introduction" aria-labelledby="intro-title">
        <SectionHeader
          index="01"
          label="The company"
          title={
            <span id="intro-title">
              VYRON makes advanced AI <span className="serif-accent text-cyan">useful</span> in the everyday work of a
              business.
            </span>
          }
          intro={
            <p>
              We are a founder-led AI technology company. We design and build AI automation, agents and document
              intelligence for businesses, and we are developing our own products, starting with VYRON Ops. Our focus
              is practical: systems that do real work, show their sources and keep people in control.
            </p>
          }
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border hairline bg-line md:mt-24 md:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="bg-ink p-8 md:p-10">
              <p className="font-mono text-xs text-dim">Problem 0{i + 1}</p>
              <h3 className="mt-6 text-2xl font-medium tracking-tight text-fg">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 04 — What we build */}
      <Section aria-labelledby="build-title">
        <SectionHeader
          index="02"
          label="What we build"
          title={<span id="build-title">Three capabilities. One standard of engineering.</span>}
          intro={<p>Every engagement draws on the same three building blocks, combined to fit the workflow.</p>}
        />
        <Capabilities />
      </Section>

      {/* 05 — Featured product */}
      <section className="relative overflow-hidden border-t hairline py-24 md:py-36" aria-labelledby="ops-title">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_50%,rgba(57,123,255,0.12),transparent_70%)]" />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-blue-soft">03</span>
              <span className="h-px w-6 bg-line-strong" aria-hidden />
              Featured product
            </p>
            <h2 id="ops-title" className="display mt-6 text-[clamp(2.4rem,5vw,4.4rem)] text-fg">
              VYRON <span className="serif-accent text-cyan">Ops</span>
            </h2>
            <p className="mt-4 text-xl text-fg/90">Turn business information into actionable intelligence.</p>
            <p className="mt-6 leading-relaxed text-muted">
              VYRON Ops reads incoming emails and attachments, extracts the details that matter into a structured
              record, calculates key figures with deterministic code, and prepares a report that a person reviews
              before anything is approved. Every value links back to its source.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-fg/90">
              {["Email processing", "Document extraction", "Financial metrics", "Source references", "Activity history", "Human approval"].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <Icon name="check" className="h-4 w-4 text-cyan" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/products/vyron-ops#demo">Try the interactive demo</ButtonLink>
              <ButtonLink href="/products" variant="ghost">
                All products
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-dim">The demo runs on sample data with deterministic processing. No account or API key needed.</p>
          </div>
          <Reveal className="lg:col-span-7">
            <OpsPreview />
          </Reveal>
        </div>
      </section>

      {/* 06 — Industries */}
      <Section aria-labelledby="industries-title">
        <SectionHeader
          index="04"
          label="Industries"
          title={<span id="industries-title">Built for the places where information piles up.</span>}
          intro={<p>Practical applications for teams that run on email, documents and recurring reporting.</p>}
        />
        <IndustryTabs />
      </Section>

      {/* 07 — Approach */}
      <Section aria-labelledby="approach-title">
        <SectionHeader
          index="05"
          label="Our approach"
          title={
            <span id="approach-title">
              Discover <span className="text-dim">→</span> Design <span className="text-dim">→</span> Engineer{" "}
              <span className="text-dim">→</span> Deploy <span className="text-dim">→</span> Improve
            </span>
          }
        />
        <Approach />
      </Section>

      {/* 08 — Product and technology */}
      <Section aria-labelledby="tech-title">
        <SectionHeader
          index="06"
          label="Product & technology"
          title={<span id="tech-title">Engineering principles we will not trade away.</span>}
          intro={
            <p>
              AI models are powerful and fallible. The systems around them decide whether they can be trusted. These
              are the rules every VYRON system is built on.
            </p>
          }
        />
        <Principles />
      </Section>

      {/* 09 — Research */}
      <Section aria-labelledby="research-title">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            index="07"
            label="Research & insights"
            title={<span id="research-title">Notes on building useful AI.</span>}
            className="flex-1"
          />
          <ButtonLink href="/research" variant="ghost" className="shrink-0 self-start md:self-end">
            All articles
          </ButtonLink>
        </div>
        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-8">
          {articles.slice(0, 3).map((a, i) => (
            <ArticleCard key={a.slug} article={a} index={i} />
          ))}
        </div>
      </Section>

      {/* 10 — Final CTA */}
      <CtaBand secondary={{ label: "Discover VYRON Ops", href: "/products/vyron-ops" }} />
    </>
  );
}
