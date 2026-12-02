-- One profile per signed-in user. The row id is the auth user id.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null
    check (char_length(btrim(display_name)) between 1 and 60),
  gender text not null default 'prefiero_no_decir'
    check (gender in ('mujer', 'hombre', 'prefiero_no_decir')),
  birth_date date
    check (birth_date is null or (birth_date >= date '1900-01-01' and birth_date <= current_date)),
  created_at timestamptz not null default now()
);

-- Row Level Security: each person reaches only their own row.
alter table public.profiles enable row level security;

-- This project does not grant API access automatically, so grant the
-- minimum each role needs. No delete: the row goes away with the auth user.
revoke all on table public.profiles from anon, authenticated;
grant select, insert, update on table public.profiles to authenticated;

create policy "Users read their own profile"
on public.profiles for select
to authenticated
using ( (select auth.uid()) = id );

create policy "Users create their own profile"
on public.profiles for insert
to authenticated
with check ( (select auth.uid()) = id );

create policy "Users update their own profile"
on public.profiles for update
to authenticated
using ( (select auth.uid()) = id )
with check ( (select auth.uid()) = id );
