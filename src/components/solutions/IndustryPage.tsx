import type { ReactNode } from "react";
import { industryPhoto } from "@/content/media";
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
        image={industryPhoto[c.crumb.path.split("/").pop() ?? ""]}
        crumbs={[{ name: "Industries", path: "/industries" }, c.crumb]}
        index="I/01"
        label={c.label}
        title={c.title}
        intro={<p>{c.intro}</p>}
      >
        <ButtonLink href="/contact">Discuss your workflow</ButtonLink>
        <ButtonLink href="/products/vyron-ops#demo" variant="ghost">
          Try VYRON Ops
        </ButtonLink>
      </PageHero>

      <section aria-label={c.workflowLabel} className="container-x pb-8">
        <Workflow steps={c.workflow} label={c.workflowLabel} />
      </section>

      <Section aria-labelledby="challenges-title">
        <SectionHeader label="Challenges" title={<span id="challenges-title">Where time and accuracy are lost today.</span>} />
        <ol className="mt-16 grid md:grid-cols-2 lg:grid-cols-4">
          {c.challenges.map((ch, i) => (
            <li key={ch.title} className="relative border-t hairline py-8 pr-8">
              <span aria-hidden className="absolute -top-px left-0 h-px w-10 bg-bad/70" />
              <p className="mega text-5xl text-transparent [-webkit-text-stroke:1px_rgba(201,206,216,0.35)]">0{i + 1}</p>
              <h3 className="display mt-6 text-xl text-fg md:text-2xl">{ch.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{ch.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section aria-labelledby="apps-title">
        <SectionHeader label="Applications" title={<span id="apps-title">What we can build.</span>} />
        <div className="mt-16 grid border-t hairline md:grid-cols-2">
          {c.applications.map((a, i) => (
            <div key={a.title} className={`border-b hairline py-10 ${i % 2 === 0 ? "md:border-r md:pr-12" : "md:pl-12"}`}>
              <h3 className="flex items-center gap-4 font-display text-2xl font-normal tracking-[-0.03em] text-fg">
                <Icon name={a.icon} className="h-6 w-6 shrink-0 text-cyan" />
                {a.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{a.body}</p>
              {a.link && (
                <Link href={a.link.href} className="mt-5 inline-flex items-center gap-2 text-sm text-fg underline-offset-[6px] hover:underline">
                  {a.link.label} <span aria-hidden>→</span>
                </Link>
              )}
            </div>
          ))}
        </div>
        {c.note && <div className="mt-10 border-l-2 border-warn/60 bg-warn/[0.04] p-6 text-sm leading-relaxed text-muted">{c.note}</div>}
      </Section>

      <Section aria-labelledby="faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-dim">FAQ</p>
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
