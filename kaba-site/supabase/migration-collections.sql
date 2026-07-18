-- Adds a collection name to each product so the shop can filter by collection.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.
-- (Safe to re-run.)

alter table products
  add column if not exists collection text not null default '';

-- Tag the existing products
update products set collection = 'Harmony' where slug like 'harmony-%';
update products set collection = 'Aura' where slug like 'abaya-aura-%';

-- Give the Aura pieces a real position after the Harmony ones
update products set sort_order = 5 where slug = 'abaya-aura-green';
update products set sort_order = 6 where slug = 'abaya-aura-burgundy';
