export type BraCategory = 
  | 'padded-tshirt' 
  | 'daily-comfort' 
  | 'fancy-lace' 
  | 'full-support' 
  | 'strapless' 
  | 'under-1000';

export interface ProductColor {
  name: string;
  hex: string;
  sizes?: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: BraCategory;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  whiteBgImage: string;
  hoverImage: string;
  description: string;
  tagline: string;
  fabric: string;
  coverage: 'Full Coverage' | 'Demi Cup' | 'Plunge' | 'Bralette';
  padding: 'Lightly Padded' | 'Push-Up' | 'Non-Padded' | 'Removable Pads';
  underwire: 'Wired' | 'Wireless';
  availableSizes: string[];
  colors: ProductColor[];
  sisterSizes: { [key: string]: string[] };
  inStock: boolean;
  stock?: number;
  featured?: boolean;
  bestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface Review {
  id: string;
  userName: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  verified: boolean;
  sizePurchased: string;
  date: string;
}
