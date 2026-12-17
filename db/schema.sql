-- VYRON database schema (PostgreSQL 13+)
-- The contact API creates and upgrades this table automatically; run this
-- file manually if your database user is not allowed to create tables.

create table if not exists inquiries (
  id                uuid primary key,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  name              text not null,
  email             text not null,
  company           text not null,
  website           text,
  industry          text,
  service           text not null,
  budget            text,          -- range stated by the visitor, not a VYRON price
  message           text not null,
  preferred_contact text,
  phone             text,
  discovery_call    boolean not null default false,
  availability      text,
  estimate          text,          -- summary from the /pricing estimator, if used
  -- lead pipeline: new · contacted · discovery · proposal_sent · negotiation · won · lost
  status            text not null default 'new',
  notes             text,          -- private notes, edited in /admin/leads
  source            text
);

-- Upgrade path for databases created before these columns existed.
alter table inquiries
  add column if not exists updated_at timestamptz not null default now(),
  add column if not exists website text,
  add column if not exists industry text,
  add column if not exists preferred_contact text,
  add column if not exists phone text,
  add column if not exists discovery_call boolean not null default false,
  add column if not exists availability text,
  add column if not exists estimate text,
  add column if not exists notes text,
  add column if not exists source text;

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
create index if not exists inquiries_status_idx on inquiries (status);
