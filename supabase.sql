create table public.early_access (
  email text primary key check (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) < 255),
  created_at timestamptz not null default now()
);
alter table public.early_access enable row level security;
-- Visitors may add an email but never read the list.
create policy "join" on public.early_access for insert to anon with check (true);
grant insert on public.early_access to anon;
