import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, X } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { FinalCta } from "@/components/home/FinalCta";
import { getIndustry, industries } from "@/content/industries";
import { getService } from "@/content/services";


export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return {
    title: `AI & Software for ${ind.name}`,
    description: ind.metaDescription,
    alternates: { canonical: `/industries/${ind.slug}` },
    openGraph: { title: `AI & Software for ${ind.name} | VYRON`, description: ind.metaDescription, url: `/industries/${ind.slug}` },
  };
}

/**
 * Detail pages are fully static. Unknown slugs wait for the complete render instead of
 * a streamed fallback shell, so they return a real 404 status rather than a soft 404.
 */
export const ensureStatic = "navigation";

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  return (
    <>
      <PageHero
        tone="light"
        crumbs={[
          { label: "Industries", href: "/industries" },
          { label: ind.name, href: `/industries/${ind.slug}` },
        ]}
        eyebrow={`Industries · ${ind.name}`}
        lines={[{ text: ind.headline }, { text: ind.headlineAccent, accent: true }]}
        lead={ind.intro}
        aside={
          <div className="rounded-2xl border border-graphite/12 bg-paper-2 p-7">
            <p className="t-label text-graphite-muted">Questions worth asking</p>
            <ul className="mt-5 space-y-5">
              {ind.questions.map((q) => (
                <li key={q} className="serif-accent text-[1.45rem] leading-snug text-graphite">
                  “{q}”
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <ButtonLink href="/contact" variant="light" size="lg">
          Talk about your firm
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="challenges-title" className="section bg-ink-900">
        <div className="container-x">
          <Eyebrow index="01">Operational challenges</Eyebrow>
          <h2 id="challenges-title" className="t-display-m mt-6 max-w-3xl">
            Where the hours <span className="serif-accent text-signal-300">actually go.</span>
          </h2>
          <Reveal as="ol" stagger={0.07} className="mt-14 grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
            {ind.challenges.map((c, i) => (
              <RevealItem as="li" key={c.title} className="border-t border-white/10 py-8">
                <span className="t-label text-signal-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-[1.35rem] font-medium tracking-[-0.02em]">{c.title}</h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-fg-muted">{c.body}</p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="example-title" className="section relative bg-ink-950">
        <div aria-hidden="true" className="blueprint absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="container-x relative">
          <Eyebrow index="02">Before and after</Eyebrow>
          <h2 id="example-title" className="t-display-m mt-6 max-w-3xl">{ind.example.title}</h2>
          <p className="mt-4 max-w-2xl text-[0.95rem] text-fg-muted">
            An illustration of a typical process, not a client story. Your process will differ, which is why every project starts with discovery.
          </p>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Reveal className="rounded-2xl border border-white/10 bg-ink-900 p-7 sm:p-9">
              <p className="t-label text-fg-subtle">Today</p>
              <ol className="mt-6 space-y-4">
                {ind.example.before.map((b) => (
                  <li key={b} className="flex gap-3 text-[1rem] text-fg-muted">
                    <X aria-hidden="true" className="mt-1 size-4 shrink-0 text-fg-subtle" />
                    {b}
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={0.1} className="rounded-2xl border border-signal-400/30 bg-[linear-gradient(160deg,rgba(82,123,255,0.12),rgba(82,123,255,0.02))] p-7 sm:p-9">
              <p className="t-label text-signal-300">With a designed workflow</p>
              <ol className="mt-6 space-y-4">
                {ind.example.after.map((a) => (
                  <li key={a} className="flex gap-3 text-[1rem] text-fg">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-signal-400" />
                    {a}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="opps-title" className="on-light section">
        <div className="container-x">
          <Eyebrow index="03">Where we help</Eyebrow>
          <h2 id="opps-title" className="t-display-m mt-6 max-w-3xl">
            Practical starting <span className="serif-accent">points.</span>
          </h2>
          <ul className="mt-12 border-t border-graphite/15">
            {ind.opportunities.map((o) => {
              const svc = getService(o.service)!;
              return (
                <li key={o.area} className="border-b border-graphite/15">
                  <Link href={`/services/${svc.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:items-center md:gap-8">
                    <span className="text-[1.5rem] font-medium tracking-[-0.02em] group-hover:text-signal-700 md:col-span-4">{o.area}</span>
                    <span className="text-[0.98rem] leading-relaxed text-graphite-muted md:col-span-5">{o.body}</span>
                    <span className="t-label flex items-center justify-between gap-3 text-graphite-muted md:col-span-3 md:justify-end">
                      {svc.name}
                      <ArrowUpRight aria-hidden="true" className="size-4 text-graphite transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3">
            <span className="t-label text-graphite-muted">Other industries</span>
            {industries
              .filter((i) => i.slug !== ind.slug)
              .map((i) => (
                <Link key={i.slug} href={`/industries/${i.slug}`} className="text-[0.95rem] underline decoration-graphite/30 underline-offset-4 hover:decoration-graphite">
                  {i.name}
                </Link>
              ))}
          </div>
        </div>
      </section>

      <FinalCta title={`Let's look at how your ${ind.name.toLowerCase()} work flows.`} accent="Start here." />
    </>
  );
}
