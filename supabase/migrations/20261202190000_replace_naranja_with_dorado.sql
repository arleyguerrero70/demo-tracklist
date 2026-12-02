-- The orange accent is replaced by gold. Move existing rows, then swap the allowed values.
alter table public.profiles drop constraint profiles_primary_color_check;

update public.profiles set primary_color = 'dorado' where primary_color = 'naranja';

alter table public.profiles
  add constraint profiles_primary_color_check
    check (primary_color in ('azul', 'verde', 'morado', 'dorado', 'rosa'));
