-- Kaba Collection — Supabase schema
-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- Then run every migration-*.sql file, finishing with migration-admin-only.sql:
-- until that one has run, ANY logged-in account has full admin access.

-- ============ PRODUCTS ============
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_en text not null,
  name_fr text not null,
  desc_en text not null default '',
  desc_fr text not null default '',
  tag_en text not null default '',
  tag_fr text not null default '',
  price numeric not null default 0,
  images text[] not null default '{}',
  sizes text[] not null default array['S', 'M', 'L', 'XL']::text[],
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table products enable row level security;

-- Anyone can view products (the public site reads them)
create policy "public read products"
  on products for select
  to anon, authenticated
  using (true);

-- Only the logged-in admin can add / edit / delete products
create policy "admin insert products"
  on products for insert
  to authenticated
  with check (true);

create policy "admin update products"
  on products for update
  to authenticated
  using (true);

create policy "admin delete products"
  on products for delete
  to authenticated
  using (true);

-- ============ ORDERS ============
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  items jsonb not null,          -- [{slug, name, size, qty, price}]
  total numeric not null default 0,
  lang text not null default 'en',
  status text not null default 'new',   -- new | confirmed | delivered
  customer_name text not null default '',
  customer_phone text not null default '',
  customer_city text not null default '',
  customer_address text not null default '',
  created_at timestamptz not null default now()
);

alter table orders enable row level security;

-- Visitors can place orders (insert only, they can never read them back)
create policy "public insert orders"
  on orders for insert
  to anon, authenticated
  with check (true);

-- Only the logged-in admin can view / update / delete orders
create policy "admin read orders"
  on orders for select
  to authenticated
  using (true);

create policy "admin update orders"
  on orders for update
  to authenticated
  using (true);

create policy "admin delete orders"
  on orders for delete
  to authenticated
  using (true);

-- ============ IMAGE STORAGE ============
-- Public bucket for product photos
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Anyone can view images; only the admin can upload / delete them
create policy "public read product images"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'product-images');

create policy "admin upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

create policy "admin delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images');

-- ============ SEED: current 4 products ============
insert into products (slug, name_en, name_fr, desc_en, desc_fr, tag_en, tag_fr, price, images, sort_order) values
  ('harmony-beige', 'Abaya Harmony — Beige', 'Abaya Harmony en Beige',
   'Satin-finish abaya with hand-knotted buttons.', 'Abaya satinée aux boutons noués à la main.',
   'Beige', 'Beige', 350,
   array['/uploads/products/harmony-beige/1.jpeg','/uploads/products/harmony-beige/2.jpeg','/uploads/products/harmony-beige/3.jpeg','/uploads/products/harmony-beige/4.jpeg'], 1),
  ('harmony-bleu-gris', 'Abaya Harmony — Blue Grey', 'Abaya Harmony en Bleu gris',
   'Satin-finish abaya with hand-knotted buttons.', 'Abaya satinée aux boutons noués à la main.',
   'Blue Grey', 'Bleu gris', 350,
   array['/uploads/products/harmony-bleu-gris/1.jpeg','/uploads/products/harmony-bleu-gris/2.jpeg','/uploads/products/harmony-bleu-gris/3.jpeg','/uploads/products/harmony-bleu-gris/4.jpeg'], 2),
  ('harmony-gris', 'Abaya Harmony — Grey', 'Abaya Harmony en Gris',
   'Satin-finish abaya with hand-knotted buttons.', 'Abaya satinée aux boutons noués à la main.',
   'Grey', 'Gris', 350,
   array['/uploads/products/harmony-gris/1.jpeg','/uploads/products/harmony-gris/2.jpeg','/uploads/products/harmony-gris/3.jpeg'], 3),
  ('harmony-rose', 'Abaya Harmony — Rose', 'Abaya Harmony en Rose',
   'Satin-finish abaya with hand-knotted buttons.', 'Abaya satinée aux boutons noués à la main.',
   'Rose', 'Rose', 350,
   array['/uploads/products/harmony-rose/1.jpeg','/uploads/products/harmony-rose/2.jpeg','/uploads/products/harmony-rose/3.jpeg','/uploads/products/harmony-rose/4.jpeg'], 4)
on conflict (slug) do nothing;
