import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { OpsDemo } from "@/components/ops/OpsDemo";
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
        crumbs={[
          { name: "Products", path: "/products" },
          { name: "VYRON Ops", path: "/products/vyron-ops" },
        ]}
        label="VYRON Products · Flagship · Interactive demo"
        title={
          <>
            VYRON <span className="serif-accent text-cyan">Ops</span>
          </>
        }
        intro={
          <>
            <p className="text-2xl text-fg/90">{ops.positioning}</p>
            <p className="mt-5">
              Business email and document intelligence. VYRON Ops reads incoming messages and attachments, extracts structured data,
              calculates the figures that matter and prepares a report for human review, with every value linked to its source.
            </p>
          </>
        }
      >
        <ButtonLink href="#demo">Try the demo</ButtonLink>
        <ButtonLink href="/contact?service=VYRON" variant="ghost">
          Request early access
        </ButtonLink>
      </PageHero>

      <Section aria-labelledby="problem-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow text-bad/80">The problem</p>
            <h2 id="problem-title" className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">
              Important information arrives buried in email.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Businesses receive large volumes of emails, attachments, listings and documents. Reviewing, organising and re-typing them by
              hand wastes skilled time, and figures copied between tools are easy to get wrong.
            </p>
          </div>
          <div>
            <p className="eyebrow text-cyan">The solution</p>
            <h2 className="display mt-5 text-[clamp(1.9rem,3.6vw,3rem)] text-fg">Structured, checked, ready to decide on.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              VYRON Ops processes that information into structured business intelligence: a clean record, calculated metrics, a
              draft report and a full activity history, waiting for a person to approve.
            </p>
          </div>
        </div>
      </Section>

      <section id="demo" className="relative scroll-mt-24 border-t hairline py-20 md:py-28" aria-labelledby="demo-title">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(57,123,255,0.14),transparent_70%)]" />
        <div className="container-x relative">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow text-cyan">Interactive demo</p>
              <h2 id="demo-title" className="display mt-4 text-[clamp(2rem,4vw,3.4rem)] text-fg">
                Process a message end to end.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Select a message, run the pipeline, inspect each extracted value&rsquo;s source, adjust assumptions, then approve or request
              changes. The demo uses fictional sample data and deterministic processing. No AI model is connected.
            </p>
          </div>
          <OpsDemo />
          <p className="mt-4 text-xs text-dim">
            Try the second message (Maple Court) to see how missing operating expenses are handled, and the invoice to see routing for other
            document types.
          </p>
        </div>
      </section>

      <Section aria-labelledby="how-title">
        <SectionHeader label="How it works" title={<span id="how-title">Six steps, every one of them visible.</span>} />
        <ol className="mt-16 grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-3">
          {how.map((h, i) => (
            <li key={h.title} className="border-b border-r hairline p-7 md:p-9">
              <div className="flex items-center justify-between">
                <Icon name={h.icon} className="h-6 w-6 text-cyan" />
                <span className="font-mono text-xs text-dim">0{i + 1}</span>
              </div>
              <h3 className="mt-7 text-xl font-medium text-fg">{h.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{h.body}</p>
            </li>
          ))}
        </ol>
      </Section>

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
        <ul className="mt-16 grid gap-px overflow-hidden rounded-2xl border hairline bg-line sm:grid-cols-2 lg:grid-cols-3">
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
            <li key={t} className="flex items-start justify-between gap-4 bg-ink p-6">
              <span>
                <span className="block font-medium text-fg">{t}</span>
                <span className="mt-1 block text-sm text-muted">{d}</span>
              </span>
              <span
                className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider ${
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
            Shape the first release of <span className="serif-accent text-cyan">VYRON Ops.</span>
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
