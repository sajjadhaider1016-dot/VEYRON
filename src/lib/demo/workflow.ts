/**
 * Deterministic engine behind the homepage workflow demonstration.
 * It runs entirely in the browser on sample text using simple rules, and the
 * interface says so. In a real system the classification and extraction
 * steps would use a language model with validation; the shape of the
 * pipeline (classify → extract → decide → update, with review) is the same.
 */

export type Sample = { id: string; label: string; from: string; subject: string; body: string };

export const samples: Sample[] = [
  {
    id: "onboarding",
    label: "New client",
    from: "Amira Haddad <amira@northgate-advisory.example>",
    subject: "Bookkeeping and year-end support",
    body: `Hello,

We're Northgate Advisory, a 14-person consulting firm in Dubai. We're looking for help with monthly bookkeeping and our year-end accounts. Our current provider is retiring.

Could someone call me this week? Budget is around $1,500 per month. We'd like to start by 1 March.

Thanks,
Amira Haddad
Operations Manager`,
  },
  {
    id: "support",
    label: "Urgent issue",
    from: "Tom Reilly <tom.reilly@brightline-studio.example>",
    subject: "URGENT: client report links broken",
    body: `Hi team,

The monthly performance report links we sent to clients this morning are returning an error. Three clients have already emailed us about it.

This is urgent, can someone look at it today?

Tom Reilly
Brightline Studio`,
  },
  {
    id: "invoice",
    label: "Invoice",
    from: "Accounts <accounts@harbor-print.example>",
    subject: "Invoice INV-20931 for October",
    body: `Dear customer,

Please find attached invoice INV-20931 for printing services in October.

Amount due: £2,340.00
Due date: 30 November

Kind regards,
Accounts team
Harbor Print Ltd`,
  },
];

export type Category = "New client enquiry" | "Support request" | "Supplier invoice" | "General message";

export type Extraction = { field: string; value: string; source: string | null };

export type Decision = {
  priority: "High" | "Normal" | "Low";
  route: string;
  action: string;
  needsReview: boolean;
  reasons: string[];
};

export type SystemUpdate = { system: string; record: Record<string, string> };

export type WorkflowResult = {
  category: Category;
  confidence: number;
  signals: string[];
  extracted: Extraction[];
  decision: Decision;
  update: SystemUpdate;
};

const rules: { category: Category; words: string[] }[] = [
  { category: "Supplier invoice", words: ["invoice", "amount due", "due date", "payment", "inv-"] },
  { category: "Support request", words: ["urgent", "error", "broken", "not working", "issue", "today"] },
  { category: "New client enquiry", words: ["looking for", "help with", "start", "budget", "provider", "call me", "quote"] },
];

function findLine(text: string, re: RegExp): { value: string; source: string } | null {
  const lines = text.split("\n");
  for (const line of lines) {
    const m = line.match(re);
    if (m) return { value: (m[1] ?? m[0]).trim(), source: line.trim() };
  }
  return null;
}

export function classify(text: string): { category: Category; confidence: number; signals: string[] } {
  const lower = text.toLowerCase();
  let best: { category: Category; hits: string[] } = { category: "General message", hits: [] };
  for (const r of rules) {
    const hits = r.words.filter((w) => lower.includes(w));
    if (hits.length > best.hits.length) best = { category: r.category, hits };
  }
  const confidence = best.hits.length === 0 ? 0.35 : Math.min(0.97, 0.55 + best.hits.length * 0.1);
  return { category: best.category, confidence: Math.round(confidence * 100) / 100, signals: best.hits };
}

export function extract(sample: Pick<Sample, "from" | "body">, category: Category): Extraction[] {
  const out: Extraction[] = [];
  const fromMatch = sample.from.match(/^(.*?)\s*<([^>]+)>/);
  if (fromMatch) {
    out.push({ field: "Sender", value: fromMatch[1]!.trim(), source: `From: ${sample.from}` });
    out.push({ field: "Email", value: fromMatch[2]!.trim(), source: `From: ${sample.from}` });
  }
  const text = sample.body;
  const company =
    findLine(text, /\b[Ww]e(?:'re| are)\s+([A-Z][\w&.-]*(?:\s+[A-Z][\w&.-]*)*)/) ??
    findLine(text, /^([A-Z][\w&.-]*(?:\s+[A-Z][\w&.-]*)*\s+(?:Ltd|LLC|Inc|Studio|Advisory|Partners))$/);
  out.push({ field: "Company", value: company?.value.replace(/,$/, "") ?? "Not found", source: company?.source ?? null });

  if (category === "Supplier invoice") {
    const inv = findLine(text, /\b(INV-\d+)\b/i);
    const amount = findLine(text, /amount due:\s*([£$€]?\s?[\d,]+(?:\.\d{2})?)/i);
    const due = findLine(text, /due date:\s*(.+)$/i);
    out.push({ field: "Invoice number", value: inv?.value ?? "Not found", source: inv?.source ?? null });
    out.push({ field: "Amount", value: amount?.value ?? "Not found", source: amount?.source ?? null });
    out.push({ field: "Due date", value: due?.value ?? "Not found", source: due?.source ?? null });
  } else if (category === "New client enquiry") {
    const budget = findLine(text, /budget is (?:around |about )?([£$€][\d,]+(?:\s*(?:per|a)\s*\w+)?)/i);
    const start = findLine(text, /start (?:by|on|in) ([^.]+)/i);
    const need = findLine(text, /help with ([^.]+)/i);
    out.push({ field: "Need", value: need?.value ?? "Not found", source: need?.source ?? null });
    out.push({ field: "Budget", value: budget?.value ?? "Not stated", source: budget?.source ?? null });
    out.push({ field: "Start date", value: start?.value ?? "Not stated", source: start?.source ?? null });
  } else if (category === "Support request") {
    const issue = findLine(text, /(.*(?:error|broken|not working).*)/i);
    out.push({ field: "Issue", value: issue?.value ?? "Not found", source: issue?.source ?? null });
  }
  return out;
}

export function decide(category: Category, confidence: number, text: string, extracted: Extraction[]): Decision {
  const lower = text.toLowerCase();
  const reasons: string[] = [];
  const missing = extracted.filter((e) => e.source === null).map((e) => e.field);
  let priority: Decision["priority"] = "Normal";
  if (lower.includes("urgent") || lower.includes("today")) {
    priority = "High";
    reasons.push("Message says it is urgent");
  }
  if (category === "Supplier invoice") reasons.push("Invoices always need a person to approve payment");
  if (confidence < 0.7) reasons.push(`Classification confidence ${confidence} is below the 0.70 threshold`);
  if (missing.length) reasons.push(`Missing: ${missing.join(", ")}`);

  const routes: Record<Category, { route: string; action: string }> = {
    "New client enquiry": { route: "Sales · new business", action: "Create lead and draft a reply proposing a call" },
    "Support request": { route: "Client services · on call", action: "Open a ticket and alert the account owner" },
    "Supplier invoice": { route: "Finance · payables", action: "Create a draft bill for approval" },
    "General message": { route: "Shared inbox", action: "Leave for a person to read" },
  };
  const needsReview = category === "Supplier invoice" || confidence < 0.7 || missing.length > 0 || category === "General message";
  if (!needsReview) reasons.push("All required fields found with sources; reply still goes to a person before sending");
  return { priority, ...routes[category], needsReview, reasons };
}

export function systemUpdate(category: Category, extracted: Extraction[], decision: Decision): SystemUpdate {
  const get = (f: string) => extracted.find((e) => e.field === f)?.value ?? "";
  if (category === "Supplier invoice") {
    return {
      system: "Accounting · draft bill",
      record: { Supplier: get("Company"), Reference: get("Invoice number"), Amount: get("Amount"), Due: get("Due date"), Status: "Awaiting approval" },
    };
  }
  if (category === "Support request") {
    return {
      system: "Helpdesk · ticket",
      record: { Requester: get("Sender"), Company: get("Company"), Summary: get("Issue"), Priority: decision.priority, Status: "Open" },
    };
  }
  return {
    system: "CRM · lead",
    record: {
      Name: get("Sender"),
      Email: get("Email"),
      Company: get("Company"),
      Interest: get("Need") || "Unknown",
      Budget: get("Budget") || "Not stated",
      Stage: decision.needsReview ? "Needs review" : "New",
    },
  };
}

export function runWorkflow(sample: Pick<Sample, "from" | "subject" | "body">): WorkflowResult {
  const text = `${sample.subject}\n${sample.body}`;
  const { category, confidence, signals } = classify(text);
  const extracted = extract(sample, category);
  const decision = decide(category, confidence, text, extracted);
  return { category, confidence, signals, extracted, decision, update: systemUpdate(category, extracted, decision) };
}
