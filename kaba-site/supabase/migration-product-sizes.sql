-- Adds a per-product list of available sizes.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- Safe to re-run. Existing products keep S, M, L and XL.

alter table products
  add column if not exists sizes text[] not null
  default array['S', 'M', 'L', 'XL']::text[];
