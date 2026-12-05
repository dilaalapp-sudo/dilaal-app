-- system_settings table: durable key/value store for admin system settings.
-- Replaces the previous process.env-only storage so settings survive server restarts.

create table if not exists public.system_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.system_settings enable row level security;

-- Admins and reviewers can read all settings.
create policy "admins and reviewers can read system settings"
  on public.system_settings
  for select
  using (auth.jwt() ->> 'role' in ('admin', 'reviewer'));

-- Only admins can insert/update/delete settings.
create policy "admins can manage system settings"
  on public.system_settings
  for all
  using (auth.jwt() ->> 'role' = 'admin')
  with check (auth.jwt() ->> 'role' = 'admin');

create index if not exists idx_system_settings_updated_at
  on public.system_settings (updated_at desc);

comment on table public.system_settings is 'Durable key/value store for DILAAL admin system settings.';
