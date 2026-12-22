-- ================================================================
-- KALAAKRITI — SUPABASE POSTGRESQL RELATIONAL SCHEMA
-- Artisan-First Handmade Marketplace
-- ================================================================

-- 1. ENUMS & EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. PROFILES (Extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('buyer', 'artisan', 'admin')),
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ARTISAN PROFILES
CREATE TABLE IF NOT EXISTS public.artisan_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  craft_speciality TEXT NOT NULL,
  region TEXT NOT NULL,
  district_village TEXT NOT NULL,
  tagline TEXT,
  bio_story TEXT NOT NULL,
  learning_journey TEXT,
  heritage_community TEXT,
  workshop_details TEXT,
  avatar_url TEXT,
  cover_image_url TEXT,
  process_images TEXT[] DEFAULT '{}',
  process_video_url TEXT,
  accepts_custom_orders BOOLEAN DEFAULT TRUE,
  is_verified BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  joined_year INT DEFAULT EXTRACT(YEAR FROM NOW()),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  price_breakdown JSONB,
  stock INT DEFAULT 1 CHECK (stock >= 0),
  is_customizable BOOLEAN DEFAULT FALSE,
  customization_options JSONB,
  images TEXT[] DEFAULT '{}',
  video_url TEXT,
  status TEXT DEFAULT 'pending_approval' CHECK (status IN ('draft', 'pending_approval', 'active', 'archived')),
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CUSTOM ORDER REQUESTS
CREATE TABLE IF NOT EXISTS public.custom_order_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

-- 6. ORDERS & ORDER ITEMS
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  total_amount NUMERIC(10, 2) NOT NULL,
  status TEXT DEFAULT 'placed' CHECK (status IN ('placed', 'confirmed_by_artisan', 'in_preparation', 'dispatched', 'delivered')),
  shipping_address JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  delivered_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  quantity INT NOT NULL,
  image_url TEXT,
  artisan_id UUID REFERENCES public.artisan_profiles(id) ON DELETE SET NULL
);

-- 7. ASSISTANCE REQUESTS (Problem 1 & Section 14)
CREATE TABLE IF NOT EXISTS public.assistance_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  artisan_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  region TEXT NOT NULL,
  craft_type TEXT NOT NULL,
  details TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'resolved')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. PRODUCT REVIEWS (Verified Buyer Reviews)
CREATE TABLE IF NOT EXISTS public.product_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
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

-- 9. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artisan_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_order_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assistance_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_reviews ENABLE ROW LEVEL SECURITY;

-- Profiles: Public can read basic profile info, user can update their own
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Artisan Profiles: Viewable by everyone; editable by the artisan profile owner or admin
CREATE POLICY "Artisan profiles are viewable by everyone" ON public.artisan_profiles FOR SELECT USING (true);
CREATE POLICY "Artisans can update own profile" ON public.artisan_profiles FOR UPDATE USING (
  auth.uid() = profile_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Products: Active products are viewable by anyone; artisans can CRUD their own products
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

-- Custom Orders: Viewable by buyer or artisan involved or admin
CREATE POLICY "Custom requests viewable by participants" ON public.custom_order_requests FOR SELECT USING (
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

-- Orders: Viewable by buyer, artisan fulfilling items, or admin
CREATE POLICY "Orders viewable by buyer or artisan or admin" ON public.orders FOR SELECT USING (
  buyer_id = auth.uid() OR
  EXISTS (
    SELECT 1 FROM public.order_items oi
    JOIN public.artisan_profiles ap ON ap.id = oi.artisan_id
    WHERE oi.order_id = orders.id AND ap.profile_id = auth.uid()
  ) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Orders: Artisans can update status of orders containing their items (e.g. to 'delivered')
CREATE POLICY "Artisans can update delivery status of their orders" ON public.orders FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM public.order_items oi
    JOIN public.artisan_profiles ap ON ap.id = oi.artisan_id
    WHERE oi.order_id = orders.id AND ap.profile_id = auth.uid()
  ) OR
  EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Product Reviews Policies:
-- 1. Anyone can read reviews
CREATE POLICY "Product reviews are viewable by everyone" ON public.product_reviews FOR SELECT USING (true);

-- 2. Only authenticated users who have purchased and had the order delivered can insert reviews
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

-- 3. Reviewers can update their own review
CREATE POLICY "Buyers can update their own reviews" ON public.product_reviews FOR UPDATE USING (
  auth.uid() = buyer_id
);