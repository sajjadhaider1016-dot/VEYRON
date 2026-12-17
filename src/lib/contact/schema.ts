import { z } from "zod";

export const SERVICES = [
  "AI Automation",
  "AI Agents",
  "Document Intelligence",
  "Custom AI Development",
  "AI Consulting",
  "VYRON Ops (early access)",
  "InsightDocs (access request)",
  "PDFora (access request)",
  "Not sure yet",
] as const;

export const INDUSTRIES = [
  "Real estate",
  "Professional services",
  "Digital agency",
  "Startup",
  "Business operations",
  "Other",
] as const;

/** Visitor-stated budget ranges. These are not VYRON prices. */
export const BUDGETS = ["Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "Over $50,000", "Not sure yet"] as const;

export const CONTACT_METHODS = ["Email", "Video call", "Phone or WhatsApp"] as const;

/** Lead pipeline statuses used by the private admin area. */
export const LEAD_STATUSES = ["new", "contacted", "discovery", "proposal_sent", "negotiation", "won", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  discovery: "Discovery",
  proposal_sent: "Proposal sent",
  negotiation: "Negotiation",
  won: "Won",
  lost: "Lost",
};

const optionalText = (max: number, msg: string) => z.string().trim().max(max, msg).optional().or(z.literal(""));

/** Shared by the browser form and the API route, so both validate identically. */
export const inquirySchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name.").max(120, "Name is too long."),
    email: z.string().trim().max(254, "Email is too long.").email("Please enter a valid email address."),
    company: z.string().trim().min(2, "Please enter your company or organisation.").max(160, "Company name is too long."),
    website: z
      .string()
      .trim()
      .max(200, "Website address is too long.")
      .regex(/^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+([/?#][^\s]*)?$/i, "Please enter a website such as example.com.")
      .optional()
      .or(z.literal("")),
    industry: z.union([z.enum(INDUSTRIES), z.literal("")]).optional(),
    service: z.enum(SERVICES, { message: "Please choose a service." }),
    budget: z.union([z.enum(BUDGETS), z.literal("")]).optional(),
    message: z
      .string()
      .trim()
      .min(20, "Please describe your project in at least 20 characters.")
      .max(5000, "Message is too long (5,000 characters maximum)."),
    preferredContact: z.enum(CONTACT_METHODS, { message: "Please choose how we should contact you." }),
    phone: z
      .string()
      .trim()
      .max(40, "Phone number is too long.")
      .regex(/^[+()\d\s.-]*$/, "Please enter a valid phone number.")
      .optional()
      .or(z.literal("")),
    discoveryCall: z.boolean().optional(),
    availability: optionalText(300, "Please keep availability under 300 characters."),
    /** Summary from the pricing estimator, if the visitor came from there. */
    estimate: optionalText(500, "Estimate summary is too long."),
    consent: z.literal(true, { message: "Please confirm you have read the privacy notice." }),
  })
  .superRefine((v, ctx) => {
    if (v.preferredContact === "Phone or WhatsApp" && !v.phone)
      ctx.addIssue({ code: "custom", path: ["phone"], message: "Please add a phone number, or choose email." });
  });

export type Inquiry = z.infer<typeof inquirySchema>;

/** Anti-spam fields, validated server-side only. */
export const spamSchema = z.object({
  /** Honeypot: hidden from people, must stay empty. */
  fax: z.string().max(0).optional().or(z.literal("")),
  /** ms timestamp when the form was rendered. */
  startedAt: z.number().int().positive(),
});

export type FieldErrors = Partial<Record<keyof Inquiry, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const k = issue.path[0] as keyof Inquiry;
    if (k && !out[k]) out[k] = issue.message;
  }
  return out;
}

/** Normalises a website to an https URL for display. */
export function normaliseWebsite(w: string | undefined) {
  if (!w) return "";
  return /^https?:\/\//i.test(w) ? w : `https://${w}`;
}
