import { NextResponse, type NextRequest } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";

/**
 * Exchanges the one-time code from a Supabase email link (password recovery
 * or invitation) for a session, then continues to an admin page.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const nextParam = searchParams.get("next") ?? "/admin";
  const next = /^\/admin(\/[A-Za-z0-9\-/_]*)?$/.test(nextParam) ? nextParam : "/admin";

  if (code) {
    const supabase = await createServerSupabase();
    const { error } = (await supabase?.auth.exchangeCodeForSession(code)) ?? { error: true };
    if (!error) return NextResponse.redirect(new URL(next, origin));
  }
  return NextResponse.redirect(new URL("/admin/login?error=link", origin));
}
