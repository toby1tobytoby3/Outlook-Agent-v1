create extension if not exists pgcrypto;

create table if not exists mailboxes (
  id uuid primary key default gen_random_uuid(),
  primary_email text not null,
  summary_to_email text,
  graph_user_id text,
  token_encrypted text,
  token_expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists runs (
  id uuid primary key default gen_random_uuid(),
  mailbox_id uuid references mailboxes(id) on delete set null,
  run_type text not null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  success boolean,
  metrics jsonb not null default '{}'::jsonb
);
