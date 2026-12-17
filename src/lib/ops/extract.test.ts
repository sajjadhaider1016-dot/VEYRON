import { test } from "node:test";
import assert from "node:assert/strict";
import { classify, extract, parseAmount } from "./extract.ts";
import { emailToText, sampleEmails } from "./samples.ts";

const byId = (id: string) => emailToText(sampleEmails.find((e) => e.id === id)!);

test("parseAmount handles common money formats", () => {
  assert.equal(parseAmount("$2,450,000"), 2_450_000);
  assert.equal(parseAmount("$1.32M"), 1_320_000);
  assert.equal(parseAmount("$950k"), 950_000);
  assert.equal(parseAmount("$1,840.00"), 1840);
  assert.equal(parseAmount("n/a"), null);
});

test("classifies each sample email", () => {
  assert.equal(classify(byId("harbor-view")).type, "property_listing");
  assert.equal(classify(byId("maple-court")).type, "property_listing");
  assert.equal(classify(byId("invoice-4471")).type, "invoice");
  assert.equal(classify(byId("viewing")).type, "scheduling");
});

test("extracts Harbor View listing with sources", () => {
  const r = extract(byId("harbor-view"));
  const l = r.listing!;
  assert.equal(l.propertyName.value, "Harbor View Apartments");
  assert.equal(l.askingPrice.value, 2_450_000);
  assert.equal(l.units.value, 12);
  assert.equal(l.monthlyRent.value, 22_800);
  assert.equal(l.monthlyRent.method, "direct");
  assert.equal(l.otherIncome.value, 6_000);
  assert.equal(l.operatingExpenses.value, 102_960);
  assert.equal(l.advertisedCapRate.value, 0.069);
  for (const f of Object.values(l)) {
    if (f.value !== null) assert.ok(f.sources.length > 0, `${f.key} has a source`);
    for (const s of f.sources) assert.ok(r.lines[s.line].includes(s.match));
  }
});

test("Maple Court: rent derived from average × units, expenses left missing", () => {
  const l = extract(byId("maple-court")).listing!;
  assert.equal(l.askingPrice.value, 1_320_000);
  assert.equal(l.units.value, 8);
  assert.equal(l.monthlyRent.value, 13_200);
  assert.equal(l.monthlyRent.method, "derived");
  assert.equal(l.operatingExpenses.value, null);
  assert.equal(l.operatingExpenses.method, "missing");
});

test("extracts invoice fields", () => {
  const inv = extract(byId("invoice-4471")).invoice!;
  assert.equal(inv.invoiceNumber.value, "INV-4471");
  assert.equal(inv.amountDue.value, 1840);
  assert.equal(inv.dueDate.value, "January 15, 2027");
});

test("unrelated text is not forced into a listing", () => {
  const r = extract("Hello, thanks for the update. Talk soon.");
  assert.equal(r.classification.type, "general");
  assert.equal(r.listing, null);
});
