-- VYRON database schema (PostgreSQL 13+)
-- The contact API creates this table automatically if it is missing; run this
-- file manually if your database user is not allowed to create tables.

create table if not exists inquiries (
  id          uuid primary key,
  created_at  timestamptz not null default now(),
  name        text not null,
  email       text not null,
  company     text not null,
  service     text not null,
  budget      text,
  message     text not null,
  -- simple pipeline status for founder follow-up: new → contacted → qualified → proposal → won / lost
  status      text not null default 'new'
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);
create index if not exists inquiries_status_idx on inquiries (status);
