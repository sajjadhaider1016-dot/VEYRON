/**
 * VYRON Ops — deterministic, rule-based extraction.
 *
 * This is NOT an AI model. It classifies messages with keyword rules and
 * extracts fields with regular expressions, recording the exact source line
 * for every value. It exists so the demo works without any API key, and it is
 * the reference behaviour an AI extractor must match (see `Extractor`).
 *
 * Rule: a field that is not found stays null. Nothing is estimated here.
 */

export type DocumentType = "property_listing" | "invoice" | "scheduling" | "general";

export const DOCUMENT_TYPE_LABEL: Record<DocumentType, string> = {
  property_listing: "Property listing",
  invoice: "Invoice",
  scheduling: "Scheduling request",
  general: "General correspondence",
};

export type SourceRef = {
  /** 0-based line index in the analysed text. */
  line: number;
  /** The full source line. */
  text: string;
  /** The matched substring inside the line. */
  match: string;
};

export type ExtractedField<T = number | string> = {
  key: string;
  label: string;
  value: T | null;
  /** direct = stated in the source; derived = computed from other stated values. */
  method: "direct" | "derived" | "missing";
  note?: string;
  sources: SourceRef[];
};

export type Classification = {
  type: DocumentType;
  /** Keyword hits per type, so the decision is explainable. */
  scores: Record<DocumentType, number>;
  matchedKeywords: string[];
};

export type ListingExtraction = {
  propertyName: ExtractedField<string>;
  location: ExtractedField<string>;
  askingPrice: ExtractedField<number>;
  units: ExtractedField<number>;
  monthlyRent: ExtractedField<number>;
  otherIncome: ExtractedField<number>;
  operatingExpenses: ExtractedField<number>;
  advertisedCapRate: ExtractedField<number>;
};

export type InvoiceExtraction = {
  invoiceNumber: ExtractedField<string>;
  vendor: ExtractedField<string>;
  amountDue: ExtractedField<number>;
  dueDate: ExtractedField<string>;
};

export type ExtractionResult = {
  engine: "rule-based";
  classification: Classification;
  listing: ListingExtraction | null;
  invoice: InvoiceExtraction | null;
  lines: string[];
  warnings: string[];
};

/** Interface an AI-backed extractor must implement to replace the rule-based one. */
export interface Extractor {
  readonly name: string;
  extract(text: string): Promise<ExtractionResult>;
}

/* ------------------------------------------------------------------------- */

const KEYWORDS: Record<Exclude<DocumentType, "general">, string[]> = {
  property_listing: ["listing", "asking price", "units", "cap rate", "rent roll", "noi", "multifamily", "property", "offering", "operating expenses", "occupancy"],
  invoice: ["invoice", "amount due", "due date", "payment terms", "remit", "bill to", "balance due"],
  scheduling: ["viewing", "meeting", "schedule", "available on", "reschedule", "calendar", "appointment", "thursday", "tuesday", "monday", "wednesday", "friday"],
};

export function classify(text: string): Classification {
  const lower = text.toLowerCase();
  const scores: Record<DocumentType, number> = { property_listing: 0, invoice: 0, scheduling: 0, general: 0 };
  const matched: string[] = [];
  (Object.keys(KEYWORDS) as (keyof typeof KEYWORDS)[]).forEach((type) => {
    for (const kw of KEYWORDS[type]) {
      if (new RegExp(`\\b${kw.replace(/\s+/g, "\\s+")}\\b`, "i").test(lower)) {
        scores[type] += 1;
        matched.push(kw);
      }
    }
  });
  let type: DocumentType = "general";
  let best = 1; // need at least 2 hits to classify
  (Object.keys(scores) as DocumentType[]).forEach((t) => {
    if (t !== "general" && scores[t] > best) {
      best = scores[t];
      type = t;
    }
  });
  return { type, scores, matchedKeywords: Array.from(new Set(matched)) };
}

/** Parses "$2,450,000", "2.45M", "$950k", "1,234.50" into a number. */
export function parseAmount(raw: string): number | null {
  const m = /\$?\s*([\d][\d,]*(?:\.\d+)?)\s*(million|mm|m|k|thousand)?\b/i.exec(raw.trim());
  if (!m) return null;
  const n = Number(m[1].replace(/,/g, ""));
  if (!Number.isFinite(n)) return null;
  const unit = (m[2] || "").toLowerCase();
  if (unit === "m" || unit === "mm" || unit === "million") return n * 1_000_000;
  if (unit === "k" || unit === "thousand") return n * 1_000;
  return n;
}

const MONEY = String.raw`\$\s*[\d][\d,]*(?:\.\d+)?\s*(?:million|mm|m|k|thousand)?\b`;

function findLine(lines: string[], re: RegExp): { line: number; m: RegExpExecArray } | null {
  for (let i = 0; i < lines.length; i++) {
    const m = re.exec(lines[i]);
    if (m) return { line: i, m };
  }
  return null;
}

function ref(lines: string[], hit: { line: number; m: RegExpExecArray }): SourceRef {
  return { line: hit.line, text: lines[hit.line], match: hit.m[0] };
}

function missing<T>(key: string, label: string, note?: string): ExtractedField<T> {
  return { key, label, value: null, method: "missing", note, sources: [] };
}

function isAnnual(line: string) {
  return /(annual|per\s+year|\/\s*yr|\/\s*year|yearly|p\.a\.|\bpa\b|\(annual\))/i.test(line);
}
function isMonthly(line: string) {
  return /(monthly|per\s+month|\/\s*mo|\/\s*month|\(monthly\))/i.test(line);
}

function extractListing(lines: string[], warnings: string[]): ListingExtraction {
  // Property name
  let propertyName: ExtractedField<string> = missing("propertyName", "Property name");
  const nameHit =
    findLine(lines, /^\s*(?:property(?:\s+name)?|name|building)\s*[:\-–]\s*(.+)$/i) ||
    findLine(lines, /^\s*subject\s*:\s*(?:new\s+)?listing\s*[:\-–]\s*(.+)$/i);
  if (nameHit) propertyName = { key: "propertyName", label: "Property name", value: nameHit.m[1].trim(), method: "direct", sources: [ref(lines, nameHit)] };

  // Location
  let location: ExtractedField<string> = missing("location", "Location");
  const locHit = findLine(lines, /^\s*(?:location|address|site)\s*[:\-–]\s*(.+)$/i);
  if (locHit) location = { key: "location", label: "Location", value: locHit.m[1].trim(), method: "direct", sources: [ref(lines, locHit)] };

  // Asking price
  let askingPrice: ExtractedField<number> = missing("askingPrice", "Asking price");
  const priceHit = findLine(lines, new RegExp(String.raw`(?:asking\s+price|list(?:ing)?\s+price|offered\s+at|price)\s*[:\-–]?\s*(${MONEY})`, "i"));
  if (priceHit) {
    const v = parseAmount(priceHit.m[1]);
    if (v !== null) askingPrice = { key: "askingPrice", label: "Asking price", value: v, method: "direct", sources: [ref(lines, priceHit)] };
  }

  // Units
  let units: ExtractedField<number> = missing("units", "Number of units");
  const unitsHit =
    findLine(lines, /^\s*(?:units|number\s+of\s+units|total\s+units|unit\s+count)\s*[:\-–]\s*(\d{1,5})\b/i) ||
    findLine(lines, /\b(\d{1,5})[\s-]+(?:unit|units|apartment|apartments|doors)\b/i);
  if (unitsHit) units = { key: "units", label: "Number of units", value: Number(unitsHit.m[1]), method: "direct", sources: [ref(lines, unitsHit)] };

  // Monthly rent: total monthly > annual gross rent ÷ 12 > average per unit × units
  let monthlyRent: ExtractedField<number> = missing("monthlyRent", "Monthly rent (total)");
  const totalMonthly = findLine(lines, new RegExp(String.raw`(?:total\s+)?(?:monthly\s+(?:rent|income)|rent\s*\(monthly\)|gross\s+monthly\s+rent|monthly\s+gross\s+rent)[^$\n]*?(${MONEY})`, "i"));
  const annualRent = findLine(lines, new RegExp(String.raw`(?:gross\s+(?:scheduled|potential)\s+rent|annual\s+(?:gross\s+)?rent(?:al)?\s+income|annual\s+rent)[^$\n]*?(${MONEY})`, "i"));
  const avgRent = findLine(lines, new RegExp(String.raw`(?:average|avg\.?)\s+rent[^$\n]*?(${MONEY})`, "i"));
  if (totalMonthly && !/average|avg/i.test(totalMonthly.m[0])) {
    const v = parseAmount(totalMonthly.m[1]);
    if (v !== null) monthlyRent = { key: "monthlyRent", label: "Monthly rent (total)", value: v, method: "direct", sources: [ref(lines, totalMonthly)] };
  } else if (annualRent) {
    const v = parseAmount(annualRent.m[1]);
    if (v !== null)
      monthlyRent = { key: "monthlyRent", label: "Monthly rent (total)", value: Math.round((v / 12) * 100) / 100, method: "derived", note: "Annual gross rent ÷ 12", sources: [ref(lines, annualRent)] };
  } else if (avgRent && units.value !== null) {
    const v = parseAmount(avgRent.m[1]);
    if (v !== null)
      monthlyRent = {
        key: "monthlyRent",
        label: "Monthly rent (total)",
        value: v * units.value,
        method: "derived",
        note: `Average rent ${v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })} × ${units.value} units`,
        sources: [ref(lines, avgRent), ...units.sources],
      };
  } else if (avgRent) {
    warnings.push("An average rent was found but the number of units is missing, so total rent cannot be derived.");
  }

  // Other income (annual)
  let otherIncome: ExtractedField<number> = missing("otherIncome", "Other income (annual)");
  const otherHit = findLine(lines, new RegExp(String.raw`(?:other\s+income|ancillary\s+income|laundry(?:\s+and\s+parking)?\s+income|parking\s+income)[^$\n]*?(${MONEY})`, "i"));
  if (otherHit) {
    const v = parseAmount(otherHit.m[1]);
    if (v !== null) {
      const monthly = isMonthly(otherHit.m.input) && !isAnnual(otherHit.m.input);
      otherIncome = {
        key: "otherIncome",
        label: "Other income (annual)",
        value: monthly ? v * 12 : v,
        method: monthly ? "derived" : "direct",
        note: monthly ? "Monthly amount × 12" : undefined,
        sources: [ref(lines, otherHit)],
      };
    }
  }

  // Operating expenses (annual)
  let operatingExpenses: ExtractedField<number> = missing("operatingExpenses", "Operating expenses (annual)", "Not stated in the source. Enter a verified figure to calculate NOI.");
  const opexHit = findLine(lines, new RegExp(String.raw`(?:operating\s+expenses|opex|total\s+expenses|annual\s+expenses)[^$\n]*?(${MONEY})`, "i"));
  if (opexHit) {
    const v = parseAmount(opexHit.m[1]);
    if (v !== null) {
      const monthly = isMonthly(opexHit.m.input) && !isAnnual(opexHit.m.input);
      operatingExpenses = {
        key: "operatingExpenses",
        label: "Operating expenses (annual)",
        value: monthly ? v * 12 : v,
        method: monthly ? "derived" : "direct",
        note: monthly ? "Monthly amount × 12" : undefined,
        sources: [ref(lines, opexHit)],
      };
    }
  }

  // Advertised cap rate (for comparison only; never used in calculations)
  let advertisedCapRate: ExtractedField<number> = missing("advertisedCapRate", "Advertised cap rate");
  const capHit = findLine(lines, /cap(?:italization)?\s*rate[^%\d\n]*?(\d{1,2}(?:\.\d+)?)\s*%/i);
  if (capHit)
    advertisedCapRate = { key: "advertisedCapRate", label: "Advertised cap rate", value: Number(capHit.m[1]) / 100, method: "direct", note: "As advertised. Compared with the calculated figure, never used in it.", sources: [ref(lines, capHit)] };

  return { propertyName, location, askingPrice, units, monthlyRent, otherIncome, operatingExpenses, advertisedCapRate };
}

function extractInvoice(lines: string[]): InvoiceExtraction {
  let invoiceNumber: ExtractedField<string> = missing("invoiceNumber", "Invoice number");
  const num =
    findLine(lines, /^\s*invoice\s*(?:no\.?|number|#)\s*[:\-]\s*#?\s*([A-Z0-9-]{2,})/i) ||
    findLine(lines, /invoice\s*(?:no\.?|number|#)\s*[:\-]?\s*#?\s*([A-Z0-9-]{2,})/i);
  if (num) invoiceNumber = { key: "invoiceNumber", label: "Invoice number", value: num.m[1], method: "direct", sources: [ref(lines, num)] };

  let vendor: ExtractedField<string> = missing("vendor", "Vendor");
  const ven = findLine(lines, /^\s*(?:from|vendor|supplier)\s*:\s*(.+)$/i);
  if (ven) vendor = { key: "vendor", label: "Vendor", value: ven.m[1].replace(/<.*?>/g, "").trim(), method: "direct", sources: [ref(lines, ven)] };

  let amountDue: ExtractedField<number> = missing("amountDue", "Amount due");
  const amt = findLine(lines, new RegExp(String.raw`(?:amount\s+due|balance\s+due|total\s+due|total)\s*[:\-]?\s*(${MONEY})`, "i"));
  if (amt) {
    const v = parseAmount(amt.m[1]);
    if (v !== null) amountDue = { key: "amountDue", label: "Amount due", value: v, method: "direct", sources: [ref(lines, amt)] };
  }

  let dueDate: ExtractedField<string> = missing("dueDate", "Due date");
  const due = findLine(lines, /due\s+(?:date|on|by)\s*[:\-]?\s*([A-Za-z]+\s+\d{1,2},?\s+\d{4}|\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{2,4})/i);
  if (due) dueDate = { key: "dueDate", label: "Due date", value: due.m[1], method: "direct", sources: [ref(lines, due)] };

  return { invoiceNumber, vendor, amountDue, dueDate };
}

export const MAX_INPUT_CHARS = 20_000;

export function extract(text: string): ExtractionResult {
  const clean = text.replace(/\r\n?/g, "\n").slice(0, MAX_INPUT_CHARS);
  const lines = clean.split("\n");
  const warnings: string[] = [];
  if (text.length > MAX_INPUT_CHARS) warnings.push(`Input truncated to ${MAX_INPUT_CHARS.toLocaleString("en-US")} characters.`);
  const classification = classify(clean);
  const listing = classification.type === "property_listing" ? extractListing(lines, warnings) : null;
  const invoice = classification.type === "invoice" ? extractInvoice(lines) : null;
  return { engine: "rule-based", classification, listing, invoice, lines, warnings };
}

export const ruleBasedExtractor: Extractor = {
  name: "VYRON rule-based extractor",
  async extract(text: string) {
    return extract(text);
  },
};
