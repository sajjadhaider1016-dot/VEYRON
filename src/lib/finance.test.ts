import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate, monthlyPayment, DEFAULT_ASSUMPTIONS, validateValue } from "./finance.ts";

const close = (a: number | null, b: number, eps = 0.01) => {
  assert.notEqual(a, null);
  assert.ok(Math.abs((a as number) - b) < eps, `${a} ≈ ${b}`);
};

test("monthly payment matches standard amortization formula", () => {
  // $100,000 at 6% for 30 years → $599.55 (standard reference value)
  close(monthlyPayment(100_000, 6, 30), 599.55);
  // zero interest
  close(monthlyPayment(120_000, 0, 10), 1000);
  assert.equal(monthlyPayment(0, 5, 30), 0);
});

test("Harbor View sample produces the expected metrics", () => {
  const r = calculate(
    { askingPrice: 2_450_000, units: 12, monthlyRent: 22_800, otherIncome: 6_000, operatingExpenses: 102_960 },
    DEFAULT_ASSUMPTIONS,
  );
  const m = r.metrics;
  close(m.grossPotentialRent.value, 273_600);
  close(m.vacancyLoss.value, 13_680);
  close(m.effectiveGrossIncome.value, 265_920);
  close(m.netOperatingIncome.value, 162_960);
  close(m.capRate.value, 162_960 / 2_450_000, 1e-9);
  close(m.pricePerUnit.value, 204_166.67);
  close(m.loanAmount.value, 1_837_500);
  const mds = monthlyPayment(1_837_500, 6.5, 30);
  close(m.monthlyDebtService.value, mds);
  close(m.annualCashFlow.value, 162_960 - mds * 12);
  close(m.cashInvested.value, 612_500 + 49_000);
  close(m.dscr.value, 162_960 / (mds * 12), 1e-9);
  assert.equal(r.issues.filter((i) => i.severity === "error").length, 0);
});

test("missing operating expenses blocks NOI-dependent metrics instead of guessing", () => {
  const r = calculate(
    { askingPrice: 1_320_000, units: 8, monthlyRent: 13_200, otherIncome: null, operatingExpenses: null },
    DEFAULT_ASSUMPTIONS,
  );
  assert.equal(r.metrics.netOperatingIncome.value, null);
  assert.deepEqual(r.metrics.netOperatingIncome.blockedBy, ["operatingExpenses"]);
  assert.equal(r.metrics.capRate.value, null);
  assert.equal(r.metrics.annualCashFlow.value, null);
  // metrics that do not depend on expenses still calculate
  close(r.metrics.grossPotentialRent.value, 158_400);
  close(r.metrics.grossRentMultiplier.value, 1_320_000 / 158_400);
  assert.ok(r.issues.some((i) => i.field === "operatingExpenses" && i.severity === "error"));
  assert.ok(r.assumptionNotes.some((n) => n.includes("Other income was not provided")));
});

test("invalid inputs are rejected", () => {
  assert.match(validateValue("askingPrice", 0) ?? "", /greater than/);
  assert.match(validateValue("units", 2.5) ?? "", /whole number/);
  assert.match(validateValue("vacancyRatePct", 140) ?? "", /at most/);
  assert.match(validateValue("monthlyRent", Number.NaN) ?? "", /must be a number/);
  assert.equal(validateValue("interestRatePct", 0), null);
  const r = calculate(
    { askingPrice: -5, units: 10, monthlyRent: 10_000, otherIncome: 0, operatingExpenses: 40_000 },
    DEFAULT_ASSUMPTIONS,
  );
  assert.equal(r.metrics.capRate.value, null);
  assert.ok(r.issues.some((i) => i.field === "askingPrice"));
});

test("zero-interest financing and 100% down are handled", () => {
  const r = calculate(
    { askingPrice: 1_000_000, units: 4, monthlyRent: 8_000, otherIncome: 0, operatingExpenses: 30_000 },
    { ...DEFAULT_ASSUMPTIONS, downPaymentPct: 100, interestRatePct: 0 },
  );
  assert.equal(r.metrics.annualDebtService.value, 0);
  assert.equal(r.metrics.dscr.value, null); // undefined when there is no debt
  close(r.metrics.annualCashFlow.value, r.metrics.netOperatingIncome.value as number);
});
