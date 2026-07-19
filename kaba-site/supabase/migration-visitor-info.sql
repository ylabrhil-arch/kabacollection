-- Adds visitor country and operating system to page views.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- (Safe to re-run; does nothing if the columns already exist.)

alter table page_views
  add column if not exists country text not null default '',
  add column if not exists os text not null default '';
