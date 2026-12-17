import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { Process } from "@/components/home/Process";
import { FinalCta } from "@/components/home/FinalCta";
import { FlowDiagram } from "@/components/services/FlowDiagram";
import { AgentRunVisual, DocumentIntelligenceVisual, SystemArchitectureVisual } from "@/components/home/CapabilityVisuals";
import { getService, services, type ServiceSlug } from "@/content/services";
import { serviceJsonLd } from "@/lib/seo/jsonld";


export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.metaTitle} | VYRON`, description: s.metaDescription, url: `/services/${s.slug}` },
  };
}

const visuals: Record<ServiceSlug, () => React.JSX.Element> = {
  "ai-automation": AgentRunVisual,
  "software-development": SystemArchitectureVisual,
  "ai-integration": DocumentIntelligenceVisual,
};

/**
 * Detail pages are fully static. Unknown slugs wait for the complete render instead of
 * a streamed fallback shell, so they return a real 404 status rather than a soft 404.
 */
export const ensureStatic = "navigation";

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const Visual = visuals[s.slug];
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd data={serviceJsonLd({ name: s.name, description: s.metaDescription, path: `/services/${s.slug}` })} />
      <PageHero
        crumbs={[
          { label: "Services", href: "/services" },
          { label: s.name, href: `/services/${s.slug}` },
        ]}
        eyebrow={`${s.division} · ${s.name}`}
        lines={[{ text: s.headline }, { text: s.headlineAccent, accent: true }]}
        lead={s.intro}
        aside={
          <div className="h-[26rem]">
            <Visual />
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/contact?service=${s.contactValue}`} size="lg">
            Discuss your project
          </ButtonLink>
          <ButtonLink href="#use-cases" variant="secondary" size="lg" icon="none">
            See use cases
          </ButtonLink>
        </div>
      </PageHero>

      {/* Overview + problems */}
      <section aria-labelledby="overview-title" className="on-light section">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="01">Overview</Eyebrow>
            <h2 id="overview-title" className="t-display-m mt-6">
              What this <span className="serif-accent">solves.</span>
            </h2>
            <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-graphite-muted">
              {s.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <Reveal as="ol" stagger={0.08} className="lg:col-span-6 lg:col-start-7">
            {s.problems.map((p, i) => (
              <RevealItem as="li" key={p.title} className="grid grid-cols-[3rem_1fr] border-t border-graphite/15 py-7">
                <span className="t-label pt-1 text-signal-600">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[1.3rem] font-medium tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-graphite-muted">{p.body}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Solutions */}
      <section aria-labelledby="solutions-title" className="section bg-ink-900">
        <div className="container-x">
          <Eyebrow index="02">What we build</Eyebrow>
          <h2 id="solutions-title" className="t-display-m mt-6 max-w-3xl">
            Solutions, <span className="serif-accent text-signal-300">specifically.</span>
          </h2>
          <Reveal as="dl" stagger={0.06} className="mt-14 grid gap-x-16 sm:grid-cols-2">
            {s.solutions.map((sol) => (
              <RevealItem key={sol.title} className="border-t border-white/10 py-7">
                <dt className="text-[1.2rem] font-medium tracking-[-0.02em]">{sol.title}</dt>
                <dd className="mt-2 text-[0.98rem] leading-relaxed text-fg-muted">{sol.body}</dd>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Use cases */}
      <section id="use-cases" aria-labelledby="usecases-title" className="section relative bg-ink-950">
        <div aria-hidden="true" className="blueprint absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="container-x relative">
          <Eyebrow index="03">Practical use cases</Eyebrow>
          <h2 id="usecases-title" className="t-display-m mt-6 max-w-3xl">
            What it looks like <span className="serif-accent text-signal-300">in practice.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[0.95rem] text-fg-muted">Illustrative examples of typical engagements, not client case studies.</p>
          <div className="mt-14 space-y-6">
            {s.useCases.map((u, i) => (
              <Reveal key={u.title} className="rounded-2xl border border-white/10 bg-ink-900/70 p-6 sm:p-8">
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="t-label text-fg-subtle">Use case {String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-[1.5rem] font-medium tracking-[-0.02em]">{u.title}</h3>
                    <p className="mt-2 text-[0.95rem] text-fg-muted">{u.context}</p>
                  </div>
                  <div className="flex items-center lg:col-span-8">
                    <FlowDiagram steps={u.flow} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process index="04" />

      {/* Technology approach */}
      <section aria-labelledby="tech-title" className="on-light section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="05">Technology approach</Eyebrow>
            <h2 id="tech-title" className="t-display-m mt-6">
              How it is <span className="serif-accent">engineered.</span>
            </h2>
          </div>
          <dl className="lg:col-span-8">
            {s.technology.map((t) => (
              <div key={t.area} className="grid gap-2 border-t border-graphite/15 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
                <dt className="t-label pt-1 text-graphite-muted">{t.area}</dt>
                <dd className="text-[1.02rem] leading-relaxed">{t.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="section bg-ink-900">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow index="06">Questions</Eyebrow>
            <h2 id="faq-title" className="t-display-m mt-6">
              Frequently <span className="serif-accent text-signal-300">asked.</span>
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={s.faqs} />
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <Link key={o.slug} href={`/services/${o.slug}`} className="group rounded-xl border border-white/10 p-6 transition-colors hover:border-white/30">
                  <p className="t-label text-fg-subtle">{o.division}</p>
                  <p className="mt-2 text-[1.2rem] font-medium tracking-[-0.02em] group-hover:text-signal-300">{o.name} →</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta title={`Ready to talk about ${s.name}?`} accent="Let's start." />
    </>
  );
}
