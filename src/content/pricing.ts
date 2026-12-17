/**
 * Pricing configuration.
 *
 * EDIT HERE. VYRON has no published prices yet, so every `price` below is null
 * and the site shows "Quoted after discovery" or "Not yet priced". To publish a
 * price, set the number (in `currency`) and it appears automatically.
 *
 * Never put a price here that the founder has not decided. Effort ranges in the
 * estimator are planning estimates for scoping conversations, not quotes.
 */
export const currency = "USD";

export type EngagementModel = {
  key: "fixed" | "custom" | "maintenance" | "subscription" | "usage";
  name: string;
  bestFor: string;
  howItWorks: string;
  /** Starting price in `currency`. null = not published. */
  price: number | null;
  unit: string;
};

export const engagementModels: EngagementModel[] = [
  {
    key: "fixed",
    name: "Fixed-scope project",
    bestFor: "A well-defined workflow or feature with clear inputs and outputs.",
    howItWorks: "Scope, deliverables and price are agreed in writing before work starts. Changes go through a short change request.",
    price: null,
    unit: "per project",
  },
  {
    key: "custom",
    name: "Custom quote",
    bestFor: "Larger or less certain work: custom AI development, agents, multi-system integrations.",
    howItWorks: "A discovery phase produces a solution design and a milestone-based quote. Each milestone is invoiced on delivery.",
    price: null,
    unit: "per milestone",
  },
  {
    key: "maintenance",
    name: "Support and maintenance",
    bestFor: "Systems already in production that need monitoring, fixes, model updates and small changes.",
    howItWorks: "A monthly plan with an agreed response time and a set number of change hours. Cancel with notice.",
    price: null,
    unit: "per month",
  },
  {
    key: "subscription",
    name: "Product subscription",
    bestFor: "Using a VYRON product, once one is generally available.",
    howItWorks: "Monthly or annual plans with usage limits per tier. No product is on sale yet.",
    price: null,
    unit: "per month",
  },
  {
    key: "usage",
    name: "Usage-based AI costs",
    bestFor: "Workloads where AI model usage varies month to month.",
    howItWorks: "AI provider usage is passed through at cost or billed under a usage plan with limits and alerts, so spend stays visible.",
    price: null,
    unit: "per usage",
  },
];

/** Items that are usually priced separately from implementation. */
export const pricedSeparately = [
  { name: "Implementation", body: "Design, build, testing and handover of the system itself." },
  { name: "Hosting and infrastructure", body: "Servers, databases and storage. Can run in your own cloud account so you pay the provider directly." },
  { name: "AI API usage", body: "Model provider charges. Estimated during discovery and monitored with limits once live." },
  { name: "Support and maintenance", body: "Monitoring, fixes, model and prompt updates, and small improvements after launch." },
];

/* ------------------------------------------------------------------------- */
/* Project estimator                                                          */
/* ------------------------------------------------------------------------- */

export type EstimatorService = {
  key: string;
  label: string;
  /** Contact form service this maps to. */
  contactService: string;
  /** Indicative effort in working days for a "standard" project. */
  baseDays: [number, number];
};

export const estimatorServices: EstimatorService[] = [
  { key: "automation", label: "AI Automation (one workflow)", contactService: "AI Automation", baseDays: [8, 15] },
  { key: "agents", label: "AI Agent (one job)", contactService: "AI Agents", baseDays: [12, 25] },
  { key: "documents", label: "Document Intelligence (one collection)", contactService: "Document Intelligence", baseDays: [12, 25] },
  { key: "custom", label: "Custom AI Development", contactService: "Custom AI Development", baseDays: [20, 45] },
  { key: "consulting", label: "AI Consulting review", contactService: "AI Consulting", baseDays: [2, 5] },
];

export const complexityLevels = [
  { key: "simple", label: "Simple", detail: "One input type, clear rules, no external systems", factor: 0.7 },
  { key: "standard", label: "Standard", detail: "A few input formats, validation and a review step", factor: 1 },
  { key: "complex", label: "Complex", detail: "Varied inputs, several decision points, strict accuracy needs", factor: 1.6 },
] as const;

/** Extra effort per system integration (CRM, database, internal API…). */
export const daysPerIntegration: [number, number] = [2, 5];

export const dataVolumes = [
  { key: "low", label: "Low", detail: "Up to a few hundred items a month", factor: 1 },
  { key: "medium", label: "Medium", detail: "Thousands of items a month", factor: 1.15 },
  { key: "high", label: "High", detail: "Tens of thousands or more", factor: 1.35 },
] as const;

/**
 * Daily rate used to turn effort into a cost range. null = not published, and
 * the estimator shows effort and timeline only.
 */
export const dayRate: number | null = null;

/** Working days per calendar week used for timeline estimates. */
export const daysPerWeek = 4;

export type EstimateInput = {
  service: string;
  complexity: (typeof complexityLevels)[number]["key"];
  integrations: number;
  volume: (typeof dataVolumes)[number]["key"];
  support: boolean;
};

export type Estimate = {
  days: [number, number];
  weeks: [number, number];
  cost: [number, number] | null;
  support: boolean;
  summary: string;
};

/** Pure function so it can be unit-tested and reused on the server. */
export function estimate(input: EstimateInput, rate: number | null = dayRate): Estimate {
  const svc = estimatorServices.find((s) => s.key === input.service) ?? estimatorServices[0];
  const cx = complexityLevels.find((c) => c.key === input.complexity) ?? complexityLevels[1];
  const vol = dataVolumes.find((v) => v.key === input.volume) ?? dataVolumes[0];
  const n = Math.max(0, Math.min(10, Math.round(input.integrations)));
  const f = cx.factor * vol.factor;
  const lo = Math.round(svc.baseDays[0] * f + n * daysPerIntegration[0]);
  const hi = Math.round(svc.baseDays[1] * f + n * daysPerIntegration[1]);
  const weeks: [number, number] = [Math.max(1, Math.ceil(lo / daysPerWeek)), Math.max(1, Math.ceil(hi / daysPerWeek))];
  const cost: [number, number] | null = rate ? [lo * rate, hi * rate] : null;
  const summary =
    `${svc.label}; ${cx.label.toLowerCase()} complexity; ${n} integration${n === 1 ? "" : "s"}; ${vol.label.toLowerCase()} volume; ` +
    `${input.support ? "with" : "without"} ongoing support. Indicative effort ${lo}–${hi} days, about ${weeks[0]}–${weeks[1]} weeks.`;
  return { days: [lo, hi], weeks, cost, support: input.support, summary };
}

/* ------------------------------------------------------------------------- */
/* Product subscription tiers (planned)                                       */
/* ------------------------------------------------------------------------- */

export type SaasTier = {
  name: "Free" | "Pro" | "Business" | "Enterprise";
  for: string;
  /** Monthly price in `currency`. null = not yet priced. */
  price: number | null;
  limits: { label: string; value: string }[];
  features: string[];
};

/** Planned tier structure for VYRON products. Limits are design targets, not commitments. */
export const saasTiers: SaasTier[] = [
  {
    name: "Free",
    for: "Trying the product on real work",
    price: null,
    limits: [
      { label: "Documents / month", value: "25" },
      { label: "Emails processed / month", value: "50" },
      { label: "AI questions / month", value: "100" },
      { label: "Seats", value: "1" },
    ],
    features: ["Core extraction and review", "Source references", "Community support"],
  },
  {
    name: "Pro",
    for: "Individual professionals",
    price: null,
    limits: [
      { label: "Documents / month", value: "500" },
      { label: "Emails processed / month", value: "1,000" },
      { label: "AI questions / month", value: "2,000" },
      { label: "Seats", value: "1" },
    ],
    features: ["Everything in Free", "Exports", "Email support"],
  },
  {
    name: "Business",
    for: "Small teams",
    price: null,
    limits: [
      { label: "Documents / month", value: "5,000" },
      { label: "Emails processed / month", value: "10,000" },
      { label: "AI questions / month", value: "20,000" },
      { label: "Seats", value: "Up to 10" },
    ],
    features: ["Everything in Pro", "Shared workspace and approvals", "Activity history", "Priority support"],
  },
  {
    name: "Enterprise",
    for: "Larger organisations",
    price: null,
    limits: [
      { label: "Documents / month", value: "Custom" },
      { label: "Emails processed / month", value: "Custom" },
      { label: "AI questions / month", value: "Custom" },
      { label: "Seats", value: "Custom" },
    ],
    features: ["Everything in Business", "Private deployment options", "SSO (planned)", "Agreed service levels"],
  },
];

/** How invoices are paid today. Manual, no online checkout. */
export const billing = {
  method: "Invoice",
  steps: [
    "Scope and price are agreed in a written proposal.",
    "An invoice is issued for the deposit or first milestone.",
    "Payment is made by international bank transfer or an invoicing service agreed in the proposal.",
    "Work starts once the deposit is received. Later milestones are invoiced on delivery.",
  ],
  note: "There is no online checkout on this site. Card payments and subscriptions will be added only after a merchant account is in place.",
};

export function formatMoney(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);
}
