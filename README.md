# VYRON website

Company website and lead-management admin for **VYRON**, an AI technology and software company.

> Building intelligent technology for businesses ready to move forward.

- **Public site:** home (3D hero, interactive workflow demo), services, industries, work, products, insights, about, contact, legal pages.
- **Admin (`/admin`):** Supabase Auth sign-in, lead CRM (statuses, priority, follow-ups, notes, activity, CSV export), and editors for projects, products, articles and site settings.

## Stack

Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript (strict) · Tailwind CSS 4 · Motion · React Three Fiber / three.js / Drei · Supabase (Postgres, Auth, Row Level Security) · Resend · React Hook Form + Zod · Vitest · Playwright.

## Quick start

```bash
npm install
cp .env.example .env.local        # fill in values, see ENVIRONMENT.md
npm run dev                       # http://localhost:3000
```

Without Supabase variables the public site still runs on the verified seed content in `src/content`, the contact form explains that it is not configured, and the admin shows a setup notice.

Full setup, including the database and the first administrator: **[SETUP.md](SETUP.md)**.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Unit tests (Vitest) |
| `npm run test:setup` | Creates local test accounts (local Supabase only) |
| `npm run test:rls` | Row Level Security tests against local Supabase |
| `npm run test:e2e` | Playwright end-to-end tests |
| `npm run db:seed` | Loads `src/content` into the database (`-- --force` to overwrite) |

## Documentation

| File | Contents |
| --- | --- |
| [SETUP.md](SETUP.md) | Local setup, database, first admin |
| [ENVIRONMENT.md](ENVIRONMENT.md) | Every environment variable |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Supabase + Vercel production deployment |
| [DATABASE.md](DATABASE.md) | Schema, policies, triggers |
| [SECURITY.md](SECURITY.md) | Security model and checklist |
| [ADMIN-GUIDE.md](ADMIN-GUIDE.md) | Using the admin |
| [TESTING.md](TESTING.md) | Test suites and how to run them |
| [PROJECT-STATUS.md](PROJECT-STATUS.md) | What is done, verified, or waiting on configuration |
| [docs/](docs) | Visual research, design system, asset sources, visual QA |

## Project layout

```
src/app/(site)/        public pages          src/app/admin/       admin (auth + panel)
src/app/api/contact/   contact endpoint      src/components/      UI by area
src/content/           verified seed content src/lib/             env, supabase, security, validation, content queries
supabase/migrations/   schema + RLS          tests/               unit, rls, e2e
```
