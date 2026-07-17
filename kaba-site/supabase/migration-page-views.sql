-- Adds a page_views table so visits can be shown in the admin panel.
-- Run once in Supabase: SQL Editor -> New query -> paste -> Run.

create table if not exists page_views (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  lang text not null default 'en',
  visitor_id text not null,
  created_at timestamptz not null default now()
);

alter table page_views enable row level security;

-- Visitors record their own page views (insert only, they can never read them back)
create policy "public insert page views"
  on page_views for insert
  to anon, authenticated
  with check (true);

-- Only the logged-in admin can view / prune page views
create policy "admin read page views"
  on page_views for select
  to authenticated
  using (true);

create policy "admin delete page views"
  on page_views for delete
  to authenticated
  using (true);

create index if not exists page_views_created_at_idx on page_views (created_at desc);
