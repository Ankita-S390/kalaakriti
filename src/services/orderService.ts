import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Order, OrderItem } from '../types';

export const orderService = {
  /**
   * Create an order with order items
   */
  async createOrder(order: Omit<Order, 'id' | 'createdAt'>): Promise<Order> {
    if (!supabase || !isSupabaseConfigured) {
      throw new Error('Supabase is not configured');
    }

    const orderNumber = `KK-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    // 1. Insert order
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert({
        buyer_id: order.buyerId,
        order_number: orderNumber,
        total_amount: order.totalAmount,
        status: order.status || 'placed',
        shipping_address: order.shippingAddress
      })
      .select()
      .single();

    if (orderError) throw orderError;

    // 2. Insert order items
    const itemsToInsert = order.items.map(item => ({
      order_id: orderData.id,
      product_id: item.productId,
      artisan_id: item.artisanId,
      title: item.title,
      price: item.price,
      quantity: item.quantity,
      image_url: item.imageUrl
    }));

    const { data: itemRows, error: itemsError } = await supabase
      .from('order_items')
      .insert(itemsToInsert)
      .select();

    if (itemsError) throw itemsError;

    return {
      id: orderData.id,
      buyerId: orderData.buyer_id,
      totalAmount: Number(orderData.total_amount),
      status: orderData.status,
      shippingAddress: orderData.shipping_address,
      createdAt: orderData.created_at,
      deliveredAt: orderData.delivered_at,
      items: (itemRows || []).map(row => ({
        productId: row.product_id,
        title: row.title,
        price: Number(row.price),
        quantity: row.quantity,
        imageUrl: row.image_url,
        artisanId: row.artisan_id,
        artisanName: ''
      }))
    };
  },

  /**
   * Fetch orders for a buyer
   */
  async fetchOrdersByBuyer(buyerId: string): Promise<Order[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    const { data: orders, error } = await supabase
      .from('orders')
      .select(`
        *,
        items:order_items (
          id,
          product_id,
          title,
          price,
          quantity,
          image_url,
          artisan_id
        )
      `)
      .eq('buyer_id', buyerId)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Error fetching buyer orders:', error);
      return [];
    }

    return (orders || []).map(o => ({
      id: o.id,
      buyerId: o.buyer_id,
      totalAmount: Number(o.total_amount),
      status: o.status,
      shippingAddress: o.shipping_address,
      createdAt: o.created_at,
      deliveredAt: o.delivered_at,
      items: (o.items || []).map((it: any) => ({
        productId: it.product_id,
        title: it.title,
        price: Number(it.price),
        quantity: it.quantity,
        imageUrl: it.image_url,
        artisanId: it.artisan_id,
        artisanName: ''
      }))
    }));
  },

  /**
   * Fetch orders containing creations of a specific artisan
   */
  async fetchOrdersByArtisan(artisanId: string): Promise<Order[]> {
    if (!supabase || !isSupabaseConfigured) return [];

    // Query order_items where artisan_id matches
    const { data: itemRows, error: itemsError } = await supabase
      .from('order_items')
      .select(`
        *,
        order:order_id (
          id,
          buyer_id,
          total_amount,
          status,
          shipping_address,
          created_at,
          delivered_at
        )
      `)
      .eq('artisan_id', artisanId);

    if (itemsError) {
      console.warn('Error fetching artisan order items:', itemsError);
      return [];
    }

    // Group items by order
    const orderMap = new Map<string, Order>();

    (itemRows || []).forEach(row => {
      if (!row.order) return;
      const orderId = row.order.id;

      if (!orderMap.has(orderId)) {
        orderMap.set(orderId, {
          id: row.order.id,
          buyerId: row.order.buyer_id,
          totalAmount: Number(row.order.total_amount),
          status: row.order.status,
          shippingAddress: row.order.shipping_address,
          createdAt: row.order.created_at,
          deliveredAt: row.order.delivered_at,
          items: []
        });
      }

      orderMap.get(orderId)!.items.push({
        productId: row.product_id,
        title: row.title,
        price: Number(row.price),
        quantity: row.quantity,
        imageUrl: row.image_url,
        artisanId: row.artisan_id,
        artisanName: ''
      });
    });

    return Array.from(orderMap.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  /**
   * Update order status (e.g. to 'delivered' by an artisan)
   */
  async updateOrderStatus(orderId: string, status: Order['status']) {
    if (!supabase || !isSupabaseConfigured) return;

    const payload: any = { status };
    if (status === 'delivered') {
      payload.delivered_at = new Date().toISOString();
    }

    const { error } = await supabase
      .from('orders')
      .update(payload)
      .eq('id', orderId);

    if (error) throw error;
  }
};