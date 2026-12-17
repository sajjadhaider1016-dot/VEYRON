import { NextResponse, type NextRequest } from "next/server";
import { absoluteUrl } from "@/content/site";
import { leadAcknowledgementEmail, leadNotificationEmail } from "@/lib/email/templates";
import { sendEmail } from "@/lib/email/send";
import { isEmailConfigured, serverEnv } from "@/lib/env.server";
import { checkRateLimit, clientIp, hashIdentifier } from "@/lib/security/rate-limit";
import { isSameOrigin } from "@/lib/security/origin";
import { createServiceClient } from "@/lib/supabase/admin";
import { cleanLine } from "@/lib/validation/text";
import { contactRequestSchema, MIN_FILL_MS, toLeadRow } from "@/lib/validation/contact";

const MAX_BODY_BYTES = 20_000;

type ErrorBody = { ok: false; error: string; fieldErrors?: Record<string, string> };
const fail = (status: number, error: string, fieldErrors?: Record<string, string>) =>
  NextResponse.json<ErrorBody>({ ok: false, error, ...(fieldErrors ? { fieldErrors } : {}) }, { status });

const referenceFor = (id: string) => id.replace(/-/g, "").slice(0, 8).toUpperCase();

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request.headers)) return fail(403, "This request could not be verified. Please reload the page and try again.");
  if (!request.headers.get("content-type")?.includes("application/json")) return fail(415, "Unsupported request.");

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail(413, "Your message is too long. Please shorten it and try again.");

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail(400, "The form could not be read. Please try again.");
  }

  const parsed = contactRequestSchema.safeParse(json);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return fail(422, "Please check the highlighted fields.", fieldErrors);
  }
  const data = parsed.data;

  // Spam checks. Bots that fill the honeypot get a neutral success response and nothing is stored.
  if (data.fax.trim() !== "") return NextResponse.json({ ok: true, reference: "RECEIVED" });
  const elapsed = Date.now() - data.startedAt;
  if (elapsed < MIN_FILL_MS || elapsed > 1000 * 60 * 60 * 24) {
    return fail(400, "Please take a moment to review your details, then submit again.");
  }

  const supabase = createServiceClient();
  if (!supabase) {
    return fail(503, "Online enquiries are not enabled yet. Please email us instead, or try again later.");
  }

  const ipHash = hashIdentifier(clientIp(request.headers));
  const [ipOk, emailOk] = await Promise.all([
    checkRateLimit(supabase, `contact:ip:${ipHash}`, 5, 600),
    checkRateLimit(supabase, `contact:email:${hashIdentifier(data.email)}`, 3, 3600),
  ]);
  if (!ipOk || !emailOk) {
    return fail(429, "We've received several messages from you in a short time. Please wait a few minutes and try again.");
  }

  const row = {
    ...toLeadRow(data),
    ip_hash: ipHash,
    user_agent: cleanLine(request.headers.get("user-agent") ?? "").slice(0, 400) || null,
    source: "website",
  };

  const { data: inserted, error } = await supabase.from("leads").insert(row).select("id").single();

  if (error) {
    if (error.code === "23505") {
      // Same submissionId sent twice (double click, retry): return the original reference.
      const { data: existing } = await supabase.from("leads").select("id").eq("submission_id", data.submissionId).single();
      if (existing) return NextResponse.json({ ok: true, reference: referenceFor(existing.id), duplicate: true });
    }
    console.error("[contact] insert failed:", error.code ?? "unknown");
    return fail(500, "Something went wrong on our side and your enquiry was not saved. Please try again in a moment.");
  }

  const reference = referenceFor(inserted.id);
  let acknowledged = false;
  if (isEmailConfigured) {
    const payload = {
      fullName: row.full_name,
      email: row.email,
      company: row.company,
      website: row.website,
      country: row.country,
      service: row.service,
      budget: row.budget_range,
      timeline: row.timeline,
      description: row.description,
      reference,
    };
    const notification = leadNotificationEmail(payload, absoluteUrl(`/admin/leads/${inserted.id}`));
    const [, ackResult] = await Promise.allSettled([
      sendEmail({ to: serverEnv.contactNotificationEmail, replyTo: row.email, ...notification }),
      sendEmail({ to: row.email, ...leadAcknowledgementEmail(payload) }),
    ]);
    acknowledged = ackResult.status === "fulfilled" && ackResult.value;
  }

  return NextResponse.json({ ok: true, reference, acknowledged });
}
