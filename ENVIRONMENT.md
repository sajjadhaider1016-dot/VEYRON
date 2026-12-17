# Environment variables

Copy `.env.example` to `.env.local` for development. In production, set the same names in the hosting provider (Vercel > Project > Settings > Environment Variables). Never commit real values: `.env*` files are git-ignored except the examples.

| Variable | Scope | Required | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | public | yes (prod) | Canonical origin, no trailing slash. Used for canonical tags, sitemap, Open Graph, email links and the CSRF origin check. |
| `NEXT_PUBLIC_SUPABASE_URL` | public | for database, contact form, admin | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | with the URL | Anon key. Only grants what Row Level Security allows (published content). |
| `SUPABASE_SERVICE_ROLE_KEY` | **server secret** | for the contact form | Inserts leads and runs the rate limiter. Imported only from `server-only` modules; never sent to the browser. |
| `RATE_LIMIT_SALT` | server secret | yes (prod) | Salt for hashing IPs/emails in rate-limit keys and stored `ip_hash`. Use 32+ random characters. |
| `RESEND_API_KEY` | server secret | optional | Enables email. |
| `FROM_EMAIL` | server | with Resend | Verified sender, e.g. `VYRON <hello@example.com>`. |
| `CONTACT_NOTIFICATION_EMAIL` | server | with Resend | Receives new-lead notifications. The visitor acknowledgement is only sent when all three email variables are set. |
| `NEXT_PUBLIC_BOOKING_URL` | public | optional | https booking page. Empty: "Book a discovery call" opens the contact form instead. Non-https values are ignored. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | public | optional | Fallback public email. `Admin > Settings` overrides it. |

Test-only (`.env.test.local`, see `.env.test.example`): `E2E_ADMIN_EMAIL`, `E2E_ADMIN_PASSWORD`, `E2E_EDITOR_EMAIL`, `E2E_EDITOR_PASSWORD`. Optional `E2E_BASE_URL` (test a running deployment instead of starting `npm run dev`) and `PLAYWRIGHT_CHROME_PATH`.

## What happens when something is missing

| Missing | Behaviour |
| --- | --- |
| Supabase URL/anon key | Public pages use `src/content`; admin shows a setup notice. |
| Service-role key | Contact form returns a clear "not available, please email" message (HTTP 503); nothing is pretended. |
| Resend variables | Leads are stored; no email is sent; the success screen does not claim an email confirmation. |
| Booking URL | Booking buttons go to `/contact?intent=discovery-call`. |
