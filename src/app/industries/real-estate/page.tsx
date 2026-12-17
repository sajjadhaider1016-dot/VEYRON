import type { Metadata } from "next";
import { IndustryPage, type IndustryPageContent } from "@/components/solutions/IndustryPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI for Real Estate",
  description:
    "AI for real estate teams: extract listing details and financials from emails and PDFs, calculate NOI, cap rate and cash flow deterministically, and prepare review-ready deal summaries.",
  path: "/industries/real-estate",
});

const content: IndustryPageContent = {
  crumb: { name: "Real estate", path: "/industries/real-estate" },
  label: "Industries · Real estate",
  title: (
    <>
      From listing email to deal summary, <span className="serif-accent text-cyan">without the re-typing.</span>
    </>
  ),
  intro:
    "Investors, brokers and property managers receive listings, offering memoranda, rent rolls and inquiries in every format. AI can read them, structure the figures and calculate first-pass metrics, so people spend their time evaluating deals rather than copying numbers.",
  workflowLabel: "Listing intake · example workflow",
  workflow: [
    { label: "Listing arrives", detail: "Broker email or PDF" },
    { label: "Extract", detail: "Price, units, rent, expenses" },
    { label: "Validate", detail: "Missing figures flagged" },
    { label: "Calculate", detail: "NOI, cap rate, cash flow" },
    { label: "Review", detail: "Analyst approves summary" },
  ],
  challenges: [
    { title: "Inconsistent formats", body: "Every broker and platform presents listings differently, so comparison takes manual work." },
    { title: "Figures buried in PDFs", body: "Rent, expenses and occupancy are spread across emails, attachments and rent rolls." },
    { title: "Spreadsheet re-entry", body: "Analysts re-type the same numbers into underwriting models for every deal." },
    { title: "Advertised vs actual", body: "Marketed cap rates often rely on assumptions that need checking against stated figures." },
  ],
  applications: [
    {
      title: "Listing and offering memorandum extraction",
      body: "Pull property name, location, price, units, rent, other income and operating expenses into a consistent record with source references.",
      icon: "extract",
      link: { label: "See it in the VYRON Ops demo", href: "/products/vyron-ops#demo" },
    },
    {
      title: "Deterministic first-pass underwriting",
      body: "Calculate gross potential rent, EGI, NOI, cap rate, debt service, cash flow, cash-on-cash and DSCR with visible formulas and editable assumptions.",
      icon: "chart",
    },
    {
      title: "Deal pipeline organisation",
      body: "Classify incoming emails (listings, tenant requests, vendor invoices, viewing requests) and route them to the right queue.",
      icon: "workflow",
    },
    {
      title: "Lease and document Q&A",
      body: "Find terms, dates and obligations across leases and agreements with references to the exact clause, as support for professional review.",
      icon: "document",
      link: { label: "Document intelligence", href: "/solutions/document-intelligence" },
    },
  ],
  note: (
    <p>
      VYRON systems organise information and perform standard calculations. They do not provide investment, valuation, legal or tax
      advice, and they never invent figures that are missing from the source. Final decisions remain with you and your advisers.
    </p>
  ),
  faq: [
    { q: "Which metrics can be calculated?", a: "Gross potential rent, vacancy loss, effective gross income, NOI, cap rate, gross rent multiplier, expense ratio, price per unit, loan amount, debt service, cash flow, cash-on-cash return and DSCR. Additional metrics can be added to a custom build." },
    { q: "What if a listing does not include operating expenses?", a: "The system marks expenses as missing and does not calculate NOI or anything that depends on it. A reviewer can enter a verified figure, which is clearly labelled as reviewer-entered." },
    { q: "Can it connect to our CRM or deal tracker?", a: "Often, yes, if the system offers an API or import. Integrations are scoped per project during discovery." },
  ],
  cta: {
    title: (
      <>
        Bring structure to your <span className="serif-accent text-cyan">deal flow.</span>
      </>
    ),
    body: "Tell us how listings reach you today and what your team does with them. We will suggest a practical first step.",
  },
};

export default function RealEstatePage() {
  return <IndustryPage c={content} />;
}
