import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface AssistanceRequest {
  id: string;
  artisanName: string;
  phoneNumber: string;
  region: string;
  craftType: string;
  details: string;
  status: 'pending' | 'contacted' | 'resolved';
  createdAt: string;
}

export const assistanceService = {
  /**
   * Submit an assisted listing / curator help request
   */
  async submitAssistanceRequest(data: Omit<AssistanceRequest, 'id' | 'status' | 'createdAt'>): Promise<void> {
    if (!supabase || !isSupabaseConfigured) return;

    const { error } = await supabase
      .from('assistance_requests')
      .insert({
        artisan_name: data.artisanName,
        phone_number: data.phoneNumber,
        region: data.region,
        craft_type: data.craftType,
        details: data.details,
        status: 'pending'
      });

    if (error) throw error;
  },

  /**
   * Fetch assistance requests (Admin only)
   */
  async fetchAssistanceRequests(): Promise<AssistanceRequest[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    const { data, error } = await supabase
      .from('assistance_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Error fetching assistance requests:', error);
      return [];
    }

    return (data || []).map(r => ({
      id: r.id,
      artisanName: r.artisan_name,
      phoneNumber: r.phone_number,
      region: r.region,
      craftType: r.craft_type,
      details: r.details || '',
      status: r.status,
      createdAt: r.created_at
    }));
  },

  /**
   * Update request status (Admin only)
   */
  async updateAssistanceStatus(id: string, status: AssistanceRequest['status']): Promise<void> {
    if (!supabase || !isSupabaseConfigured) return;

    const { error } = await supabase
      .from('assistance_requests')
      .update({ status })
      .eq('id', id);

    if (error) throw error;
  }
};