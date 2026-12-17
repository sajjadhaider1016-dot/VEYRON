import type { Metadata } from "next";
import { photos } from "@/content/media";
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
        image={photos.cityRiverDusk}
        index="I/00"
        crumbs={[{ name: "Industries", path: "/industries" }]}
        label="Industries"
        visual={
          <figure className="ticks border hairline bg-ink-2/70 p-6 md:p-8" aria-label="The common pattern across industries">
            <figcaption className="label mb-6 text-dim">The common pattern</figcaption>
            <ol className="space-y-3">
              {[
                ["Today", "Information arrives unstructured", "text-bad/80"],
                ["Today", "People re-type it between tools", "text-bad/80"],
                ["Today", "Decisions wait on manual reports", "text-bad/80"],
                ["With VYRON", "Structured, checked, source-linked", "text-cyan"],
              ].map(([k, v, c], i) => (
                <li key={v} className={`grid grid-cols-[6.5rem_1fr] items-baseline gap-3 border-t pt-3 ${i === 3 ? "border-cyan/40" : "hairline"}`}>
                  <span className={`label ${c}`}>{k}</span>
                  <span className={i === 3 ? "text-fg" : "text-muted"}>{v}</span>
                </li>
              ))}
            </ol>
          </figure>
        }
        title={
          <>
            Practical AI for teams that run on <span className="silver">information.</span>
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
                <Icon name={ind.icon} className="h-6 w-6 text-cyan" />
                <h2 className="display mt-6 text-[clamp(2.2rem,4.4vw,4rem)] text-fg">{ind.name}</h2>
                <p className="mt-4 max-w-md leading-relaxed text-muted">{ind.summary}</p>
                <dl className="mt-8 max-w-md space-y-4">
                  <div className="border-l border-bad/50 pl-4">
                    <dt className="label text-bad/80">Problem</dt>
                    <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-fg/85">{ind.problem}</dd>
                  </div>
                  <div className="border-l border-cyan/60 pl-4">
                    <dt className="label text-cyan">Solution</dt>
                    <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-fg/85">{ind.solution}</dd>
                  </div>
                </dl>
              </div>
              <div className="md:col-span-6">
                <p className="label mb-4 text-dim">Typical applications</p>
                <ul className="divide-y divide-line border-y hairline">
                  {ind.applications.map((a) => (
                    <li key={a} className="flex gap-3 py-3.5 text-fg/90">
                      <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-cyan" />
                      {a}
                    </li>
                  ))}
                </ul>
                {ind.href && (
                  <Link href={ind.href} className="label mt-6 inline-flex items-center gap-2 text-fg underline-offset-[6px] hover:text-cyan">
                    {ind.key === "real-estate" ? "Real estate in depth" : ind.key === "startups" ? "Startups in depth" : "Professional services in depth"} <span aria-hidden>→</span>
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
