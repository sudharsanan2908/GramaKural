-- Grama Kural — Supabase PostgreSQL Schema
-- Run this in your Supabase Dashboard -> SQL Editor

create table if not exists public.villages (
  id text primary key,
  name jsonb not null,
  district text not null,
  block text not null,
  state text not null,
  pai_score numeric(5,2) not null default 0,
  pai_indicators jsonb not null default '[]'::jsonb,
  total_funds numeric not null default 0,
  allocated_funds numeric not null default 0,
  spent_funds numeric not null default 0,
  center_lat double precision not null default 0,
  center_lng double precision not null default 0,
  next_sabha jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.workers (
  id text primary key,
  name text not null,
  trade text not null,
  village_id text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.registered_users (
  id text primary key,
  role text not null check (role in ('villager', 'official', 'nodal', 'worker')),
  full_name text not null,
  identifier text not null,
  pin text not null,
  password text,
  village_id text not null,
  district text,
  block text,
  state text,
  panchayat_level text,
  habitation text,
  trade_or_designation text,
  opted_as_worker boolean not null default false,
  approval_status text check (approval_status in ('approved', 'pending_president')),
  worker_id text,
  created_at text not null,
  inserted_at timestamptz not null default now()
);

create index if not exists idx_registered_users_identifier
  on public.registered_users (lower(identifier));

create table if not exists public.resolutions (
  id text primary key,
  village_id text not null,
  title jsonb not null,
  description jsonb not null,
  category text not null,
  sabha_date text not null,
  sabha_source text not null,
  priority_stars integer not null default 3,
  allocated_funds numeric not null default 0,
  spent_funds numeric not null default 0,
  assigned_worker_id text,
  assigned_worker_name text,
  status text not null check (
    status in (
      'unassigned',
      'in_progress',
      'awaiting_verification',
      'verified_done',
      'rework_required',
      'rolled_over'
    )
  ),
  photos jsonb not null default '{}'::jsonb,
  ai_evaluation jsonb,
  villager_votes jsonb not null default '[]'::jsonb,
  rollover_count integer not null default 0,
  in_rollover_pack boolean not null default false,
  updated_at timestamptz not null default now()
);

create index if not exists idx_resolutions_village_id
  on public.resolutions (village_id);

create table if not exists public.notifications (
  id text primary key,
  village_id text not null,
  type text not null check (type in ('work_completed', 'gram_sabha', 'pai_lacking', 'rework')),
  message jsonb not null,
  timestamp text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.villages enable row level security;
alter table public.workers enable row level security;
alter table public.registered_users enable row level security;
alter table public.resolutions enable row level security;
alter table public.notifications enable row level security;

-- Grant table access to Supabase API roles
grant usage on schema public to anon, authenticated;
grant all on table public.villages to anon, authenticated;
grant all on table public.workers to anon, authenticated;
grant all on table public.registered_users to anon, authenticated;
grant all on table public.resolutions to anon, authenticated;
grant all on table public.notifications to anon, authenticated;

-- Prototype policies allowing the anon key to read and write app data.
-- Tighten these with Supabase Auth (auth.uid()) before production deployment.
drop policy if exists "Allow anon all on villages" on public.villages;
create policy "Allow anon all on villages"
  on public.villages for all to anon, authenticated
  using (true) with check (true);

drop policy if exists "Allow anon all on workers" on public.workers;
create policy "Allow anon all on workers"
  on public.workers for all to anon, authenticated
  using (true) with check (true);

drop policy if exists "Allow anon all on registered_users" on public.registered_users;
create policy "Allow anon all on registered_users"
  on public.registered_users for all to anon, authenticated
  using (true) with check (true);

drop policy if exists "Allow anon all on resolutions" on public.resolutions;
create policy "Allow anon all on resolutions"
  on public.resolutions for all to anon, authenticated
  using (true) with check (true);

drop policy if exists "Allow anon all on notifications" on public.notifications;
create policy "Allow anon all on notifications"
  on public.notifications for all to anon, authenticated
  using (true) with check (true);
