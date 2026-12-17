import type { IconName } from "@/components/ui/Icon";

export type ProductStatus = "Interactive demo" | "In development" | "Coming soon";

export type Product = {
  slug: string;
  name: string;
  positioning: string;
  summary: string;
  status: ProductStatus;
  statusNote: string;
  href: string | null;
  capabilities: { title: string; icon: IconName }[];
  /** Where the product comes from. Shown on product pages; keep factual. */
  origin?: string;
  /** Public URL of a hosted instance. null until one exists. */
  liveUrl?: string | null;
};

export const products: Product[] = [
  {
    slug: "vyron-ops",
    name: "VYRON Ops",
    positioning: "Turn business information into actionable intelligence.",
    summary:
      "Business email and document intelligence. VYRON Ops reads incoming messages and attachments, extracts structured data, calculates the figures that matter and prepares a report for human review.",
    status: "Interactive demo",
    statusNote:
      "A working demonstration with sample data and deterministic processing is available now. Live inbox connections are not yet available.",
    href: "/products/vyron-ops",
    capabilities: [
      { title: "Email processing", icon: "email" },
      { title: "Document extraction", icon: "extract" },
      { title: "Structured data", icon: "data" },
      { title: "Categorisation", icon: "tag" },
      { title: "Reporting dashboard", icon: "report" },
      { title: "Financial metrics", icon: "chart" },
      { title: "Source references", icon: "link" },
      { title: "Activity history", icon: "history" },
      { title: "Human review and approval", icon: "approval" },
    ],
  },
  {
    slug: "insightdocs",
    name: "InsightDocs",
    positioning: "Understand every document. Discover every insight.",
    summary:
      "Evidence-grounded document intelligence. Upload papers, reports and contracts, ask questions and get answers that cite the exact page and passage, compare documents and extract structured data.",
    status: "In development",
    statusNote:
      "Core features are built and tested in the founder's private codebase. There is no public hosted version yet, so access is by arrangement.",
    href: "/products/insightdocs",
    origin: "Built by the VYRON founder.",
    liveUrl: null,
    capabilities: [
      { title: "PDF, DOCX, TXT, Markdown and CSV ingestion", icon: "document" },
      { title: "Hybrid search (vector + full text)", icon: "search" },
      { title: "Answers with page-level citations", icon: "link" },
      { title: "Abstains when evidence is missing", icon: "shield" },
      { title: "Multi-document comparison", icon: "compare" },
      { title: "Structured extraction", icon: "extract" },
      { title: "Research reports from retrieved sources", icon: "report" },
    ],
  },
  {
    slug: "pdfora",
    name: "PDFora",
    positioning: "Every PDF. Every tool. One place.",
    summary:
      "An all-in-one PDF and document workspace: tools to organise, compress, convert, edit, sign, protect, redact and OCR documents, a versioned workspace, workflows, a developer API and AI features whose answers cite their page.",
    status: "In development",
    statusNote:
      "Built and tested in the founder's private codebase. Some features need external services before a public launch. No public hosted version yet.",
    href: "/products/pdfora",
    origin: "Built by the VYRON founder.",
    liveUrl: null,
    capabilities: [
      { title: "Organise, compress and convert", icon: "layers" },
      { title: "Edit, sign and verify signatures", icon: "approval" },
      { title: "Protect and redact", icon: "lock" },
      { title: "OCR for scanned documents", icon: "eye" },
      { title: "Versioned document workspace", icon: "history" },
      { title: "Workflows and batch processing", icon: "workflow" },
      { title: "Developer API", icon: "code" },
      { title: "AI chat and summaries with page citations", icon: "sparkle" },
    ],
  },
  {
    slug: "vyron-agents",
    name: "VYRON Agents",
    positioning: "Intelligent agents built to get work done.",
    summary:
      "A platform for configuring task agents that research, plan multi-step work, use approved tools and ask for approval before acting.",
    status: "In development",
    statusNote: "Not yet available. The same approach is offered today through custom AI agent projects.",
    href: null,
    capabilities: [
      { title: "Research automation", icon: "search" },
      { title: "Multi-step workflows", icon: "workflow" },
      { title: "Tool usage", icon: "integration" },
      { title: "Task management", icon: "check" },
      { title: "Business assistance", icon: "sparkle" },
      { title: "Approval-based execution", icon: "approval" },
    ],
  },
  {
    slug: "vyron-intelligence",
    name: "VYRON Intelligence",
    positioning: "Turn information into understanding.",
    summary:
      "Knowledge management for teams: organise documents, ask questions in plain language and receive answers that cite their sources.",
    status: "Coming soon",
    statusNote: "Planned. Document intelligence is available today as a custom service.",
    href: null,
    capabilities: [
      { title: "Knowledge management", icon: "knowledge" },
      { title: "Document intelligence", icon: "document" },
      { title: "Research assistance", icon: "search" },
      { title: "Contextual Q&A", icon: "sparkle" },
      { title: "Source-backed retrieval", icon: "link" },
    ],
  },
];
