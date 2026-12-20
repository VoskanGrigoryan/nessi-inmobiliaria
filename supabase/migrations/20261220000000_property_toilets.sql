alter table public.properties
  add column toilets integer not null default 0 check (toilets >= 0);
