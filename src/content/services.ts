import type { IconName } from "@/components/ui/Icon";
import type { FaqItem } from "@/components/ui/Faq";

/**
 * Feature scope labels.
 * - "standard": part of a typical engagement for this service, delivered with
 *   VYRON's own building blocks.
 * - "custom": offered through custom development; feasibility and effort depend
 *   on the client's systems, data and access, and are confirmed during scoping.
 */
export type Scope = "standard" | "custom";

export type Service = {
  slug: "ai-automation" | "ai-agents" | "document-intelligence" | "custom-ai-development";
  name: string;
  capability: string;
  icon: IconName;
  summary: string;
  metaDescription: string;
  headline: string;
  intro: string;
  problem: { title: string; body: string; points: string[] };
  solution: { title: string; body: string };
  features: { title: string; body: string; icon: IconName; scope: Scope }[];
  useCases: { title: string; body: string }[];
  workflow: { label: string; detail: string }[];
  safeguards: string[];
  /** Business outcomes the service targets. Qualitative: no invented statistics. */
  impact: { title: string; body: string }[];
  deliverables: string[];
  technologies: string[];
  /** Catalog entry used on /solutions and /pricing. Timelines are estimates, confirmed after discovery. */
  catalog: {
    idealCustomer: string;
    scope: string;
    complexity: "Low to medium" | "Medium" | "Medium to high" | "High";
    timelineEstimate: string;
    maintenance: string;
    pricingModel: string;
  };
  faq: FaqItem[];
};

/** The delivery process shared by every service engagement. */
export const deliveryProcess = [
  { step: "Discover", body: "A free discovery call, then a short paid discovery for larger work: workflow, data, systems, constraints and success measures." },
  { step: "Architect", body: "A written solution design: components, data flow, model choices, review points, risks and an estimate." },
  { step: "Build", body: "Iterative build with demos at each milestone, on sample and then real data, under the agreed access rules." },
  { step: "Integrate", body: "Connect to your tools through their APIs, exports or shared inboxes. Permissions are as narrow as the task allows." },
  { step: "Deploy", body: "Release to your environment or a managed one, with monitoring, logging and a rollback path." },
  { step: "Improve", body: "Review real results, tune thresholds and prompts, and extend the system under an optional support plan." },
] as const;

/** Smaller, well-defined offerings that sit inside the four main services. */
export const additionalOfferings: { name: string; service: Service["slug"]; body: string }[] = [
  { name: "Business chatbots and assistants", service: "ai-agents", body: "Website or internal assistants that answer from your approved content and hand over to a person." },
  { name: "Email processing", service: "ai-automation", body: "Triage, extraction and routing for shared inboxes." },
  { name: "Automated reporting", service: "ai-automation", body: "Recurring reports assembled from your data, calculated in code, reviewed by a person." },
  { name: "Data analysis", service: "custom-ai-development", body: "Exploratory analysis, dashboards and forecasting prototypes on your data." },
  { name: "System integrations", service: "ai-automation", body: "Connecting CRMs, spreadsheets, databases and internal APIs." },
  { name: "Web applications", service: "custom-ai-development", body: "Internal tools and customer-facing apps with AI features where they help." },
  { name: "AI consulting", service: "custom-ai-development", body: "A short, fixed-scope review of where AI is worth using in your business, and where it is not." },
];


export const services: Service[] = [
  {
    slug: "ai-automation",
    name: "AI Automation",
    capability: "Intelligent Automation",
    icon: "automation",
    summary:
      "Automate the repetitive information work between your inbox, documents and business systems — with checks and human review where they matter.",
    metaDescription:
      "Custom AI automation for email processing, document processing, data extraction, automated reporting and business workflow automation, built with validation and human review.",
    headline: "Automate the work that sits between your tools.",
    intro:
      "Most operational time is not spent on decisions. It is spent copying information from emails into spreadsheets, renaming attachments, chasing missing details and assembling the same report every week. We design automations that take on that work and hand people a clean, checked result.",
    problem: {
      title: "Information arrives unstructured. Systems expect structure.",
      body: "Emails, PDFs and forms carry the information your business runs on, but it arrives in a different shape every time. Rule-only automation breaks on the first unexpected format, so the work falls back to people.",
      points: [
        "Teams re-type the same details from emails and attachments into other systems.",
        "Reports are assembled manually from several sources, often under time pressure.",
        "Simple scripts fail silently when a supplier or client changes their format.",
        "There is no audit trail showing where a figure came from.",
      ],
    },
    solution: {
      title: "Language models for understanding. Deterministic code for everything that must be exact.",
      body: "We use AI models where they are strong — reading varied, messy input and classifying it — and conventional code where correctness matters: validation, calculations, routing and writing to your systems. Every automated step leaves a record, and anything uncertain is routed to a person instead of guessed.",
    },
    features: [
      { title: "Email processing", body: "Classify incoming messages, extract the request and the key fields, and route them to the right queue or person.", icon: "email", scope: "standard" },
      { title: "Document processing", body: "Read invoices, forms, listings and reports in PDF or image form and turn them into validated records.", icon: "document", scope: "standard" },
      { title: "Data extraction", body: "Pull specific fields into a defined schema, with each value linked back to the text it came from.", icon: "extract", scope: "standard" },
      { title: "Automated reporting", body: "Generate recurring summaries and reports from structured data, with calculations done in code rather than by a model.", icon: "report", scope: "standard" },
      { title: "Business workflow automation", body: "Chain steps together — intake, checks, approvals, notifications — so work moves without manual hand-offs.", icon: "workflow", scope: "custom" },
      { title: "System integrations", body: "Connect to your CRM, spreadsheets, databases or internal APIs. Scope depends on the access and APIs your systems provide.", icon: "integration", scope: "custom" },
      { title: "Scheduled workflows", body: "Run jobs on a schedule or on events, with retries, alerts and a clear log of every run.", icon: "schedule", scope: "custom" },
    ],
    useCases: [
      { title: "Inbound lead and request triage", body: "Sort website, email and form inquiries by type and urgency, extract contact and project details, and create a record for follow-up." },
      { title: "Supplier invoice intake", body: "Extract invoice numbers, dates, line totals and tax amounts, check them against simple rules, and queue exceptions for review." },
      { title: "Weekly operations report", body: "Combine figures from several sources into a consistent weekly report that is ready for a manager to review and send." },
      { title: "Listing and offer processing", body: "Turn property listings or supplier offers received by email into comparable, structured records." },
    ],
    workflow: [
      { label: "Capture", detail: "Email, upload, form or API" },
      { label: "Understand", detail: "Classify and extract fields" },
      { label: "Validate", detail: "Rules, ranges and required fields" },
      { label: "Review", detail: "People approve uncertain items" },
      { label: "Act", detail: "Write to systems, notify, report" },
    ],
    safeguards: [
      "Model output is validated against a schema before it is used.",
      "Financial and numeric calculations run in deterministic code.",
      "Low-confidence or incomplete items are routed to human review.",
      "Each record keeps a link to its source and a history of changes.",
    ],
    impact: [
      { title: "Less manual re-keying", body: "People stop copying the same details between emails, documents and systems." },
      { title: "Faster turnaround", body: "Requests are classified and routed as they arrive instead of waiting in a shared inbox." },
      { title: "Fewer silent errors", body: "Validation and review queues catch problems that ad-hoc scripts and copy-paste miss." },
      { title: "Traceable data", body: "Every value keeps a link to where it came from, which makes audits and corrections simple." },
    ],
    deliverables: [
      "Process map of the current workflow and the automated version",
      "Working automation deployed to the agreed environment",
      "Validation rules, review queue and exception handling",
      "Run logs and basic monitoring",
      "Handover documentation and a walkthrough session",
    ],
    technologies: ["TypeScript / Node.js", "Python", "PostgreSQL", "LLM APIs (model chosen per task)", "Email and webhook integrations", "Schedulers and queues"],
    catalog: {
      idealCustomer: "Teams of 2 to 50 people handling a steady flow of emails, forms or documents by hand.",
      scope: "One workflow from intake to output, with validation and a review step.",
      complexity: "Medium",
      timelineEstimate: "Estimate: 2 to 6 weeks for a first workflow, confirmed after discovery",
      maintenance: "Optional monthly support: monitoring, fixes and small changes",
      pricingModel: "Fixed scope per workflow, or custom quote. Support billed monthly.",
    },
    faq: [
      { q: "Do we need to replace our current tools?", a: "No. Automations are designed around the tools you already use. Where a tool has no API, we discuss alternatives such as scheduled exports, shared inboxes or file drops during scoping." },
      { q: "What happens when the AI is unsure?", a: "Uncertain or incomplete results are flagged and routed to a person instead of being passed downstream. You decide the thresholds and which steps always require approval." },
      { q: "Which AI models do you use?", a: "We choose a model per task based on accuracy, cost and data-handling requirements. The architecture keeps the model behind an interface so it can be changed later without rebuilding the workflow." },
      { q: "How is a project priced?", a: "Most automations start with a fixed-scope discovery and pilot, followed by implementation priced on scope. Ongoing support and monitoring are offered as a monthly plan. We share an estimate after a discovery call." },
    ],
  },
  {
    slug: "ai-agents",
    name: "AI Agents",
    capability: "Autonomous Agents",
    icon: "agent",
    summary:
      "Agents that plan and carry out multi-step tasks with your tools — research, preparation, follow-up — under rules and approval steps you define.",
    metaDescription:
      "Custom AI agents for research, business assistance and multi-step task execution, with tool integrations, knowledge access and human approval workflows.",
    headline: "Agents that do the work, inside boundaries you set.",
    intro:
      "An AI agent is software that can plan a sequence of steps, use tools such as search, databases or your internal systems, and check its own progress toward a goal. Used well, agents take on the preparation and legwork around decisions. Used carelessly, they act without oversight. We build the first kind.",
    problem: {
      title: "Valuable work is often multi-step and repetitive.",
      body: "Researching a prospect, preparing a briefing, reconciling records or drafting follow-ups each involve several tools and judgement calls. Traditional automation cannot handle the variation, and people spend hours on the preparation rather than the decision.",
      points: [
        "Research and preparation tasks take hours and follow a similar pattern each time.",
        "Information needed for a task lives in several systems and documents.",
        "Fixed automations break when a step needs a small judgement call.",
        "Giving software autonomy without controls creates unacceptable risk.",
      ],
    },
    solution: {
      title: "Planned, tool-using agents with explicit permissions and checkpoints.",
      body: "We define what the agent may read, what it may change and which actions need approval. The agent plans its steps, calls tools through controlled interfaces and records what it did and why. Anything with external impact — sending, publishing, paying, deleting — waits for a person by default.",
    },
    features: [
      { title: "Research agents", body: "Gather and summarise information from approved sources into a structured brief with references.", icon: "search", scope: "standard" },
      { title: "Business assistants", body: "Answer questions and prepare drafts using your documents, policies and data.", icon: "sparkle", scope: "standard" },
      { title: "Multi-step task execution", body: "Plan and carry out sequences such as gather → compare → draft → file, with progress tracking.", icon: "workflow", scope: "standard" },
      { title: "Human approval workflows", body: "Pause before sensitive actions and present a clear summary for a person to approve, edit or reject.", icon: "approval", scope: "standard" },
      { title: "Knowledge-based assistants", body: "Ground answers in your own content with source references, and say so when the answer is not there.", icon: "knowledge", scope: "standard" },
      { title: "Tool integrations", body: "Connect agents to CRMs, calendars, databases or internal APIs through scoped, logged tool interfaces.", icon: "integration", scope: "custom" },
    ],
    useCases: [
      { title: "Prospect and market research", body: "Compile a brief on a company or market from approved sources, with links for every claim, ready for a person to review." },
      { title: "Meeting and proposal preparation", body: "Pull relevant history, documents and notes together into a briefing or a first-draft proposal." },
      { title: "Operations follow-up", body: "Check open items across systems, draft the follow-up messages and queue them for approval." },
      { title: "Internal help desk", body: "Answer staff questions from policies and procedures, and hand off to a person when the documents do not cover it." },
    ],
    workflow: [
      { label: "Goal", detail: "A task with clear success criteria" },
      { label: "Plan", detail: "Agent proposes the steps" },
      { label: "Use tools", detail: "Scoped, logged tool calls" },
      { label: "Checkpoint", detail: "Approval before external actions" },
      { label: "Report", detail: "Result, sources and activity log" },
    ],
    safeguards: [
      "Least-privilege tool access: read-only unless a write is required.",
      "Approval gates before any action with external effect.",
      "Full activity log of plans, tool calls and outputs.",
      "Limits on steps, time and cost per task.",
    ],
    impact: [
      { title: "Hours back on preparation", body: "Agents assemble the research, briefs and drafts people currently prepare by hand." },
      { title: "Consistent output", body: "The same steps run the same way each time, with sources attached." },
      { title: "Control stays with people", body: "Anything that sends, pays, publishes or deletes waits for approval." },
      { title: "Clear record of actions", body: "Every tool call and decision is logged for review." },
    ],
    deliverables: [
      "Agent specification: goals, tools, permissions and approval points",
      "Working agent with its tool integrations",
      "Approval interface or notifications for human sign-off",
      "Action log and evaluation set for ongoing quality checks",
      "Handover documentation",
    ],
    technologies: ["TypeScript / Python", "LLM APIs with tool use", "Retrieval over approved sources", "PostgreSQL", "Your tools' APIs"],
    catalog: {
      idealCustomer: "Teams with repeatable multi-step knowledge work: research, preparation, follow-up.",
      scope: "One agent for one well-defined job, with approved tools and approval steps.",
      complexity: "Medium to high",
      timelineEstimate: "Estimate: 3 to 8 weeks, confirmed after discovery",
      maintenance: "Recommended monthly support: evaluation, model updates, tool changes",
      pricingModel: "Custom quote after discovery. AI usage billed at cost or under a usage plan.",
    },
    faq: [
      { q: "How is an agent different from a chatbot?", a: "A chatbot answers in conversation. An agent works toward a goal: it plans steps, uses tools and produces a result. Our agents also keep a log of what they did so their work can be checked." },
      { q: "Can an agent act on its own?", a: "Only within permissions you approve. By default, anything that sends, publishes, pays or deletes waits for human approval. Read-only research steps can run unattended." },
      { q: "What if the agent makes a mistake?", a: "Agents can make mistakes, which is why outputs carry sources, actions are logged and sensitive steps require approval. We also test agents against realistic examples before rollout and monitor them afterwards." },
      { q: "Is VYRON Agents available as a product?", a: "Not yet. VYRON Agents is in development. Today, agents are delivered as custom projects built on the same principles." },
    ],
  },
  {
    slug: "document-intelligence",
    name: "Document Intelligence",
    capability: "AI Intelligence",
    icon: "document",
    summary:
      "Turn contracts, reports, listings and PDFs into searchable knowledge and structured data — with every answer linked to its source.",
    metaDescription:
      "Document intelligence services: PDF analysis, information extraction, document comparison, knowledge retrieval and source-referenced answers for business documents.",
    headline: "Understand every document, and prove where each answer came from.",
    intro:
      "Businesses hold much of their knowledge in documents: agreements, reports, specifications, listings, policies. Finding the right clause or figure is slow, and comparing versions is error-prone. Document intelligence systems read these files, extract what matters and answer questions with references to the exact source.",
    problem: {
      title: "The answer is in a document. Finding it takes too long.",
      body: "Searching folders by filename, reading long PDFs and comparing versions by eye are slow and easy to get wrong. When a decision depends on a figure or a clause, people need to trust where it came from.",
      points: [
        "Key details are buried in long PDFs and scanned files.",
        "Keyword search misses information phrased differently.",
        "Comparing versions of agreements or reports is manual and error-prone.",
        "AI answers without sources cannot be trusted for business decisions.",
      ],
    },
    solution: {
      title: "Retrieval and extraction pipelines that show their sources.",
      body: "Documents are parsed, split into meaningful sections and indexed for search by meaning. Answers are generated only from retrieved passages and include references to the document and section. Structured extraction follows a defined schema and is validated before use.",
    },
    features: [
      { title: "Document understanding", body: "Identify document type, structure and key sections across PDFs, Word files and text.", icon: "document", scope: "standard" },
      { title: "PDF analysis", body: "Extract text, tables and figures from digital PDFs. Scanned documents use OCR, with quality checks.", icon: "layers", scope: "standard" },
      { title: "Information extraction", body: "Pull defined fields — dates, parties, amounts, terms — into structured records.", icon: "extract", scope: "standard" },
      { title: "Source-referenced answers", body: "Answers cite the document and passage they came from, and say when the information is not available.", icon: "link", scope: "standard" },
      { title: "Knowledge retrieval", body: "Search across your document collection by meaning, not only exact keywords.", icon: "search", scope: "standard" },
      { title: "Document comparison", body: "Highlight what changed between versions or how two documents differ on specific points.", icon: "compare", scope: "custom" },
    ],
    useCases: [
      { title: "Contract and agreement review support", body: "Locate key terms, dates and obligations across agreements for a person to review. This supports, and does not replace, legal review." },
      { title: "Property and listing packages", body: "Extract figures from offering memoranda and listing sheets into a consistent format for comparison." },
      { title: "Policy and procedure Q&A", body: "Let staff ask questions of internal documents and receive answers with references." },
      { title: "Research collections", body: "Organise and query a library of reports or papers, with summaries tied to their sources." },
    ],
    workflow: [
      { label: "Ingest", detail: "PDF, DOCX, email, scans" },
      { label: "Parse", detail: "Text, tables, structure" },
      { label: "Index", detail: "Sections searchable by meaning" },
      { label: "Retrieve", detail: "Relevant passages only" },
      { label: "Answer", detail: "With citations to sources" },
    ],
    safeguards: [
      "Answers are generated only from retrieved passages, with citations.",
      "The system states when the documents do not contain the answer.",
      "Access controls follow your existing document permissions where integrated.",
      "Documents are processed for the agreed purpose and retention period only.",
    ],
    impact: [
      { title: "Faster answers", body: "People find the clause, figure or fact in seconds, with the page it came from." },
      { title: "Trustworthy AI output", body: "Answers are grounded in your documents and say when the answer is not there." },
      { title: "Structured data from PDFs", body: "Figures and terms land in a consistent format that can be compared and reported on." },
      { title: "Knowledge that stays", body: "What is buried in files becomes searchable for the whole team." },
    ],
    deliverables: [
      "Document ingestion pipeline for the agreed file types",
      "Search and question-answering interface with citations",
      "Extraction schema and validated output for key fields",
      "Evaluation set measuring answer and citation quality",
      "Access and retention configuration, plus documentation",
    ],
    technologies: ["PDF and OCR parsing", "Hybrid search (vector + full text)", "PostgreSQL with pgvector", "LLM APIs", "Next.js interfaces"],
    catalog: {
      idealCustomer: "Firms working from contracts, reports, listings, policies or research libraries.",
      scope: "One document collection, one question-answering or extraction use case.",
      complexity: "Medium to high",
      timelineEstimate: "Estimate: 3 to 8 weeks, confirmed after discovery",
      maintenance: "Optional monthly support plus hosting and AI usage",
      pricingModel: "Fixed scope pilot, then custom quote. Hosting and AI usage priced separately.",
    },
    faq: [
      { q: "Can it read scanned documents?", a: "Yes, using OCR. Accuracy depends on scan quality, so scanned inputs get extra validation and are more likely to be routed for review." },
      { q: "Does it replace legal or financial review?", a: "No. It helps people find and organise information faster. Decisions that require professional judgement remain with qualified people." },
      { q: "Where are our documents stored?", a: "That is agreed per project. Options range from your own cloud account to a dedicated environment we manage. We only process documents for the agreed purpose." },
      { q: "What is VYRON Intelligence?", a: "VYRON Intelligence is a planned product for knowledge management and source-backed answers. It is in development; today these capabilities are delivered as custom projects." },
    ],
  },
  {
    slug: "custom-ai-development",
    name: "Custom AI Development",
    capability: "Custom AI Systems",
    icon: "code",
    summary:
      "Bespoke AI products, internal tools and AI features inside your existing software, engineered for production rather than demos.",
    metaDescription:
      "Custom AI development: AI-powered web applications, internal tools, AI features for existing products, data analysis and AI consulting, built for production with clear architecture.",
    headline: "AI systems designed around your business, not around a template.",
    intro:
      "Some problems do not fit an off-the-shelf tool. You may need an AI feature inside your own product, an internal application built around your data, or a prototype that can grow into production. We design and build these systems end to end, with the same care for validation, security and maintainability as any other software.",
    problem: {
      title: "Generic AI tools stop where your business starts.",
      body: "Chat tools and plug-ins are a fast start, but they do not know your data, your rules or your systems. Prototypes built quickly often cannot be trusted, secured or maintained once real users depend on them.",
      points: [
        "Off-the-shelf tools do not fit the workflow or the data model.",
        "Prototypes work in a demo but fail on real, messy input.",
        "Nobody can explain how the AI feature reached its output.",
        "Costs and model changes are not under control.",
      ],
    },
    solution: {
      title: "Production engineering, with AI where it earns its place.",
      body: "We start from the outcome and the data, choose the simplest architecture that works, and put models behind clear interfaces so they can be evaluated, swapped and costed. You get tested code, documentation and a system your team can own.",
    },
    features: [
      { title: "AI-powered web applications", body: "Internal tools and customer-facing apps built with modern web technology and AI features where they help.", icon: "code", scope: "custom" },
      { title: "AI features in existing products", body: "Search, summarisation, extraction or assistants added to software you already run, through its codebase or API.", icon: "integration", scope: "custom" },
      { title: "Data analysis and forecasting", body: "Exploratory analysis, dashboards and forecasting prototypes on your data, with methods you can inspect.", icon: "chart", scope: "custom" },
      { title: "Prototype to production", body: "Turn a promising prototype into a tested, secured and monitored system.", icon: "launch", scope: "custom" },
      { title: "Evaluation and cost control", body: "Test sets, quality metrics and usage limits so model output and spend stay predictable.", icon: "gauge", scope: "standard" },
      { title: "AI consulting", body: "A fixed-scope review of where AI is worth using in your business, with a written recommendation.", icon: "target", scope: "standard" },
    ],
    useCases: [
      { title: "An AI feature for a SaaS product", body: "Add document Q&A, smart search or summarisation to an existing product, with usage limits and evaluation." },
      { title: "Internal operations tool", body: "A purpose-built web app that brings intake, review and reporting into one place for a small team." },
      { title: "Forecasting prototype", body: "Test whether forecasting improves a decision, such as stock levels, using your historical data and a reproducible benchmark." },
      { title: "Startup MVP", body: "Build a focused first version of an AI product, with architecture that can scale when it needs to." },
    ],
    workflow: [
      { label: "Define", detail: "Outcome, users, data" },
      { label: "Design", detail: "Architecture and estimate" },
      { label: "Build", detail: "Milestones with demos" },
      { label: "Evaluate", detail: "Quality and cost tests" },
      { label: "Launch", detail: "Deploy, monitor, hand over" },
    ],
    safeguards: [
      "Models sit behind interfaces, so they can be evaluated and replaced.",
      "Secrets live in environment configuration, never in source code.",
      "Usage limits and logging keep AI costs visible.",
      "You own the code delivered under the agreed contract.",
    ],
    impact: [
      { title: "Software that fits", body: "The system follows your workflow and data, not the other way round." },
      { title: "Ownership", body: "Documented code and architecture your team or a future partner can maintain." },
      { title: "Predictable costs", body: "Usage limits and evaluation keep model spend and quality in check." },
      { title: "A path to scale", body: "Start small and extend without rebuilding." },
    ],
    deliverables: [
      "Solution design document and estimate",
      "Source code in your repository, with tests",
      "Deployed application in the agreed environment",
      "Evaluation set and usage controls for AI features",
      "Technical documentation and handover",
    ],
    technologies: ["Next.js / React", "TypeScript / Node.js", "Python", "PostgreSQL", "LLM APIs", "Cloud hosting of your choice"],
    catalog: {
      idealCustomer: "Startups and businesses that need a custom AI product, tool or feature.",
      scope: "Agreed per project in a written solution design.",
      complexity: "High",
      timelineEstimate: "Estimate: 4 to 12+ weeks depending on scope, confirmed after discovery",
      maintenance: "Monthly support or retainer, by agreement",
      pricingModel: "Custom quote, usually milestone-based. Hosting, AI usage and support separate.",
    },
    faq: [
      { q: "Do we own the code?", a: "Ownership is set out in the contract. The default proposal transfers ownership of project-specific code to the client on payment, while VYRON keeps its general-purpose building blocks." },
      { q: "Can you work with our existing codebase?", a: "Yes, after a short review of the codebase, its tests and its deployment. Findings shape the estimate." },
      { q: "Is there a minimum project size?", a: "There is no fixed minimum. Small, well-defined pieces of work are often the best first project." },
      { q: "How are prices set?", a: "After a discovery call we send a written estimate based on scope. There is no public rate card yet; see the pricing page for how engagements are structured." },
    ],
  },
];

export function getService(slug: Service["slug"]) {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
}
