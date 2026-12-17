import type { Metadata } from "next";
import { photos } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Faq } from "@/components/ui/Faq";
import { CtaBand } from "@/components/ui/CtaBand";
import { Estimator } from "@/components/pricing/Estimator";
import { billing, engagementModels, formatMoney, pricedSeparately, saasTiers } from "@/content/pricing";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description:
    "How VYRON prices AI projects: fixed-scope projects, custom quotes, support plans, product subscriptions and usage-based AI costs, with a project estimator. Prices are quoted after discovery.",
  path: "/pricing",
});

const faq = [
  { q: "Why are there no prices on this page?", a: "Every project depends on your workflow, data and systems. Rather than publish numbers that do not fit, we share a written estimate after a free discovery call. When standard packages exist, their prices will appear here." },
  { q: "Is the discovery call free?", a: "Yes. The first call is free and has no obligation. Larger projects may include a short, paid discovery phase, agreed in advance." },
  { q: "Who pays for hosting and AI usage?", a: "You do, either directly to the provider in your own account, or through us at cost. Either way, usage limits and monitoring keep it visible." },
  { q: "How do I pay?", a: "By invoice. Payment is by international bank transfer or an invoicing service agreed in the proposal. There is no online checkout." },
  { q: "Can I buy a VYRON product subscription now?", a: "Not yet. The tiers below show the planned structure. No product is on sale, and no subscription is charged." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        image={photos.analyticsLaptop}
        index="$/00"
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        label="Pricing"
        title={
          <>
            Clear scope. <span className="silver">Honest estimates.</span>
          </>
        }
        intro={
          <p>
            Projects are scoped in writing before any work starts. Use the estimator to see the effort and timeline for typical work,
            then send it with your inquiry. Prices are quoted after a free discovery call.
          </p>
        }
      >
        <ButtonLink href="#estimator">Estimate a project</ButtonLink>
        <ButtonLink href="/contact?call=1" variant="ghost">
          Book a discovery call
        </ButtonLink>
      </PageHero>

      <Section aria-labelledby="models-title">
        <SectionHeader
          label="Engagement models"
          title={<span id="models-title">Five ways to work together.</span>}
          intro={<p>Most clients start with a fixed-scope project and add a support plan once the system is live.</p>}
        />
        <div className="mt-16 grid border-l border-t hairline md:grid-cols-2 lg:grid-cols-3">
          {engagementModels.map((m, i) => (
            <div key={m.key} className="flex flex-col border-b border-r hairline p-7 md:p-9">
              <p className="font-mono text-xs text-cyan">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-6 text-2xl text-fg">{m.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{m.bestFor}</p>
              <p className="mt-4 text-sm leading-relaxed text-fg/80">{m.howItWorks}</p>
              <p className="label mt-auto pt-8 text-silver">
                {m.price !== null ? `From ${formatMoney(m.price)} ${m.unit}` : m.key === "subscription" ? "Not yet on sale" : "Quoted after discovery"}
              </p>
            </div>
          ))}
          <div className="flex flex-col justify-between border-b border-r hairline bg-ink-2 p-7 md:p-9">
            <p className="label text-dim">Priced separately</p>
            <ul className="mt-6 space-y-4">
              {pricedSeparately.map((p) => (
                <li key={p.name}>
                  <p className="text-fg">{p.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <section id="estimator" aria-labelledby="est-title" className="scroll-mt-24 border-t hairline py-24 md:py-32">
        <div className="container-x">
          <p className="label text-dim">Project estimator</p>
          <h2 id="est-title" className="display mt-5 max-w-3xl text-[clamp(2rem,4.4vw,4rem)] text-fg">
            See the effort before <span className="silver">the first call.</span>
          </h2>
          <div className="mt-14">
            <Estimator />
          </div>
        </div>
      </section>

      <Section aria-labelledby="catalog-title">
        <SectionHeader label="Service catalog" title={<span id="catalog-title">What each service usually involves.</span>} />
        <ul className="mt-14 border-t hairline md:hidden">
          {services.map((s) => (
            <li key={s.slug} className="border-b hairline py-6">
              <a href={`/solutions/${s.slug}`} className="font-display text-xl font-normal text-fg">
                {s.name}
              </a>
              <dl className="mt-3 space-y-2 text-sm">
                {[
                  ["Ideal customer", s.catalog.idealCustomer],
                  ["Complexity", s.catalog.complexity],
                  ["Timeline", s.catalog.timelineEstimate],
                  ["Pricing model", s.catalog.pricingModel],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="label text-dim">{k}</dt>
                    <dd className="mt-0.5 leading-relaxed text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <div className="mt-14 hidden overflow-x-auto border hairline md:block">
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="bg-ink-2">
              <tr>
                {["Service", "Ideal customer", "Complexity", "Timeline (estimate)", "Pricing model"].map((h) => (
                  <th key={h} scope="col" className="label px-5 py-4 font-normal text-dim">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.slug} className="border-t hairline align-top">
                  <th scope="row" className="px-5 py-5 font-display text-base font-normal text-fg">
                    <a href={`/solutions/${s.slug}`} className="hover:text-cyan">
                      {s.name}
                    </a>
                  </th>
                  <td className="px-5 py-5 leading-relaxed text-muted">{s.catalog.idealCustomer}</td>
                  <td className="px-5 py-5 text-fg/90">{s.catalog.complexity}</td>
                  <td className="px-5 py-5 text-fg/90">{s.catalog.timelineEstimate.replace(/^Estimate: /, "")}</td>
                  <td className="px-5 py-5 leading-relaxed text-muted">{s.catalog.pricingModel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section aria-labelledby="tiers-title">
        <SectionHeader
          label="Product plans · planned"
          title={<span id="tiers-title">How product subscriptions will work.</span>}
          intro={
            <p>
              The planned tier structure for VYRON products. <strong className="font-medium text-fg">Nothing is on sale yet.</strong> Limits are
              design targets and may change before launch.
            </p>
          }
        />
        <div className="mt-14 grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-4">
          {saasTiers.map((t) => (
            <div key={t.name} className={`flex flex-col border-b border-r hairline p-7 ${t.name === "Business" ? "bg-ink-2" : ""}`}>
              <h3 className="display text-3xl text-fg">{t.name}</h3>
              <p className="mt-2 text-sm text-muted">{t.for}</p>
              <p className="label mt-6 text-silver">{t.price !== null ? `${formatMoney(t.price)} / month` : "Not yet priced"}</p>
              <dl className="mt-6 border-t hairline">
                {t.limits.map((l) => (
                  <div key={l.label} className="flex justify-between gap-3 border-b hairline py-2.5 text-sm">
                    <dt className="text-muted">{l.label}</dt>
                    <dd className="font-mono text-fg">{l.value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-6 space-y-2 text-sm text-fg/85">
                {t.features.map((f) => (
                  <li key={f}>· {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="billing-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-dim">Billing</p>
            <h2 id="billing-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              Paid by invoice.
            </h2>
            <p className="mt-6 leading-relaxed text-muted">{billing.note}</p>
          </div>
          <ol className="border-t hairline lg:col-span-7">
            {billing.steps.map((s, i) => (
              <li key={s} className="grid grid-cols-[3rem_1fr] gap-4 border-b hairline py-5 text-fg/90">
                <span className="font-mono text-xs text-cyan">0{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section aria-labelledby="faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-dim">FAQ</p>
            <h2 id="faq-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              Pricing questions.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faq} />
          </div>
        </div>
      </Section>

      <CtaBand
        title={
          <>
            Get a written estimate <span className="silver">for your project.</span>
          </>
        }
        body="Describe the workflow or product you have in mind. After a free discovery call you get a scope, a timeline and a price in writing."
        primary={{ label: "Request a discovery call", href: "/contact?call=1" }}
      />
    </>
  );
}
