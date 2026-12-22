import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Product } from '../types';

export interface ProductFilters {
  category?: string;
  region?: string;
  craftType?: string;
  status?: string;
  artisanId?: string;
  search?: string;
}

export const productService = {
  /**
   * Fetch all active/published products with optional filters
   */
  async fetchProducts(filters?: ProductFilters): Promise<Product[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    let query = supabase
      .from('products')
      .select(`
        *,
        artisan:artisan_id (
          id,
          business_name,
          region
        )
      `)
      .order('created_at', { ascending: false });

    if (filters?.status) {
      query = query.eq('status', filters.status);
    } else {
      query = query.eq('status', 'active');
    }

    if (filters?.category) {
      query = query.eq('category', filters.category);
    }

    if (filters?.region) {
      query = query.eq('region', filters.region);
    }

    if (filters?.artisanId) {
      query = query.eq('artisan_id', filters.artisanId);
    }

    if (filters?.search) {
      query = query.or(`title.ilike.%${filters.search}%,craft_type.ilike.%${filters.search}%,short_description.ilike.%${filters.search}%`);
    }

    const { data, error } = await query;
    if (error) {
      console.warn('Error fetching products from Supabase:', error);
      return [];
    }

    return (data || []).map(row => ({
      id: row.id,
      artisanId: row.artisan_id,
      artisanName: row.artisan?.business_name || 'Master Artisan',
      artisanRegion: row.artisan?.region || row.region,
      title: row.title,
      shortDescription: row.short_description,
      fullDescription: row.full_description,
      category: row.category,
      craftType: row.craft_type,
      region: row.region,
      materials: row.materials || [],
      techniques: row.techniques || [],
      dimensions: row.dimensions,
      approxMakingTime: row.approx_making_time,
      careInstructions: row.care_instructions,
      productStory: row.product_story,
      craftHistory: row.craft_history,
      artisanNote: row.artisan_note,
      price: Number(row.price),
      priceExplanation: row.price_breakdown,
      stock: row.stock,
      isCustomizable: row.is_customizable,
      customizationOptions: row.customization_options,
      images: row.images || [],
      videoUrl: row.video_url,
      status: row.status,
      isFeatured: row.is_featured,
      createdAt: row.created_at
    }));
  },

  /**
   * Fetch single product by UUID
   */
  async fetchProductById(id: string): Promise<Product | null> {
    if (!supabase || !isSupabaseConfigured) return null;

    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        artisan:artisan_id (
          id,
          business_name,
          region
        )
      `)
      .eq('id', id)
      .maybeSingle();

    if (error || !data) return null;

    return {
      id: data.id,
      artisanId: data.artisan_id,
      artisanName: data.artisan?.business_name || 'Master Artisan',
      artisanRegion: data.artisan?.region || data.region,
      title: data.title,
      shortDescription: data.short_description,
      fullDescription: data.full_description,
      category: data.category,
      craftType: data.craft_type,
      region: data.region,
      materials: data.materials || [],
      techniques: data.techniques || [],
      dimensions: data.dimensions,
      approxMakingTime: data.approx_making_time,
      careInstructions: data.care_instructions,
      productStory: data.product_story,
      craftHistory: data.craft_history,
      artisanNote: data.artisan_note,
      price: Number(data.price),
      priceExplanation: data.price_breakdown,
      stock: data.stock,
      isCustomizable: data.is_customizable,
      customizationOptions: data.customization_options,
      images: data.images || [],
      videoUrl: data.video_url,
      status: data.status,
      isFeatured: data.is_featured,
      createdAt: data.created_at
    };
  },

  /**
   * Create a new product listing (for artisans)
   */
  async createProduct(product: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
    if (!supabase || !isSupabaseConfigured) {
      throw new Error('Supabase is not configured');
    }

    const { data, error } = await supabase
      .from('products')
      .insert({
        artisan_id: product.artisanId,
        title: product.title,
        short_description: product.shortDescription,
        full_description: product.fullDescription,
        category: product.category,
        craft_type: product.craftType,
        region: product.region,
        materials: product.materials,
        techniques: product.techniques,
        dimensions: product.dimensions,
        approx_making_time: product.approxMakingTime,
        care_instructions: product.careInstructions,
        product_story: product.productStory,
        craft_history: product.craftHistory,
        price: product.price,
        price_breakdown: product.priceExplanation,
        stock: product.stock,
        is_customizable: product.isCustomizable,
        customization_options: product.customizationOptions,
        images: product.images,
        video_url: product.videoUrl,
        status: product.status || 'active',
        is_featured: product.isFeatured || false
      })
      .select(`
        *,
        artisan:artisan_id (
          id,
          business_name,
          region
        )
      `)
      .single();

    if (error) throw error;

    return {
      id: data.id,
      artisanId: data.artisan_id,
      artisanName: data.artisan?.business_name || product.artisanName,
      artisanRegion: data.artisan?.region || product.artisanRegion,
      title: data.title,
      shortDescription: data.short_description,
      fullDescription: data.full_description,
      category: data.category,
      craftType: data.craft_type,
      region: data.region,
      materials: data.materials || [],
      techniques: data.techniques || [],
      dimensions: data.dimensions,
      approxMakingTime: data.approx_making_time,
      careInstructions: data.care_instructions,
      productStory: data.product_story,
      craftHistory: data.craft_history,
      artisanNote: data.artisan_note,
      price: Number(data.price),
      priceExplanation: data.price_breakdown,
      stock: data.stock,
      isCustomizable: data.is_customizable,
      customizationOptions: data.customization_options,
      images: data.images || [],
      videoUrl: data.video_url,
      status: data.status,
      isFeatured: data.is_featured,
      createdAt: data.created_at
    };
  },

  /**
   * Update an existing product
   */
  async updateProduct(id: string, updates: Partial<Product>) {
    if (!supabase || !isSupabaseConfigured) return;

    const payload: any = {};
    if (updates.title !== undefined) payload.title = updates.title;
    if (updates.shortDescription !== undefined) payload.short_description = updates.shortDescription;
    if (updates.fullDescription !== undefined) payload.full_description = updates.fullDescription;
    if (updates.category !== undefined) payload.category = updates.category;
    if (updates.craftType !== undefined) payload.craft_type = updates.craftType;
    if (updates.region !== undefined) payload.region = updates.region;
    if (updates.materials !== undefined) payload.materials = updates.materials;
    if (updates.techniques !== undefined) payload.techniques = updates.techniques;
    if (updates.dimensions !== undefined) payload.dimensions = updates.dimensions;
    if (updates.approxMakingTime !== undefined) payload.approx_making_time = updates.approxMakingTime;
    if (updates.careInstructions !== undefined) payload.care_instructions = updates.careInstructions;
    if (updates.productStory !== undefined) payload.product_story = updates.productStory;
    if (updates.craftHistory !== undefined) payload.craft_history = updates.craftHistory;
    if (updates.price !== undefined) payload.price = updates.price;
    if (updates.priceExplanation !== undefined) payload.price_breakdown = updates.priceExplanation;
    if (updates.stock !== undefined) payload.stock = updates.stock;
    if (updates.isCustomizable !== undefined) payload.is_customizable = updates.isCustomizable;
    if (updates.customizationOptions !== undefined) payload.customization_options = updates.customizationOptions;
    if (updates.images !== undefined) payload.images = updates.images;
    if (updates.videoUrl !== undefined) payload.video_url = updates.videoUrl;
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.isFeatured !== undefined) payload.is_featured = updates.isFeatured;

    const { error } = await supabase
      .from('products')
      .update(payload)
      .eq('id', id);

    if (error) throw error;
  },

  /**
   * Delete product
   */
  async deleteProduct(id: string) {
    if (!supabase || !isSupabaseConfigured) return;

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw error;
  },

  /**
   * Fetch categories from database
   */
  async fetchCategories() {
    if (!supabase || !isSupabaseConfigured) return [];
    const { data } = await supabase.from('categories').select('*').order('display_order');
    return data || [];
  },

  /**
   * Fetch regions from database
   */
  async fetchRegions() {
    if (!supabase || !isSupabaseConfigured) return [];
    const { data } = await supabase.from('regions').select('*').order('name');
    return data || [];
  }
};