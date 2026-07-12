-- Adds customer delivery details to orders.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- (Safe to re-run; does nothing if the columns already exist.)

alter table orders
  add column if not exists customer_name text not null default '',
  add column if not exists customer_phone text not null default '',
  add column if not exists customer_city text not null default '',
  add column if not exists customer_address text not null default '';
