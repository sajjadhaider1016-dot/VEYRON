import type { FaqItem } from "@/components/ui/Faq";

/**
 * Detail content for product pages of founder-built products.
 * Every statement here was checked against the product's own repository
 * documentation on 2026-12-17 (see strategy/EXISTING_PROJECTS_AUDIT.md).
 * Do not add customer counts, usage figures or availability claims that are not verifiable.
 */
export type ProductDetail = {
  slug: "insightdocs" | "pdfora";
  metaTitle: string;
  metaDescription: string;
  headline: string;
  pipeline: { label: string; detail: string }[];
  groups: { title: string; items: string[] }[];
  stack: string[];
  forWho: string[];
  notYet: string[];
  faq: FaqItem[];
};

export const productDetails: ProductDetail[] = [
  {
    slug: "insightdocs",
    metaTitle: "InsightDocs: Evidence-Grounded Document Intelligence",
    metaDescription:
      "InsightDocs is an evidence-grounded document intelligence platform in development: hybrid search, answers with page-level citations, abstention when evidence is missing, comparison and structured extraction.",
    headline: "Answers you can check, down to the page.",
    pipeline: [
      { label: "Upload", detail: "PDF, DOCX, TXT, MD, CSV" },
      { label: "Ingest", detail: "Parse, structure, OCR" },
      { label: "Index", detail: "Vector + full text" },
      { label: "Retrieve", detail: "Hybrid search, rerank" },
      { label: "Answer", detail: "Cited, validated" },
    ],
    groups: [
      {
        title: "Documents",
        items: [
          "Upload PDF, DOCX, TXT, Markdown and CSV, with validation by extension and file signature",
          "Background ingestion with visible stages and per-job logs",
          "Structure detection: title, headings, tables, references",
          "Optional OCR for scanned PDFs",
        ],
      },
      {
        title: "Retrieval",
        items: [
          "Structure-aware chunking that keeps exact page offsets",
          "Hybrid search: pgvector and PostgreSQL full text, fused with Reciprocal Rank Fusion",
          "Reranking with automatic fallback",
          "Filters by collection, document, author, date, section and file type",
        ],
      },
      {
        title: "Research",
        items: [
          "Streaming research chat scoped to documents or collections",
          "Citations that open the document at the cited page with the passage highlighted",
          "Citation validation and a per-answer groundedness report",
          "Abstains when evidence is missing and flags conflicting sources",
          "Multi-document comparison tables and structured extraction",
          "Reports built only from retrieved passages, exportable to Markdown or PDF",
        ],
      },
      {
        title: "Quality and security",
        items: [
          "Evaluation suite: precision, recall, MRR, citation accuracy, groundedness, abstention, latency",
          "Works without paid API keys using local embeddings and an extractive answer mode",
          "Workspace-scoped authorisation on every query, rate limits, strict CSP",
          "Prompt-injection defences and account deletion",
        ],
      },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL + pgvector", "Prisma", "pg-boss queue", "pdf.js", "tesseract.js", "Expo (mobile)"],
    forWho: [
      "Researchers and analysts working from papers and reports",
      "Firms that review contracts, policies or specifications",
      "Teams that need AI answers they can verify before acting",
    ],
    notYet: [
      "There is no public hosted version yet.",
      "No customer deployments are claimed.",
      "Pricing has not been set.",
    ],
    faq: [
      { q: "Can I use InsightDocs today?", a: "Not as a public service yet. If you have a document-heavy use case, request access and we will discuss a private pilot or a custom deployment." },
      { q: "How is it different from a general chatbot?", a: "Answers are built only from passages retrieved from your documents, every claim carries a citation to the page, and the system says when the documents do not contain the answer." },
      { q: "Does it need a paid AI API?", a: "No. It can run with local embeddings and an extractive answer mode. Hosted models can be added for higher-quality generation." },
      { q: "Can it be deployed privately?", a: "The architecture supports self-hosting on PostgreSQL with local or S3-compatible storage. Deployment options are agreed per project." },
    ],
  },
  {
    slug: "pdfora",
    metaTitle: "PDFora: All-in-One PDF and Document Workspace",
    metaDescription:
      "PDFora is an all-in-one PDF workspace in development: tools to organise, convert, edit, sign, protect, redact and OCR documents, a versioned workspace, workflows, a developer API and AI with page citations.",
    headline: "Every PDF task in one workspace.",
    pipeline: [
      { label: "Import", detail: "Upload or cloud drives" },
      { label: "Process", detail: "Background worker" },
      { label: "Edit", detail: "Organise, sign, redact" },
      { label: "Understand", detail: "AI with page citations" },
      { label: "Deliver", detail: "Export, API, workflows" },
    ],
    groups: [
      {
        title: "PDF tools",
        items: [
          "Organise, merge, split and compress",
          "Convert to and from PDF, including Office formats",
          "Edit, annotate and fill",
          "OCR for scanned documents",
        ],
      },
      {
        title: "Sign and protect",
        items: [
          "Visual and certificate-based signatures",
          "Signature verification",
          "Password protection and permissions",
          "Redaction",
        ],
      },
      {
        title: "Workspace",
        items: [
          "Versioned cloud workspace",
          "Import and export with Google Drive, Dropbox and OneDrive",
          "Workflows and batch processing",
          "Developer API with an OpenAPI description",
        ],
      },
      {
        title: "AI features",
        items: [
          "Chat with a PDF, with answers that cite their page",
          "Summaries and translation",
          "Study kits",
          "Data extraction",
        ],
      },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL + Prisma", "MuPDF.js", "pdf-lib", "pdf.js", "tesseract.js", "Background worker"],
    forWho: [
      "Teams that handle contracts, forms and reports as PDFs every day",
      "Developers who need PDF processing through an API",
      "Students and professionals who want AI help with long documents",
    ],
    notYet: [
      "There is no public hosted version yet.",
      "Some features need external services (cloud storage, sign-in providers, email, AI and payments) configured before launch.",
      "Commercial licensing of one PDF engine component is being reviewed before a public service launches.",
      "No customers, usage numbers or pricing are claimed.",
    ],
    faq: [
      { q: "Can I use PDFora today?", a: "Not as a public service yet. Request access if you want to be told when a hosted version is available, or if you need PDF processing built into your own workflow." },
      { q: "Is there an API?", a: "The product includes a developer API. It will be documented publicly when a hosted version launches." },
      { q: "Do AI answers show their source?", a: "Yes. AI answers in PDFora cite the page they came from, so they can be checked." },
    ],
  },
];

export function getProductDetail(slug: ProductDetail["slug"]) {
  const d = productDetails.find((p) => p.slug === slug);
  if (!d) throw new Error(`Unknown product detail: ${slug}`);
  return d;
}
