import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { CtaBand } from "@/components/ui/CtaBand";
import { Section, SectionHeader } from "@/components/ui/Section";
import { industries } from "@/content/industries";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "How VYRON applies AI automation, agents and document intelligence in real estate, professional services, digital agencies, startups and business operations.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        label="Industries"
        title={
          <>
            Practical AI for teams that run on <span className="serif-accent text-cyan">information.</span>
          </>
        }
        intro={
          <p>
            The same patterns appear across sectors: information arrives unstructured, people re-type it, and decisions wait on reports.
            Here is how those patterns show up — and how we approach them.
          </p>
        }
      />
      <section className="border-t hairline" aria-label="Industries">
        <div className="container-x">
          {industries.map((ind, i) => (
            <article key={ind.key} id={ind.key} className="grid scroll-mt-28 gap-8 border-b hairline py-14 md:grid-cols-12 md:py-20">
              <div className="md:col-span-1">
                <span className="font-mono text-xs text-dim">0{i + 1}</span>
              </div>
              <div className="md:col-span-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line-strong text-cyan">
                  <Icon name={ind.icon} className="h-6 w-6" />
                </span>
                <h2 className="mt-6 text-3xl font-medium tracking-tight text-fg md:text-4xl">{ind.name}</h2>
                <p className="mt-4 max-w-md leading-relaxed text-muted">{ind.summary}</p>
              </div>
              <div className="md:col-span-6">
                <p className="eyebrow mb-4">Typical applications</p>
                <ul className="divide-y divide-line border-y hairline">
                  {ind.applications.map((a) => (
                    <li key={a} className="flex gap-3 py-3.5 text-fg/90">
                      <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-cyan" />
                      {a}
                    </li>
                  ))}
                </ul>
                {ind.href && (
                  <Link href={ind.href} className="mt-6 inline-flex items-center gap-2 text-sm text-fg underline-offset-[6px] hover:underline">
                    {ind.key === "real-estate" ? "Real estate in depth" : "Business applications in depth"} <span aria-hidden>→</span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <Section aria-labelledby="not-listed">
        <SectionHeader
          label="Not listed?"
          title={<span id="not-listed">If your work runs on email, documents and reports, the patterns apply.</span>}
          intro={<p>We are happy to look at any workflow and tell you honestly whether AI would help.</p>}
        />
      </Section>
      <CtaBand />
    </>
  );
}
