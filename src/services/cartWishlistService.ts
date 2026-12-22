import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Product, CartItem } from '../types';

export const cartWishlistService = {
  /**
   * Fetch cart for authenticated buyer
   */
  async fetchCart(buyerId: string): Promise<CartItem[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        quantity,
        product:product_id (
          *,
          artisan:artisan_id (
            id,
            business_name,
            region
          )
        )
      `)
      .eq('buyer_id', buyerId);

    if (error) {
      console.warn('Error fetching cart:', error);
      return [];
    }

    return (data || [])
      .filter(item => item.product)
      .map(item => {
        const p: any = item.product;
        const product: Product = {
          id: p.id,
          artisanId: p.artisan_id,
          artisanName: p.artisan?.business_name || 'Master Artisan',
          artisanRegion: p.artisan?.region || p.region,
          title: p.title,
          shortDescription: p.short_description,
          fullDescription: p.full_description,
          category: p.category,
          craftType: p.craft_type,
          region: p.region,
          materials: p.materials || [],
          techniques: p.techniques || [],
          dimensions: p.dimensions,
          approxMakingTime: p.approx_making_time,
          careInstructions: p.care_instructions,
          productStory: p.product_story,
          craftHistory: p.craft_history,
          artisanNote: p.artisan_note,
          price: Number(p.price),
          priceExplanation: p.price_breakdown,
          stock: p.stock,
          isCustomizable: p.is_customizable,
          customizationOptions: p.customization_options,
          images: p.images || [],
          videoUrl: p.video_url,
          status: p.status,
          isFeatured: p.is_featured,
          createdAt: p.created_at
        };
        return {
          product,
          quantity: item.quantity
        };
      });
  },

  /**
   * Add item to database cart
   */
  async addToCart(buyerId: string, productId: string, quantity = 1) {
    if (!supabase || !isSupabaseConfigured) return;

    // Check existing item
    const { data: existing } = await supabase
      .from('cart_items')
      .select('id, quantity')
      .eq('buyer_id', buyerId)
      .eq('product_id', productId)
      .maybeSingle();

    if (existing) {
      await supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + quantity })
        .eq('id', existing.id);
    } else {
      await supabase
        .from('cart_items')
        .insert({
          buyer_id: buyerId,
          product_id: productId,
          quantity
        });
    }
  },

  /**
   * Update quantity of item in cart
   */
  async updateCartQuantity(buyerId: string, productId: string, quantity: number) {
    if (!supabase || !isSupabaseConfigured) return;

    if (quantity <= 0) {
      await this.removeFromCart(buyerId, productId);
      return;
    }

    await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('buyer_id', buyerId)
      .eq('product_id', productId);
  },

  /**
   * Remove item from cart
   */
  async removeFromCart(buyerId: string, productId: string) {
    if (!supabase || !isSupabaseConfigured) return;

    await supabase
      .from('cart_items')
      .delete()
      .eq('buyer_id', buyerId)
      .eq('product_id', productId);
  },

  /**
   * Clear cart
   */
  async clearCart(buyerId: string) {
    if (!supabase || !isSupabaseConfigured) return;

    await supabase
      .from('cart_items')
      .delete()
      .eq('buyer_id', buyerId);
  },

  /**
   * Fetch wishlist products
   */
  async fetchWishlist(buyerId: string): Promise<Product[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    const { data, error } = await supabase
      .from('wishlist_items')
      .select(`
        product:product_id (
          *,
          artisan:artisan_id (
            id,
            business_name,
            region
          )
        )
      `)
      .eq('buyer_id', buyerId);

    if (error) {
      console.warn('Error fetching wishlist:', error);
      return [];
    }

    return (data || [])
      .filter(item => item.product)
      .map((item: any) => {
        const p = item.product;
        return {
          id: p.id,
          artisanId: p.artisan_id,
          artisanName: p.artisan?.business_name || 'Master Artisan',
          artisanRegion: p.artisan?.region || p.region,
          title: p.title,
          shortDescription: p.short_description,
          fullDescription: p.full_description,
          category: p.category,
          craftType: p.craft_type,
          region: p.region,
          materials: p.materials || [],
          techniques: p.techniques || [],
          dimensions: p.dimensions,
          approxMakingTime: p.approx_making_time,
          careInstructions: p.care_instructions,
          productStory: p.product_story,
          craftHistory: p.craft_history,
          artisanNote: p.artisan_note,
          price: Number(p.price),
          priceExplanation: p.price_breakdown,
          stock: p.stock,
          isCustomizable: p.is_customizable,
          customizationOptions: p.customization_options,
          images: p.images || [],
          videoUrl: p.video_url,
          status: p.status,
          isFeatured: p.is_featured,
          createdAt: p.created_at
        };
      });
  },

  /**
   * Add to wishlist
   */
  async addToWishlist(buyerId: string, productId: string) {
    if (!supabase || !isSupabaseConfigured) return;

    await supabase
      .from('wishlist_items')
      .upsert({
        buyer_id: buyerId,
        product_id: productId
      });
  },

  /**
   * Remove from wishlist
   */
  async removeFromWishlist(buyerId: string, productId: string) {
    if (!supabase || !isSupabaseConfigured) return;

    await supabase
      .from('wishlist_items')
      .delete()
      .eq('buyer_id', buyerId)
      .eq('product_id', productId);
  }
};