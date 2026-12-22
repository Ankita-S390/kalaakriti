import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { ArtisanProfile } from '../types';

export const artisanService = {
  /**
   * Fetch all approved artisans
   */
  async fetchArtisans(): Promise<ArtisanProfile[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    const { data, error } = await supabase
      .from('artisan_profiles')
      .select('*')
      .order('is_featured', { ascending: false });

    if (error) {
      console.warn('Error fetching artisans from Supabase:', error);
      return [];
    }

    return (data || []).map(row => ({
      id: row.id,
      profileId: row.profile_id,
      businessName: row.business_name,
      craftSpeciality: row.craft_speciality,
      region: row.region,
      districtVillage: row.district_village,
      tagline: row.tagline || '',
      bioStory: row.bio_story,
      learningJourney: row.learning_journey || '',
      heritageCommunity: row.heritage_community || '',
      workshopDetails: row.workshop_details || '',
      avatarUrl: row.avatar_url || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400',
      coverImageUrl: row.cover_image_url || 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?auto=format&fit=crop&q=80&w=1200',
      processImages: row.process_images || [],
      processVideoUrl: row.process_video_url,
      acceptsCustomOrders: row.accepts_custom_orders ?? true,
      isVerified: row.is_verified ?? false,
      isFeatured: row.is_featured ?? false,
      joinedYear: row.joined_year || new Date().getFullYear(),
      contactEmail: row.contact_email,
      contactPhone: row.contact_phone
    }));
  },

  /**
   * Fetch single artisan by ID
   */
  async fetchArtisanById(id: string): Promise<ArtisanProfile | null> {
    if (!supabase || !isSupabaseConfigured) return null;

    const { data, error } = await supabase
      .from('artisan_profiles')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error || !data) return null;

    return {
      id: data.id,
      profileId: data.profile_id,
      businessName: data.business_name,
      craftSpeciality: data.craft_speciality,
      region: data.region,
      districtVillage: data.district_village,
      tagline: data.tagline || '',
      bioStory: data.bio_story,
      learningJourney: data.learning_journey || '',
      heritageCommunity: data.heritage_community || '',
      workshopDetails: data.workshop_details || '',
      avatarUrl: data.avatar_url,
      coverImageUrl: data.cover_image_url,
      processImages: data.process_images || [],
      processVideoUrl: data.process_video_url,
      acceptsCustomOrders: data.accepts_custom_orders ?? true,
      isVerified: data.is_verified ?? false,
      isFeatured: data.is_featured ?? false,
      joinedYear: data.joined_year || new Date().getFullYear(),
      contactEmail: data.contact_email,
      contactPhone: data.contact_phone
    };
  },

  /**
   * Update artisan profile details
   */
  async updateArtisan(id: string, updates: Partial<ArtisanProfile>) {
    if (!supabase || !isSupabaseConfigured) return;

    const payload: any = {};
    if (updates.businessName !== undefined) payload.business_name = updates.businessName;
    if (updates.craftSpeciality !== undefined) payload.craft_speciality = updates.craftSpeciality;
    if (updates.region !== undefined) payload.region = updates.region;
    if (updates.districtVillage !== undefined) payload.district_village = updates.districtVillage;
    if (updates.tagline !== undefined) payload.tagline = updates.tagline;
    if (updates.bioStory !== undefined) payload.bio_story = updates.bioStory;
    if (updates.learningJourney !== undefined) payload.learning_journey = updates.learningJourney;
    if (updates.workshopDetails !== undefined) payload.workshop_details = updates.workshopDetails;
    if (updates.avatarUrl !== undefined) payload.avatar_url = updates.avatarUrl;
    if (updates.coverImageUrl !== undefined) payload.cover_image_url = updates.coverImageUrl;
    if (updates.processImages !== undefined) payload.process_images = updates.processImages;
    if (updates.processVideoUrl !== undefined) payload.process_video_url = updates.processVideoUrl;
    if (updates.acceptsCustomOrders !== undefined) payload.accepts_custom_orders = updates.acceptsCustomOrders;
    if (updates.isVerified !== undefined) payload.is_verified = updates.isVerified;
    if (updates.isFeatured !== undefined) payload.is_featured = updates.isFeatured;

    const { error } = await supabase
      .from('artisan_profiles')
      .update(payload)
      .eq('id', id);

    if (error) throw error;
  }
};