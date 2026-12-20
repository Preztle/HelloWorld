create table if not exists public.messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 60),
  message text not null check (char_length(message) between 1 and 500),
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

grant select, insert on public.messages to anon;

create policy "Anyone can read guestbook messages"
  on public.messages for select
  to anon
  using (true);

create policy "Anyone can add guestbook messages"
  on public.messages for insert
  to anon
  with check (true);
