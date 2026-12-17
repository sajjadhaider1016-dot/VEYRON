import { NextResponse } from "next/server";
import { fieldErrors, inquirySchema, spamSchema } from "@/lib/contact/schema";
import { storeInquiry } from "@/lib/contact/store";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const MIN_FILL_MS = 3000;

export async function POST(req: Request) {
  const max = Number(process.env.CONTACT_RATE_LIMIT) || 5;
  const limit = rateLimit(`contact:${clientIp(req.headers)}`, max, 10 * 60_000);
  if (!limit.ok)
    return NextResponse.json(
      { ok: false, code: "rate_limited", error: "Too many submissions. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );

  if (!req.headers.get("content-type")?.includes("application/json"))
    return NextResponse.json({ ok: false, code: "bad_request", error: "Expected JSON." }, { status: 415 });

  const raw = await req.text();
  if (raw.length > 20_000) return NextResponse.json({ ok: false, code: "bad_request", error: "Request too large." }, { status: 413 });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request", error: "Invalid JSON." }, { status: 400 });
  }

  // Spam checks: honeypot must be empty and the form must not be submitted instantly.
  const spam = spamSchema.safeParse(body);
  if (!spam.success || Date.now() - spam.data.startedAt < MIN_FILL_MS) {
    return NextResponse.json(
      { ok: false, code: "spam", error: "Your message could not be verified. Please wait a few seconds and try again." },
      { status: 400 },
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success)
    return NextResponse.json(
      { ok: false, code: "validation", error: "Please correct the highlighted fields.", fields: fieldErrors(parsed.error) },
      { status: 422 },
    );

  const result = await storeInquiry(parsed.data);
  if (!result.configured)
    return NextResponse.json(
      {
        ok: false,
        code: "not_configured",
        error: "Online inquiries are not enabled on this deployment yet. Your message was not sent.",
      },
      { status: 503 },
    );
  if (!result.ok)
    return NextResponse.json(
      { ok: false, code: "server_error", error: "We could not save your inquiry. Please try again later. Your message was not sent." },
      { status: 500 },
    );

  return NextResponse.json({ ok: true, reference: result.id.slice(0, 8).toUpperCase() }, { headers: { "Cache-Control": "no-store" } });
}
