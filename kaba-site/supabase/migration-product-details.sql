-- Gives every product its own long description, fabric and details, instead of
-- the Harmony text that used to appear on all of them.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- (Safe to re-run; does nothing if the columns already exist.)

alter table products
  add column if not exists long_desc_en text not null default '',
  add column if not exists long_desc_fr text not null default '',
  add column if not exists fabric_en text not null default '',
  add column if not exists fabric_fr text not null default '',
  add column if not exists details_en text not null default '',
  add column if not exists details_fr text not null default '';
