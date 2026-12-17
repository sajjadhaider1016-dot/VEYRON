import "server-only";

const trim = (v: string | undefined) => (v ?? "").trim();

/**
 * Server-only secrets. Importing this file from a client component fails the
 * build (see "server-only"), so these values never reach a browser bundle.
 */
export const serverEnv = {
  supabaseServiceRoleKey: trim(process.env.SUPABASE_SERVICE_ROLE_KEY),
  resendApiKey: trim(process.env.RESEND_API_KEY),
  contactNotificationEmail: trim(process.env.CONTACT_NOTIFICATION_EMAIL),
  fromEmail: trim(process.env.FROM_EMAIL),
  /** Optional salt for hashing visitor IPs in rate-limit keys. */
  rateLimitSalt: trim(process.env.RATE_LIMIT_SALT) || "vyron",
};

export const isEmailConfigured = Boolean(
  serverEnv.resendApiKey && serverEnv.fromEmail && serverEnv.contactNotificationEmail,
);
