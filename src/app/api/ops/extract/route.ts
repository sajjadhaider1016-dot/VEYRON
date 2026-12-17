import { NextResponse } from "next/server";
import { z } from "zod";
import { MAX_INPUT_CHARS, ruleBasedExtractor } from "@/lib/ops/extract";
import { clientIp, rateLimit } from "@/lib/rate-limit";

/**
 * POST /api/ops/extract
 * Backend foundation for VYRON Ops. Today it runs the deterministic rule-based
 * extractor. To add an AI provider, implement `Extractor` (src/lib/ops/extract.ts)
 * and select it here based on server-side configuration. Text is processed in
 * memory and not stored.
 */
const Body = z.object({ text: z.string().trim().min(20, "Text is too short.").max(MAX_INPUT_CHARS, "Text is too long.") });

export async function POST(req: Request) {
  const limit = rateLimit(`ops:${clientIp(req.headers)}`, 30, 60_000);
  if (!limit.ok)
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );

  if (!req.headers.get("content-type")?.includes("application/json"))
    return NextResponse.json({ error: "Expected JSON." }, { status: 415 });

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }
  const parsed = Body.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input." }, { status: 400 });

  const result = await ruleBasedExtractor.extract(parsed.data.text);
  return NextResponse.json(
    { engine: ruleBasedExtractor.name, aiModel: null, result },
    { headers: { "Cache-Control": "no-store" } },
  );
}
