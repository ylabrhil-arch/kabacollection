-- SECURITY: restricts the admin panel to listed accounts.
-- Before this, ANY logged-in account could read orders and edit products.
--
-- 1. Replace YOUR-ADMIN-EMAIL below with the email you use on /admin.
-- 2. Run in Supabase: SQL Editor -> New query -> paste -> Run.
-- 3. Also turn off "Allow new users to sign up" in the Auth settings.
--
-- If the email matches no account, everything is rolled back, so you cannot
-- lock yourself out. Safe to re-run.

begin;

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- No policies on purpose: the list can only be edited from the SQL editor
alter table public.admins enable row level security;

insert into public.admins (user_id)
select id from auth.users where lower(email) = lower('YOUR-ADMIN-EMAIL')
on conflict do nothing;

do $$
begin
  if not exists (select 1 from public.admins) then
    raise exception 'No account matches that email. Nothing was changed.';
  end if;
end $$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

-- Products
drop policy if exists "admin insert products" on public.products;
drop policy if exists "admin update products" on public.products;
drop policy if exists "admin delete products" on public.products;
create policy "admin insert products" on public.products
  for insert to authenticated with check ((select public.is_admin()));
create policy "admin update products" on public.products
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin delete products" on public.products
  for delete to authenticated using ((select public.is_admin()));

-- Orders (customers can still place them; only admins can see them)
drop policy if exists "admin read orders" on public.orders;
drop policy if exists "admin update orders" on public.orders;
drop policy if exists "admin delete orders" on public.orders;
create policy "admin read orders" on public.orders
  for select to authenticated using ((select public.is_admin()));
create policy "admin update orders" on public.orders
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin delete orders" on public.orders
  for delete to authenticated using ((select public.is_admin()));

-- Page views
drop policy if exists "admin read page views" on public.page_views;
drop policy if exists "admin delete page views" on public.page_views;
create policy "admin read page views" on public.page_views
  for select to authenticated using ((select public.is_admin()));
create policy "admin delete page views" on public.page_views
  for delete to authenticated using ((select public.is_admin()));

-- Product photos
drop policy if exists "admin upload product images" on storage.objects;
drop policy if exists "admin delete product images" on storage.objects;
create policy "admin upload product images" on storage.objects
  for insert to authenticated with check (bucket_id = 'product-images' and (select public.is_admin()));
create policy "admin delete product images" on storage.objects
  for delete to authenticated using (bucket_id = 'product-images' and (select public.is_admin()));

commit;

-- Check the result: any policy listed here that is not "public ..." and does
-- not mention is_admin() was added by hand and still needs reviewing.
select schemaname, tablename, policyname, cmd, qual, with_check
from pg_policies
where schemaname in ('public', 'storage')
order by tablename, policyname;
