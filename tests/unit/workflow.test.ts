import { describe, expect, it } from "vitest";
import { runWorkflow, samples } from "@/lib/demo/workflow";

describe("workflow demo engine", () => {
  it("classifies each sample and produces a system update", () => {
    const results = samples.map((s) => runWorkflow(s));
    expect(results.map((r) => r.category)).toEqual(["New client enquiry", "Support request", "Supplier invoice"]);
    for (const r of results) expect(Object.keys(r.update.record).length).toBeGreaterThan(0);
  });

  it("extracts invoice details from the sample invoice", () => {
    const r = runWorkflow(samples[2]);
    const values = r.extracted.map((e) => e.value).join(" ");
    expect(values).toContain("INV-20931");
    expect(values).toContain("2,340.00");
  });

  it("marks an urgent support request as high priority", () => {
    expect(JSON.stringify(runWorkflow(samples[1]).decision)).toMatch(/High/);
  });

  it("is deterministic", () => {
    expect(runWorkflow(samples[0])).toEqual(runWorkflow(samples[0]));
  });

  it("falls back to a general message for unrelated text", () => {
    expect(runWorkflow({ from: "x@example.com", subject: "Hi", body: "Thanks for lunch." }).category).toBe("General message");
  });
});
