# Testing

| Suite | Command | Needs |
| --- | --- | --- |
| Lint | `npm run lint` | – |
| Types | `npm run typecheck` | – |
| Unit (Vitest) | `npm test` | – |
| Row Level Security | `npm run test:rls` | Local Supabase + test accounts |
| End-to-end (Playwright) | `npm run test:e2e` | Dev server (started automatically), local Supabase + test accounts for admin tests |
| Build | `npm run build` | – |

## Local Supabase for RLS and end-to-end tests

```bash
supabase start && supabase db reset      # local database with the migration
cp .env.example .env.local               # use the local URL/keys from `supabase status`
npm run db:seed
cp .env.test.example .env.test.local     # choose passwords (12+ chars)
npm run test:setup                       # creates admin + editor test users, clears rate limits
npm run test:rls
npm run test:e2e
```

`test:setup` refuses to run unless the Supabase URL is `localhost`/`127.0.0.1`. Re-run it before repeating the end-to-end suite: sign-in is rate limited (5 attempts per email per 15 minutes) and the suite signs in several times.

Playwright uses `/usr/bin/google-chrome` when present; otherwise run `npx playwright install chromium` or set `PLAYWRIGHT_CHROME_PATH`.

## What is covered

- **Unit (28):** contact validation and normalisation, control-character stripping, unsafe website rejection, email HTML escaping and header sanitising, CSV formula neutralising, lead filter parsing, PostgREST search escaping, Markdown URL filtering, admin content schemas (slugs, https-only links, image lines), seed-content honesty checks (no client work, nothing "Available"), mapper round trip, slugify, reading time, demo workflow engine.
- **RLS (10):** visitors cannot read/write leads, notes, activity, profiles or rate limits, cannot see drafts or change content, cannot call the rate limiter; editors manage content but cannot see leads or change settings; users cannot promote themselves; admins read/update leads with activity logged; notes stay private.
- **End-to-end (38):** every public route loads (200, one h1, canonical, no page errors), 404 for unknown pages, not-found + noindex for unknown slugs, primary navigation, hero content, workflow demo, work filter, product status, admin redirect and noindex, security headers; contact form validation and submission; admin finds, updates and annotates the lead, CSV export, delete with confirmation; editor blocked from leads; article draft → published → deleted; product edit visible publicly; mobile menu (focus, Escape, navigation) and no horizontal overflow at phone width.

Results of the last run are in [PROJECT-STATUS.md](PROJECT-STATUS.md).
