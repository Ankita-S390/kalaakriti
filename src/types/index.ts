export type UserRole = 'buyer' | 'artisan' | 'admin';

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface ArtisanProfile {
  id: string;
  profileId?: string;
  businessName: string;
  craftSpeciality: string;
  region: string; // e.g. "Karnataka", "Rajasthan", "Kashmir", "Gujarat", "West Bengal", "Odisha"
  districtVillage: string;
  tagline: string;
  bioStory: string;
  learningJourney: string; // Who taught them, generation, lineage
  heritageCommunity: string;
  workshopDetails: string;
  avatarUrl: string;
  coverImageUrl: string;
  processImages: string[];
  processVideoUrl?: string;
  acceptsCustomOrders: boolean;
  isVerified: boolean;
  isFeatured: boolean;
  joinedYear: number;
  contactEmail?: string;
  contactPhone?: string;
}

export interface PriceBreakdown {
  materialCost?: number;
  laborHours?: number;
  skillComplexity?: 'Foundational' | 'Master Craft' | 'Rare Heritage';
  explanationText: string;
  transparentStages: string[];
}

export interface Product {
  id: string;
  artisanId: string;
  artisanName: string;
  artisanRegion: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Textiles & Weaving' | 'Pottery & Ceramics' | 'Metalcraft & Dhokra' | 'Woodwork & Toys' | 'Paintings & Folk Art' | 'Jewellery & Stone';
  craftType: string; // e.g., "Channapatna Lacquerware", "Kashmiri Pashmina", "Bidriware", "Blue Pottery", "Madhubani"
  region: string;
  materials: string[];
  techniques: string[];
  dimensions?: string;
  approxMakingTime: string; // e.g., "14 days", "48 hours of hand-beating"
  careInstructions: string;
  productStory: string;
  craftHistory: string;
  artisanNote?: string;
  price: number;
  priceExplanation?: PriceBreakdown;
  stock: number;
  isCustomizable: boolean;
  customizationOptions?: {
    customColors?: boolean;
    customSizes?: boolean;
    personalizationText?: boolean;
    notes?: string;
  };
  images: string[];
  videoUrl?: string;
  status: 'active' | 'pending_approval' | 'draft' | 'archived';
  isFeatured?: boolean;
  createdAt: string;
}

export type CustomRequestStatus = 
  | 'submitted'
  | 'under_review'
  | 'awaiting_buyer_response'
  | 'quoted'
  | 'accepted'
  | 'declined'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface CustomOrderRequest {
  id: string;
  productId?: string;
  productTitle?: string;
  artisanId: string;
  artisanName: string;
  buyerId: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone?: string;
  description: string;
  preferredColor?: string;
  preferredSize?: string;
  quantity: number;
  personalizationDetails?: string;
  referenceImageUrl?: string;
  preferredDeadline?: string;
  buyerNotes?: string;
  quotedPrice?: number;
  estimatedDays?: number;
  artisanMessage?: string;
  status: CustomRequestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface OrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  imageUrl: string;
  artisanId: string;
  artisanName: string;
}

export interface Order {
  id: string;
  buyerId: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'placed' | 'confirmed_by_artisan' | 'in_preparation' | 'dispatched' | 'delivered';
  shippingAddress: {
    fullName: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
  };
  createdAt: string;
  deliveredAt?: string;
}

export interface ProductReview {
  id: string;
  orderId: string;
  productId: string;
  buyerId: string;
  buyerName: string;
  rating: number; // 1 to 5
  reviewText: string;
  images: string[];
  videoUrl?: string;
  createdAt: string;
  updatedAt?: string;
}

export type LanguageCode = 'en' | 'hi' | 'kn';