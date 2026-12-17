import type { ServiceSlug } from "./services";

export type IndustrySlug = "professional-services" | "consulting" | "agencies";

export type Industry = {
  slug: IndustrySlug;
  name: string;
  short: string;
  metaDescription: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  challenges: { title: string; body: string }[];
  /** One worked example, described as an illustration rather than a client story. */
  example: { title: string; before: string[]; after: string[] };
  opportunities: { area: string; body: string; service: ServiceSlug }[];
  questions: string[];
};

export const industries: Industry[] = [
  {
    slug: "professional-services",
    name: "Professional services",
    short: "Accounting, legal-adjacent and advisory firms where documents, deadlines and client communication drive the day.",
    metaDescription:
      "AI automation and custom software for accounting and professional services firms: client onboarding, document workflows, knowledge systems, reporting and admin.",
    headline: "More time for advice,",
    headlineAccent: "less for administration.",
    intro:
      "Professional services firms sell expertise, but a large share of the week goes to collecting documents, re-keying data and answering the same questions. These are well-defined, repeatable tasks, which makes them good candidates for careful automation.",
    challenges: [
      { title: "Client onboarding", body: "Engagement letters, identity checks and document requests are chased by email, one client at a time." },
      { title: "Document workflows", body: "Statements, receipts and forms arrive in every format and are read and re-typed manually." },
      { title: "Internal knowledge", body: "Answers to procedural questions sit in old emails, templates and a few senior people's memory." },
      { title: "Reporting", body: "Periodic client reports are rebuilt from the same sources with the same formatting work." },
      { title: "Repetitive administration", body: "Reminders, status updates and data entry consume hours that could be billed or spent with clients." },
    ],
    example: {
      title: "Illustration: collecting year-end documents",
      before: [
        "Staff email each client a checklist",
        "Documents arrive as attachments over several weeks",
        "Someone opens each file, renames it and records what is missing",
        "Reminders are sent by hand",
      ],
      after: [
        "Each client receives a secure checklist link",
        "Uploads are classified and matched to the checklist automatically",
        "Key figures are extracted for review, with links to the source page",
        "Reminders go out on a schedule; staff see one status board",
      ],
    },
    opportunities: [
      { area: "Onboarding workflows", body: "Structured intake, document requests and status tracking for every new client.", service: "ai-automation" },
      { area: "Document extraction", body: "Fields pulled from statements and forms with source references, ready for review.", service: "ai-integration" },
      { area: "Knowledge assistant", body: "Answers to internal procedural questions, grounded in your own policies and templates.", service: "ai-integration" },
      { area: "Client portal", body: "One place for clients to upload, sign and see progress.", service: "software-development" },
    ],
    questions: [
      "Which tasks are repeated for every client, every period?",
      "Where is information typed in that already exists in a document?",
      "Which questions do juniors ask seniors most often?",
    ],
  },
  {
    slug: "consulting",
    name: "Consulting",
    short: "Strategy, management and specialist consultancies where research, proposals and reporting are the core of delivery.",
    metaDescription:
      "AI integration and automation for consulting firms: research assistance, proposal workflows, knowledge management, client reporting and internal automation.",
    headline: "Turn research and reporting",
    headlineAccent: "into leverage.",
    intro:
      "Consultancies run on knowledge: what the firm has learned, what the client has shared and what the research says. Much of that knowledge is re-discovered on every engagement. AI is most useful here when it is connected to your own material and shows its sources.",
    challenges: [
      { title: "Research assistance", body: "Analysts spend days reading reports and interviews before they can start forming a view." },
      { title: "Proposal workflows", body: "Each proposal is assembled from past documents found by memory and search." },
      { title: "Knowledge management", body: "Past deliverables hold valuable insight but are hard to find and harder to reuse." },
      { title: "Client reporting", body: "Status and results reports repeat the same structure and data gathering every cycle." },
      { title: "Internal automation", body: "Timesheets, resourcing and pipeline updates rely on reminders and spreadsheets." },
    ],
    example: {
      title: "Illustration: preparing a proposal",
      before: [
        "A partner remembers a similar engagement",
        "The team searches shared drives for the old proposal",
        "Relevant sections are copied and rewritten",
        "Credentials and case material are checked by hand",
      ],
      after: [
        "The brief is entered once",
        "Similar past proposals and deliverables are retrieved with citations",
        "A first draft structure is assembled from approved material",
        "The team edits and approves; nothing is sent automatically",
      ],
    },
    opportunities: [
      { area: "Research synthesis", body: "Findings extracted from sources, with conflicts and gaps surfaced and every claim referenced.", service: "ai-integration" },
      { area: "Proposal assistant", body: "Drafts assembled from your own approved material, never from invented credentials.", service: "ai-integration" },
      { area: "Knowledge base", body: "Permission-aware search across past deliverables and research.", service: "software-development" },
      { area: "Reporting automation", body: "Recurring client reports built from your data and reviewed before sending.", service: "ai-automation" },
    ],
    questions: [
      "How long does it take a new team member to find relevant past work?",
      "Which parts of each proposal are rewritten from scratch every time?",
      "Which reports follow the same structure every cycle?",
    ],
  },
  {
    slug: "agencies",
    name: "Agencies",
    short: "Marketing, creative and professional agencies juggling leads, clients, content and delivery across many tools.",
    metaDescription:
      "Automation and custom software for marketing and professional agencies: lead management, client reporting, content workflows, project operations and knowledge systems.",
    headline: "Keep the creative work.",
    headlineAccent: "Automate the operations.",
    intro:
      "Agencies run many clients in parallel, each with its own reporting cadence, content calendar and set of tools. The operational glue between those tools is where hours disappear, and where good automation pays attention to the details.",
    challenges: [
      { title: "Lead management", body: "Enquiries arrive through forms, email and social channels and are qualified inconsistently." },
      { title: "Client reporting", body: "Performance reports are compiled from several platforms by hand every month." },
      { title: "Content workflows", body: "Briefs, drafts, approvals and publishing are tracked across chat threads and documents." },
      { title: "Project operations", body: "Status, capacity and budgets are updated manually and are often out of date." },
      { title: "Internal knowledge", body: "Brand guidelines, client preferences and past work are scattered across tools." },
    ],
    example: {
      title: "Illustration: monthly performance reports",
      before: [
        "Account managers export data from several platforms",
        "Numbers are pasted into a template",
        "Commentary is written from scratch",
        "Reports are checked and emailed one by one",
      ],
      after: [
        "Data is pulled from each platform's API on a schedule",
        "Figures are validated and charted automatically",
        "A draft commentary highlights changes worth discussing",
        "Account managers edit and approve before delivery",
      ],
    },
    opportunities: [
      { area: "Lead intake and qualification", body: "Every enquiry captured, enriched and routed with a suggested next step.", service: "ai-automation" },
      { area: "Reporting pipeline", body: "Recurring client reports assembled from platform data and reviewed before sending.", service: "ai-automation" },
      { area: "Content operations", body: "Brief-to-publish workflow with approvals, versions and status in one place.", service: "software-development" },
      { area: "Client knowledge assistant", body: "Answers about each client's brand, preferences and history, with sources.", service: "ai-integration" },
    ],
    questions: [
      "How many hours a month go into compiling client reports?",
      "Where do leads wait before someone responds?",
      "Which client details does the team ask each other for repeatedly?",
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
