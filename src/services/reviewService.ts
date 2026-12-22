import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { ProductReview } from '../types';

export const reviewService = {
  /**
   * Fetch reviews for a specific product
   */
  async fetchReviewsByProduct(productId: string): Promise<ProductReview[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    const { data, error } = await supabase
      .from('product_reviews')
      .select('*')
      .eq('product_id', productId)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Error fetching reviews:', error);
      return [];
    }

    return (data || []).map(r => ({
      id: r.id,
      orderId: r.order_id,
      productId: r.product_id,
      buyerId: r.buyer_id,
      buyerName: r.buyer_name,
      rating: r.rating,
      reviewText: r.review_text,
      images: r.images || [],
      videoUrl: r.video_url,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));
  },

  /**
   * Create a verified buyer review
   */
  async createReview(review: Omit<ProductReview, 'id' | 'createdAt'>): Promise<ProductReview> {
    if (!supabase || !isSupabaseConfigured) {
      throw new Error('Supabase is not configured');
    }

    const { data, error } = await supabase
      .from('product_reviews')
      .insert({
        order_id: review.orderId,
        product_id: review.productId,
        buyer_id: review.buyerId,
        buyer_name: review.buyerName,
        rating: review.rating,
        review_text: review.reviewText,
        images: review.images,
        video_url: review.videoUrl
      })
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      orderId: data.order_id,
      productId: data.product_id,
      buyerId: data.buyer_id,
      buyerName: data.buyer_name,
      rating: data.rating,
      reviewText: data.review_text,
      images: data.images || [],
      videoUrl: data.video_url,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    };
  },

  /**
   * Update existing review
   */
  async updateReview(id: string, updates: Partial<ProductReview>) {
    if (!supabase || !isSupabaseConfigured) return;

    const payload: any = {};
    if (updates.rating !== undefined) payload.rating = updates.rating;
    if (updates.reviewText !== undefined) payload.review_text = updates.reviewText;
    if (updates.images !== undefined) payload.images = updates.images;
    if (updates.videoUrl !== undefined) payload.video_url = updates.videoUrl;

    const { error } = await supabase
      .from('product_reviews')
      .update(payload)
      .eq('id', id);

    if (error) throw error;
  },

  /**
   * Check if a buyer is eligible to review a product
   */
  async canReviewProduct(buyerId: string, productId: string, orderId: string): Promise<boolean> {
    if (!supabase || !isSupabaseConfigured) return false;

    // Check if order exists, is delivered, and contains the product
    const { data: order } = await supabase
      .from('orders')
      .select('status, buyer_id')
      .eq('id', orderId)
      .eq('buyer_id', buyerId)
      .eq('status', 'delivered')
      .maybeSingle();

    if (!order) return false;

    // Check if review already exists
    const { data: existingReview } = await supabase
      .from('product_reviews')
      .select('id')
      .eq('order_id', orderId)
      .eq('product_id', productId)
      .maybeSingle();

    return !existingReview;
  }
};