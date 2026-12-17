import { describe, expect, it } from "vitest";
import { contactFieldsSchema, contactRequestSchema, toLeadRow } from "@/lib/validation/contact";

const valid = {
  fullName: "  Amira  Khan ",
  email: " Amira@Example.COM ",
  company: "Northgate Advisory",
  website: "northgate.example",
  country: "United Kingdom",
  service: "ai-automation",
  budget: "",
  timeline: "asap",
  description: "We want to automate how client requests are triaged from our shared inbox.",
  consent: true,
};

describe("contact form validation", () => {
  it("accepts a valid enquiry and normalises it", () => {
    const r = contactFieldsSchema.parse(valid);
    expect(r.fullName).toBe("Amira Khan");
    expect(r.email).toBe("amira@example.com");
  });

  it("requires consent", () => {
    const r = contactFieldsSchema.safeParse({ ...valid, consent: false });
    expect(r.success).toBe(false);
  });

  it("rejects an unknown service and an invalid email", () => {
    expect(contactFieldsSchema.safeParse({ ...valid, service: "crypto" }).success).toBe(false);
    expect(contactFieldsSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("enforces a minimum description length", () => {
    const r = contactFieldsSchema.safeParse({ ...valid, description: "too short" });
    expect(r.success).toBe(false);
  });

  it("strips control characters from single-line fields", () => {
    const r = contactFieldsSchema.parse({ ...valid, company: "Acme\u0000 Ltd\r\nBcc: x" });
    expect(r.company).not.toMatch(/[\r\n\u0000]/);
  });

  it("rejects javascript: websites", () => {
    expect(contactFieldsSchema.safeParse({ ...valid, website: "javascript:alert(1)" }).success).toBe(false);
  });

  it("requires a uuid submission id and maps optional fields to null", () => {
    expect(contactRequestSchema.safeParse({ ...valid, submissionId: "abc", startedAt: 1 }).success).toBe(false);
    const parsed = contactRequestSchema.parse({ ...valid, submissionId: "6f1c7a2e-4b1d-4c55-9a59-1f2b3c4d5e6f", startedAt: 1 });
    const row = toLeadRow(parsed);
    expect(row.budget_range).toBeNull();
    expect(row.website).toBe("https://northgate.example");
    expect(row.timeline).toBe("asap");
  });
});
