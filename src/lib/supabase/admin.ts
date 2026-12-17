import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { publicEnv } from "@/lib/env";
import { serverEnv } from "@/lib/env.server";

/**
 * Service-role client. Bypasses Row Level Security, so it is used only for
 * narrowly scoped server tasks: inserting a validated lead and calling the
 * rate limiter. Never import this from a client component; "server-only"
 * makes that a build error.
 */
export function createServiceClient(): SupabaseClient | null {
  if (!publicEnv.supabaseUrl || !serverEnv.supabaseServiceRoleKey) return null;
  return createClient(publicEnv.supabaseUrl, serverEnv.supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
