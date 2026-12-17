import type { Product } from "./types";

/**
 * Seed content for /products. Only software that exists is listed, with its
 * real status. No launch dates are given because none have been set.
 */
export const seedProducts: Product[] = [
  {
    slug: "insightdocs",
    name: "InsightDocs",
    tagline: "Answers from your documents, with the page to prove it.",
    description:
      "Evidence-grounded document intelligence. Upload papers, reports and contracts, ask questions and get answers that cite the exact page and passage. Compare documents and extract structured data.",
    category: "Document intelligence",
    productUrl: null,
    productStatus: "in_development",
    features: [
      "PDF, DOCX, TXT, Markdown and CSV ingestion",
      "Hybrid search: vector plus full text",
      "Answers with page-level citations",
      "Abstains when evidence is missing",
      "Multi-document comparison",
      "Structured extraction",
    ],
    screenshots: [],
    logo: null,
    ctaLabel: "Ask about early access",
    ctaHref: "/contact?service=ai-integration&ref=insightdocs",
    note: "Core features are built and tested in a private codebase. There is no public hosted version yet.",
    status: "published",
    sortOrder: 10,
  },
  {
    slug: "pdfora",
    name: "PDFora",
    tagline: "Every PDF task in one versioned workspace.",
    description:
      "An all-in-one PDF and document workspace: organise, compress, convert, edit, sign, protect, redact and OCR documents, chain tools into workflows, use a developer API and ask questions with page-cited answers.",
    category: "Document workflow",
    productUrl: null,
    productStatus: "in_development",
    features: [
      "Organise, compress and convert",
      "Edit, sign and redact",
      "OCR for scanned documents",
      "Versioned document workspace",
      "Workflows and batch processing",
      "Developer API",
    ],
    screenshots: [],
    logo: null,
    ctaLabel: "Register interest",
    ctaHref: "/contact?service=custom-software&ref=pdfora",
    note: "Built and tested in a private codebase. Some features need external services before launch. No public hosted version yet.",
    status: "published",
    sortOrder: 20,
  },
];
