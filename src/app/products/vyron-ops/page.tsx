import type { Metadata } from "next";
import { photos } from "@/content/media";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { OpsDemo } from "@/components/ops/OpsDemo";
import { OpsInterface } from "@/components/ops/OpsInterface";
import { TiltStage } from "@/components/ui/TiltStage";
import { products } from "@/content/products";
import { absoluteUrl, site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "VYRON Ops — Business Email & Document Intelligence",
  description:
    "VYRON Ops turns business emails and documents into structured data, deterministic financial metrics and review-ready reports. Try the interactive demo with sample data, no account needed.",
  path: "/products/vyron-ops",
});

const ops = products[0];

const how = [
  { icon: "email" as const, title: "Receive", body: "Messages and attachments arrive from a connected inbox or upload. In the demo, a sample inbox stands in for this step." },
  { icon: "tag" as const, title: "Classify", body: "Each item is categorised (listing, invoice, scheduling, other) and routed to the right queue." },
  { icon: "extract" as const, title: "Extract", body: "Defined fields are pulled into a structured record. Each value keeps a reference to the exact source line." },
  { icon: "shield" as const, title: "Validate", body: "Required fields, types and ranges are checked. Missing values are flagged, never invented." },
  { icon: "chart" as const, title: "Calculate", body: "Financial metrics are computed by tested, deterministic code with assumptions shown alongside." },
  { icon: "approval" as const, title: "Review", body: "A person checks the record and report, adds verified values if needed, and approves or requests changes." },
];

const faq = [
  { q: "Is the demo using AI?", a: "No. The demo uses a deterministic, rule-based extractor and calculator so that it works without any API key and behaves predictably. It is labelled as such throughout. The production product is designed to add an AI model for understanding varied documents, behind the same validation and review steps." },
  { q: "Can I connect my Gmail or Outlook inbox?", a: "Not yet. Live inbox connections are not available in the demo. The backend is structured so that email provider integrations can be added later; they will require your explicit authorisation." },
  { q: "How are financial figures calculated?", a: "With standard formulas implemented in code: gross potential rent, vacancy, effective gross income, NOI, cap rate, debt service, cash flow, cash-on-cash and DSCR. Assumptions such as vacancy rate and financing terms are shown and editable. The model never generates numbers." },
  { q: "What happens when information is missing?", a: "The field is marked as missing and any metric that depends on it is not calculated. A reviewer can enter a verified value, which is labelled as reviewer-entered in the record, report and activity log." },
  { q: "Is my pasted text stored?", a: "No. Text pasted into the demo is processed in memory by the server and returned. It is not saved or logged. Please do not paste confidential or personal data." },
  { q: "Is this financial advice?", a: "No. VYRON Ops organises information and performs standard calculations to support a person's review. Investment decisions should be made with qualified professionals." },
];

export default function VyronOpsPage() {
  return (
    <>
      <PageHero
        image={photos.dashboardScreens}
        variant="launch"
        index="P/01"
        crumbs={[
          { name: "Products", path: "/products" },
          { name: "VYRON Ops", path: "/products/vyron-ops" },
        ]}
        label="Flagship product · Interactive demo"
        title={
          <>
            VYRON <span className="silver">Ops</span>
          </>
        }
        intro={
          <>
            <p className="display text-[clamp(1.3rem,2.4vw,2rem)] text-silver">{ops.positioning}</p>
            <p className="mt-6">
              Business email and document intelligence. VYRON Ops reads incoming messages and attachments, extracts structured data,
              calculates the figures that matter and prepares a report for human review, with every value linked to its source.
            </p>
          </>
        }
        visual={
          <>
            <TiltStage>
              <OpsInterface />
            </TiltStage>
            <p className="label mt-5 text-center text-dim">Review screen · one fictional sample scenario · deterministic processing</p>
          </>
        }
      >
        <ButtonLink href="#demo">Try the live demo</ButtonLink>
        <ButtonLink href="/contact?service=VYRON" variant="ghost">
          Request early access
        </ButtonLink>
      </PageHero>

      {/* Benefits strip */}
      <section aria-label="Key benefits" className="border-y hairline bg-ink-2">
        <dl className="container-x grid grid-cols-2 lg:grid-cols-4">
          {[
            ["Every value", "linked to its source line"],
            ["Zero figures", "generated by a model"],
            ["17 metrics", "from tested, deterministic code"],
            ["1 person", "approves before anything moves"],
          ].map(([k, v], i) => (
            <div key={k} className={`py-8 md:py-10 ${i % 2 ? "pl-6 md:pl-10" : "pr-6"} ${i ? "lg:border-l lg:pl-10 hairline" : ""} ${i > 1 ? "border-t lg:border-t-0 hairline" : ""}`}>
              <dt className="display text-[clamp(1.5rem,2.6vw,2.3rem)] text-fg">{k}</dt>
              <dd className="label mt-2 text-dim">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Problem → solution */}
      <section aria-labelledby="problem-title" className="relative py-24 md:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-0">
          <div className="lg:border-r lg:pr-16 hairline">
            <p className="label text-bad/80">Before</p>
            <h2 id="problem-title" className="display mt-6 text-[clamp(2rem,4vw,3.6rem)] text-fg/60">
              Important information arrives buried in email.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Businesses receive large volumes of emails, attachments, listings and documents. Reviewing, organising and re-typing them by
              hand wastes skilled time, and figures copied between tools are easy to get wrong.
            </p>
          </div>
          <div className="lg:pl-16">
            <p className="label text-cyan">With VYRON Ops</p>
            <h2 className="display mt-6 text-[clamp(2rem,4vw,3.6rem)] text-fg">
              Structured, checked, <span className="silver">ready to decide on.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              VYRON Ops processes that information into structured business intelligence: a clean record, calculated metrics, a
              draft report and a full activity history, waiting for a person to approve.
            </p>
          </div>
        </div>
      </section>

      <section id="demo" className="relative scroll-mt-24 border-t hairline bg-ink-2 py-20 md:py-28" aria-labelledby="demo-title">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(57,123,255,0.16),transparent_70%)]" />
        <div className="container-x relative">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="label flex items-center gap-3 text-cyan">
                <span className="h-1.5 w-1.5 animate-[pulse-dot_1.6s_ease-in-out_infinite] bg-cyan" aria-hidden />
                Live · Interactive demo
              </p>
              <h2 id="demo-title" className="display mt-5 text-[clamp(2.2rem,5vw,4.4rem)] text-fg">
                Process a message <span className="silver">end to end.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Select a message, run the pipeline, inspect each extracted value&rsquo;s source, adjust assumptions, then approve or request
              changes. The demo uses fictional sample data and deterministic processing. No AI model is connected. Its sample inbox follows one scenario, a property deal desk, because deal analysis shows extraction and calculation clearly. The same pipeline applies to invoices, client intake, orders and reporting in any industry.
            </p>
          </div>
          <OpsDemo />
          <p className="mt-4 text-xs text-dim">
            Try the second message (Maple Court) to see how missing operating expenses are handled, and the invoice to see routing for other
            document types.
          </p>
        </div>
      </section>

      <section aria-labelledby="how-title" className="relative border-t hairline py-24 md:py-36">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12">
            <p className="label text-dim lg:col-span-3">Workflow</p>
            <h2 id="how-title" className="display text-[clamp(2.2rem,5vw,4.6rem)] text-fg lg:col-span-9">
              Six steps, <span className="silver">every one visible.</span>
            </h2>
          </div>
          <ol className="relative mt-16 grid gap-y-12 md:mt-24 md:grid-cols-3 lg:grid-cols-6">
            <span aria-hidden className="absolute left-0 right-0 top-[1.375rem] hidden h-px bg-line-strong lg:block" />
            <span aria-hidden className="absolute left-0 top-[calc(1.375rem-1px)] hidden h-[3px] w-24 animate-[signal_6s_cubic-bezier(.6,0,.4,1)_infinite] bg-gradient-to-r from-transparent via-cyan to-transparent motion-reduce:hidden lg:block" />
            {how.map((h, i) => (
              <li key={h.title} className="relative pr-6">
                <span className={`relative flex h-11 w-11 items-center justify-center border ${i === 5 ? "border-fg bg-fg text-ink" : "border-line-strong bg-ink text-cyan"}`}>
                  <Icon name={h.icon} className="h-5 w-5" />
                </span>
                <p className="label mt-6 text-dim">0{i + 1}</p>
                <h3 className="display mt-2 text-2xl text-fg">{h.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{h.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Section aria-labelledby="features-title">
        <SectionHeader
          label="Features"
          title={<span id="features-title">What VYRON Ops is designed to do.</span>}
          intro={
            <p>
              Features marked <span className="text-cyan">In demo</span> can be tried above. Features marked{" "}
              <span className="text-blue-soft">Planned</span> are part of the product design and not yet available.
            </p>
          }
        />
        <ul className="mt-16 border-t hairline">
          {[
            ["Email processing", "Classification and routing of incoming messages", "In demo"],
            ["Document extraction", "Fields from email bodies and attachment text", "In demo"],
            ["Structured data", "Typed records with validation", "In demo"],
            ["Categorisation", "Listing, invoice, scheduling and general", "In demo"],
            ["Financial metrics", "NOI, cap rate, cash flow, DSCR and more", "In demo"],
            ["Source references", "Line-level links for every value", "In demo"],
            ["Reporting", "Downloadable Markdown report", "In demo"],
            ["Activity history", "System and reviewer actions logged", "In demo"],
            ["Human review & approval", "Approve, request changes, reopen", "In demo"],
            ["Live inbox connection", "Gmail / Microsoft 365 with your authorisation", "Planned"],
            ["AI model extraction", "For varied, unstructured documents", "Planned"],
            ["Team dashboard", "Shared queues, history and exports", "Planned"],
          ].map(([t, d, s]) => (
            <li key={t} className="grid grid-cols-[1fr_auto] items-center gap-4 border-b hairline py-5 md:grid-cols-[1fr_1.4fr_auto] md:py-6">
              <span className="font-display text-lg font-normal tracking-[-0.03em] text-fg md:text-xl">{t}</span>
              <span className="order-3 col-span-2 text-sm text-muted md:order-none md:col-span-1">{d}</span>
              <span
                className={`label shrink-0 border px-2.5 py-1 ${
                  s === "In demo" ? "border-cyan/40 text-cyan" : "border-blue/50 text-blue-soft"
                }`}
              >
                {s}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="faq-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              About the demo and the product.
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
            Shape the first release of <span className="silver">VYRON Ops.</span>
          </>
        }
        body="If your team handles listings, invoices or similar documents by email, we would like to hear how you work today."
        primary={{ label: "Request early access", href: "/contact?service=VYRON" }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "VYRON Ops",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: "Business email and document intelligence: extraction, deterministic financial metrics, source references and human review. Interactive demonstration with sample data.",
          url: absoluteUrl("/products/vyron-ops"),
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
    </>
  );
}
