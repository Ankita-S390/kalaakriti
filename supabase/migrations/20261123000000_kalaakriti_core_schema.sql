-- ================================================================
-- KALAAKRITI — CORE SUPABASE SCHEMA & RLS MIGRATION
-- Artisan-First Handmade Marketplace
-- ================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. PUBLIC PROFILES TABLE (Extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  display_name TEXT,
  role TEXT NOT NULL DEFAULT 'buyer' CHECK (role IN ('buyer', 'artisan', 'admin')),
  phone TEXT,
  avatar_url TEXT,
  preferred_language TEXT DEFAULT 'en' CHECK (preferred_language IN ('en', 'hi', 'kn')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ARTISAN PROFILES
CREATE TABLE IF NOT EXISTS public.artisan_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  craft_speciality TEXT NOT NULL,
  region TEXT NOT NULL,
  district_village TEXT NOT NULL,
  state TEXT,
  country TEXT DEFAULT 'India',
  tagline TEXT,
  bio_story TEXT NOT NULL,
  learning_journey TEXT,
  heritage_community TEXT,
  workshop_details TEXT,
  years_of_experience INT,
  avatar_url TEXT,
  cover_image_url TEXT,
  process_images TEXT[] DEFAULT '{}',
  process_video_url TEXT,
  accepts_custom_orders BOOLEAN DEFAULT TRUE,
  onboarding_status TEXT DEFAULT 'approved' CHECK (onboarding_status IN ('draft', 'submitted', 'approved', 'rejected', 'needs_changes')),
  is_verified BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  joined_year INT DEFAULT EXTRACT(YEAR FROM NOW()),
  contact_email TEXT,
  contact_phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. REGIONS TABLE
CREATE TABLE IF NOT EXISTS public.regions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  state TEXT NOT NULL,
  famous_crafts TEXT[] DEFAULT '{}',
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  artisan_id UUID NOT NULL REFERENCES public.artisan_profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  category TEXT NOT NULL,
  craft_type TEXT NOT NULL,
  region TEXT NOT NULL,
  materials TEXT[] DEFAULT '{}',
  techniques TEXT[] DEFAULT '{}',
  dimensions TEXT,
  approx_making_time TEXT,
  care_instructions TEXT,
  product_story TEXT,
  craft_history TEXT,
  artisan_note TEXT,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  price_breakdown JSONB,
  stock INT DEFAULT 1 CHECK (stock >= 0),
  is_customizable BOOLEAN DEFAULT FALSE,
  customization_options JSONB,
  images TEXT[] DEFAULT '{}',
  video_url TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('draft', 'pending_approval', 'active', 'archived')),
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. CART ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INT DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_buyer_product_cart UNIQUE (buyer_id, product_id)
);

-- 8. WISHLIST ITEMS TABLE
CREATE TABLE IF NOT EXISTS public.wishlist_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_buyer_product_wishlist UNIQUE (buyer_id, product_id)
);

-- 9. ORDERS & ORDER ITEMS
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  order_number TEXT UNIQUE,
  total_amount NUMERIC(10, 2) NOT NULL,
  status TEXT DEFAULT 'placed' CHECK (status IN ('placed', 'confirmed_by_artisan', 'in_preparation', 'dispatched', 'delivered')),
  shipping_address JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  delivered_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  artisan_id UUID REFERENCES public.artisan_profiles(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. PRODUCT REVIEWS (Delivered Purchases Only)
CREATE TABLE IF NOT EXISTS public.product_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  buyer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  buyer_name TEXT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT NOT NULL,
  images TEXT[] DEFAULT '{}',
  video_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  CONSTRAINT unique_order_product_review UNIQUE (order_id, product_id)
);

-- 11. CUSTOM ORDER REQUESTS
CREATE TABLE IF NOT EXISTS public.custom_order_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  artisan_id UUID NOT NULL REFERENCES public.artisan_profiles(id) ON DELETE CASCADE,
  buyer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  buyer_name TEXT NOT NULL,
  buyer_email TEXT NOT NULL,
  buyer_phone TEXT,
  description TEXT NOT NULL,
  preferred_color TEXT,
  preferred_size TEXT,
  quantity INT DEFAULT 1,
  personalization_details TEXT,
  reference_image_url TEXT,
  preferred_deadline DATE,
  buyer_notes TEXT,
  quoted_price NUMERIC(10, 2),
  estimated_days INT,
  artisan_message TEXT,
  status TEXT DEFAULT 'submitted' CHECK (status IN (
    'submitted',
    'under_review',
    'awaiting_buyer_response',
    'quoted',
    'accepted',
    'declined',
    'in_progress',
    'completed',
    'cancelled'
  )),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. ASSISTANCE REQUESTS (Curator Helpline)
CREATE TABLE IF NOT EXISTS public.assistance_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  artisan_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  region TEXT NOT NULL,
  craft_type TEXT NOT NULL,
  details TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'resolved')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. AUTOMATIC PROFILE CREATION TRIGGER
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, display_name, role, phone, preferred_language)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'buyer'),
    NEW.raw_user_meta_data->>'phone',
    COALESCE(NEW.raw_user_meta_data->>'preferred_language', 'en')
  )
  ON CONFLICT (id) DO UPDATE SET
    full_name = EXCLUDED.full_name,
    email = EXCLUDED.email;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 14. UPDATED_AT TIMESTAMP FUNCTION
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;
CREATE TRIGGER set_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_artisan_updated_at ON public.artisan_profiles;
CREATE TRIGGER set_artisan_updated_at BEFORE UPDATE ON public.artisan_profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_products_updated_at ON public.products;
CREATE TRIGGER set_products_updated_at BEFORE UPDATE ON public.products FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS set_orders_updated_at ON public.orders;
CREATE TRIGGER set_orders_updated_at BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 15. STORAGE BUCKETS (Artisan profiles, products, reviews, custom orders)
INSERT INTO storage.buckets (id, name, public)
VALUES 
  ('artisan-profiles', 'artisan-profiles', true),
  ('product-media', 'product-media', true),
  ('review-media', 'review-media', true),
  ('custom-order-media', 'custom-order-media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- 16. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artisan_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.regions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_order_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assistance_requests ENABLE ROW LEVEL SECURITY;

-- Profiles:
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Categories & Regions:
CREATE POLICY "Categories are viewable by everyone" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Regions are viewable by everyone" ON public.regions FOR SELECT USING (true);

-- Artisan Profiles:
CREATE POLICY "Artisan profiles are viewable by everyone" ON public.artisan_profiles FOR SELECT USING (true);
CREATE POLICY "Artisans or admin can insert artisan profile" ON public.artisan_profiles FOR INSERT WITH CHECK (
  auth.uid() = profile_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Artisans or admin can update own artisan profile" ON public.artisan_profiles FOR UPDATE USING (
  auth.uid() = profile_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Products:
CREATE POLICY "Active products viewable by anyone" ON public.products FOR SELECT USING (
  status = 'active' OR 
  EXISTS (SELECT 1 FROM public.artisan_profiles WHERE id = products.artisan_id AND profile_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Artisans can insert own products" ON public.products FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.artisan_profiles WHERE id = artisan_id AND profile_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Artisans can update own products" ON public.products FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.artisan_profiles WHERE id = artisan_id AND profile_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Artisans can delete own products" ON public.products FOR DELETE USING (
  EXISTS (SELECT 1 FROM public.artisan_profiles WHERE id = artisan_id AND profile_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Cart Items:
CREATE POLICY "Buyers can view own cart" ON public.cart_items FOR SELECT USING (auth.uid() = buyer_id);
CREATE POLICY "Buyers can insert into own cart" ON public.cart_items FOR INSERT WITH CHECK (auth.uid() = buyer_id);
CREATE POLICY "Buyers can update own cart" ON public.cart_items FOR UPDATE USING (auth.uid() = buyer_id);
CREATE POLICY "Buyers can delete from own cart" ON public.cart_items FOR DELETE USING (auth.uid() = buyer_id);

-- Wishlist Items:
CREATE POLICY "Buyers can view own wishlist" ON public.wishlist_items FOR SELECT USING (auth.uid() = buyer_id);
CREATE POLICY "Buyers can insert into own wishlist" ON public.wishlist_items FOR INSERT WITH CHECK (auth.uid() = buyer_id);
CREATE POLICY "Buyers can delete from own wishlist" ON public.wishlist_items FOR DELETE USING (auth.uid() = buyer_id);

-- Orders:
CREATE POLICY "Orders viewable by buyer, fulfilling artisan, or admin" ON public.orders FOR SELECT USING (
  buyer_id = auth.uid() OR
  EXISTS (
    SELECT 1 FROM public.order_items oi
    JOIN public.artisan_profiles ap ON ap.id = oi.artisan_id
    WHERE oi.order_id = orders.id AND ap.profile_id = auth.uid()
  ) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Buyers can insert orders" ON public.orders FOR INSERT WITH CHECK (auth.uid() = buyer_id);
CREATE POLICY "Artisans can update status of their orders" ON public.orders FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM public.order_items oi
    JOIN public.artisan_profiles ap ON ap.id = oi.artisan_id
    WHERE oi.order_id = orders.id AND ap.profile_id = auth.uid()
  ) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Order Items:
CREATE POLICY "Order items viewable by buyer, fulfilling artisan, or admin" ON public.order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_items.order_id AND o.buyer_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.artisan_profiles ap WHERE ap.id = order_items.artisan_id AND ap.profile_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Buyers can insert order items" ON public.order_items FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_items.order_id AND o.buyer_id = auth.uid())
);

-- Product Reviews:
CREATE POLICY "Product reviews are viewable by everyone" ON public.product_reviews FOR SELECT USING (true);
CREATE POLICY "Only buyers with delivered orders can insert reviews" ON public.product_reviews FOR INSERT WITH CHECK (
  auth.uid() = buyer_id AND
  EXISTS (
    SELECT 1 FROM public.orders o
    JOIN public.order_items oi ON oi.order_id = o.id
    WHERE o.id = product_reviews.order_id
      AND o.buyer_id = auth.uid()
      AND o.status = 'delivered'
      AND oi.product_id = product_reviews.product_id
  )
);
CREATE POLICY "Buyers can update their own reviews" ON public.product_reviews FOR UPDATE USING (
  auth.uid() = buyer_id
);

-- Custom Orders:
CREATE POLICY "Custom requests viewable by participants or admin" ON public.custom_order_requests FOR SELECT USING (
  buyer_id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.artisan_profiles WHERE id = custom_order_requests.artisan_id AND profile_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Buyers can submit custom requests" ON public.custom_order_requests FOR INSERT WITH CHECK (
  buyer_id = auth.uid()
);
CREATE POLICY "Participants can update custom requests" ON public.custom_order_requests FOR UPDATE USING (
  buyer_id = auth.uid() OR
  EXISTS (SELECT 1 FROM public.artisan_profiles WHERE id = custom_order_requests.artisan_id AND profile_id = auth.uid()) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Assistance Requests:
CREATE POLICY "Assistance requests viewable by admin" ON public.assistance_requests FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Anyone can submit assistance request" ON public.assistance_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin can update assistance request" ON public.assistance_requests FOR UPDATE USING (
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Storage Objects Policies:
CREATE POLICY "Public storage read" ON storage.objects FOR SELECT USING (
  bucket_id IN ('artisan-profiles', 'product-media', 'review-media', 'custom-order-media')
);
CREATE POLICY "Authenticated users can upload media" ON storage.objects FOR INSERT WITH CHECK (
  bucket_id IN ('artisan-profiles', 'product-media', 'review-media', 'custom-order-media') AND
  auth.role() = 'authenticated'
);
CREATE POLICY "Users can update own uploaded media" ON storage.objects FOR UPDATE USING (
  auth.uid()::text = (storage.foldername(name))[1] OR
  bucket_id IN ('artisan-profiles', 'product-media', 'review-media', 'custom-order-media')
);