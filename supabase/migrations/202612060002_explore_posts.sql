create table public.post_authors (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (length(trim(display_name)) > 0),
  has_avatar boolean not null default false
);

create table public.posts (
  id uuid primary key,
  user_id uuid not null references public.post_authors(user_id) on delete cascade,
  image_path text not null unique check (image_path = user_id::text || '/' || id::text || '.jpg'),
  caption text not null check (caption ~ '[^[:space:]]'),
  created_at timestamptz not null default now()
);
create index posts_feed_idx on public.posts (created_at desc, id desc);

alter table public.post_authors enable row level security;
alter table public.posts enable row level security;
revoke all on public.post_authors, public.posts from anon, authenticated;
grant select, insert, update on public.post_authors to authenticated;
grant select on public.posts to authenticated;
grant insert (id, user_id, image_path, caption) on public.posts to authenticated;

create policy "Read feed authors" on public.post_authors for select to authenticated using (true);
create policy "Create own author profile" on public.post_authors for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy "Update own author profile" on public.post_authors for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Read feed" on public.posts for select to authenticated using (true);
create policy "Publish own posts" on public.posts for insert to authenticated
  with check (user_id = (select auth.uid()) and exists (
    select 1 from storage.objects o where o.bucket_id = 'post-images' and o.name = image_path
  ));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('post-images', 'post-images', false, 10485760, array['image/jpeg']);

create policy "Manage own feed media" on storage.objects for all to authenticated
using (bucket_id = 'post-images' and (storage.foldername(name))[1] = (select auth.uid())::text)
with check (bucket_id = 'post-images' and (storage.foldername(name))[1] = (select auth.uid())::text
  and cardinality(storage.foldername(name)) = 1 and storage.extension(name) = 'jpg');

create policy "Read published feed media" on storage.objects for select to authenticated
using (bucket_id = 'post-images' and (
  exists (select 1 from public.posts p where p.image_path = name)
  or exists (select 1 from public.post_authors a
    where a.has_avatar and name = a.user_id::text || '/author.jpg')
));
