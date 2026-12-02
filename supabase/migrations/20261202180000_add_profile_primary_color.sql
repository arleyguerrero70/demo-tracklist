-- The colour each person picks as the main colour of the app.
-- Ids must match lib/theme/palette.ts.
alter table public.profiles
  add column primary_color text not null default 'azul'
    check (primary_color in ('azul', 'verde', 'morado', 'naranja', 'rosa'));
