create table public.blog_comments (
  id uuid primary key default gen_random_uuid(),
  post_slug text not null check (post_slug ~ '^[a-z0-9-]{1,100}$'),
  display_name text not null check (length(btrim(display_name)) between 2 and 60 and display_name ~ '[^[:space:]]'),
  body text not null check (length(btrim(body)) between 3 and 1500 and body ~ '[^[:space:]]'),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
create index comments_by_article on public.blog_comments(post_slug,status,created_at desc);
create index comments_moderation on public.blog_comments(status,created_at desc);
alter table public.blog_comments enable row level security;
revoke all on public.blog_comments from public, anon, authenticated;
grant select, insert(post_slug, display_name, body) on public.blog_comments to anon, authenticated;
grant update(status), delete on public.blog_comments to authenticated;
create policy submit_pending on public.blog_comments for insert to anon,authenticated
  with check (status = 'pending');
create policy read_published on public.blog_comments for select to anon,authenticated
  using (status = 'approved');
create policy moderate_comments on public.blog_comments for all to authenticated
  using ((select auth.jwt())->'app_metadata'->>'role' = 'pest_admin')
  with check ((select auth.jwt())->'app_metadata'->>'role' = 'pest_admin');
notify pgrst, 'reload schema';
