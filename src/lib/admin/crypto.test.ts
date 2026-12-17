import { test } from "node:test";
import assert from "node:assert/strict";
import { createSessionToken, hashPassword, verifyPassword, verifySessionToken } from "./crypto.ts";

test("password hash verifies only the right password", () => {
  const h = hashPassword("correct horse battery staple");
  assert.match(h, /^scrypt:16384:8:1:/);
  assert.equal(verifyPassword("correct horse battery staple", h), true);
  assert.equal(verifyPassword("wrong", h), false);
  assert.equal(verifyPassword("x", "not-a-hash"), false);
});

test("session tokens are signed and expire", () => {
  const secret = "s".repeat(40);
  const t = createSessionToken(secret, 1000, 0);
  assert.equal(verifySessionToken(t, secret, 500), true);
  assert.equal(verifySessionToken(t, secret, 1500), false);
  assert.equal(verifySessionToken(t, "other-secret-".repeat(4), 500), false);
  assert.equal(verifySessionToken(t.replace(/^\d+/, "999999"), secret, 500), false);
  assert.equal(verifySessionToken(undefined, secret), false);
});
