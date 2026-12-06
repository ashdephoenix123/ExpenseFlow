import type { User } from '@supabase/supabase-js';
import { File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync } from 'expo-image-picker';
import 'react-native-get-random-values';
import { v4 as uuid } from 'uuid';
import { supabase } from './supabase';

export interface FeedPost {
  id: string;
  createdAt: string;
  imageUrl: string;
  caption: string;
  user: { name: string; avatarUrl?: string };
}
export const PAGE_SIZE = 15;
const media = supabase.storage.from('post-images');

export function authorName(user: User) {
  return String(user.user_metadata?.name || user.user_metadata?.full_name || '').trim() || 'ExpenseFlow member';
}

async function jpeg(uri: string, width: number) {
  const context = ImageManipulator.manipulate(uri);
  try {
    context.resize({ width });
    const image = await context.renderAsync();
    try {
      const result = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.85 });
      return new File(result.uri);
    } finally {
      image.release();
    }
  } finally {
    context.release();
  }
}

export async function pickPostPhoto() {
  const selection = await launchImageLibraryAsync({
    mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 1,
  });
  if (selection.canceled) return null;
  const photo = selection.assets[0];
  return (await jpeg(photo.uri, Math.min(photo.width || 1440, 1440))).uri;
}

async function upload(path: string, file: File) {
  const { error } = await media.upload(path, await file.arrayBuffer(), {
    upsert: true, contentType: 'image/jpeg', cacheControl: '0',
  });
  if (error) throw error;
}

async function uploadThumbnail(userId: string, uri: string) {
  const thumbnail = await jpeg(uri, 128);
  try {
    await upload(userId + '/author.jpg', thumbnail);
  } finally {
    thumbnail.delete();
  }
}

export async function syncAuthorPhoto(userId: string, uri: string) {
  const { data, error } = await supabase.from('post_authors').select('user_id').eq('user_id', userId).maybeSingle();
  if (error) throw error;
  if (!data) return;
  await uploadThumbnail(userId, uri);
  const updated = await supabase.from('post_authors').update({ has_avatar: true }).eq('user_id', userId);
  if (updated.error) throw updated.error;
}

export async function savedAvatarUrl(userId: string) {
  const avatars = supabase.storage.from('avatars');
  const listed = await avatars.list(userId, { search: 'avatar' });
  if (listed.error) throw listed.error;
  if (!listed.data.some(item => item.name === 'avatar')) return undefined;
  const signed = await avatars.createSignedUrl(userId + '/avatar', 3600);
  if (signed.error) throw signed.error;
  return signed.data.signedUrl;
}

export async function publishPost(user: User, id: string, uri: string, caption: string) {
  const path = user.id + '/' + id + '.jpg';
  const existing = await supabase.from('posts').select('id').eq('id', id).maybeSingle();
  if (existing.error) throw existing.error;
  if (existing.data) return;
  const avatarUrl = await savedAvatarUrl(user.id);
  if (avatarUrl) {
    const cached = new File(Paths.cache, uuid() + '.img');
    try {
      await File.downloadFileAsync(avatarUrl, cached);
      await uploadThumbnail(user.id, cached.uri);
    } finally {
      if (cached.exists) cached.delete();
    }
  }
  await upload(path, new File(uri));
  const author = await supabase.from('post_authors').upsert({
    user_id: user.id, display_name: authorName(user), has_avatar: Boolean(avatarUrl),
  });
  if (author.error) throw author.error;
  const post = await supabase.from('posts').upsert({
    id, user_id: user.id, image_path: path, caption: caption.trim(),
  }, { onConflict: 'id', ignoreDuplicates: true });
  if (post.error) throw post.error;
}

export function newPostId() { return uuid(); }

export async function loadPosts(after?: FeedPost): Promise<FeedPost[]> {
  let query = supabase.from('posts')
    .select('id,user_id,created_at,caption,image_path,post_authors!inner(display_name,has_avatar)')
    .order('created_at', { ascending: false }).order('id', { ascending: false }).limit(PAGE_SIZE);
  if (after) query = query.or(`created_at.lt.${after.createdAt},and(created_at.eq.${after.createdAt},id.lt.${after.id})`);
  const { data, error } = await query.overrideTypes<{
    id: string; user_id: string; created_at: string; caption: string; image_path: string;
    post_authors: { display_name: string; has_avatar: boolean };
  }[], { merge: false }>();
  if (error) throw error;
  if (!data.length) return [];
  const paths = new Set<string>();
  for (const row of data) {
    paths.add(row.image_path);
    if (row.post_authors.has_avatar) paths.add(row.user_id + '/author.jpg');
  }
  const signed = await media.createSignedUrls([...paths], 86400);
  if (signed.error) throw signed.error;
  const urls = new Map(signed.data.map(item => [item.path, item.signedUrl]));
  return data.map(row => {
    const imageUrl = urls.get(row.image_path);
    if (!imageUrl) throw new Error('Could not load a post image.');
    return {
      id: row.id, createdAt: row.created_at, caption: row.caption, imageUrl,
      user: { name: row.post_authors.display_name, avatarUrl: urls.get(row.user_id + '/author.jpg') },
    };
  });
}

export async function removePostMedia(userId: string) {
  while (true) {
    const { data, error } = await media.list(userId, { limit: 100 });
    if (error) throw error;
    if (!data.length) return;
    const removed = await media.remove(data.map(item => userId + '/' + item.name));
    if (removed.error) throw removed.error;
    if (!removed.data.length) throw new Error('Could not remove post images.');
  }
}
