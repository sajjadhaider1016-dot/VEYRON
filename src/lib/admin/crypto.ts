/**
 * Password hashing and session signing for the private admin area.
 * Pure Node crypto (no server-only import) so it can be unit-tested.
 */
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const N = 16384;
const R = 8;
const P = 1;
const KEYLEN = 64;

/** Returns "scrypt:N:r:p:salt:hash" (no "$", so .env files never expand it) (base64url). */
export function hashPassword(password: string, salt = randomBytes(16)) {
  const hash = scryptSync(password.normalize("NFKC"), salt, KEYLEN, { N, r: R, p: P });
  return ["scrypt", N, R, P, salt.toString("base64url"), hash.toString("base64url")].join(":");
}

export function verifyPassword(password: string, stored: string) {
  const parts = stored.trim().split(":");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [n, r, p] = parts.slice(1, 4).map(Number);
  if (![n, r, p].every((x) => Number.isInteger(x) && x > 0) || n > 1 << 20) return false;
  const salt = Buffer.from(parts[4], "base64url");
  const expected = Buffer.from(parts[5], "base64url");
  if (salt.length < 8 || expected.length < 32) return false;
  const actual = scryptSync(password.normalize("NFKC"), salt, expected.length, { N: n, r, p, maxmem: 256 * n * r + 1024 * 1024 });
  return timingSafeEqual(actual, expected);
}

const sign = (payload: string, secret: string) => createHmac("sha256", secret).update(payload).digest("base64url");

/** Token: "<expiresAtMs>.<nonce>.<hmac>". */
export function createSessionToken(secret: string, ttlMs: number, now = Date.now()) {
  const payload = `${now + ttlMs}.${randomBytes(18).toString("base64url")}`;
  return `${payload}.${sign(payload, secret)}`;
}

export function verifySessionToken(token: string | undefined, secret: string, now?: number) {
  if (!token) return false;
  const i = token.lastIndexOf(".");
  if (i < 0) return false;
  const payload = token.slice(0, i);
  const mac = Buffer.from(token.slice(i + 1));
  const expected = Buffer.from(sign(payload, secret));
  if (mac.length !== expected.length || !timingSafeEqual(mac, expected)) return false;
  const exp = Number(payload.split(".")[0]);
  return Number.isFinite(exp) && exp > (now ?? Date.now());
}
