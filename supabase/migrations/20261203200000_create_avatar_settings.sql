-- One avatar look per signed-in user. Which heroes, skin tones, hair colours and
-- outfits exist is decided in the app; the table only keeps the person's choice.
create table public.avatar_settings (
  user_id uuid primary key references auth.users (id) on delete cascade,
  hero text not null default 'masculino'
    check (hero in ('masculino', 'femenino')),
  skin text not null default 'trigueno'
    check (skin in ('claro', 'trigueno', 'canela', 'moreno', 'oscuro')),
  hair text not null default 'negro'
    check (hair in ('negro', 'castano', 'rubio', 'canoso', 'rojo')),
  outfit text not null default 'original'
    check (outfit in ('original', 'mi_color')),
  updated_at timestamptz not null default now()
);

alter table public.avatar_settings enable row level security;

-- Access is not granted automatically in this project: give each role the minimum.
revoke all on table public.avatar_settings from anon, authenticated;
grant select, insert, update on table public.avatar_settings to authenticated;

create policy "Users read their own avatar"
on public.avatar_settings for select
to authenticated
using ( (select auth.uid()) = user_id );

create policy "Users create their own avatar"
on public.avatar_settings for insert
to authenticated
with check ( (select auth.uid()) = user_id );

create policy "Users update their own avatar"
on public.avatar_settings for update
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );
