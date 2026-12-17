import type { Project } from "./types";

/**
 * Seed content for /work. Every entry was verified against the founder's own
 * repositories (see docs/PROJECT-STATUS.md, "Content verification").
 *
 * Rules:
 * - There is no client work yet. Add a "client" project only with the
 *   client's written permission.
 * - Never invent results, metrics or users.
 * - DocEdit (a third-party hiring assignment) and the unverified
 *   "Property Analyzer" are deliberately not listed.
 */
export const seedProjects: Project[] = [
  {
    slug: "insightdocs",
    title: "InsightDocs",
    summary:
      "Evidence-grounded document intelligence: ask questions across papers, reports and contracts and get answers that cite the exact page and passage.",
    category: "Document intelligence",
    projectType: "internal_product",
    year: "2026",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "pgvector", "Prisma", "pg-boss"],
    challenge:
      "AI answers over documents are hard to trust when you cannot see where they came from. Generic chat tools blend sources, drop page references and answer confidently even when the evidence is missing.",
    approach:
      "Treat retrieval and citation as the core of the product rather than an add-on. Combine vector and full-text search, rerank the candidates, and validate every citation before an answer is shown. When the evidence is not there, the system says so instead of guessing.",
    solution:
      "A document workspace with background ingestion for PDF, DOCX, TXT, Markdown and CSV files, hybrid retrieval with reciprocal-rank fusion and reranking, research chat with page-level citations, multi-document comparison and structured extraction.",
    features: [
      "Hybrid retrieval: pgvector similarity plus PostgreSQL full-text search, fused and reranked",
      "Answers cite the page and passage they rely on; citations are validated before display",
      "Abstains when the retrieved evidence does not support an answer",
      "Multi-document comparison and structured data extraction",
      "Background ingestion queue with OCR for scanned files",
      "Evaluation suite for retrieval quality and groundedness",
    ],
    gallery: [],
    externalUrl: null,
    note: "Built by the VYRON founder in a private codebase. There is no public hosted version yet, so no screenshots are shown here.",
    status: "published",
    featured: true,
    sortOrder: 20,
  },
  {
    slug: "optistock-ai",
    title: "OptiStock AI",
    summary:
      "Forecasting-driven inventory decision support, built as a research artifact with a reproducible benchmark on public retail data.",
    category: "Forecasting & optimisation",
    projectType: "research",
    year: "2026",
    technologies: ["Python", "SciPy", "HiGHS (MILP)", "Web application", "Vercel"],
    challenge:
      "Can forecasting-driven inventory policies lower operating cost while keeping a target service level, and where do they fail? Most inventory tools hide their assumptions, which makes that question hard to answer honestly.",
    approach:
      "Build the whole decision chain in the open: compare forecasting models with rolling-origin backtests on identical folds, derive safety stock from empirical error distributions, then simulate policies day by day and report where they break.",
    solution:
      "A web application with demand forecasting, inventory planning, an optimisation lab and a policy simulator, running on the public UCI Online Retail dataset. Every page states its method and its limitations.",
    features: [
      "Seven forecasting models evaluated with expanding-window, rolling-origin backtests",
      "Empirical prediction intervals with coverage checked on a held-out fold",
      "Distribution-free safety stock and MILP optimisation (HiGHS)",
      "Day-by-day policy simulation with documented assumptions",
      "Live public demo on historical data, clearly marked DEMO",
    ],
    gallery: [
      {
        src: "/work/optistock-forecasting.webp",
        alt: "OptiStock AI demand forecasting screen: actual versus forecast demand for one product, with an 80% empirical interval, on public historical retail data marked DEMO",
        width: 1440,
        height: 900,
        caption: "Demand forecasting with backtested intervals (public UCI Online Retail data).",
      },
      {
        src: "/work/optistock-dashboard.webp",
        alt: "OptiStock AI dashboard summarising inventory on public historical retail data, marked DEMO",
        width: 1440,
        height: 900,
        caption: "Inventory overview. Figures come from simulation on public data, not from a customer.",
      },
    ],
    externalUrl: "https://optistock-ai-pearl.vercel.app",
    note: "Built for the CASPAM Digital Artifact Olympiad (CDAO 2027) at Bahauddin Zakariya University, Multan. Results come from simulation on public data under stated assumptions; they are not observed customer savings. Screenshots are from the project's own repository (MIT licence).",
    status: "published",
    featured: true,
    sortOrder: 10,
  },
  {
    slug: "pdfora",
    title: "PDFora",
    summary:
      "An all-in-one PDF workspace: organise, convert, edit, sign, redact and OCR documents, with workflows, a developer API and AI answers that cite their page.",
    category: "Document workflow",
    projectType: "internal_product",
    year: "2026",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "MuPDF.js", "pdf-lib", "Background worker"],
    challenge:
      "PDF work is spread across many single-purpose tools with no shared workspace, no version history and no way to automate the repetitive parts.",
    approach:
      "One workspace, many tools, one job system. Every operation runs through the same background worker and writes a new document version, so tools can be chained into workflows and exposed through an API.",
    solution:
      "A versioned document workspace with tools for organising, compressing, converting, editing, signing, protecting, redacting and OCR, plus batch workflows, a developer API and AI summaries that cite their page.",
    features: [
      "Tools to organise, compress, convert, edit, sign, protect, redact and OCR",
      "Versioned workspace: every operation creates a new version",
      "Workflows and batch processing on a background worker",
      "Developer API",
      "AI chat and summaries with page citations",
    ],
    gallery: [],
    externalUrl: null,
    note: "Built by the VYRON founder in a private codebase. Some features need external services before a public launch. No public hosted version yet.",
    status: "published",
    featured: true,
    sortOrder: 30,
  },
  {
    slug: "nexora-ai",
    title: "NEXORA AI",
    summary:
      "A multi-tenant AI workspace with a general assistant, specialised agents, document Q&A, conversation history and clear usage limits.",
    category: "AI platform",
    projectType: "internal_product",
    year: "2026",
    technologies: ["TypeScript", "Hono", "React", "Drizzle ORM", "PostgreSQL"],
    challenge:
      "Small teams want one AI workspace with predictable limits and admin control, instead of a different tool for every task.",
    approach:
      "Design tenancy, limits and failure modes first. Every workspace is isolated, every request is counted, and the product reports a clear error when no AI provider is configured instead of pretending to work.",
    solution:
      "An MVP with multi-tenant workspaces and admin controls, a general assistant, task-specific agents, document Q&A and usage limits.",
    features: [
      "Multi-tenant workspaces with admin controls",
      "Specialised agents and document Q&A",
      "Usage limits with honest errors when a provider is not configured",
      "Two-step verification",
    ],
    gallery: [],
    externalUrl: null,
    note: "Working name. MVP built and hardened, not deployed. Its relationship to future VYRON products is still being decided.",
    status: "published",
    featured: false,
    sortOrder: 40,
  },
  {
    slug: "researchpilot-ai",
    title: "ResearchPilot AI",
    summary:
      "A provider-neutral research agent that turns research material into structured findings, evidence, limitations and open questions.",
    category: "AI agents",
    projectType: "experiment",
    year: "2026",
    technologies: ["Python", "Flask", "Hosted LLM API"],
    challenge: "Reading research material and separating findings from limitations takes time and is easy to do inconsistently.",
    approach:
      "Force the model into a strict structure. Validate the input before any model call and the output against a schema after it, so the result is predictable enough to build on.",
    solution:
      "A small web application that returns findings, supporting evidence, limitations and open questions as validated JSON, with an offline validation mode for testing without a model.",
    features: [
      "Structured JSON output for findings, evidence and limitations",
      "Provider-neutral model interface",
      "Offline validation mode",
      "Input validation before any model call",
    ],
    gallery: [],
    externalUrl: null,
    note: "An experiment by the VYRON founder. Public repository.",
    status: "published",
    featured: false,
    sortOrder: 50,
  },
  {
    slug: "contentpilot-ai",
    title: "ContentPilot AI",
    summary:
      "A content assistant that turns one brief into platform-specific drafts in English, Urdu and Roman Urdu, with schema-validated responses.",
    category: "Generative AI",
    projectType: "experiment",
    year: "2026",
    technologies: ["Python", "Flask", "Hosted LLM API"],
    challenge: "Small teams rewrite the same message for every platform, audience and language by hand.",
    approach: "Make platform, audience, tone and language explicit inputs, and validate every model response before it reaches the user.",
    solution: "A web assistant that produces several platform-specific variants per brief in three language modes.",
    features: [
      "Platform, audience and tone controls",
      "English, Urdu and Roman Urdu output",
      "Multiple variants per brief",
      "Validated structured responses",
    ],
    gallery: [],
    externalUrl: null,
    note: "An experiment by the VYRON founder. Public repository.",
    status: "published",
    featured: false,
    sortOrder: 60,
  },
  {
    slug: "studybuddy",
    title: "StudyBuddy",
    summary:
      "Turns notes and PDFs into source-grounded flashcards, then schedules reviews with an SM-2-style spaced-repetition algorithm.",
    category: "Learning tools",
    projectType: "experiment",
    year: "2026",
    technologies: ["Next.js", "TypeScript", "Hosted LLM API"],
    challenge: "Students spend more time making flashcards than studying them, and generated cards drift away from the source material.",
    approach: "Generate cards on the server from the uploaded source, let the student review and edit before saving, then hand scheduling to a well-understood algorithm.",
    solution: "A study app with server-side flashcard generation, an edit-before-save review step and spaced-repetition scheduling.",
    features: [
      "Server-side flashcard generation with structured output",
      "Review and edit before saving",
      "SM-2-style spaced repetition",
      "Study analytics computed from stored data",
    ],
    gallery: [],
    externalUrl: null,
    note: "An experiment by the VYRON founder. Public repository.",
    status: "published",
    featured: false,
    sortOrder: 70,
  },
];
