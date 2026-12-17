import "server-only";
import { cookies } from "next/headers";
import { io } from "next/cache";
import { createSessionToken, verifySessionToken } from "./crypto";

export const SESSION_COOKIE = "vyron_admin";
export const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

/** The admin area is disabled unless both secrets are configured. */
export function adminConfig() {
  const hash = process.env.ADMIN_PASSWORD_HASH?.trim() || "";
  const secret = process.env.ADMIN_SESSION_SECRET?.trim() || "";
  return { enabled: hash.startsWith("scrypt:") && secret.length >= 32, hash, secret };
}

export async function isAdmin() {
  const cfg = adminConfig();
  if (!cfg.enabled) return false;
  const store = await cookies();
  // Session expiry depends on the current time, so this must run per request.
  await io();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value, cfg.secret);
}

export async function startSession() {
  const cfg = adminConfig();
  const store = await cookies();
  store.set(SESSION_COOKIE, createSessionToken(cfg.secret, SESSION_TTL_MS), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export async function endSession() {
  const store = await cookies();
  store.delete({ name: SESSION_COOKIE, path: "/admin" });
}
