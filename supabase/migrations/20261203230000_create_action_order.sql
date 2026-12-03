-- The order in which each person likes to see their daily actions. Only the order is
-- stored; which actions exist is decided in the app, which also cleans up this list.
create table public.action_order (
  user_id uuid primary key references auth.users (id) on delete cascade,
  ids text[] not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.action_order enable row level security;

revoke all on table public.action_order from anon, authenticated;
grant select, insert, update on table public.action_order to authenticated;

create policy "Users read their own order"
on public.action_order for select
to authenticated
using ( (select auth.uid()) = user_id );

create policy "Users create their own order"
on public.action_order for insert
to authenticated
with check ( (select auth.uid()) = user_id );

create policy "Users update their own order"
on public.action_order for update
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );
