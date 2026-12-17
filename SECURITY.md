# Security

## Model

- **Database is the boundary.** Row Level Security is enabled on every table. The browser only ever holds the anon key, which can read published content and nothing else. Leads, notes, activity, profiles and rate limits are unreadable to visitors (verified by `tests/rls`).
- **Service-role key is server-only.** It lives in `src/lib/env.server.ts` and `src/lib/supabase/admin.ts`, both marked `server-only`, and is used only by the contact endpoint (insert + rate limiting) and the seed script.
- **Admin access is checked on the server, every time.** `src/proxy.ts` redirects visitors without a session (convenience). Every admin page calls `requireStaff()` / `requireAdmin()`; every server action calls `authorize()`; all admin queries run as the signed-in user, so RLS applies again. Roles come from `profiles.role`, never from the client, cookies or user metadata, and users cannot change their own role (database trigger).
- **No default or hard-coded accounts.** No public registration page. First admin is created manually (SETUP.md).
- **Passwords** are handled by Supabase Auth (bcrypt). Sign-in has per-IP and per-email rate limits and a single generic error message. Password reset uses a single generic response to avoid account enumeration.

## Contact endpoint (`/api/contact`)

Same-origin check, JSON content type and 20 KB size limit, Zod validation shared with the browser form, control-character stripping, honeypot field, minimum fill time (3 s), per-IP (5 / 10 min) and per-email (3 / hour) rate limits stored in Postgres, idempotent `submission_id` (duplicate submits return the same reference), generic error messages (internal errors only go to server logs), HTML-escaped email templates and header sanitising.

## Content safety

Markdown is rendered with `react-markdown` without raw HTML (`skipHtml`), links/images limited to http(s), mailto and relative URLs. Admin forms validate URLs (`https://` or site paths) and slugs. JSON-LD is escaped. CSV export neutralises spreadsheet formulas.

## HTTP headers (`next.config.ts`)

`Content-Security-Policy` (self + Supabase origin; `frame-ancestors 'none'`; `object-src 'none'`), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security` in production, `X-Robots-Tag: noindex` on `/admin`, no `X-Powered-By`.

Known trade-off: `script-src` allows `'unsafe-inline'` because Next.js inlines bootstrap scripts; a nonce-based CSP would require dynamic rendering of every page. `'unsafe-eval'` is only allowed in development.

## Checklist before launch

- [ ] `.env*` files never committed (`git ls-files | grep .env` shows only the examples)
- [ ] Supabase email sign-ups disabled; redirect URLs restricted to your domain
- [ ] `RATE_LIMIT_SALT` set to a long random value
- [ ] Only intended people have `admin` (`select email, role from profiles`)
- [ ] Custom SMTP configured for auth emails
- [ ] `npm audit` reviewed

## Reporting

Report security issues privately to the site owner's contact email rather than in public issues.
