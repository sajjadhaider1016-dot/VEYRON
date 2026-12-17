import { test } from "node:test";
import assert from "node:assert/strict";
import { estimate, dayRate, engagementModels, saasTiers } from "../content/pricing.ts";

test("no prices are published by default", () => {
  assert.equal(dayRate, null);
  assert.ok(engagementModels.every((m) => m.price === null));
  assert.ok(saasTiers.every((t) => t.price === null));
});

test("estimate without a day rate returns effort only", () => {
  const e = estimate({ service: "automation", complexity: "standard", integrations: 0, volume: "low", support: false });
  assert.deepEqual(e.days, [8, 15]);
  assert.equal(e.cost, null);
  assert.deepEqual(e.weeks, [2, 4]);
});

test("integrations, complexity and volume increase effort", () => {
  const a = estimate({ service: "automation", complexity: "standard", integrations: 0, volume: "low", support: false });
  const b = estimate({ service: "automation", complexity: "complex", integrations: 2, volume: "high", support: true });
  assert.ok(b.days[0] > a.days[0] && b.days[1] > a.days[1]);
  assert.match(b.summary, /2 integrations/);
});

test("a configured day rate produces a cost range", () => {
  const e = estimate({ service: "consulting", complexity: "standard", integrations: 0, volume: "low", support: false }, 100);
  assert.deepEqual(e.cost, [200, 500]);
});

test("integration count is clamped", () => {
  const e = estimate({ service: "automation", complexity: "simple", integrations: 99, volume: "low", support: false });
  assert.match(e.summary, /10 integrations/);
});
