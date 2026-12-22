import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, Order } from '../types';
import { useStore } from './StoreContext';
import { useAuth } from './AuthContext';
import { isSupabaseConfigured } from '../lib/supabase';
import { cartWishlistService } from '../services/cartWishlistService';

interface CartWishlistContextType {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  checkout: (shippingAddress: Order['shippingAddress']) => Promise<Order>;
}

const CartWishlistContext = createContext<CartWishlistContextType | undefined>(undefined);

export const CartWishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { createOrder } = useStore();
  const { user } = useAuth();

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('kalaakriti_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const saved = localStorage.getItem('kalaakriti_wishlist');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  // Sync with Supabase on user sign in
  useEffect(() => {
    if (!isSupabaseConfigured || !user?.id) return;

    // Only query database if user.id is a real UUID or database user
    const loadUserCartWishlist = async () => {
      try {
        const [dbCart, dbWishlist] = await Promise.all([
          cartWishlistService.fetchCart(user.id),
          cartWishlistService.fetchWishlist(user.id)
        ]);
        if (dbCart && dbCart.length > 0) {
          setCart(dbCart);
        }
        if (dbWishlist && dbWishlist.length > 0) {
          setWishlist(dbWishlist);
        }
      } catch (err) {
        console.warn('Could not sync user cart/wishlist from Supabase:', err);
      }
    };

    loadUserCartWishlist();
  }, [user?.id]);

  useEffect(() => {
    localStorage.setItem('kalaakriti_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kalaakriti_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    if (isSupabaseConfigured && user?.id) {
      cartWishlistService.addToCart(user.id, product.id, quantity).catch(err => {
        console.warn('Supabase addToCart error:', err);
      });
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));

    if (isSupabaseConfigured && user?.id) {
      cartWishlistService.removeFromCart(user.id, productId).catch(err => {
        console.warn('Supabase removeFromCart error:', err);
      });
    }
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item =>
      item.product.id === productId ? { ...item, quantity } : item
    ));

    if (isSupabaseConfigured && user?.id) {
      cartWishlistService.updateCartQuantity(user.id, productId, quantity).catch(err => {
        console.warn('Supabase updateCartQuantity error:', err);
      });
    }
  };

  const clearCart = () => {
    setCart([]);
    if (isSupabaseConfigured && user?.id) {
      cartWishlistService.clearCart(user.id).catch(err => {
        console.warn('Supabase clearCart error:', err);
      });
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some(p => p.id === product.id);
    if (exists) {
      setWishlist(prev => prev.filter(p => p.id !== product.id));
      if (isSupabaseConfigured && user?.id) {
        cartWishlistService.removeFromWishlist(user.id, product.id).catch(err => {
          console.warn('Supabase removeFromWishlist error:', err);
        });
      }
    } else {
      setWishlist(prev => [...prev, product]);
      if (isSupabaseConfigured && user?.id) {
        cartWishlistService.addToWishlist(user.id, product.id).catch(err => {
          console.warn('Supabase addToWishlist error:', err);
        });
      }
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(p => p.id === productId);
  };

  const checkout = async (shippingAddress: Order['shippingAddress']): Promise<Order> => {
    const orderItems = cart.map(item => ({
      productId: item.product.id,
      title: item.product.title,
      price: item.product.price,
      quantity: item.quantity,
      imageUrl: item.product.images[0] || '',
      artisanId: item.product.artisanId,
      artisanName: item.product.artisanName
    }));

    const newOrder = await createOrder({
      buyerId: user?.id || 'buyer-guest',
      items: orderItems,
      totalAmount: cartTotal,
      status: 'placed',
      shippingAddress
    });

    clearCart();
    return newOrder;
  };

  return (
    <CartWishlistContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        toggleWishlist,
        isInWishlist,
        checkout
      }}
    >
      {children}
    </CartWishlistContext.Provider>
  );
};

export const useCartWishlist = () => {
  const context = useContext(CartWishlistContext);
  if (!context) {
    throw new Error('useCartWishlist must be used within a CartWishlistProvider');
  }
  return context;
};