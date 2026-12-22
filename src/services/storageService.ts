import { supabase, isSupabaseConfigured } from '../lib/supabase';

export type StorageBucket = 'artisan-profiles' | 'product-media' | 'review-media' | 'custom-order-media';

export const storageService = {
  /**
   * Upload file to Supabase storage bucket
   */
  async uploadFile(bucket: StorageBucket, path: string, file: File | Blob): Promise<string> {
    if (!supabase || !isSupabaseConfigured) {
      throw new Error('Supabase is not configured');
    }

    const cleanPath = path.replace(/^\/+/, '');
    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(cleanPath, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(cleanPath);

    return data.publicUrl;
  },

  /**
   * Convert base64 data URL to Blob and upload
   */
  async uploadDataUrl(bucket: StorageBucket, path: string, dataUrl: string): Promise<string> {
    if (!dataUrl.startsWith('data:')) {
      return dataUrl; // Already a remote URL
    }

    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return this.uploadFile(bucket, path, blob);
  },

  /**
   * Get public URL for a file in a bucket
   */
  getPublicUrl(bucket: StorageBucket, path: string): string {
    if (!supabase || !isSupabaseConfigured) return '';
    const cleanPath = path.replace(/^\/+/, '');
    const { data } = supabase.storage.from(bucket).getPublicUrl(cleanPath);
    return data.publicUrl;
  }
};