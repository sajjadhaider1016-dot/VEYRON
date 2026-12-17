# Deployment (Supabase + Vercel)

Nothing in this repository has been deployed yet. These are the steps; no paid service or domain is needed for a first deployment on free tiers. Do not buy a domain or upgrade plans without deciding to.

## 1. Supabase (production project)

1. Create a project at supabase.com (choose a region close to your visitors).
2. Apply the migration: SQL Editor > run `supabase/migrations/20261217000100_initial_schema.sql` (or `supabase link` + `supabase db push`).
3. Authentication > Providers > Email: turn **off** "Allow new users to sign up".
4. Authentication > URL Configuration: Site URL = your production URL; Redirect URLs: `https://<your-domain>/admin/auth/callback`.
5. Recommended: Authentication > SMTP: configure a custom SMTP sender (Resend works) so password-reset emails are reliable.
6. Copy the project URL, anon key and service-role key (Project settings > API).

## 2. Seed content and first admin

From your machine, with the production values in a temporary env file that you delete afterwards:

```bash
NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npx tsx scripts/seed.ts
```

Then create the first administrator as in [SETUP.md](SETUP.md#5-create-the-first-administrator).

## 3. Vercel

1. Import the GitHub repository into Vercel (framework: Next.js, defaults are fine).
2. Add the environment variables from [ENVIRONMENT.md](ENVIRONMENT.md) for *Production* (and *Preview* if you want previews to work; consider a separate Supabase project for previews).
3. Deploy. Then set `NEXT_PUBLIC_SITE_URL` to the final URL and redeploy so canonical URLs and the sitemap are correct.

## 4. Email (optional)

Create a Resend account, verify your sending domain (DNS records), create an API key, set `RESEND_API_KEY`, `FROM_EMAIL`, `CONTACT_NOTIFICATION_EMAIL`, redeploy.

## 5. Verify after deploying

- `/`, `/contact`, `/sitemap.xml`, `/robots.txt` load over HTTPS.
- Submit the contact form once and see the lead in `/admin/leads`; delete it afterwards.
- Response headers include `Content-Security-Policy` and `Strict-Transport-Security`.
- Run the end-to-end suite against the deployment, public tests only: `E2E_BASE_URL=https://<domain> npx playwright test tests/e2e/public.spec.ts`.
- Submit the sitemap in Google Search Console.

Only after these checks should the site be described as live.
