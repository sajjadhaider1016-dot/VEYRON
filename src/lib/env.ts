/**
 * Public configuration. Only NEXT_PUBLIC_* values may be read here, because
 * this module is imported by client components. Secrets live in env.server.ts.
 */
const trim = (v: string | undefined) => (v ?? "").trim();

export const publicEnv = {
  siteUrl: (trim(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000").replace(/\/+$/, ""),
  supabaseUrl: trim(process.env.NEXT_PUBLIC_SUPABASE_URL),
  supabaseAnonKey: trim(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
  bookingUrl: trim(process.env.NEXT_PUBLIC_BOOKING_URL),
  contactEmail: trim(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
};

/** True when the public Supabase URL and anon key are both present. */
export const isSupabaseConfigured = Boolean(publicEnv.supabaseUrl && publicEnv.supabaseAnonKey);

/** Booking link is shown only if it is a valid https URL. */
export const bookingUrl: string | null = (() => {
  if (!publicEnv.bookingUrl) return null;
  try {
    const u = new URL(publicEnv.bookingUrl);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
})();
