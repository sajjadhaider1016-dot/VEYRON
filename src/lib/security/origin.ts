import "server-only";
import { publicEnv } from "@/lib/env";

/**
 * CSRF defence for JSON endpoints: browsers always send Origin on
 * cross-site POSTs, so requiring it to match this site blocks forged
 * requests from other origins. Server actions get the same check from Next.js.
 */
export function isSameOrigin(headers: Headers): boolean {
  const origin = headers.get("origin");
  if (!origin) return false;
  const allowed = new Set<string>([new URL(publicEnv.siteUrl).origin]);
  const host = headers.get("x-forwarded-host") ?? headers.get("host");
  if (host) {
    const proto = headers.get("x-forwarded-proto") ?? (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
    allowed.add(`${proto}://${host}`);
  }
  return allowed.has(origin);
}
