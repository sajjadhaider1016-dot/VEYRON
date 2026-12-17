import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Workflow } from "@/components/ui/Workflow";
import { CtaBand } from "@/components/ui/CtaBand";
import { Faq, type FaqItem } from "@/components/ui/Faq";

export type IndustryPageContent = {
  crumb: { name: string; path: string };
  label: string;
  title: ReactNode;
  intro: string;
  challenges: { title: string; body: string }[];
  applications: { title: string; body: string; icon: IconName; link?: { label: string; href: string } }[];
  workflow: { label: string; detail: string }[];
  workflowLabel: string;
  note?: ReactNode;
  faq: FaqItem[];
  cta: { title: ReactNode; body: string };
};

export function IndustryPage({ c }: { c: IndustryPageContent }) {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }, c.crumb]}
        label={c.label}
        title={c.title}
        intro={<p>{c.intro}</p>}
        aside={<Workflow steps={c.workflow} label={c.workflowLabel} />}
      >
        <ButtonLink href="/contact">Discuss your workflow</ButtonLink>
        <ButtonLink href="/products/vyron-ops#demo" variant="ghost">
          Try VYRON Ops
        </ButtonLink>
      </PageHero>

      <Section aria-labelledby="challenges-title">
        <SectionHeader label="Challenges" title={<span id="challenges-title">Where time and accuracy are lost today.</span>} />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border hairline bg-line md:grid-cols-2 lg:grid-cols-4">
          {c.challenges.map((ch, i) => (
            <div key={ch.title} className="bg-ink p-8">
              <p className="font-mono text-xs text-dim">0{i + 1}</p>
              <h3 className="mt-5 text-lg font-medium text-fg">{ch.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{ch.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="apps-title">
        <SectionHeader label="Applications" title={<span id="apps-title">What we can build.</span>} />
        <div className="mt-16 grid border-l border-t hairline md:grid-cols-2">
          {c.applications.map((a) => (
            <div key={a.title} className="border-b border-r hairline p-8 md:p-10">
              <Icon name={a.icon} className="h-6 w-6 text-cyan" />
              <h3 className="mt-6 text-xl font-medium tracking-tight text-fg">{a.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{a.body}</p>
              {a.link && (
                <Link href={a.link.href} className="mt-5 inline-flex items-center gap-2 text-sm text-fg underline-offset-[6px] hover:underline">
                  {a.link.label} <span aria-hidden>→</span>
                </Link>
              )}
            </div>
          ))}
        </div>
        {c.note && <div className="mt-10 rounded-2xl border border-warn/30 bg-warn/[0.04] p-6 text-sm leading-relaxed text-muted">{c.note}</div>}
      </Section>

      <Section aria-labelledby="faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              Common questions.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={c.faq} />
          </div>
        </div>
      </Section>

      <CtaBand title={c.cta.title} body={c.cta.body} />
    </>
  );
}
