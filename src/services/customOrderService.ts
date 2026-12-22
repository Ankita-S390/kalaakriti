import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { CustomOrderRequest, CustomRequestStatus } from '../types';

export const customOrderService = {
  /**
   * Submit a custom order request
   */
  async createCustomOrderRequest(
    req: Omit<CustomOrderRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>
  ): Promise<CustomOrderRequest> {
    if (!supabase || !isSupabaseConfigured) {
      throw new Error('Supabase is not configured');
    }

    const { data, error } = await supabase
      .from('custom_order_requests')
      .insert({
        product_id: req.productId,
        artisan_id: req.artisanId,
        buyer_id: req.buyerId,
        buyer_name: req.buyerName,
        buyer_email: req.buyerEmail,
        buyer_phone: req.buyerPhone,
        description: req.description,
        preferred_color: req.preferredColor,
        preferred_size: req.preferredSize,
        quantity: req.quantity || 1,
        personalization_details: req.personalizationDetails,
        reference_image_url: req.referenceImageUrl,
        preferred_deadline: req.preferredDeadline,
        buyer_notes: req.buyerNotes,
        status: 'submitted'
      })
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      productId: data.product_id,
      productTitle: req.productTitle,
      artisanId: data.artisan_id,
      artisanName: req.artisanName,
      buyerId: data.buyer_id,
      buyerName: data.buyer_name,
      buyerEmail: data.buyer_email,
      buyerPhone: data.buyer_phone,
      description: data.description,
      preferredColor: data.preferred_color,
      preferredSize: data.preferred_size,
      quantity: data.quantity,
      personalizationDetails: data.personalization_details,
      referenceImageUrl: data.reference_image_url,
      preferredDeadline: data.preferred_deadline,
      buyerNotes: data.buyer_notes,
      quotedPrice: data.quoted_price ? Number(data.quoted_price) : undefined,
      estimatedDays: data.estimated_days,
      artisanMessage: data.artisan_message,
      status: data.status as CustomRequestStatus,
      createdAt: data.created_at,
      updatedAt: data.updated_at
    };
  },

  /**
   * Fetch custom orders for a buyer
   */
  async fetchCustomOrdersByBuyer(buyerId: string): Promise<CustomOrderRequest[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    const { data, error } = await supabase
      .from('custom_order_requests')
      .select(`
        *,
        artisan:artisan_id (
          id,
          business_name
        ),
        product:product_id (
          id,
          title
        )
      `)
      .eq('buyer_id', buyerId)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Error fetching buyer custom requests:', error);
      return [];
    }

    return (data || []).map(d => ({
      id: d.id,
      productId: d.product_id,
      productTitle: d.product?.title,
      artisanId: d.artisan_id,
      artisanName: d.artisan?.business_name || 'Master Artisan',
      buyerId: d.buyer_id,
      buyerName: d.buyer_name,
      buyerEmail: d.buyer_email,
      buyerPhone: d.buyer_phone,
      description: d.description,
      preferredColor: d.preferred_color,
      preferredSize: d.preferred_size,
      quantity: d.quantity,
      personalizationDetails: d.personalization_details,
      referenceImageUrl: d.reference_image_url,
      preferredDeadline: d.preferred_deadline,
      buyerNotes: d.buyer_notes,
      quotedPrice: d.quoted_price ? Number(d.quoted_price) : undefined,
      estimatedDays: d.estimated_days,
      artisanMessage: d.artisan_message,
      status: d.status as CustomRequestStatus,
      createdAt: d.created_at,
      updatedAt: d.updated_at
    }));
  },

  /**
   * Fetch custom orders for an artisan
   */
  async fetchCustomOrdersByArtisan(artisanId: string): Promise<CustomOrderRequest[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    const { data, error } = await supabase
      .from('custom_order_requests')
      .select(`
        *,
        artisan:artisan_id (
          id,
          business_name
        ),
        product:product_id (
          id,
          title
        )
      `)
      .eq('artisan_id', artisanId)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Error fetching artisan custom requests:', error);
      return [];
    }

    return (data || []).map(d => ({
      id: d.id,
      productId: d.product_id,
      productTitle: d.product?.title,
      artisanId: d.artisan_id,
      artisanName: d.artisan?.business_name || 'Master Artisan',
      buyerId: d.buyer_id,
      buyerName: d.buyer_name,
      buyerEmail: d.buyer_email,
      buyerPhone: d.buyer_phone,
      description: d.description,
      preferredColor: d.preferred_color,
      preferredSize: d.preferred_size,
      quantity: d.quantity,
      personalizationDetails: d.personalization_details,
      referenceImageUrl: d.reference_image_url,
      preferredDeadline: d.preferred_deadline,
      buyerNotes: d.buyer_notes,
      quotedPrice: d.quoted_price ? Number(d.quoted_price) : undefined,
      estimatedDays: d.estimated_days,
      artisanMessage: d.artisan_message,
      status: d.status as CustomRequestStatus,
      createdAt: d.created_at,
      updatedAt: d.updated_at
    }));
  },

  /**
   * Update custom order request status, quotation, or response
   */
  async updateCustomOrderStatus(
    id: string,
    status: CustomRequestStatus,
    quotedPrice?: number,
    estimatedDays?: number,
    artisanMessage?: string
  ) {
    if (!supabase || !isSupabaseConfigured) return;

    const payload: any = { status };
    if (quotedPrice !== undefined) payload.quoted_price = quotedPrice;
    if (estimatedDays !== undefined) payload.estimated_days = estimatedDays;
    if (artisanMessage !== undefined) payload.artisan_message = artisanMessage;

    const { error } = await supabase
      .from('custom_order_requests')
      .update(payload)
      .eq('id', id);

    if (error) throw error;
  }
};