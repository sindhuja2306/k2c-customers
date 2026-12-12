export interface ProductOrigin {
  farmerName?: string;
  farmName?: string;
  village?: string;
  mandal?: string;
  district?: string;
  state?: string;
  harvestDate?: string;
  batchNumber?: string;
  isVerified: boolean;
  verificationCode?: string;
  certification?: string;
}

export interface PackOption {
  id: string;
  label: string;
  weightGrams?: number;
  price: number;
  offerPrice?: number;
}

export interface Product {
  id: string;
  name: string;
  variety: string;
  category: 'mangoes' | 'fruits' | 'vegetables' | 'farm_produce' | 'other';
  categoryLabel: string;
  price: number;
  offerPrice?: number;
  unit: string; // e.g. "kg", "box (3kg)", "dozen"
  packSizes?: PackOption[];
  images: string[];
  description: string;
  inStock: boolean;
  stockQuantity: number;
  isFeatured?: boolean;
  isSeasonal?: boolean;
  isNewArrival?: boolean;
  isMangoFest?: boolean;
  rating?: number;
  reviewCount?: number;
  origin?: ProductOrigin;
  storageInfo?: string;
  deliveryEstimate?: string;
  returnPolicy?: string;
  nutritionalHighlights?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: 'mangoes' | 'fruits' | 'vegetables' | 'farm_produce' | 'other';
  image: string;
  description: string;
  itemCount: number;
}

export interface HeroCampaignBanner {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  ctaText: string;
  targetCategory?: string;
  image: string;
  accentColor?: string;
}
