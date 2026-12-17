"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";
import { checkRateLimit, clientIp, hashIdentifier } from "@/lib/security/rate-limit";
import { isSameOrigin } from "@/lib/security/origin";
import { publicEnv } from "@/lib/env";

export type AuthFormState = { error?: string; message?: string; email?: string } | null;

const emailSchema = z.email().max(254);

/** Only allow redirects to admin pages on this site. */
function safeNext(value: FormDataEntryValue | null): string {
  const v = typeof value === "string" ? value : "";
  return /^\/admin(\/[A-Za-z0-9\-/_?=&.%]*)?$/.test(v) && !v.startsWith("//") ? v : "/admin";
}

async function limited(scope: string, identifier: string, max: number, windowSeconds: number) {
  const service = createServiceClient();
  if (!service) return false;
  return !(await checkRateLimit(service, `${scope}:${hashIdentifier(identifier)}`, max, windowSeconds));
}

export async function signIn(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const h = await headers();
  if (!isSameOrigin(h)) return { error: "This request could not be verified. Please reload the page." };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!emailSchema.safeParse(email).success || password.length < 1 || password.length > 200) {
    return { error: "Enter your email address and password.", email };
  }

  if ((await limited("login-ip", clientIp(h), 10, 15 * 60)) || (await limited("login-email", email, 5, 15 * 60))) {
    return { error: "Too many sign-in attempts. Please wait 15 minutes and try again.", email };
  }

  const supabase = await createServerSupabase();
  if (!supabase) return { error: "Sign-in is not configured yet. See SETUP.md.", email };

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  // One message for every failure, so the form does not reveal which accounts exist.
  if (error) return { error: "That email and password combination was not recognised.", email };

  redirect(safeNext(formData.get("next")));
}

export async function requestPasswordReset(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const h = await headers();
  if (!isSameOrigin(h)) return { error: "This request could not be verified. Please reload the page." };
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!emailSchema.safeParse(email).success) return { error: "Enter a valid email address.", email };

  const generic = {
    message: "If that address belongs to an administrator, a reset link is on its way. The link expires after a short time.",
  };
  if ((await limited("reset-ip", clientIp(h), 5, 60 * 60)) || (await limited("reset-email", email, 3, 60 * 60))) return generic;

  const supabase = await createServerSupabase();
  if (!supabase) return { error: "Password reset is not configured yet. See SETUP.md." };
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${publicEnv.siteUrl}/admin/auth/callback?next=/admin/account`,
  });
  if (error) console.error("[auth] reset request failed:", error.status ?? "unknown");
  return generic;
}

export async function signOut() {
  const supabase = await createServerSupabase();
  await supabase?.auth.signOut();
  redirect("/admin/login");
}
