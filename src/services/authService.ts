import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { UserProfile, ArtisanProfile, UserRole } from '../types';

export interface SignUpBuyerParams {
  email: string;
  password?: string;
  fullName: string;
  phone?: string;
}

export interface SignUpArtisanParams {
  email: string;
  password?: string;
  fullName: string;
  businessName: string;
  phone: string;
  region: string;
  districtVillage: string;
  craftSpeciality: string;
  bioStory: string;
}

export const authService = {
  /**
   * Register a new buyer with Supabase Auth & create profile
   */
  async signUpBuyer({ email, password = 'password123', fullName, phone }: SignUpBuyerParams) {
    if (!supabase || !isSupabaseConfigured) return null;

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: 'buyer' as UserRole,
          phone: phone || ''
        }
      }
    });

    if (authError) throw authError;

    if (authData.user) {
      // Ensure profile row exists
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authData.user.id)
        .single();

      return { user: authData.user, profile };
    }

    return null;
  },

  /**
   * Register a new artisan with Supabase Auth, Profile, and ArtisanProfile
   */
  async signUpArtisan(params: SignUpArtisanParams) {
    if (!supabase || !isSupabaseConfigured) return null;

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: params.email,
      password: params.password || 'password123',
      options: {
        data: {
          full_name: params.fullName,
          role: 'artisan' as UserRole,
          phone: params.phone
        }
      }
    });

    if (authError) throw authError;

    if (authData.user) {
      // Upsert profile
      await supabase.from('profiles').upsert({
        id: authData.user.id,
        email: params.email,
        full_name: params.fullName,
        role: 'artisan',
        phone: params.phone
      });

      // Create artisan profile linked to profile_id
      const { data: artisanProfile, error: artisanError } = await supabase
        .from('artisan_profiles')
        .insert({
          profile_id: authData.user.id,
          business_name: params.businessName || params.fullName,
          craft_speciality: params.craftSpeciality,
          region: params.region,
          district_village: params.districtVillage,
          tagline: `Traditional artisan preserving ${params.craftSpeciality}`,
          bio_story: params.bioStory,
          contact_email: params.email,
          contact_phone: params.phone,
          avatar_url: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400',
          cover_image_url: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?auto=format&fit=crop&q=80&w=1200',
          accepts_custom_orders: true,
          is_verified: false,
          is_featured: false,
          onboarding_status: 'approved'
        })
        .select()
        .single();

      if (artisanError) {
        console.warn('Could not insert artisan_profile row:', artisanError);
      }

      return { user: authData.user, artisanProfile };
    }

    return null;
  },

  /**
   * Sign In with Email and Password
   */
  async signIn(email: string, password = 'password123') {
    if (!supabase || !isSupabaseConfigured) return null;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    return data;
  },

  /**
   * Sign Out
   */
  async signOut() {
    if (!supabase || !isSupabaseConfigured) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  /**
   * Send Password Reset Email
   */
  async resetPassword(email: string) {
    if (!supabase || !isSupabaseConfigured) return;
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`
    });
    if (error) throw error;
  },

  /**
   * Get current authenticated user profile
   */
  async getCurrentProfile(): Promise<UserProfile | null> {
    if (!supabase || !isSupabaseConfigured) return null;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (!profile) return null;

    return {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      role: profile.role as UserRole,
      phone: profile.phone,
      avatarUrl: profile.avatar_url,
      createdAt: profile.created_at
    };
  },

  /**
   * Get artisan profile by user profile ID
   */
  async getArtisanProfileByUserId(userId: string): Promise<ArtisanProfile | null> {
    if (!supabase || !isSupabaseConfigured) return null;

    const { data, error } = await supabase
      .from('artisan_profiles')
      .select('*')
      .eq('profile_id', userId)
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
      avatarUrl: data.avatar_url || '',
      coverImageUrl: data.cover_image_url || '',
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
   * Update profile fields
   */
  async updateProfile(userId: string, updates: Partial<UserProfile>) {
    if (!supabase || !isSupabaseConfigured) return;

    const payload: any = {};
    if (updates.fullName !== undefined) payload.full_name = updates.fullName;
    if (updates.phone !== undefined) payload.phone = updates.phone;
    if (updates.avatarUrl !== undefined) payload.avatar_url = updates.avatarUrl;

    const { error } = await supabase
      .from('profiles')
      .update(payload)
      .eq('id', userId);

    if (error) throw error;
  },

  /**
   * Update artisan profile
   */
  async updateArtisanProfile(artisanId: string, updates: Partial<ArtisanProfile>) {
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
    if (updates.acceptsCustomOrders !== undefined) payload.accepts_custom_orders = updates.acceptsCustomOrders;

    const { error } = await supabase
      .from('artisan_profiles')
      .update(payload)
      .eq('id', artisanId);

    if (error) throw error;
  }
};