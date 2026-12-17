# Database

One migration: `supabase/migrations/20261217000100_initial_schema.sql`. Postgres on Supabase, Row Level Security on every table.

## Tables

| Table | Purpose | Who can read | Who can write |
| --- | --- | --- | --- |
| `profiles` | One row per auth user: email, name, `role` (`none` / `editor` / `admin`) | own row; admins all | name only by the user; **role only via SQL editor / service role** (trigger `protect_profile_role`) |
| `leads` | Contact form enquiries, pipeline fields (`status`, `priority`, `estimated_value`, `next_follow_up`, `archived_at`), `ip_hash`, `user_agent` | admins | inserted by the contact API with the service role; admins update/delete |
| `lead_notes` | Private notes on a lead | admins | admins |
| `lead_activities` | Timeline (created, status/priority/follow-up/value changes, notes, archive/restore) | admins | triggers only |
| `projects` | Work / case studies | everyone if `published`; staff all | staff (editor, admin) |
| `products` | VYRON products with `product_status` | everyone if `published`; staff all | staff |
| `articles` | Insights (Markdown body, SEO fields, `published_at`) | everyone if `published` and `published_at <= now()`; staff all | staff |
| `categories`, `tags`, `article_tags` | Article taxonomy | public (tags of visible articles) | staff |
| `site_settings` | Key/value JSON (`contact_email`, `social_links`) | public keys to everyone; admins all | admins |
| `rate_limits` | Fixed-window counters for the contact form and sign-in | nobody via API | `rate_limit_hit()` with the service role only |

Enum `lead_status`: `new, contacted, discovery_scheduled, proposal_sent, negotiation, won, lost`.

## Constraints

Length checks on every text field, email format, allowed service values, `consent = true`, unique `submission_id` (duplicate protection), slugs `^[a-z0-9]+(-[a-z0-9]+)*$`, external URLs must be `https://`, JSON image arrays must be arrays.

## Functions and triggers

- `current_role()`, `is_admin()`, `is_staff()`: `SECURITY DEFINER`, empty `search_path`, used by policies.
- `handle_new_user`: creates a `profiles` row (role `none`) for each new auth user.
- `protect_profile_role`: blocks role changes from the `anon` and `authenticated` roles.
- `log_lead_activity`, `log_note_activity`: write the lead timeline, with the acting user from `auth.uid()`.
- `set_updated_at`, `set_published_at`: timestamps; publishing without a date publishes now.
- `rate_limit_hit(key, max, window_seconds)`: atomic counter, `EXECUTE` granted to `service_role` only.

## Indexes

Leads by `created_at`, `status`, `next_follow_up`, `lower(email)`; content by status/sort order and slug (unique).

## Changes

Add a new timestamped file under `supabase/migrations/`; never edit an applied migration. Test locally with `supabase db reset`, then `npm run test:rls`.
