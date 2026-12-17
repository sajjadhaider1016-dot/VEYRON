import { z } from "zod";

export const SERVICES = [
  "AI Automation",
  "AI Agents",
  "Document Intelligence",
  "VYRON Ops (early access)",
  "Not sure yet",
] as const;

export const BUDGETS = ["Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "Over $50,000", "Not sure yet"] as const;

/** Shared by the browser form and the API route, so both validate identically. */
export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120, "Name is too long."),
  email: z
    .string()
    .trim()
    .max(254, "Email is too long.")
    .email("Please enter a valid email address."),
  company: z.string().trim().min(2, "Please enter your company or organisation.").max(160, "Company name is too long."),
  service: z.enum(SERVICES, { message: "Please choose a service." }),
  budget: z.union([z.enum(BUDGETS), z.literal("")]).optional(),
  message: z
    .string()
    .trim()
    .min(20, "Please describe your project in at least 20 characters.")
    .max(5000, "Message is too long (5,000 characters maximum)."),
  consent: z.literal(true, { message: "Please confirm you have read the privacy notice." }),
});

export type Inquiry = z.infer<typeof inquirySchema>;

/** Anti-spam fields, validated server-side only. */
export const spamSchema = z.object({
  /** Honeypot: hidden from people, must stay empty. */
  website: z.string().max(0).optional().or(z.literal("")),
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
