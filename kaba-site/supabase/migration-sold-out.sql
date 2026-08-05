-- Lets a product be marked sold out from the admin panel.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- (Safe to re-run; does nothing if the column already exists.)

alter table products
  add column if not exists sold_out boolean not null default false;
