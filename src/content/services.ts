/**
 * Service content. Copy is factual: it describes what VYRON builds and how,
 * and never promises a specific saving, timeline or result.
 */

export type ServiceSlug = "ai-automation" | "software-development" | "ai-integration";

export type Service = {
  slug: ServiceSlug;
  /** Capability brand used on the homepage. */
  division: "VYRON AI" | "VYRON Systems" | "VYRON Intelligence";
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  overview: string[];
  problems: { title: string; body: string }[];
  solutions: { title: string; body: string }[];
  useCases: { title: string; context: string; flow: string[] }[];
  technology: { area: string; detail: string }[];
  faqs: { q: string; a: string }[];
  /** Value of the contact form "service" field this page pre-selects. */
  contactValue: "ai-automation" | "custom-software" | "ai-integration";
};

export const deliveryProcess = [
  {
    n: "01",
    title: "Discover",
    body: "Understand the business, the people involved and the problem worth solving. We map the current process before proposing anything.",
  },
  {
    n: "02",
    title: "Architect",
    body: "Plan the system, data, integrations and user experience. You receive a written scope with what is in, what is out and how it will be tested.",
  },
  {
    n: "03",
    title: "Build",
    body: "Develop in short increments you can see and try. Integrations and tests are built alongside features, not at the end.",
  },
  {
    n: "04",
    title: "Deploy",
    body: "Launch to your environment, verify it with real users and hand over documentation, access and a rollback path.",
  },
  {
    n: "05",
    title: "Improve",
    body: "Monitor, maintain and improve. AI components are evaluated against examples from your own work so quality is measured, not assumed.",
  },
] as const;

export const services: Service[] = [
  {
    slug: "ai-automation",
    division: "VYRON AI",
    name: "AI Automation",
    short: "AI agents, intelligent workflows and business automation that take repetitive work off your team, with people approving what matters.",
    metaTitle: "AI Automation Services",
    metaDescription:
      "VYRON builds AI-assisted workflow automation: email processing, document extraction, AI agents, CRM integrations and reporting, with human approval built in.",
    headline: "Automate the work that",
    headlineAccent: "repeats itself.",
    intro:
      "Most teams lose hours to work that follows the same pattern every time: reading an inbound email, copying details into a system, chasing a document, assembling a report. We design automation that handles the pattern and hands the exceptions to a person.",
    overview: [
      "Traditional automation is reliable when input is predictable. AI makes it possible to automate work where the input is messy: free-text emails, scanned documents, inconsistent spreadsheets.",
      "We combine the two. Deterministic steps stay deterministic. Language models are used only where they add something, and every automated decision that matters has a review step, an audit trail and a way to undo it.",
    ],
    problems: [
      { title: "Manual re-typing", body: "Details arrive by email or PDF and someone copies them into a CRM, spreadsheet or practice-management system." },
      { title: "Slow first responses", body: "Inbound requests wait in a shared inbox until someone has time to read, classify and route them." },
      { title: "Reports assembled by hand", body: "Weekly or monthly reports are rebuilt from the same sources every time, with the same formatting work." },
      { title: "Fragile automations", body: "Existing rule-based automations break silently the moment an input looks slightly different." },
    ],
    solutions: [
      { title: "Repetitive workflow automation", body: "Map a recurring process end to end and automate the steps that do not need judgement." },
      { title: "AI-assisted email processing", body: "Classify inbound email, extract the details that matter, draft a reply and route it to the right person." },
      { title: "Document extraction", body: "Pull structured fields from invoices, forms, contracts and statements, each value linked to where it was found." },
      { title: "AI agents", body: "Agents that can research, look things up in your systems and prepare work, operating inside explicit permissions." },
      { title: "CRM and application integrations", body: "Connect the tools you already use through their APIs so data moves without copy and paste." },
      { title: "Reporting workflows", body: "Scheduled reports assembled from your systems, checked against rules, and delivered in a consistent format." },
      { title: "Human approval and exception handling", body: "Low-confidence results, unusual cases and any irreversible action go to a person first, with the context to decide quickly." },
    ],
    useCases: [
      {
        title: "Inbound enquiry triage",
        context: "A firm receives new-client enquiries by email and web form.",
        flow: ["Enquiry arrives", "AI classifies service and urgency", "Key details extracted", "Draft reply prepared", "Partner approves and sends", "CRM updated"],
      },
      {
        title: "Supplier invoice intake",
        context: "Finance receives invoices as PDF attachments in different layouts.",
        flow: ["Invoice received", "Fields extracted with source references", "Checked against purchase records", "Exceptions flagged", "Approved items exported to accounting"],
      },
      {
        title: "Monthly client reporting",
        context: "Account managers rebuild the same report from several tools every month.",
        flow: ["Data pulled from source systems", "Figures validated", "Narrative summary drafted", "Manager reviews", "Report delivered"],
      },
    ],
    technology: [
      { area: "Orchestration", detail: "Queue-based workflows with retries, idempotent steps and full run history, so a failed step can be resumed rather than repeated." },
      { area: "Models", detail: "Provider-neutral: the model is chosen per task for quality, cost and data-handling requirements, and can be changed later." },
      { area: "Extraction", detail: "Structured output validated against a schema. Values keep a reference to their source text." },
      { area: "Integrations", detail: "Official APIs for email, CRMs, accounting and storage tools, with least-privilege credentials." },
      { area: "Oversight", detail: "Confidence thresholds, approval queues and audit logs. Nothing irreversible happens without a person." },
    ],
    faqs: [
      { q: "How much time will automation save us?", a: "It depends on your volumes and how consistent the work is, so we do not quote a number in advance. In discovery we measure the current process and agree how success will be measured before building." },
      { q: "Will the AI send emails or make changes on its own?", a: "Only if you decide it should, and only for actions you approve in the design. By default, anything external or irreversible goes to a person for approval." },
      { q: "What happens when the AI gets something wrong?", a: "Results below a confidence threshold are routed to review, every value links back to its source, and every run is logged so mistakes can be traced and corrected." },
      { q: "Do we need to replace our current tools?", a: "Usually not. We integrate with the tools you already use wherever they offer an API." },
    ],
    contactValue: "ai-automation",
  },
  {
    slug: "software-development",
    division: "VYRON Systems",
    name: "Custom Software Development",
    short: "Custom web applications, platforms, backend systems, APIs and integrations, engineered to be secure, maintainable and yours.",
    metaTitle: "Custom Software Development",
    metaDescription:
      "VYRON designs and builds custom web applications, SaaS platforms, dashboards, internal systems, APIs and integrations with secure authentication and solid architecture.",
    headline: "Software built around",
    headlineAccent: "how you actually work.",
    intro:
      "Off-the-shelf tools cover the common case. When your process is what makes you different, or when five tools are held together by spreadsheets, custom software is often the simpler answer. We build it to last.",
    overview: [
      "We design the data model first, because most long-term problems in business software come from data that was never structured properly.",
      "Then we build in small, reviewable increments with typed code, automated tests, secure authentication and documentation, so the system stays maintainable by us or by anyone you choose later.",
    ],
    problems: [
      { title: "Spreadsheet operations", body: "Critical processes run on shared spreadsheets with no permissions, history or validation." },
      { title: "Tools that do not talk", body: "The same information lives in several systems and is reconciled by hand." },
      { title: "Outgrown software", body: "An early tool or prototype now limits the business and is risky to change." },
      { title: "No single view", body: "Managers cannot see the state of the business without asking several people." },
    ],
    solutions: [
      { title: "Custom web applications", body: "Browser-based applications designed for your workflows and your users." },
      { title: "SaaS platforms", body: "Multi-tenant products with accounts, roles, billing hooks and usage limits." },
      { title: "Business dashboards", body: "Live views of the numbers that matter, computed from your own data." },
      { title: "Internal management systems", body: "Replace spreadsheets and email chains with structured records, permissions and history." },
      { title: "APIs and backend systems", body: "Well-documented APIs and services that other systems can depend on." },
      { title: "Database architecture", body: "Normalised schemas, constraints, indexes and migrations designed for correctness and growth." },
      { title: "Secure authentication", body: "Proven authentication providers, role-based access and server-side authorisation on every action." },
      { title: "Third-party integrations", body: "Payments, email, calendars, accounting and CRM systems connected through their official APIs." },
    ],
    useCases: [
      {
        title: "Client portal",
        context: "A services firm exchanges documents and status updates with clients by email.",
        flow: ["Client signs in", "Uploads requested documents", "Status tracked per engagement", "Team notified", "Full history kept"],
      },
      {
        title: "Operations dashboard",
        context: "Leadership needs one view of pipeline, delivery and capacity.",
        flow: ["Data synced from source tools", "Metrics computed server-side", "Role-based dashboard", "Alerts on thresholds"],
      },
      {
        title: "Internal job system",
        context: "Work requests are tracked in a spreadsheet shared by three teams.",
        flow: ["Request submitted through a form", "Assigned by rules", "Progress tracked", "SLA visible", "Reports generated"],
      },
    ],
    technology: [
      { area: "Frontend", detail: "React and Next.js with TypeScript in strict mode, accessible components and performance budgets." },
      { area: "Backend", detail: "Server-side rendering, route handlers and background jobs, with validation on every input." },
      { area: "Data", detail: "PostgreSQL with migrations, constraints and row-level security where it fits." },
      { area: "Security", detail: "Established auth providers, least-privilege keys, secrets in the hosting environment, dependency auditing." },
      { area: "Quality", detail: "Type checks, linting, unit and end-to-end tests run before every release." },
    ],
    faqs: [
      { q: "Who owns the code?", a: "You do, once the agreed fees are paid. The engagement terms set this out in writing before work starts." },
      { q: "Can you work with our existing system?", a: "Yes. We start with a technical review so the plan reflects what is already there, including what should be kept." },
      { q: "How do you estimate cost?", a: "After discovery we provide a written scope and estimate. We do not quote fixed prices before we understand the work." },
      { q: "What happens after launch?", a: "We offer maintenance and improvement arrangements, or a documented handover to your own team." },
    ],
    contactValue: "custom-software",
  },
  {
    slug: "ai-integration",
    division: "VYRON Intelligence",
    name: "AI Integration",
    short: "Document intelligence, retrieval, AI assistants and decision support built into your products and processes, with evaluation and oversight.",
    metaTitle: "AI Integration & Document Intelligence",
    metaDescription:
      "VYRON integrates large language models into business systems: retrieval-augmented generation, document intelligence, AI assistants, structured extraction, evaluation and human-in-the-loop workflows.",
    headline: "Put AI where your",
    headlineAccent: "knowledge already lives.",
    intro:
      "Language models are useful when they are connected to the right information and held to a standard. We integrate them into your documents, systems and products, and we measure whether they are actually right.",
    overview: [
      "A model on its own does not know your policies, clients or history. Retrieval-augmented generation connects it to your sources and makes it cite them.",
      "We treat AI features like any other production system: defined inputs and outputs, evaluation sets built from real examples, monitoring, and a person in the loop where the stakes are high.",
    ],
    problems: [
      { title: "Knowledge locked in documents", body: "Answers exist somewhere in a drive or a shared folder, but finding them takes longer than asking a colleague." },
      { title: "Untrustworthy AI answers", body: "Generic chat tools answer confidently without sources, so nobody can rely on them for real work." },
      { title: "Data trapped in unstructured text", body: "Contracts, reports and forms hold data that cannot be searched, compared or analysed." },
      { title: "Unclear quality", body: "AI features were added without a way to measure whether they get better or worse over time." },
    ],
    solutions: [
      { title: "LLM integrations", body: "Language-model features inside your applications and workflows, behind your own access controls." },
      { title: "Retrieval-augmented generation", body: "Search across your sources, then answer with citations to the exact passages used." },
      { title: "Document intelligence", body: "Classify, summarise, compare and extract from documents at scale." },
      { title: "AI assistants", body: "Assistants for your team or your customers that know your material and admit what they do not know." },
      { title: "Structured data extraction", body: "Schema-validated fields pulled from free text, with confidence and source references." },
      { title: "Business knowledge systems", body: "A searchable, permission-aware knowledge base built from the documents you already have." },
      { title: "Evaluation and monitoring", body: "Test sets from your real cases, automated scoring and dashboards so quality is tracked over time." },
      { title: "Human-in-the-loop workflows", body: "Review queues and feedback loops so people correct the system and the corrections are kept." },
    ],
    useCases: [
      {
        title: "Policy and procedure assistant",
        context: "Staff search a large set of internal policies to answer routine questions.",
        flow: ["Question asked", "Relevant passages retrieved", "Answer drafted with citations", "Low-confidence answers flagged", "Feedback recorded"],
      },
      {
        title: "Contract review support",
        context: "A team checks incoming agreements for a known list of clauses.",
        flow: ["Contract uploaded", "Clauses located and extracted", "Compared to standard positions", "Differences highlighted for a reviewer"],
      },
      {
        title: "Research synthesis",
        context: "Consultants compile findings from reports before a client meeting.",
        flow: ["Sources selected", "Findings extracted per source", "Conflicts surfaced", "Briefing drafted with references"],
      },
    ],
    technology: [
      { area: "Retrieval", detail: "Hybrid search combining vector similarity and full-text matching, with reranking and permission filters." },
      { area: "Grounding", detail: "Answers cite their sources; citations are checked, and the system abstains when evidence is missing." },
      { area: "Models", detail: "Hosted or private models chosen per use case, with data-handling terms reviewed before use." },
      { area: "Evaluation", detail: "Golden sets built from your own examples, automated metrics and regular human spot checks." },
      { area: "Privacy", detail: "Least-privilege access, no training on your data by default, and clear retention rules." },
    ],
    faqs: [
      { q: "Will our data be used to train AI models?", a: "We choose providers and settings that do not train on your data by default, and we document exactly where data goes before anything is built." },
      { q: "How do you stop the AI from making things up?", a: "Answers are grounded in retrieved sources and must cite them. When the sources do not support an answer, the system says it does not know. We measure this with evaluation sets." },
      { q: "Can this run on our own infrastructure?", a: "Often, yes. It depends on the models and scale required; we will set out the options and trade-offs in discovery." },
      { q: "Do you build chatbots?", a: "We build assistants when a conversational interface is the right tool. For many problems a search box, a review queue or a report is more useful, and we will say so." },
    ],
    contactValue: "ai-integration",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
