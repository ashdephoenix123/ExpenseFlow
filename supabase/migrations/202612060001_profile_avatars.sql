-- Each account has one image at <auth user id>/avatar.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', false, 5242880, array['image/*'])
on conflict (id) do update
set public = false,
    file_size_limit = least(storage.buckets.file_size_limit, excluded.file_size_limit),
    allowed_mime_types = coalesce(storage.buckets.allowed_mime_types, excluded.allowed_mime_types);

create policy "Manage own profile avatar"
on storage.objects for all to authenticated
using (bucket_id = 'avatars' and name = ((select auth.uid())::text || '/avatar'))
with check (bucket_id = 'avatars' and name = ((select auth.uid())::text || '/avatar'));
