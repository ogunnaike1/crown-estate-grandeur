-- Enquiries from the website. Row level security is on with no public policies,
-- so only the server (service role key) can read or write.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null, email text not null, phone text, topic text, about text, message text,
  call_date date, call_hour_lagos smallint check (call_hour_lagos between 0 and 23), zone text,
  status text not null default 'new'
);
alter table public.enquiries enable row level security;
create index if not exists enquiries_created_at on public.enquiries (created_at desc);
