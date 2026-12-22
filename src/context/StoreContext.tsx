import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, ArtisanProfile, CustomOrderRequest, Order, ProductReview } from '../types';
import { mockProducts, mockArtisans, mockCustomRequests, mockOrders, mockReviews } from '../data/mockData';
import { isSupabaseConfigured } from '../lib/supabase';
import { 
  productService, 
  artisanService, 
  orderService, 
  reviewService, 
  customOrderService, 
  assistanceService,
  AssistanceRequest 
} from '../services';

interface StoreContextType {
  products: Product[];
  artisans: ArtisanProfile[];
  customRequests: CustomOrderRequest[];
  orders: Order[];
  reviews: ProductReview[];
  assistanceRequests: AssistanceRequest[];
  isLoading: boolean;
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Promise<Product>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  createCustomOrderRequest: (req: Omit<CustomOrderRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => Promise<CustomOrderRequest>;
  updateCustomOrderStatus: (id: string, status: CustomOrderRequest['status'], quotedPrice?: number, message?: string) => Promise<void>;
  createOrder: (order: Omit<Order, 'id' | 'createdAt'>) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['status'], artisanId?: string) => Promise<{ success: boolean; message?: string }>;
  addReview: (review: Omit<ProductReview, 'id' | 'createdAt'>) => Promise<ProductReview>;
  updateReview: (id: string, updates: Partial<ProductReview>) => Promise<void>;
  getReviewsByProduct: (productId: string) => ProductReview[];
  canReviewProduct: (buyerId: string, productId: string, orderId: string) => boolean;
  submitAssistanceRequest: (data: Omit<AssistanceRequest, 'id' | 'status' | 'createdAt'>) => Promise<void>;
  updateAssistanceStatus: (id: string, status: AssistanceRequest['status']) => Promise<void>;
  updateArtisan: (id: string, updates: Partial<ArtisanProfile>) => Promise<void>;
  getArtisanById: (id: string) => ArtisanProfile | undefined;
  getProductById: (id: string) => Product | undefined;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kalaakriti_products');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return mockProducts; }
    }
    return mockProducts;
  });

  const [artisans, setArtisans] = useState<ArtisanProfile[]>(() => {
    const saved = localStorage.getItem('kalaakriti_artisans');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return mockArtisans; }
    }
    return mockArtisans;
  });

  const [customRequests, setCustomRequests] = useState<CustomOrderRequest[]>(() => {
    const saved = localStorage.getItem('kalaakriti_custom_requests');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return mockCustomRequests; }
    }
    return mockCustomRequests;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('kalaakriti_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return mockOrders; }
    }
    return mockOrders;
  });

  const [reviews, setReviews] = useState<ProductReview[]>(() => {
    const saved = localStorage.getItem('kalaakriti_reviews');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return mockReviews; }
    }
    return mockReviews;
  });

  const [assistanceRequests, setAssistanceRequests] = useState<AssistanceRequest[]>(() => {
    const saved = localStorage.getItem('kalaakriti_assistance_requests');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [
      {
        id: 'ast-1',
        artisanName: 'Bhanu Devi',
        phoneNumber: '+91 97234 11223',
        region: 'Bihar',
        craftType: 'Madhubani Hand Painting on Tussar Silk',
        details: 'Wants assistance photographing and listing 8 family paintings and setting fair prices without intermediaries.',
        status: 'pending',
        createdAt: '2024-11-18T10:00:00Z'
      }
    ];
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Sync with live Supabase Database
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setIsLoading(false);
      return;
    }

    const loadData = async () => {
      try {
        const [dbProducts, dbArtisans, dbAssistance] = await Promise.all([
          productService.fetchProducts(),
          artisanService.fetchArtisans(),
          assistanceService.fetchAssistanceRequests()
        ]);

        if (dbProducts && dbProducts.length > 0) {
          setProducts(dbProducts);
        }

        if (dbArtisans && dbArtisans.length > 0) {
          setArtisans(dbArtisans);
        }

        if (dbAssistance && dbAssistance.length > 0) {
          setAssistanceRequests(dbAssistance);
        }
      } catch (err) {
        console.warn('Initial Supabase fetch error, using cached data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Save to localStorage as resilient offline cache
  useEffect(() => {
    localStorage.setItem('kalaakriti_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('kalaakriti_artisans', JSON.stringify(artisans));
  }, [artisans]);

  useEffect(() => {
    localStorage.setItem('kalaakriti_custom_requests', JSON.stringify(customRequests));
  }, [customRequests]);

  useEffect(() => {
    localStorage.setItem('kalaakriti_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('kalaakriti_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('kalaakriti_assistance_requests', JSON.stringify(assistanceRequests));
  }, [assistanceRequests]);

  const addProduct = async (data: Omit<Product, 'id' | 'createdAt'>): Promise<Product> => {
    try {
      if (isSupabaseConfigured) {
        const created = await productService.createProduct(data);
        setProducts(prev => [created, ...prev]);
        return created;
      }
    } catch (err) {
      console.warn('Supabase addProduct failed, saving to local store:', err);
    }

    const fallbackProduct: Product = {
      ...data,
      id: '22222222-2222-2222-2222-' + Date.now().toString().slice(-12).padStart(12, '0'),
      createdAt: new Date().toISOString()
    };
    setProducts(prev => [fallbackProduct, ...prev]);
    return fallbackProduct;
  };

  const updateProduct = async (id: string, updates: Partial<Product>): Promise<void> => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    if (isSupabaseConfigured) {
      try {
        await productService.updateProduct(id, updates);
      } catch (err) {
        console.warn('Supabase updateProduct error:', err);
      }
    }
  };

  const deleteProduct = async (id: string): Promise<void> => {
    setProducts(prev => prev.filter(p => p.id !== id));
    if (isSupabaseConfigured) {
      try {
        await productService.deleteProduct(id);
      } catch (err) {
        console.warn('Supabase deleteProduct error:', err);
      }
    }
  };

  const createCustomOrderRequest = async (
    req: Omit<CustomOrderRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>
  ): Promise<CustomOrderRequest> => {
    try {
      if (isSupabaseConfigured) {
        const created = await customOrderService.createCustomOrderRequest(req);
        setCustomRequests(prev => [created, ...prev]);
        return created;
      }
    } catch (err) {
      console.warn('Supabase createCustomOrderRequest error, falling back to local store:', err);
    }

    const newReq: CustomOrderRequest = {
      ...req,
      id: 'cr-' + Date.now(),
      status: 'submitted',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setCustomRequests(prev => [newReq, ...prev]);
    return newReq;
  };

  const updateCustomOrderStatus = async (
    id: string,
    status: CustomOrderRequest['status'],
    quotedPrice?: number,
    message?: string
  ): Promise<void> => {
    setCustomRequests(prev => prev.map(req => {
      if (req.id === id) {
        return {
          ...req,
          status,
          quotedPrice: quotedPrice !== undefined ? quotedPrice : req.quotedPrice,
          artisanMessage: message !== undefined ? message : req.artisanMessage,
          updatedAt: new Date().toISOString()
        };
      }
      return req;
    }));

    if (isSupabaseConfigured) {
      try {
        await customOrderService.updateCustomOrderStatus(id, status, quotedPrice, undefined, message);
      } catch (err) {
        console.warn('Supabase updateCustomOrderStatus error:', err);
      }
    }
  };

  const createOrder = async (orderData: Omit<Order, 'id' | 'createdAt'>): Promise<Order> => {
    try {
      if (isSupabaseConfigured) {
        const created = await orderService.createOrder(orderData);
        setOrders(prev => [created, ...prev]);
        return created;
      }
    } catch (err) {
      console.warn('Supabase createOrder error, falling back to local store:', err);
    }

    const newOrder: Order = {
      ...orderData,
      id: 'ord-' + Date.now(),
      createdAt: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = async (
    orderId: string, 
    status: Order['status'], 
    artisanId?: string
  ): Promise<{ success: boolean; message?: string }> => {
    const order = orders.find(o => o.id === orderId);
    if (!order) {
      return { success: false, message: 'Order not found' };
    }

    if (artisanId) {
      const ownsProduct = order.items.some(i => i.artisanId === artisanId);
      if (!ownsProduct) {
        return { success: false, message: 'You are only authorized to update orders for your own studio creations.' };
      }
    }

    const now = new Date().toISOString();
    const updatedOrder: Order = {
      ...order,
      status,
      deliveredAt: status === 'delivered' ? (order.deliveredAt || now) : order.deliveredAt
    };

    setOrders(prev => prev.map(o => o.id === orderId ? updatedOrder : o));

    if (isSupabaseConfigured) {
      try {
        await orderService.updateOrderStatus(orderId, status);
      } catch (err) {
        console.warn('Supabase updateOrderStatus error:', err);
      }
    }

    return { success: true };
  };

  const addReview = async (reviewData: Omit<ProductReview, 'id' | 'createdAt'>): Promise<ProductReview> => {
    try {
      if (isSupabaseConfigured) {
        const created = await reviewService.createReview(reviewData);
        setReviews(prev => [created, ...prev]);
        return created;
      }
    } catch (err) {
      console.warn('Supabase addReview error, saving locally:', err);
    }

    const existingIndex = reviews.findIndex(r => r.orderId === reviewData.orderId && r.productId === reviewData.productId);
    if (existingIndex >= 0) {
      const updated: ProductReview = {
        ...reviews[existingIndex],
        ...reviewData,
        updatedAt: new Date().toISOString()
      };
      setReviews(prev => prev.map((r, i) => i === existingIndex ? updated : r));
      return updated;
    }

    const newRev: ProductReview = {
      ...reviewData,
      id: 'rev-' + Date.now(),
      createdAt: new Date().toISOString()
    };
    setReviews(prev => [newRev, ...prev]);
    return newRev;
  };

  const updateReview = async (id: string, updates: Partial<ProductReview>): Promise<void> => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r));
    if (isSupabaseConfigured) {
      try {
        await reviewService.updateReview(id, updates);
      } catch (err) {
        console.warn('Supabase updateReview error:', err);
      }
    }
  };

  const getReviewsByProduct = (productId: string) => {
    return reviews.filter(r => r.productId === productId || productId.includes(r.productId) || r.productId.includes(productId));
  };

  const canReviewProduct = (buyerId: string, productId: string, orderId: string) => {
    const order = orders.find(o => o.id === orderId && o.buyerId === buyerId && o.status === 'delivered');
    if (!order) return false;
    return order.items.some(i => i.productId === productId || productId.includes(i.productId) || i.productId.includes(productId));
  };

  const submitAssistanceRequest = async (data: Omit<AssistanceRequest, 'id' | 'status' | 'createdAt'>): Promise<void> => {
    if (isSupabaseConfigured) {
      try {
        await assistanceService.submitAssistanceRequest(data);
      } catch (err) {
        console.warn('Supabase submitAssistanceRequest error:', err);
      }
    }

    const req: AssistanceRequest = {
      ...data,
      id: 'ast-' + Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setAssistanceRequests(prev => [req, ...prev]);
  };

  const updateAssistanceStatus = async (id: string, status: AssistanceRequest['status']): Promise<void> => {
    setAssistanceRequests(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    if (isSupabaseConfigured) {
      try {
        await assistanceService.updateAssistanceStatus(id, status);
      } catch (err) {
        console.warn('Supabase updateAssistanceStatus error:', err);
      }
    }
  };

  const updateArtisan = async (id: string, updates: Partial<ArtisanProfile>): Promise<void> => {
    setArtisans(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
    if (isSupabaseConfigured) {
      try {
        await artisanService.updateArtisan(id, updates);
      } catch (err) {
        console.warn('Supabase updateArtisan error:', err);
      }
    }
  };

  const getArtisanById = (id: string) => {
    return artisans.find(a => a.id === id || a.id.includes(id) || id.includes(a.id));
  };

  const getProductById = (id: string) => {
    // Seamless matching for both UUID and slug/demo IDs
    return products.find(p => 
      p.id === id || 
      (id === 'prod-1' && p.title.includes('Toy Engine')) ||
      (id === 'prod-2' && p.title.includes('Floral Vase')) ||
      (id === 'prod-3' && p.title.includes('Pashmina Shawl')) ||
      (id === 'prod-4' && p.title.includes('Elephant Figurine')) ||
      (id === 'prod-5' && p.title.includes('Modal Silk Stole'))
    );
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        artisans,
        customRequests,
        orders,
        reviews,
        assistanceRequests,
        isLoading,
        addProduct,
        updateProduct,
        deleteProduct,
        createCustomOrderRequest,
        updateCustomOrderStatus,
        createOrder,
        updateOrderStatus,
        addReview,
        updateReview,
        getReviewsByProduct,
        canReviewProduct,
        submitAssistanceRequest,
        updateAssistanceStatus,
        updateArtisan,
        getArtisanById,
        getProductById
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};