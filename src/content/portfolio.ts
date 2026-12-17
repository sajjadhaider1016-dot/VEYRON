/**
 * Selected work shown on /work and the homepage.
 *
 * Rules (see strategy/EXISTING_PROJECTS_AUDIT.md):
 * - Only projects verified from their repositories are listed.
 * - Every item states what kind of work it is. There is no client work yet;
 *   add a "Client work" item only with the client's written permission.
 * - Private repositories are never linked. Only public demos are linked.
 */
export type WorkKind = "Proprietary product" | "In-development platform" | "Research project" | "Experimental project" | "Client work";

export type WorkItem = {
  slug: string;
  name: string;
  kind: WorkKind;
  status: string;
  year: string;
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  links: { label: string; href: string }[];
  note?: string;
  /** Real screenshot from the project's own repository, optimised into /public/work. */
  image?: { src: string; alt: string; width: number; height: number };
};

export const work: WorkItem[] = [
  {
    slug: "vyron-ops",
    name: "VYRON Ops",
    kind: "Proprietary product",
    status: "Interactive demo",
    year: "2026",
    summary: "Business email and document intelligence: extraction with source lines, deterministic financial calculations and a review-and-approve flow.",
    problem: "Deal and invoice information arrives by email in every format, and people re-type it before they can act.",
    built: ["Rule-based extraction that links every value to its source line", "Deterministic NOI, cap rate and cash-flow engine", "Human review, override and approval with activity history"],
    stack: ["Next.js", "TypeScript", "Unit-tested finance engine"],
    links: [{ label: "Open the demo", href: "/products/vyron-ops#demo" }],
    note: "Runs on sample data in the browser. Live inbox connections are not available yet.",
  },
  {
    slug: "insightdocs",
    name: "InsightDocs",
    kind: "Proprietary product",
    status: "In development",
    year: "2026",
    summary: "Evidence-grounded document intelligence with hybrid search, page-level citations and abstention when the evidence is missing.",
    problem: "AI answers over documents are hard to trust when you cannot see where they came from.",
    built: ["Hybrid retrieval with reranking", "Citations that open the cited page and passage", "Evaluation suite for retrieval and groundedness"],
    stack: ["Next.js", "PostgreSQL + pgvector", "Prisma", "pg-boss"],
    links: [{ label: "Product page", href: "/products/insightdocs" }],
    note: "Built by the founder. No public hosted version yet.",
  },
  {
    slug: "pdfora",
    name: "PDFora",
    kind: "Proprietary product",
    status: "In development",
    year: "2026",
    summary: "An all-in-one PDF workspace with editing, signing, redaction, OCR, workflows, a developer API and AI with page citations.",
    problem: "PDF work is spread across many single-purpose tools with no shared workspace or history.",
    built: ["Background processing worker", "Versioned document workspace", "Developer API and AI features with citations"],
    stack: ["Next.js", "PostgreSQL + Prisma", "MuPDF.js", "pdf-lib"],
    links: [{ label: "Product page", href: "/products/pdfora" }],
    note: "Built by the founder. No public hosted version yet.",
  },
  {
    slug: "nexora-ai",
    name: "NEXORA AI",
    kind: "In-development platform",
    status: "MVP built, not deployed",
    year: "2026",
    summary: "A multi-tenant AI workspace: general assistant, specialised agents, document Q&A, conversation history and usage limits.",
    problem: "Small teams want one AI workspace with clear limits, instead of separate tools per task.",
    built: ["Multi-tenant workspaces with admin controls", "Agents and document Q&A", "Honest usage limits and errors when no AI provider is configured"],
    stack: ["Hono", "React", "Drizzle", "PostgreSQL"],
    links: [],
    note: "Working name. Its relationship to the planned VYRON Agents product is still being decided.",
  },
  {
    slug: "optistock-ai",
    name: "OptiStock AI",
    kind: "Research project",
    status: "Live research demo",
    year: "2026",
    summary:
      "Forecasting-driven inventory decision support built for the CASPAM Digital Artifact Olympiad (CDAO 2027) at Bahauddin Zakariya University, Multan.",
    problem: "Can forecasting-driven inventory policies lower operating cost while keeping a target service level, and where do they fail?",
    built: ["Forecasting and inventory optimisation on public retail data", "Day-by-day simulation of inventory policies", "Reproducible benchmark with documented limitations"],
    stack: ["Python", "SciPy / HiGHS", "Web application"],
    links: [{ label: "Live demo", href: "https://optistock-ai-pearl.vercel.app" }],
    note: "Results come from simulation on public data under stated assumptions. They are not observed customer savings.",
    image: {
      src: "/work/optistock-dashboard.webp",
      alt: "OptiStock AI dashboard showing inventory at a glance on public historical retail data, marked DEMO",
      width: 1440,
      height: 900,
    },
  },
  {
    slug: "bzu-ai-assistant",
    name: "BZU AI Assistant",
    kind: "Experimental project",
    status: "Experimental",
    year: "2026",
    summary: "A university assistant chatbot with document search and image generation, built to explore assistants on a small budget.",
    problem: "Students need quick answers from scattered university documents.",
    built: ["Chat assistant with knowledge search over PDFs", "Image generation through a hosted model", "Simple account system"],
    stack: ["Node.js / Express", "Prisma", "Hosted LLM API"],
    links: [],
  },
  {
    slug: "researchpilot-ai",
    name: "ResearchPilot AI",
    kind: "Experimental project",
    status: "Experimental",
    year: "2026",
    summary: "A provider-neutral research agent that turns research material into structured findings, evidence, limitations and open questions.",
    problem: "Reading research material and separating findings from limitations takes time and is easy to do inconsistently.",
    built: ["Structured JSON output for findings, evidence and limitations", "Provider-neutral model interface with an offline validation mode", "Input validation before any model call"],
    stack: ["Python", "Flask", "Hosted LLM API"],
    links: [],
  },
  {
    slug: "contentpilot-ai",
    name: "ContentPilot AI",
    kind: "Experimental project",
    status: "Experimental",
    year: "2026",
    summary: "A content assistant that turns a brief into platform-specific drafts in English, Urdu and Roman Urdu, with JSON-validated responses.",
    problem: "Small teams rewrite the same message for every platform, audience and language by hand.",
    built: ["Platform, audience and tone controls", "Multiple variants per brief", "Validated structured responses from the model"],
    stack: ["Python", "Flask", "Hosted LLM API"],
    links: [],
  },
  {
    slug: "studybuddy",
    name: "StudyBuddy",
    kind: "Experimental project",
    status: "Experimental",
    year: "2026",
    summary: "Turns notes and PDFs into source-grounded flashcards, then schedules reviews with an SM-2-style spaced-repetition algorithm.",
    problem: "Students spend more time making flashcards than studying them.",
    built: ["Server-side flashcard generation with structured output", "Review and edit before saving", "Spaced-repetition scheduling and study analytics from stored data"],
    stack: ["Next.js", "TypeScript", "Hosted LLM API"],
    links: [],
  },
];
