-- One row means "this person confirmed this action on this day"; no row means not done.
-- Which actions exist is decided in the app. A weekly summary can be built from these rows.
create table public.daily_actions (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  action text not null
    check (action in ('despertar', 'banar', 'tenderCama', 'ordenarCuarto', 'desayuno', 'almuerzo', 'cena', 'estudiar', 'ejercicio')),
  created_at timestamptz not null default now(),
  primary key (user_id, day, action)
);

alter table public.daily_actions enable row level security;

revoke all on table public.daily_actions from anon, authenticated;
grant select, insert, delete on table public.daily_actions to authenticated;

create policy "Users read their own actions"
on public.daily_actions for select
to authenticated
using ( (select auth.uid()) = user_id );

create policy "Users confirm their own actions"
on public.daily_actions for insert
to authenticated
with check ( (select auth.uid()) = user_id );

create policy "Users undo their own actions"
on public.daily_actions for delete
to authenticated
using ( (select auth.uid()) = user_id );
