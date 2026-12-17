import "server-only";
import { createHash } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { serverEnv } from "@/lib/env.server";

/** One-way hash so raw IP addresses are never stored. */
export function hashIdentifier(value: string): string {
  return createHash("sha256").update(`${serverEnv.rateLimitSalt}:${value}`).digest("hex").slice(0, 40);
}

/** Best-effort client IP from proxy headers set by the hosting platform. */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Fixed-window rate limit stored in Postgres (public.rate_limit_hit), so it
 * holds across serverless instances. Returns true when the request is allowed.
 * If the limiter itself fails, the request is allowed and the failure logged:
 * an outage of the limiter should not block genuine enquiries.
 */
export async function checkRateLimit(
  client: SupabaseClient,
  key: string,
  max: number,
  windowSeconds: number,
): Promise<boolean> {
  const { data, error } = await client.rpc("rate_limit_hit", {
    p_key: key,
    p_max: max,
    p_window_seconds: windowSeconds,
  });
  if (error) {
    console.error("[rate-limit] limiter unavailable:", error.code ?? "unknown");
    return true;
  }
  return data === true;
}
