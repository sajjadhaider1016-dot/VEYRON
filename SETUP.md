# Setup

## 1. Requirements

- Node.js 20.9+ (developed on Node 22) and npm
- A Supabase project (free tier is fine), or the Supabase CLI + Docker for a local database

## 2. Install and configure

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` as described in [ENVIRONMENT.md](ENVIRONMENT.md).

## 3. Create the database

**Hosted Supabase:** open *SQL Editor*, paste the contents of `supabase/migrations/20261217000100_initial_schema.sql`, run it. Or with the CLI: `supabase link --project-ref <ref>` then `supabase db push`.

**Local Supabase:** `supabase start` then `supabase db reset` (applies the migration). Local URL and keys are printed by `supabase status`.

## 4. Load the content

```bash
npm run db:seed
```

This upserts the verified projects, products and articles from `src/content`. Existing rows are left alone unless you pass `-- --force`.

## 5. Create the first administrator

There is no public sign-up and no default account. To create the first admin:

1. Supabase dashboard > **Authentication > Users > Add user** > *Create new user*. Enter the email and a strong password and tick *Auto confirm user*.
2. Supabase dashboard > **SQL Editor**, run (with your email):

   ```sql
   update public.profiles set role = 'admin' where email = 'you@your-company.com';
   ```

3. Sign in at `/admin/login`.

Roles live in `public.profiles.role` (`none`, `editor`, `admin`). A database trigger stops signed-in users from changing roles through the API, so roles can only be set from the SQL editor (or with the service role). Further users: add them the same way and set `editor` or `admin`. See [ADMIN-GUIDE.md](ADMIN-GUIDE.md).

Recommended in Supabase **Authentication > Providers > Email**: disable *Allow new users to sign up* (the site has no sign-up page, and this closes the API route too).

## 6. Password reset emails

Set **Authentication > URL Configuration**: *Site URL* = your `NEXT_PUBLIC_SITE_URL`, and add `<site>/admin/auth/callback` to *Redirect URLs*. Supabase's built-in mailer is rate-limited; configure custom SMTP for production.

## 7. Run

```bash
npm run dev
```
