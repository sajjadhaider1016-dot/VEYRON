import { z } from "zod";
import { cleanLine, cleanMultiline, normalizeWebsite } from "./text";

export const serviceOptions = [
  { value: "ai-automation", label: "AI Automation" },
  { value: "custom-software", label: "Custom Software" },
  { value: "ai-integration", label: "AI Integration" },
  { value: "other", label: "Other" },
] as const;

export const budgetOptions = [
  { value: "under-10k", label: "Under $10,000" },
  { value: "10k-25k", label: "$10,000 – $25,000" },
  { value: "25k-50k", label: "$25,000 – $50,000" },
  { value: "50k-plus", label: "$50,000+" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const timelineOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-3-months", label: "Within 1–3 months" },
  { value: "3-6-months", label: "Within 3–6 months" },
  { value: "exploring", label: "Just exploring" },
] as const;

type Values<T extends readonly { value: string }[]> = T[number]["value"];
const values = <T extends readonly { value: string }[]>(opts: T) =>
  opts.map((o) => o.value) as [Values<T>, ...Values<T>[]];

export const LIMITS = {
  fullName: 120,
  email: 254,
  company: 160,
  website: 300,
  country: 80,
  descriptionMin: 20,
  description: 5000,
} as const;

/** Minimum time (ms) between rendering the form and submitting it. Bots submit instantly. */
export const MIN_FILL_MS = 3000;

const line = (min: number, max: number, label: string) =>
  z.preprocess(
    cleanLine,
    z
      .string()
      .min(min, min <= 1 ? `Please enter your ${label}.` : `Please enter at least ${min} characters.`)
      .max(max, `Please keep this under ${max} characters.`),
  );

/**
 * Fields the visitor fills in. Shared by the browser form (React Hook Form)
 * and the server route, so both enforce exactly the same rules.
 */
export const contactFieldsSchema = z.object({
  fullName: line(2, LIMITS.fullName, "full name"),
  email: z.preprocess(
    (v) => cleanLine(v).toLowerCase(),
    z.string().min(1, "Please enter your work email.").max(LIMITS.email, "That email address is too long.").pipe(z.email("Please enter a valid email address.")),
  ),
  company: line(1, LIMITS.company, "company name"),
  website: z.preprocess(
    cleanLine,
    z
      .string()
      .max(LIMITS.website, "That address is too long.")
      .refine((v) => v === "" || normalizeWebsite(v) !== null, "Please enter a valid website, for example example.com."),
  ),
  country: line(2, LIMITS.country, "country"),
  service: z.enum(values(serviceOptions), { error: "Please choose a service." }),
  budget: z.union([z.literal(""), z.enum(values(budgetOptions))]),
  timeline: z.union([z.literal(""), z.enum(values(timelineOptions))]),
  description: z.preprocess(
    cleanMultiline,
    z
      .string()
      .min(LIMITS.descriptionMin, `Please describe the problem in at least ${LIMITS.descriptionMin} characters.`)
      .max(LIMITS.description, `Please keep this under ${LIMITS.description} characters.`),
  ),
  consent: z.literal(true, { error: "Please confirm you agree to be contacted about this enquiry." }),
});

export type ContactFields = z.input<typeof contactFieldsSchema>;

/** Full request body: fields plus anti-spam and idempotency metadata. */
export const contactRequestSchema = contactFieldsSchema.extend({
  submissionId: z.uuid(),
  /** Honeypot: hidden from people, often filled by bots. Must be empty. */
  fax: z.string().max(200).optional().default(""),
  startedAt: z.number().int().positive(),
});

export type ContactRequest = z.output<typeof contactRequestSchema>;

/** Values ready to store: optional fields become null, website is normalised. */
export function toLeadRow(data: ContactRequest) {
  return {
    submission_id: data.submissionId,
    full_name: data.fullName,
    email: data.email,
    company: data.company,
    website: data.website ? normalizeWebsite(data.website) : null,
    country: data.country,
    service: data.service,
    budget_range: data.budget || null,
    timeline: data.timeline || null,
    description: data.description,
    consent: data.consent,
  };
}

export function labelFor(options: readonly { value: string; label: string }[], value: string | null | undefined): string {
  return options.find((o) => o.value === value)?.label ?? (value || "Not specified");
}
