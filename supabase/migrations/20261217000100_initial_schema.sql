-- VYRON initial schema
-- Tables, constraints, indexes, triggers and Row Level Security.
-- Documented in DATABASE.md. Apply with `supabase db push` (hosted) or
-- `supabase db reset` (local).

set check_function_bodies = off;

-- ---------------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------------
create type public.lead_status as enum (
  'new', 'contacted', 'discovery_scheduled', 'proposal_sent', 'negotiation', 'won', 'lost'
);
create type public.publish_status as enum ('draft', 'published');
create type public.staff_role as enum ('none', 'editor', 'admin');

-- ---------------------------------------------------------------------------
-- Shared helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- Sets published_at the first time a row becomes published.
create or replace function public.set_published_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Profiles and roles
-- ---------------------------------------------------------------------------
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text not null,
  full_name   text check (char_length(full_name) <= 120),
  role        public.staff_role not null default 'none',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.profiles is 'One row per auth user. role is granted manually (see ADMIN-GUIDE.md); new users get none.';

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

-- Every new auth user gets a profile with no access.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, coalesce(new.email, ''), nullif(new.raw_user_meta_data ->> 'full_name', ''));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Role checks used by RLS policies. SECURITY DEFINER so they can read
-- profiles without recursive policy evaluation. Never trust a role sent
-- by the client: these read it from the database for auth.uid().
create or replace function public.current_role()
returns public.staff_role
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce((select p.role from public.profiles p where p.id = (select auth.uid())), 'none'::public.staff_role);
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.current_role() = 'admin';
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.current_role() in ('admin', 'editor');
$$;

-- A user may not change their own role (or anyone's) through the API.
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.role is distinct from old.role and current_user in ('anon', 'authenticated') then
    raise exception 'role changes are not allowed through the API';
  end if;
  return new;
end;
$$;

create trigger profiles_protect_role before update on public.profiles
  for each row execute function public.protect_profile_role();

-- ---------------------------------------------------------------------------
-- Leads
-- ---------------------------------------------------------------------------
create table public.leads (
  id               uuid primary key default gen_random_uuid(),
  submission_id    uuid not null unique,
  full_name        text not null check (char_length(full_name) between 1 and 120),
  email            text not null check (char_length(email) between 3 and 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  company          text not null check (char_length(company) between 1 and 160),
  website          text check (char_length(website) <= 300),
  country          text not null check (char_length(country) between 1 and 80),
  service          text not null check (service in ('ai-automation', 'custom-software', 'ai-integration', 'other')),
  budget_range     text check (char_length(budget_range) <= 40),
  timeline         text check (char_length(timeline) <= 40),
  description      text not null check (char_length(description) between 20 and 5000),
  consent          boolean not null check (consent),
  status           public.lead_status not null default 'new',
  priority         text not null default 'normal' check (priority in ('low', 'normal', 'high')),
  estimated_value  numeric(12, 2) check (estimated_value >= 0),
  source           text not null default 'website' check (char_length(source) <= 60),
  next_follow_up   date,
  archived_at      timestamptz,
  ip_hash          text check (char_length(ip_hash) <= 128),
  user_agent       text check (char_length(user_agent) <= 400),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
comment on table public.leads is 'Contact form submissions. Private: readable only by admins. Inserted server-side with the service role after validation.';

create index leads_created_at_idx on public.leads (created_at desc);
create index leads_status_idx on public.leads (status) where archived_at is null;
create index leads_follow_up_idx on public.leads (next_follow_up) where archived_at is null and next_follow_up is not null;
create index leads_email_idx on public.leads (lower(email));

create trigger leads_updated_at before update on public.leads
  for each row execute function public.set_updated_at();

create table public.lead_notes (
  id          uuid primary key default gen_random_uuid(),
  lead_id     uuid not null references public.leads (id) on delete cascade,
  author_id   uuid references public.profiles (id) on delete set null,
  body        text not null check (char_length(body) between 1 and 5000),
  created_at  timestamptz not null default now()
);
create index lead_notes_lead_idx on public.lead_notes (lead_id, created_at desc);

create table public.lead_activities (
  id          uuid primary key default gen_random_uuid(),
  lead_id     uuid not null references public.leads (id) on delete cascade,
  actor_id    uuid references public.profiles (id) on delete set null,
  type        text not null check (type in ('created', 'status_changed', 'priority_changed', 'follow_up_changed', 'value_changed', 'note_added', 'updated', 'archived', 'restored')),
  details     jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);
create index lead_activities_lead_idx on public.lead_activities (lead_id, created_at desc);

-- Activity is recorded by the database, so it cannot be skipped by the app.
create or replace function public.log_lead_activity()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor uuid := (select auth.uid());
begin
  if tg_op = 'INSERT' then
    insert into public.lead_activities (lead_id, actor_id, type, details)
    values (new.id, null, 'created', jsonb_build_object('source', new.source));
    return new;
  end if;

  if new.status is distinct from old.status then
    insert into public.lead_activities (lead_id, actor_id, type, details)
    values (new.id, actor, 'status_changed', jsonb_build_object('from', old.status, 'to', new.status));
  end if;
  if new.priority is distinct from old.priority then
    insert into public.lead_activities (lead_id, actor_id, type, details)
    values (new.id, actor, 'priority_changed', jsonb_build_object('from', old.priority, 'to', new.priority));
  end if;
  if new.next_follow_up is distinct from old.next_follow_up then
    insert into public.lead_activities (lead_id, actor_id, type, details)
    values (new.id, actor, 'follow_up_changed', jsonb_build_object('from', old.next_follow_up, 'to', new.next_follow_up));
  end if;
  if new.estimated_value is distinct from old.estimated_value then
    insert into public.lead_activities (lead_id, actor_id, type, details)
    values (new.id, actor, 'value_changed', jsonb_build_object('from', old.estimated_value, 'to', new.estimated_value));
  end if;
  if new.archived_at is distinct from old.archived_at then
    insert into public.lead_activities (lead_id, actor_id, type, details)
    values (new.id, actor, case when new.archived_at is null then 'restored' else 'archived' end, '{}'::jsonb);
  end if;
  if (new.full_name, new.email, new.company, new.website, new.country, new.service, new.budget_range, new.timeline)
     is distinct from
     (old.full_name, old.email, old.company, old.website, old.country, old.service, old.budget_range, old.timeline) then
    insert into public.lead_activities (lead_id, actor_id, type, details)
    values (new.id, actor, 'updated', '{}'::jsonb);
  end if;
  return new;
end;
$$;

create trigger leads_activity_insert after insert on public.leads
  for each row execute function public.log_lead_activity();
create trigger leads_activity_update after update on public.leads
  for each row execute function public.log_lead_activity();

create or replace function public.log_note_activity()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.lead_activities (lead_id, actor_id, type, details)
  values (new.lead_id, new.author_id, 'note_added', '{}'::jsonb);
  return new;
end;
$$;

create trigger lead_notes_activity after insert on public.lead_notes
  for each row execute function public.log_note_activity();

-- ---------------------------------------------------------------------------
-- Public content: projects, products, articles
-- ---------------------------------------------------------------------------
create table public.projects (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  title         text not null check (char_length(title) between 1 and 120),
  summary       text not null check (char_length(summary) between 1 and 400),
  category      text not null check (char_length(category) <= 80),
  project_type  text not null check (project_type in ('internal_product', 'research', 'experiment', 'client')),
  year          text check (char_length(year) <= 20),
  technologies  text[] not null default '{}',
  challenge     text not null default '' check (char_length(challenge) <= 4000),
  approach      text not null default '' check (char_length(approach) <= 4000),
  solution      text not null default '' check (char_length(solution) <= 4000),
  features      text[] not null default '{}',
  gallery       jsonb not null default '[]'::jsonb check (jsonb_typeof(gallery) = 'array'),
  external_url  text check (external_url is null or external_url ~ '^https://'),
  note          text check (char_length(note) <= 1000),
  status        public.publish_status not null default 'draft',
  featured      boolean not null default false,
  sort_order    integer not null default 100,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index projects_public_idx on public.projects (status, sort_order);
create trigger projects_updated_at before update on public.projects for each row execute function public.set_updated_at();
create trigger projects_published_at before insert or update on public.projects for each row execute function public.set_published_at();

create table public.products (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  name            text not null check (char_length(name) between 1 and 80),
  tagline         text not null default '' check (char_length(tagline) <= 160),
  description     text not null default '' check (char_length(description) <= 2000),
  category        text not null default '' check (char_length(category) <= 80),
  product_url     text check (product_url is null or product_url ~ '^https://'),
  product_status  text not null default 'in_development' check (product_status in ('in_development', 'beta', 'available')),
  features        text[] not null default '{}',
  screenshots     jsonb not null default '[]'::jsonb check (jsonb_typeof(screenshots) = 'array'),
  logo            text check (char_length(logo) <= 300),
  cta_label       text check (char_length(cta_label) <= 60),
  cta_href        text check (cta_href is null or cta_href ~ '^(https://|/)'),
  note            text check (char_length(note) <= 1000),
  status          public.publish_status not null default 'draft',
  sort_order      integer not null default 100,
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index products_public_idx on public.products (status, sort_order);
create trigger products_updated_at before update on public.products for each row execute function public.set_updated_at();
create trigger products_published_at before insert or update on public.products for each row execute function public.set_published_at();

create table public.categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name        text not null check (char_length(name) between 1 and 60),
  created_at  timestamptz not null default now()
);

create table public.tags (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name        text not null check (char_length(name) between 1 and 60),
  created_at  timestamptz not null default now()
);

create table public.articles (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 100),
  title            text not null check (char_length(title) between 1 and 160),
  excerpt          text not null default '' check (char_length(excerpt) <= 400),
  body             text not null default '' check (char_length(body) <= 100000),
  category_id      uuid references public.categories (id) on delete set null,
  cover_image      jsonb check (cover_image is null or jsonb_typeof(cover_image) = 'object'),
  author           text not null default 'VYRON' check (char_length(author) <= 80),
  status           public.publish_status not null default 'draft',
  published_at     timestamptz,
  seo_title        text check (char_length(seo_title) <= 70),
  seo_description  text check (char_length(seo_description) <= 170),
  created_by       uuid references public.profiles (id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index articles_public_idx on public.articles (status, published_at desc);
create index articles_category_idx on public.articles (category_id);
create trigger articles_updated_at before update on public.articles for each row execute function public.set_updated_at();
create trigger articles_published_at before insert or update on public.articles for each row execute function public.set_published_at();

create table public.article_tags (
  article_id  uuid not null references public.articles (id) on delete cascade,
  tag_id      uuid not null references public.tags (id) on delete cascade,
  primary key (article_id, tag_id)
);
create index article_tags_tag_idx on public.article_tags (tag_id);

-- ---------------------------------------------------------------------------
-- Site settings (key/value). Only rows marked is_public are readable publicly.
-- ---------------------------------------------------------------------------
create table public.site_settings (
  key         text primary key check (key ~ '^[a-z][a-z0-9_]*$'),
  value       jsonb not null,
  is_public   boolean not null default false,
  updated_by  uuid references public.profiles (id) on delete set null,
  updated_at  timestamptz not null default now()
);
create trigger site_settings_updated_at before update on public.site_settings for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Rate limiting (fixed window), callable only with the service role.
-- Works across serverless instances because state lives in Postgres.
-- ---------------------------------------------------------------------------
create table public.rate_limits (
  key           text primary key check (char_length(key) <= 200),
  count         integer not null,
  window_start  timestamptz not null
);

create or replace function public.rate_limit_hit(p_key text, p_max integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_count integer;
begin
  insert into public.rate_limits as r (key, count, window_start)
  values (p_key, 1, now())
  on conflict (key) do update
    set count = case when r.window_start < now() - make_interval(secs => p_window_seconds) then 1 else r.count + 1 end,
        window_start = case when r.window_start < now() - make_interval(secs => p_window_seconds) then now() else r.window_start end
  returning count into current_count;
  return current_count <= p_max;
end;
$$;

revoke all on function public.rate_limit_hit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.rate_limit_hit(text, integer, integer) to service_role;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles        enable row level security;
alter table public.leads           enable row level security;
alter table public.lead_notes      enable row level security;
alter table public.lead_activities enable row level security;
alter table public.projects        enable row level security;
alter table public.products        enable row level security;
alter table public.categories      enable row level security;
alter table public.tags            enable row level security;
alter table public.articles        enable row level security;
alter table public.article_tags    enable row level security;
alter table public.site_settings   enable row level security;
alter table public.rate_limits     enable row level security;

-- Private tables: anonymous visitors get no privileges at all.
revoke all on public.leads, public.lead_notes, public.lead_activities, public.rate_limits, public.profiles from anon;
revoke all on public.rate_limits from authenticated;

-- profiles
create policy "profiles: read own" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "profiles: admins read all" on public.profiles
  for select to authenticated using ((select public.is_admin()));
create policy "profiles: update own name" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- leads (admins only; inserts happen server-side with the service role)
create policy "leads: admins read" on public.leads
  for select to authenticated using ((select public.is_admin()));
create policy "leads: admins update" on public.leads
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "leads: admins delete" on public.leads
  for delete to authenticated using ((select public.is_admin()));

-- lead notes
create policy "lead_notes: admins read" on public.lead_notes
  for select to authenticated using ((select public.is_admin()));
create policy "lead_notes: admins add own" on public.lead_notes
  for insert to authenticated with check ((select public.is_admin()) and author_id = (select auth.uid()));
create policy "lead_notes: admins delete" on public.lead_notes
  for delete to authenticated using ((select public.is_admin()));

-- lead activities (written by triggers; readable by admins)
create policy "lead_activities: admins read" on public.lead_activities
  for select to authenticated using ((select public.is_admin()));

-- projects / products: public sees published; staff manage everything
create policy "projects: public read published" on public.projects
  for select to anon, authenticated using (status = 'published');
create policy "projects: staff read all" on public.projects
  for select to authenticated using ((select public.is_staff()));
create policy "projects: staff insert" on public.projects
  for insert to authenticated with check ((select public.is_staff()));
create policy "projects: staff update" on public.projects
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "projects: staff delete" on public.projects
  for delete to authenticated using ((select public.is_staff()));

create policy "products: public read published" on public.products
  for select to anon, authenticated using (status = 'published');
create policy "products: staff read all" on public.products
  for select to authenticated using ((select public.is_staff()));
create policy "products: staff insert" on public.products
  for insert to authenticated with check ((select public.is_staff()));
create policy "products: staff update" on public.products
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "products: staff delete" on public.products
  for delete to authenticated using ((select public.is_staff()));

-- articles
create policy "articles: public read published" on public.articles
  for select to anon, authenticated using (status = 'published' and published_at <= now());
create policy "articles: staff read all" on public.articles
  for select to authenticated using ((select public.is_staff()));
create policy "articles: staff insert" on public.articles
  for insert to authenticated with check ((select public.is_staff()));
create policy "articles: staff update" on public.articles
  for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "articles: staff delete" on public.articles
  for delete to authenticated using ((select public.is_staff()));

-- categories / tags: public read, staff write
create policy "categories: public read" on public.categories for select to anon, authenticated using (true);
create policy "categories: staff write" on public.categories for all to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "tags: public read" on public.tags for select to anon, authenticated using (true);
create policy "tags: staff write" on public.tags for all to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));

-- article_tags: visible when the article is visible
create policy "article_tags: public read" on public.article_tags
  for select to anon, authenticated
  using (exists (select 1 from public.articles a where a.id = article_id and a.status = 'published' and a.published_at <= now()));
create policy "article_tags: staff all" on public.article_tags for all to authenticated
  using ((select public.is_staff())) with check ((select public.is_staff()));

-- site settings
create policy "site_settings: public read public keys" on public.site_settings
  for select to anon, authenticated using (is_public);
create policy "site_settings: admins read all" on public.site_settings
  for select to authenticated using ((select public.is_admin()));
create policy "site_settings: admins write" on public.site_settings
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

-- rate_limits: no policies; only the service role (which bypasses RLS) may use it.
