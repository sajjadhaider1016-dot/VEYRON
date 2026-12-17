import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Workflow } from "@/components/ui/Workflow";
import { Faq } from "@/components/ui/Faq";
import { CtaBand } from "@/components/ui/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { services, type Service } from "@/content/services";
import Link from "next/link";

const SCOPE = {
  standard: { label: "Standard scope", cls: "border-cyan/40 text-cyan" },
  custom: { label: "Custom build", cls: "border-blue/50 text-blue-soft" },
};

export function ServicePage({ service }: { service: Service }) {
  const others = services.filter((s) => s.slug !== service.slug);
  return (
    <>
      <PageHero
        crumbs={[
          { name: "Solutions", path: "/solutions" },
          { name: service.name, path: `/solutions/${service.slug}` },
        ]}
        label={`VYRON AI Solutions · ${service.name}`}
        title={service.headline}
        intro={<p>{service.intro}</p>}
        aside={<Workflow steps={service.workflow} label={`${service.name} · typical workflow`} />}
      >
        <ButtonLink href={`/contact?service=${encodeURIComponent(service.name)}`}>Discuss your project</ButtonLink>
        <ButtonLink href="/products/vyron-ops" variant="ghost">
          See a working demo
        </ButtonLink>
      </PageHero>

      <Section aria-labelledby="problem-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow text-bad/80">The problem</p>
            <h2 id="problem-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              {service.problem.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{service.problem.body}</p>
          </div>
          <ul className="space-y-px self-end overflow-hidden rounded-2xl border hairline bg-line">
            {service.problem.points.map((p, i) => (
              <li key={p} className="flex gap-5 bg-ink p-6">
                <span className="font-mono text-xs text-dim">0{i + 1}</span>
                <span className="leading-relaxed text-fg/90">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section aria-labelledby="solution-title">
        <SectionHeader
          label="The solution"
          title={<span id="solution-title">{service.solution.title}</span>}
          intro={<p>{service.solution.body}</p>}
        />
      </Section>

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
        <div className="mt-16 grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-3">
          {service.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.06} className="border-b border-r hairline p-7 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <Icon name={f.icon} className="h-6 w-6 text-cyan" />
                <span className={`rounded-full border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider ${SCOPE[f.scope].cls}`}>
                  {SCOPE[f.scope].label}
                </span>
              </div>
              <h3 className="mt-7 text-xl font-medium tracking-tight text-fg">{f.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="usecases-title">
        <SectionHeader label="Use cases" title={<span id="usecases-title">Where it makes a difference</span>} />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border hairline bg-line md:grid-cols-2">
          {service.useCases.map((u) => (
            <div key={u.title} className="bg-ink p-8 md:p-10">
              <h3 className="text-xl font-medium tracking-tight text-fg">{u.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{u.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-8 rounded-2xl border border-cyan/20 bg-cyan/[0.03] p-8 md:grid-cols-12 md:p-10">
          <div className="md:col-span-4">
            <p className="eyebrow text-cyan">Safeguards</p>
            <p className="mt-3 text-xl font-medium tracking-tight text-fg">Built-in, not bolted on.</p>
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

      <Section aria-labelledby="faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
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
            Explore {service.name.toLowerCase()} <span className="serif-accent text-cyan">for your business.</span>
          </>
        }
        body="Share the workflow you have in mind. You will get a clear view of what is feasible, what it would take, and whether AI is the right tool."
        primary={{ label: "Start a conversation", href: `/contact?service=${encodeURIComponent(service.name)}` }}
      />
    </>
  );
}
