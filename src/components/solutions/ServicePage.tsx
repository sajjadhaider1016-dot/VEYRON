import { PageHero } from "@/components/ui/PageHero";
import { servicePhoto } from "@/content/media";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Workflow } from "@/components/ui/Workflow";
import { Faq } from "@/components/ui/Faq";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { services, deliveryProcess, type Service } from "@/content/services";
import { JsonLd } from "@/components/ui/JsonLd";
import { absoluteUrl, site } from "@/content/site";
import Link from "next/link";

const SCOPE = {
  standard: { label: "Standard scope", cls: "border-cyan/40 text-cyan" },
  custom: { label: "Custom build", cls: "border-blue/50 text-blue-soft" },
};

export function ServicePage({ service }: { service: Service }) {
  const others = services.filter((s) => s.slug !== service.slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.capability,
    description: service.metaDescription,
    url: absoluteUrl(`/solutions/${service.slug}`),
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: "Worldwide",
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        image={servicePhoto[service.slug]}
        crumbs={[
          { name: "Solutions", path: "/solutions" },
          { name: service.name, path: `/solutions/${service.slug}` },
        ]}
        variant="blueprint"
        index={`S/0${services.findIndex((s) => s.slug === service.slug) + 1}`}
        label={`AI Solutions · ${service.name}`}
        title={service.headline}
        intro={<p>{service.intro}</p>}
        aside={
          <dl className="space-y-4">
            <p className="label text-silver">Specification</p>
            {[
              ["Service", service.name],
              ["Complexity", service.catalog.complexity],
              ["Timeline", service.catalog.timelineEstimate.replace(/^Estimate: /, "").replace(/, confirmed after discovery$/, "") + " (est.)"],
              ["Pricing", "Fixed scope or custom quote"],
              ["Review", "Human approval built in"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-t hairline pt-3">
                <dt className="label text-dim">{k}</dt>
                <dd className="text-right text-sm text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        }
      >
        <ButtonLink href={`/contact?service=${encodeURIComponent(service.name)}`}>Discuss your project</ButtonLink>
        <ButtonLink href="/products/vyron-ops" variant="ghost">
          See a working demo
        </ButtonLink>
      </PageHero>

      <section aria-label={`${service.name} workflow`} className="container-x -mt-4 pb-8">
        <Workflow steps={service.workflow} label={`${service.name} · typical workflow`} />
      </section>

      <Section aria-labelledby="problem-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="label text-bad/80">The problem</p>
            <h2 id="problem-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              {service.problem.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{service.problem.body}</p>
          </div>
          <ul className="self-end border-t hairline">
            {service.problem.points.map((p, i) => (
              <li key={p} className="grid grid-cols-[3rem_1fr] gap-4 border-b hairline py-6">
                <span className="font-mono text-xs text-bad/80">0{i + 1}</span>
                <span className="font-display text-lg leading-snug tracking-tight text-fg/90 md:text-xl">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section aria-labelledby="impact-title">
        <SectionHeader label="Business impact" title={<span id="impact-title">What changes for your team</span>} intro={<p>Outcomes we design for. Results depend on your process and data, and are measured during the project rather than promised up front.</p>} />
        <div className="mt-16 grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-4">
          {service.impact.map((m, i) => (
            <div key={m.title} className="border-b border-r hairline p-7">
              <p className="font-mono text-xs text-cyan">0{i + 1}</p>
              <h3 className="display mt-8 text-xl text-fg">{m.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{m.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <section aria-labelledby="solution-title" className="relative isolate overflow-hidden border-t hairline bg-ink-2 py-24 md:py-36">
        <div aria-hidden className="absolute -right-40 top-1/2 -z-10 h-[40rem] w-[40rem] -translate-y-1/2 bg-[radial-gradient(circle,rgba(57,123,255,0.16),transparent_65%)]" />
        <div className="container-x">
          <p className="label text-cyan">The solution</p>
          <h2 id="solution-title" className="display mt-8 max-w-[20ch] text-[clamp(2.4rem,6vw,5.6rem)] text-fg">
            {service.solution.title}
          </h2>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted md:ml-[33%]">{service.solution.body}</p>
        </div>
      </section>

      <Section aria-labelledby="features-title">
        <SectionHeader
          label="What we deliver"
          title={<span id="features-title">Capabilities</span>}
          intro={
            <p>
              <span className="text-cyan">Standard scope</span> items are part of a typical engagement.{" "}
              <span className="text-blue-soft">Custom build</span> items depend on your systems and access, and are confirmed during
              scoping. All services are delivered as projects; none of them is a self-serve product today.
            </p>
          }
        />
        <ul className="mt-16 border-t hairline">
          {service.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.04}>
              <li className="group grid gap-3 border-b hairline py-7 md:grid-cols-12 md:items-start md:gap-8">
                <span className="flex items-center gap-4 md:col-span-1">
                  <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="flex items-center gap-4 md:col-span-4">
                  <Icon name={f.icon} className="h-5 w-5 shrink-0 text-cyan" />
                  <h3 className="font-display text-xl font-normal tracking-[-0.03em] text-fg">{f.title}</h3>
                </span>
                <p className="leading-relaxed text-muted md:col-span-5">{f.body}</p>
                <span className="md:col-span-2 md:text-right">
                  <span className={`label inline-block border px-2.5 py-1 ${SCOPE[f.scope].cls}`}>{SCOPE[f.scope].label}</span>
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="usecases-title">
        <SectionHeader label="Use cases" title={<span id="usecases-title">Where it makes a difference</span>} />
        <div className="mt-16 grid gap-x-16 md:grid-cols-2">
          {service.useCases.map((u, i) => (
            <div key={u.title} className="border-t hairline py-10">
              <p className="mega text-5xl text-transparent [-webkit-text-stroke:1px_rgba(201,206,216,0.35)]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-6 text-2xl text-fg md:text-3xl">{u.title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-muted">{u.body}</p>
            </div>
          ))}
        </div>
        <div className="ticks mt-12 grid gap-8 border border-cyan/20 bg-cyan/[0.03] p-8 md:grid-cols-12 md:p-10">
          <div className="md:col-span-4">
            <p className="label text-cyan">Safeguards</p>
            <p className="display mt-3 text-2xl text-fg">Built in, not bolted on.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 md:col-span-8">
            {service.safeguards.map((s) => (
              <li key={s} className="flex gap-3 text-[0.95rem] leading-relaxed text-fg/90">
                <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section aria-labelledby="deliver-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="label text-dim">Deliverables</p>
            <h2 id="deliver-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              What you receive.
            </h2>
            <ul className="mt-10 border-t hairline">
              {service.deliverables.map((d) => (
                <li key={d} className="flex gap-4 border-b hairline py-4 text-fg/90">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-cyan" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="label mt-10 text-dim">Technologies</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.technologies.map((t) => (
                <li key={t} className="border hairline px-3 py-1.5 font-mono text-xs text-silver">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div className="ticks border hairline bg-ink-2/70 p-7 md:p-10">
              <p className="label text-silver">Engagement · catalog entry</p>
              <dl className="mt-6">
                {[
                  ["Ideal customer", service.catalog.idealCustomer],
                  ["Typical scope", service.catalog.scope],
                  ["Complexity", service.catalog.complexity],
                  ["Timeline", service.catalog.timelineEstimate],
                  ["Maintenance", service.catalog.maintenance],
                  ["Pricing model", service.catalog.pricingModel],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-2 border-t hairline py-4 sm:grid-cols-[10rem_1fr]">
                    <dt className="label text-dim">{k}</dt>
                    <dd className="text-[0.95rem] leading-relaxed text-fg/90">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-wrap gap-4">
                <ButtonLink href={`/pricing#estimator`} variant="ghost">
                  Estimate a project
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <section aria-labelledby="process-title" className="border-t hairline py-24 md:py-32">
        <div className="container-x">
          <p className="label text-dim">Process</p>
          <h2 id="process-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
            How an engagement runs.
          </h2>
          <ol className="mt-14 grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-6">
            {deliveryProcess.map((p, i) => (
              <li key={p.step} className="border-b border-r hairline p-6">
                <span className="font-mono text-xs text-cyan">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-6 text-lg text-fg">{p.step}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section aria-labelledby="faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label text-dim">FAQ</p>
            <h2 id="faq-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              Questions, answered plainly.
            </h2>
            <p className="mt-6 text-muted">
              Related solutions:{" "}
              {others.map((o, i) => (
                <span key={o.slug}>
                  <Link href={`/solutions/${o.slug}`} className="text-fg underline underline-offset-4 hover:text-cyan">
                    {o.name}
                  </Link>
                  {i < others.length - 1 ? " · " : ""}
                </span>
              ))}
            </p>
          </div>
          <div className="lg:col-span-8">
            <Faq items={service.faq} />
          </div>
        </div>
      </Section>

      <CtaBand
        title={
          <>
            Explore {service.name.toLowerCase()} <span className="silver">for your business.</span>
          </>
        }
        body="Share the workflow you have in mind. You will get a clear view of what is feasible, what it would take, and whether AI is the right tool."
        primary={{ label: "Start a conversation", href: `/contact?service=${encodeURIComponent(service.name)}` }}
      />
    </>
  );
}
