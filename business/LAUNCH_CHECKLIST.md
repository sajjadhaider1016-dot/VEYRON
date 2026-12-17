# VYRON Launch Checklist

Work top to bottom. Nothing here has been purchased or deployed on your behalf.

## 1. Domain

- [ ] Choose and buy the domain (e.g. a `.ai`, `.com` or `.io` — check availability and trademark conflicts first).
- [ ] Enable registrar lock, MFA and auto-renew.
- [ ] Plan DNS: apex + `www` → Vercel; email records (MX, SPF, DKIM, DMARC) for your mailbox provider and Resend.

## 2. Business email

- [ ] Create a mailbox (e.g. `hello@yourdomain`) with Google Workspace, Microsoft 365, Zoho, etc.
- [ ] Set `NEXT_PUBLIC_CONTACT_EMAIL` to that address.
- [ ] Set up SPF, DKIM and DMARC so replies are delivered.

## 3. Hosting (Vercel)

- [ ] Import the GitHub repository into Vercel (framework preset: Next.js; build command `npm run build`; no output setting needed).
- [ ] Node.js version 20 or newer.
- [ ] Add the production domain and `www` redirect in Vercel → Domains.
- [ ] Confirm preview deployments are not indexed (robots.ts disallows all when `VERCEL_ENV` ≠ `production`).

## 4. Environment variables (Vercel → Settings → Environment Variables)

| Variable | Required | Value |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://yourdomain` (no trailing slash) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Recommended | Your verified business email |
| `DATABASE_URL` | Yes (or Resend) | Postgres connection string with `sslmode=require` |
| `RESEND_API_KEY` | Recommended | From resend.com after verifying your domain |
| `CONTACT_TO_EMAIL` | With Resend | Inbox that receives inquiries |
| `CONTACT_FROM_EMAIL` | With Resend | e.g. `VYRON Website <website@yourdomain>` (verified domain) |
| `CONTACT_RATE_LIMIT` | Optional | Default 5 per IP per 10 min |
| `ADMIN_PASSWORD_HASH` | For `/admin` | Output of `npm run admin:hash` (scrypt; the password itself is never stored) |
| `ADMIN_SESSION_SECRET` | For `/admin` | Output of `npm run admin:hash` (32+ random bytes). Changing it signs everyone out |

Redeploy after changing `NEXT_PUBLIC_*` variables (they are inlined at build time).

## 5. Contact configuration

- [ ] Create a Postgres database (Neon, Supabase, Vercel Postgres/Neon, RDS…).
- [ ] Optionally run `db/schema.sql` (the API also creates the table on first insert).
- [ ] Submit a test inquiry on the live site; confirm the row exists and the email arrives.
- [ ] Run `npm run admin:hash`, set both `ADMIN_*` variables, sign in at `/admin`, confirm the test lead appears in `/admin/leads`, change its status, sign out.
- [ ] Test the failure path: temporarily remove `DATABASE_URL` and Resend in a preview → form shows "not enabled" and **no** success message.

## 6. Content

- [ ] Fill `src/content/founder.ts` with verified information (and add `/public/founder.jpg` if desired).
- [ ] Add real social profiles to `socialLinks` in `src/content/site.ts`.
- [ ] Review Privacy Policy and Terms with a qualified professional; update the "Last updated" dates.
- [ ] Confirm in writing that InsightDocs and PDFora may be presented under VYRON (see `strategy/EXISTING_PROJECTS_AUDIT.md`); otherwise remove them from `src/content/products.ts` and `src/content/portfolio.ts`.
- [ ] Decide prices (or keep "Quoted after discovery"): `src/content/pricing.ts`.
- [ ] Proofread all pages.

## 7. Testing (run before every release)

- [ ] `npm ci`
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test` (finance + extraction unit tests)
- [ ] `npm run build`
- [ ] Click through every route on desktop and mobile (see README → "Routes").
- [ ] VYRON Ops demo: process all four sample emails; enter a verified expense value for Maple Court; approve; download report.
- [ ] Keyboard-only pass: skip link, nav, mobile menu (Esc closes), tabs (arrow keys), FAQ, form errors.
- [ ] Reduced-motion check (OS setting) — hero renders a still frame.
- [ ] Lighthouse on `/` and `/products/vyron-ops` (performance, accessibility, SEO).

## 8. Deployment

- [ ] Merge to `main` → Vercel production deploy.
- [ ] Verify `https://yourdomain/sitemap.xml`, `/robots.txt`, `/opengraph-image`.
- [ ] Check response headers (CSP, HSTS) with `curl -I https://yourdomain`.

## 9. After launch

- [ ] Submit sitemap in Google Search Console and Bing Webmaster Tools.
- [ ] Share the OG preview on LinkedIn to check the card.
- [ ] Set a monthly reminder: `npm audit`, dependency updates, inquiry retention cleanup.
- [ ] Optional: privacy-friendly analytics (e.g. Vercel Web Analytics or Plausible) — update the privacy policy and CSP `connect-src` first.
