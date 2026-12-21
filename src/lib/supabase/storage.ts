import type { SupabaseClient } from "@supabase/supabase-js";

export const BUCKETS = {
  publicMedia: "public-media",
  privateMedia: "private-media",
} as const;

export async function uploadPublicMedia(
  supabase: SupabaseClient,
  path: string,
  file: File
) {
  const { data, error } = await supabase.storage
    .from(BUCKETS.publicMedia)
    .upload(path, file, { upsert: true });

  if (error) throw error;

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKETS.publicMedia).getPublicUrl(data.path);

  return publicUrl;
}

export async function uploadPrivateMedia(
  supabase: SupabaseClient,
  path: string,
  file: File
) {
  const { data, error } = await supabase.storage
    .from(BUCKETS.privateMedia)
    .upload(path, file, { upsert: true });

  if (error) throw error;

  return data.path;
}

export async function getSignedPrivateMediaUrl(
  supabase: SupabaseClient,
  path: string,
  expiresInSeconds = 60 * 60
) {
  const { data, error } = await supabase.storage
    .from(BUCKETS.privateMedia)
    .createSignedUrl(path, expiresInSeconds);

  if (error) throw error;

  return data.signedUrl;
}
