import { createClient } from '@supabase/supabase-js';
import { resolveStoreImageUrl, STORE_IMAGE_ASSETS } from '../assets/imageUrls';
import type { ProductColor } from '../types/product';
import { PICKUP_ADDRESS, type Fulfillment } from './fulfillment';

// Supabase configuration is loaded from the local .env file by Vite.
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
export const SUPABASE_BUCKET = (import.meta.env.VITE_SUPABASE_BUCKET as string) || 'Vanity';

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error('Missing Supabase environment variables. Copy .env.example to .env and add the project keys.');
}

// Standard Supabase client (publishable key)
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: true },
});

const supabaseAdmin = supabase;

// -------------------------------------------------------------
// Data Types
// -------------------------------------------------------------

export interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  category: string;
  categoryLabel: string;
  collection: string;
  price: number; // PKR
  originalPrice?: number;
  sku: string;
  stock: number;
  lowStockThreshold: number; // default 5
  whiteBgImage: string;
  hoverImage: string;
  tagline: string;
  description: string;
  fabric: string;
  coverage: string;
  padding: string;
  underwire: string;
  availableSizes: string[];
  colors: ProductColor[];
  inStock: boolean;
  featured: boolean;
  bestSeller?: boolean;
  createdAt: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  itemCount: number;
  badgeText?: string;
  isFeatured: boolean;
}

export interface AdminCollection {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  season: string;
  productCount: number;
  bannerImage: string;
  featured: boolean;
}

export type PaymentStatus =
  | 'Unpaid'
  | 'COD Pending'
  | 'Advance Received'
  | 'Collected by Courier'
  | 'Settled by Courier'
  | 'Received in Bank'
  | 'Refund Due'
  | 'Refunded';
export type CashReceivingStatus =
  | 'Not Received'
  | 'Customer Advance Received'
  | 'Due from Courier'
  | 'Collected by Courier'
  | 'Included in Courier Settlement'
  | 'Settlement Awaiting Bank Credit'
  | 'Received in Bank'
  | 'Payment Mismatch'
  | 'Refund Due'
  | 'Closed Without Cash';
export type OrderStatus = 'Processing' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
export type PaymentMethod = 'COD' | 'Card' | 'EasyPaisa' | 'JazzCash' | 'Bank Transfer';

export interface OrderLineItem {
  productId: string;
  productName: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
  image: string;
}

export interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  city: string;
  address: string;
  discreetPackaging: boolean; // Vanity.pk hallmark: plain unmarked box
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  cashReceivingStatus?: CashReceivingStatus;
  orderStatus: OrderStatus;
  totalAmount: number; // PKR
  items: OrderLineItem[];
  notes?: string;
  courier: 'TCS' | 'Leopard' | 'CallCourier' | 'Trax' | null;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BrandSettings {
  logoUrl: string;
  logoType: 'image' | 'text';
  logoText: string;
  tagline: string;
  showTagline: boolean;
  customFont?: 'script' | 'serif' | 'sans' | 'monogram';
  aspectRatio?: string;
  updatedAt: string;
}

export interface OperationalKPIs {
  fabricRestockPct: number; // e.g. 23
  fiscalCycleYear: string; // e.g. 'Fiscal Cycle 2026'
  fiscalQuarter: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Full Year';
  directOrdersPct: number; // e.g. 12
  courierRatio: number; // e.g. 1.24
  silkMetersAvailable: number; // e.g. 1150
  silkMetersQuota: number; // e.g. 5000
  directOrdersVolume: number; // e.g. 142
  courierDispatchedCount: number; // e.g. 382
  courierDeliveredCount: number; // e.g. 308
  updatedAt: string;
}

// -------------------------------------------------------------
// Storage Helper: Upload to Supabase 'Vanity' Bucket
// -------------------------------------------------------------

export async function uploadProductImageToVanityBucket(
  file: File
): Promise<{ url: string | null; error: string | null }> {
  try {
    const fileExt = file.name.split('.').pop() || 'jpg';
    const fileName = `product-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
    const filePath = `products/${fileName}`;

    const { error: uploadError } = await supabaseAdmin.storage
      .from(SUPABASE_BUCKET)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      console.error('Supabase image upload failed:', uploadError.message);
      return { url: null, error: uploadError.message };
    }

    const { data: publicUrlData } = supabaseAdmin.storage
      .from(SUPABASE_BUCKET)
      .getPublicUrl(filePath);

    return { url: publicUrlData.publicUrl, error: null };
  } catch (err: unknown) {
    console.error('Upload exception:', err);
    return { url: null, error: err instanceof Error ? err.message : 'Upload failed' };
  }
}

// -------------------------------------------------------------
// Initial Seed Data (Pre-configured for Vanity.pk)
// -------------------------------------------------------------

export const SEED_CATEGORIES: AdminCategory[] = [
  {
    id: 'cat-1',
    name: 'Padded & T-Shirt',
    slug: 'padded-tshirt',
    description: 'Smooth molded cups that stay invisible under kurtas, formal shirts and tees.',
    itemCount: 8,
    badgeText: 'Best Seller',
    isFeatured: true,
  },
  {
    id: 'cat-2',
    name: 'Daily Comfort',
    slug: 'daily-comfort',
    description: 'Breathable organic combed cotton and wire-free daily bras for all-day comfort.',
    itemCount: 12,
    badgeText: 'Karachi Summer',
    isFeatured: true,
  },
  {
    id: 'cat-3',
    name: 'Fancy & Lace',
    slug: 'fancy-lace',
    description: 'Intricate corded French scalloped lace, delicate trims, and romantic evening silhouettes.',
    itemCount: 6,
    badgeText: 'Luxury',
    isFeatured: true,
  },
  {
    id: 'cat-4',
    name: 'Bridal & Silk',
    slug: 'bridal-silk',
    description: 'Heirloom bridal sets, satin undergarments, and trousseau essentials.',
    itemCount: 5,
    badgeText: 'Bridal Couture',
    isFeatured: true,
  },
  {
    id: 'cat-5',
    name: 'Full Support & Minimizer',
    slug: 'full-support',
    description: 'Wider cushioned straps, high side-wings, and reinforced 4-way support.',
    itemCount: 7,
    isFeatured: false,
  },
  {
    id: 'cat-6',
    name: 'Strapless & Multiway',
    slug: 'strapless',
    description: 'Slip-resistant silicone grip trims for off-shoulder gowns and festive cholis.',
    itemCount: 4,
    isFeatured: false,
  },
  {
    id: 'cat-7',
    name: 'Shapewear & Bodysuits',
    slug: 'shapewear',
    description: 'Seamless waist sculpting, firm tummy control, and smooth thigh shaping.',
    itemCount: 5,
    isFeatured: false,
  },
];

export const SEED_COLLECTIONS: AdminCollection[] = [
  {
    id: 'col-1',
    name: 'Bridal Splendor 2026',
    slug: 'bridal-splendor',
    tagline: 'Pure crimson silk, 24K gilded hardware, and delicate Chantilly lace.',
    season: 'Wedding Festive',
    productCount: 14,
    bannerImage: STORE_IMAGE_ASSETS.heroEditorial,
    featured: true,
  },
  {
    id: 'col-2',
    name: 'Everyday Comfort & Modal',
    slug: 'everyday-comfort',
    tagline: 'Ultra-soft micro-modal designed specifically for hot humid climates.',
    season: 'Year-Round Essential',
    productCount: 22,
    bannerImage: STORE_IMAGE_ASSETS.cottonWhite,
    featured: true,
  },
  {
    id: 'col-3',
    name: 'Velvet Noir & Midnight Lace',
    slug: 'velvet-noir',
    tagline: 'Sensual midnight tones with corded embroidery and satin bindings.',
    season: 'Winter Evening',
    productCount: 9,
    bannerImage: STORE_IMAGE_ASSETS.laceWhite,
    featured: true,
  },
  {
    id: 'col-4',
    name: 'Summer Breeze Pure Cotton',
    slug: 'summer-breeze',
    tagline: '100% natural organic cotton with cooling perforated mesh bands.',
    season: 'Spring / Summer',
    productCount: 18,
    bannerImage: STORE_IMAGE_ASSETS.cottonDetail,
    featured: false,
  },
];

export const SEED_PRODUCTS: AdminProduct[] = [
  {
    id: 'prod-1',
    name: 'Clara Seamless T-Shirt Bra',
    slug: 'clara-seamless-tshirt-bra',
    category: 'padded-tshirt',
    categoryLabel: 'Padded & T-Shirt',
    collection: 'Everyday Comfort & Modal',
    price: 1850,
    originalPrice: 2250,
    sku: 'VAN-CL-001',
    stock: 24,
    lowStockThreshold: 5,
    whiteBgImage: STORE_IMAGE_ASSETS.claraWhite,
    hoverImage: STORE_IMAGE_ASSETS.claraDetail,
    tagline: 'Signature everyday sculpted lift with invisible contours under kurtas & tees.',
    description: 'Built with ultra-thin breathable memory foam cups that mold naturally to your shape, zero poke underwire, and brushed microfiber wings.',
    fabric: '85% Micro-Modal Nylon, 15% Spandex blend with rose gold hardware',
    coverage: 'Demi Cup',
    padding: 'Lightly Padded',
    underwire: 'Wired',
    availableSizes: ['32B', '32C', '34B', '34C', '34D', '36B', '36C', '38B'],
    colors: [
      { name: 'Dusty Rose', hex: '#BA7A83' },
      { name: 'Nude Almond', hex: '#E2BFB0' },
      { name: 'Classic Black', hex: '#1C1917' },
    ],
    inStock: true,
    featured: true,
    bestSeller: true,
    createdAt: '2026-03-01T10:00:00Z',
  },
  {
    id: 'prod-2',
    name: 'Marseille Scalloped Lace Bralette',
    slug: 'marseille-scalloped-lace-bralette',
    category: 'fancy-lace',
    categoryLabel: 'Fancy & Lace',
    collection: 'Velvet Noir & Midnight Lace',
    price: 2450,
    originalPrice: 2800,
    sku: 'VAN-MS-002',
    stock: 3, // LOW STOCK - triggers reminder alert!
    lowStockThreshold: 5,
    whiteBgImage: STORE_IMAGE_ASSETS.laceWhite,
    hoverImage: STORE_IMAGE_ASSETS.laceDetail,
    tagline: 'Sensual French scalloped lace with soft stretch mesh and deep crimson lining.',
    description: 'An ode to delicate European craftsmanship adapted with comfortable modesty. Intricate floral corded lace over a soft inner cup.',
    fabric: '90% Polyamide French Lace, 10% Elastane with 24K gold-plated sliders',
    coverage: 'Plunge',
    padding: 'Non-Padded',
    underwire: 'Wired',
    availableSizes: ['32B', '32C', '34B', '34C', '36B', '36C'],
    colors: [
      { name: 'Crimson Noir', hex: '#58111A' },
      { name: 'Onyx Black', hex: '#18181B' },
      { name: 'Champagne Silk', hex: '#F3E5D8' },
    ],
    inStock: true,
    featured: true,
    bestSeller: true,
    createdAt: '2026-03-02T12:00:00Z',
  },
  {
    id: 'prod-3',
    name: 'Breeze Pure Organic Cotton Wireless',
    slug: 'breeze-pure-organic-cotton-wireless',
    category: 'daily-comfort',
    categoryLabel: 'Daily Comfort',
    collection: 'Summer Breeze Pure Cotton',
    price: 990,
    originalPrice: 1350,
    sku: 'VAN-BZ-003',
    stock: 2, // CRITICAL LOW STOCK - triggers alert!
    lowStockThreshold: 5,
    whiteBgImage: STORE_IMAGE_ASSETS.cottonWhite,
    hoverImage: STORE_IMAGE_ASSETS.cottonDetail,
    tagline: '100% Breathable combed cotton for Pakistan’s sweltering summer heat.',
    description: 'Designed in Karachi for 40°C summer afternoons. Made with 100% organic long-staple combed cotton that wicks away sweat effortlessly.',
    fabric: '95% Combed Organic Cotton, 5% Spandex stretch band',
    coverage: 'Full Coverage',
    padding: 'Non-Padded',
    underwire: 'Wireless',
    availableSizes: ['30B', '32B', '34B', '34C', '36B', '36C', '38B', '40B'],
    colors: [
      { name: 'Sand Dune', hex: '#DECBB7' },
      { name: 'Cloud White', hex: '#F8FAFC' },
      { name: 'Charcoal Mist', hex: '#374151' },
    ],
    inStock: true,
    featured: true,
    bestSeller: false,
    createdAt: '2026-03-03T15:30:00Z',
  },
  {
    id: 'prod-4',
    name: 'Aurelia 5-Way Stay-Put Strapless',
    slug: 'aurelia-stay-put-strapless-bra',
    category: 'strapless',
    categoryLabel: 'Strapless & Multiway',
    collection: 'Bridal Splendor 2026',
    price: 2250,
    originalPrice: 2700,
    sku: 'VAN-AR-004',
    stock: 18,
    lowStockThreshold: 5,
    whiteBgImage: STORE_IMAGE_ASSETS.straplessWhite,
    hoverImage: STORE_IMAGE_ASSETS.straplessDetail,
    tagline: 'Medical-grade non-slip silicone wave technology that never slips down.',
    description: 'The ultimate solution for wedding formal wear, bridal lehengas, off-shoulder maxis, and sheer necklines. Engineered with patented silicone wave grips.',
    fabric: 'Ultra-smooth matte nylon with silicone secure-grip lining',
    coverage: 'Demi Cup',
    padding: 'Lightly Padded',
    underwire: 'Wired',
    availableSizes: ['32B', '32C', '34B', '34C', '34D', '36B', '36C', '36D', '38B'],
    colors: [
      { name: 'Champagne Nude', hex: '#DFCCA8' },
      { name: 'Obsidian Black', hex: '#1A1A1A' },
      { name: 'Bridal Pearl', hex: '#F9F6F0' },
    ],
    inStock: true,
    featured: false,
    bestSeller: true,
    createdAt: '2026-03-04T09:15:00Z',
  },
  {
    id: 'prod-5',
    name: 'Empress Full Coverage Support Bra',
    slug: 'empress-full-coverage-support-bra',
    category: 'full-support',
    categoryLabel: 'Full Support',
    collection: 'Everyday Comfort & Modal',
    price: 2190,
    originalPrice: 2600,
    sku: 'VAN-EMP-005',
    stock: 11,
    lowStockThreshold: 5,
    whiteBgImage: STORE_IMAGE_ASSETS.supportWhite,
    hoverImage: STORE_IMAGE_ASSETS.supportDetail,
    tagline: 'High-lift reinforcement for D+ cups with cushioned anti-gravity shoulder straps.',
    description: 'Engineered specifically for fuller busts needing all-day posture support without heavy bulk. Features a three-section cup design with side sling reinforcement.',
    fabric: 'Powernet Mesh & High-density microtech fabric with memory wire',
    coverage: 'Full Coverage',
    padding: 'Lightly Padded',
    underwire: 'Wired',
    availableSizes: ['34C', '34D', '36C', '36D', '38C', '38D', '40C', '40D'],
    colors: [
      { name: 'Midnight Onyx', hex: '#121212' },
      { name: 'Deep Berry', hex: '#4A1525' },
      { name: 'Mocha Tan', hex: '#826655' },
    ],
    inStock: true,
    featured: true,
    bestSeller: true,
    createdAt: '2026-03-05T14:20:00Z',
  },
  {
    id: 'prod-6',
    name: 'Siren Emerald Satin Plunge Push-Up',
    slug: 'siren-emerald-satin-plunge-pushup',
    category: 'fancy-lace',
    categoryLabel: 'Fancy & Lace',
    collection: 'Bridal Splendor 2026',
    price: 2390,
    originalPrice: 2850,
    sku: 'VAN-SR-006',
    stock: 9,
    lowStockThreshold: 5,
    whiteBgImage: STORE_IMAGE_ASSETS.plungeWhite,
    hoverImage: STORE_IMAGE_ASSETS.plungeDetail,
    tagline: 'Lustrous jewel-toned satin with graduated push-up boost and front clasp.',
    description: 'Crafted for deep V-necklines and special festive occasions. Features lustrous jewel-toned emerald satin cups trimmed in scalloped eyelash lace.',
    fabric: 'Duchess stretch satin, delicate eyelash lace, 24K gold finish front fastener',
    coverage: 'Plunge',
    padding: 'Push-Up',
    underwire: 'Wired',
    availableSizes: ['32B', '32C', '34B', '34C', '36B', '36C'],
    colors: [
      { name: 'Emerald Jewel', hex: '#0E5C3B' },
      { name: 'Wine Velvet', hex: '#581323' },
      { name: 'Royal Midnight', hex: '#162238' },
    ],
    inStock: true,
    featured: false,
    bestSeller: false,
    createdAt: '2026-03-06T11:00:00Z',
  },
  {
    id: 'prod-7',
    name: 'Cotton Blossom Non-Padded Everyday Bra',
    slug: 'cotton-blossom-non-padded-everyday-bra',
    category: 'under-1000',
    categoryLabel: 'Under Rs. 1000',
    collection: 'Summer Breeze Pure Cotton',
    price: 890,
    originalPrice: 1150,
    sku: 'VAN-CB-007',
    stock: 22,
    lowStockThreshold: 5,
    whiteBgImage: STORE_IMAGE_ASSETS.cottonWhite,
    hoverImage: STORE_IMAGE_ASSETS.cottonDetail,
    tagline: 'Essential non-padded cotton cup with soft cotton stretch band for home wear.',
    description: 'Our most budget-friendly everyday staple without sacrificing stitching standards. Clean cut, unlined breathable cotton that keeps you fresh all day.',
    fabric: '100% Breathable Cotton',
    coverage: 'Full Coverage',
    padding: 'Non-Padded',
    underwire: 'Wireless',
    availableSizes: ['30B', '32B', '34B', '36B', '38B', '40B'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Skin / Nude', hex: '#DECBB7' },
      { name: 'Soft Peach', hex: '#FAD2B8' },
    ],
    inStock: true,
    featured: false,
    bestSeller: true,
    createdAt: '2026-03-07T08:30:00Z',
  },
];

export const SEED_ORDERS: AdminOrder[] = [
  {
    id: 'ord-8841',
    orderNumber: 'VAN-8841',
    customerName: 'Ayesha Siddiqui',
    customerPhone: '+92 300 2489110',
    customerEmail: 'ayesha.s@gmail.com',
    city: 'Karachi',
    address: 'Bungalow 42-B, Khayaban-e-Mujahid, Phase 5, DHA',
    discreetPackaging: true,
    paymentMethod: 'COD',
    paymentStatus: 'COD Pending',
    orderStatus: 'Confirmed',
    totalAmount: 3850,
    items: [
      {
        productId: 'prod-1',
        productName: 'Clara Seamless T-Shirt Bra',
        size: '34B',
        color: 'Nude Almond',
        quantity: 1,
        price: 1850,
        image: STORE_IMAGE_ASSETS.claraWhite,
      },
      {
        productId: 'prod-3',
        productName: 'Breeze Pure Organic Cotton Wireless',
        size: '34B',
        color: 'Cloud White',
        quantity: 2,
        price: 1000,
        image: STORE_IMAGE_ASSETS.cottonWhite,
      },
    ],
    notes: 'Please ensure completely plain box with no lingerie labels on parcel slip.',
    courier: 'TCS',
    trackingNumber: 'TCS-77194021',
    createdAt: '2026-03-10T11:42:00Z',
    updatedAt: '2026-03-10T12:05:00Z',
  },
  {
    id: 'ord-8840',
    orderNumber: 'VAN-8840',
    customerName: 'Zainab Fatima',
    customerPhone: '+92 321 8841920',
    customerEmail: 'zainab.f@outlook.com',
    city: 'Lahore',
    address: 'House 18, Block G, Gulberg III',
    discreetPackaging: true,
    paymentMethod: 'Card',
    paymentStatus: 'Received in Bank',
    cashReceivingStatus: 'Received in Bank',
    orderStatus: 'Shipped',
    totalAmount: 4900,
    items: [
      {
        productId: 'prod-2',
        productName: 'Marseille Scalloped Lace Bralette',
        size: '36B',
        color: 'Crimson Noir',
        quantity: 2,
        price: 2450,
        image: STORE_IMAGE_ASSETS.laceWhite,
      },
    ],
    notes: 'Urgent bridal trousseau gift delivery requested.',
    courier: 'Trax',
    trackingNumber: 'TRX-99410294',
    createdAt: '2026-03-09T16:20:00Z',
    updatedAt: '2026-03-10T09:30:00Z',
  },
  {
    id: 'ord-8839',
    orderNumber: 'VAN-8839',
    customerName: 'Mahnoor Khan',
    customerPhone: '+92 333 5519822',
    customerEmail: 'mahnoor.k@gmail.com',
    city: 'Islamabad',
    address: 'Apartment 402, Silver Oaks, F-10/4',
    discreetPackaging: true,
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'Received in Bank',
    cashReceivingStatus: 'Received in Bank',
    orderStatus: 'Delivered',
    totalAmount: 2190,
    items: [
      {
        productId: 'prod-4',
        productName: 'Aria Multiway Strapless Contour',
        size: '34C',
        color: 'Warm Nude',
        quantity: 1,
        price: 2190,
        image: STORE_IMAGE_ASSETS.claraWhite,
      },
    ],
    notes: 'Deliver before 5 PM at reception.',
    courier: 'Leopard',
    trackingNumber: 'LCS-38410058',
    createdAt: '2026-03-08T14:10:00Z',
    updatedAt: '2026-03-09T18:45:00Z',
  },
  {
    id: 'ord-8838',
    orderNumber: 'VAN-8838',
    customerName: 'Hira Tariq',
    customerPhone: '+92 312 9401823',
    customerEmail: 'hira.tariq@yahoo.com',
    city: 'Rawalpindi',
    address: 'Street 4, Sector C, Bahria Town Phase 7',
    discreetPackaging: true,
    paymentMethod: 'COD',
    paymentStatus: 'COD Pending',
    orderStatus: 'Processing',
    totalAmount: 2750,
    items: [
      {
        productId: 'prod-5',
        productName: 'Seraphina Heavy Bust Minimizer',
        size: '36D',
        color: 'Almond Tan',
        quantity: 1,
        price: 2750,
        image: STORE_IMAGE_ASSETS.cottonWhite,
      },
    ],
    notes: 'Verify size via WhatsApp sizing assistant if possible.',
    courier: 'CallCourier',
    trackingNumber: 'CC-1092491',
    createdAt: '2026-03-10T13:00:00Z',
    updatedAt: '2026-03-10T13:00:00Z',
  },
  {
    id: 'ord-8837',
    orderNumber: 'VAN-8837',
    customerName: 'Sana Bilal',
    customerPhone: '+92 301 4481029',
    customerEmail: 'sana.b@gmail.com',
    city: 'Faisalabad',
    address: 'House 92, Susan Road, Madina Town',
    discreetPackaging: true,
    paymentMethod: 'EasyPaisa',
    paymentStatus: 'Advance Received',
    cashReceivingStatus: 'Customer Advance Received',
    orderStatus: 'Shipped',
    totalAmount: 4300,
    items: [
      {
        productId: 'prod-1',
        productName: 'Clara Seamless T-Shirt Bra',
        size: '32C',
        color: 'Dusty Rose',
        quantity: 1,
        price: 1850,
        image: STORE_IMAGE_ASSETS.claraWhite,
      },
      {
        productId: 'prod-2',
        productName: 'Marseille Scalloped Lace Bralette',
        size: '32C',
        color: 'Onyx Black',
        quantity: 1,
        price: 2450,
        image: STORE_IMAGE_ASSETS.laceWhite,
      },
    ],
    notes: 'Call before delivery.',
    courier: 'TCS',
    trackingNumber: 'TCS-88192039',
    createdAt: '2026-03-07T09:40:00Z',
    updatedAt: '2026-03-08T11:20:00Z',
  },
  {
    id: 'ord-8836',
    orderNumber: 'VAN-8836',
    customerName: 'Anum Jawed',
    customerPhone: '+92 345 8820193',
    customerEmail: 'anum.j@hotmail.com',
    city: 'Multan',
    address: 'Plot 31, Officers Colony, Bosan Road',
    discreetPackaging: true,
    paymentMethod: 'COD',
    paymentStatus: 'Refunded',
    orderStatus: 'Cancelled',
    totalAmount: 1850,
    items: [
      {
        productId: 'prod-1',
        productName: 'Clara Seamless T-Shirt Bra',
        size: '38B',
        color: 'Classic Black',
        quantity: 1,
        price: 1850,
        image: STORE_IMAGE_ASSETS.claraWhite,
      },
    ],
    notes: 'Customer cancelled prior to dispatch - ordered incorrect cup size.',
    courier: 'TCS',
    createdAt: '2026-03-06T15:10:00Z',
    updatedAt: '2026-03-07T10:00:00Z',
  },
];

// -------------------------------------------------------------
// Storage & Persistence Manager
// -------------------------------------------------------------

const STORAGE_KEYS = {
  PRODUCTS: 'vanity_admin_products_v2',
  CATEGORIES: 'vanity_admin_categories_v2',
  COLLECTIONS: 'vanity_admin_collections_v2',
  ORDERS: 'vanity_admin_orders_v2',
  BRAND_SETTINGS: 'vanity_admin_brand_settings_v2',
  OPERATIONAL_KPIS: 'vanity_admin_operational_kpis_v2',
};

export const DEFAULT_BRAND_SETTINGS: BrandSettings = {
  logoUrl: 'https://vanity.pk/cdn/shop/files/vanity_logo-01.png?v=1673565362&width=180',
  logoType: 'image',
  logoText: 'Vanity',
  tagline: '.pk',
  showTagline: true,
  customFont: 'script',
  updatedAt: new Date().toISOString(),
};

export const DEFAULT_OPERATIONAL_KPIS: OperationalKPIs = {
  fabricRestockPct: 23,
  fiscalCycleYear: 'Fiscal Cycle 2026',
  fiscalQuarter: 'Q1',
  directOrdersPct: 12,
  courierRatio: 1.24,
  silkMetersAvailable: 1150,
  silkMetersQuota: 5000,
  directOrdersVolume: 142,
  courierDispatchedCount: 382,
  courierDeliveredCount: 308,
  updatedAt: new Date().toISOString(),
};

const normalizeOrderPayments = (order: AdminOrder): AdminOrder => {
  const legacyStatus = String(order.paymentStatus);
  const paymentStatus: PaymentStatus =
    legacyStatus === 'Paid'
      ? 'Received in Bank'
      : legacyStatus === 'Pending'
        ? 'Unpaid'
        : order.paymentStatus;

  const cashReceivingStatus: CashReceivingStatus =
    order.cashReceivingStatus ||
    (paymentStatus === 'Received in Bank'
      ? 'Received in Bank'
      : paymentStatus === 'Advance Received'
        ? 'Customer Advance Received'
        : paymentStatus === 'Collected by Courier'
          ? 'Collected by Courier'
          : paymentStatus === 'Settled by Courier'
            ? 'Included in Courier Settlement'
            : paymentStatus === 'Refund Due'
              ? 'Refund Due'
              : paymentStatus === 'Refunded'
                ? 'Closed Without Cash'
                : 'Not Received');

  return { ...order, paymentStatus, cashReceivingStatus };
};

export const AdminDataManager = {
  // Helper to dispatch live updates
  notifyUpdates(type: string, payload?: unknown) {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('vanity_data_updated', {
          detail: { type, payload, timestamp: Date.now() },
        })
      );
    }
  },

  // PRODUCTS
  getProducts(): AdminProduct[] {
    const raw = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(SEED_PRODUCTS));
      return SEED_PRODUCTS;
    }
    try {
      const parsed: AdminProduct[] = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        let modified = false;
        parsed.forEach((product, index) => {
          const whiteBgImage = resolveStoreImageUrl(
            product.whiteBgImage,
            STORE_IMAGE_ASSETS.claraWhite
          );
          const hoverImage = resolveStoreImageUrl(
            product.hoverImage || product.whiteBgImage,
            STORE_IMAGE_ASSETS.claraDetail
          );
          if (
            whiteBgImage !== product.whiteBgImage ||
            hoverImage !== product.hoverImage
          ) {
            parsed[index] = { ...product, whiteBgImage, hoverImage };
            modified = true;
          }
        });
        SEED_PRODUCTS.forEach((seedProd) => {
          const exists = parsed.some(
            (p) => p.id === seedProd.id || p.slug === seedProd.slug
          );
          if (!exists) {
            parsed.push(seedProd);
            modified = true;
          }
        });
        if (modified) {
          localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(parsed));
        }
        return parsed;
      }
      return SEED_PRODUCTS;
    } catch {
      return SEED_PRODUCTS;
    }
  },

  async fetchProducts(): Promise<AdminProduct[]> {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('createdAt', { ascending: true });

    if (error) throw new Error(error.message);
    const products = (data ?? []) as AdminProduct[];
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    this.notifyUpdates('products', products);
    return products;
  },

  async saveProduct(product: AdminProduct): Promise<AdminProduct[]> {
    const current = this.getProducts();
    const index = current.findIndex((p) => p.id === product.id);
    let updated: AdminProduct[];
    if (index >= 0) {
      updated = [...current];
      updated[index] = product;
    } else {
      updated = [product, ...current];
    }
    const { error } = await supabaseAdmin.from('products').upsert(product);
    if (error) throw new Error(error.message);

    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(updated));
    this.notifyUpdates('products', updated);
    return updated;
  },

  async bulkSaveProducts(newProducts: AdminProduct[]): Promise<AdminProduct[]> {
    const current = this.getProducts();
    const map = new Map<string, AdminProduct>();

    // Index current products by SKU and ID
    current.forEach((p) => {
      map.set(p.sku.toLowerCase(), p);
      map.set(p.id, p);
    });

    // Merge or add incoming products
    const result = [...current];
    newProducts.forEach((np) => {
      const existingBySku = map.get(np.sku.toLowerCase());
      const existingById = map.get(np.id);
      const target = existingBySku || existingById;

      if (target) {
        const idx = result.findIndex((p) => p.id === target.id);
        if (idx >= 0) {
          result[idx] = { ...target, ...np, id: target.id };
        }
      } else {
        result.unshift(np);
        map.set(np.sku.toLowerCase(), np);
        map.set(np.id, np);
      }
    });

    const { error } = await supabaseAdmin.from('products').upsert(newProducts);
    if (error) throw new Error(error.message);

    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(result));
    this.notifyUpdates('products', result);
    return result;
  },

  async deleteProduct(productId: string): Promise<AdminProduct[]> {
    const current = this.getProducts();
    const updated = current.filter((p) => p.id !== productId);
    const { error } = await supabaseAdmin.from('products').delete().eq('id', productId);
    if (error) throw new Error(error.message);

    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(updated));
    this.notifyUpdates('products', updated);
    return updated;
  },

  // CATEGORIES
  getCategories(): AdminCategory[] {
    const raw = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(SEED_CATEGORIES));
      return SEED_CATEGORIES;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return SEED_CATEGORIES;
    }
  },

  saveCategory(cat: AdminCategory): AdminCategory[] {
    const current = this.getCategories();
    const index = current.findIndex((c) => c.id === cat.id);
    let updated: AdminCategory[];
    if (index >= 0) {
      updated = [...current];
      updated[index] = cat;
    } else {
      updated = [...current, cat];
    }
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(updated));
    this.notifyUpdates('categories', updated);

    (async () => {
      try {
        await supabaseAdmin.from('categories').upsert(cat);
      } catch {
        // Ignored
      }
    })();

    return updated;
  },

  deleteCategory(catId: string): AdminCategory[] {
    const current = this.getCategories();
    const updated = current.filter((c) => c.id !== catId);
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(updated));
    this.notifyUpdates('categories', updated);

    (async () => {
      try {
        await supabaseAdmin.from('categories').delete().eq('id', catId);
      } catch {
        // Ignored
      }
    })();

    return updated;
  },

  // COLLECTIONS
  getCollections(): AdminCollection[] {
    const raw = localStorage.getItem(STORAGE_KEYS.COLLECTIONS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.COLLECTIONS, JSON.stringify(SEED_COLLECTIONS));
      return SEED_COLLECTIONS;
    }
    try {
      const parsed = JSON.parse(raw) as AdminCollection[];
      const normalized = parsed.map((collection) => ({
        ...collection,
        bannerImage: resolveStoreImageUrl(
          collection.bannerImage,
          STORE_IMAGE_ASSETS.heroEditorial
        ),
      }));
      if (normalized.some((collection, index) => collection.bannerImage !== parsed[index]?.bannerImage)) {
        localStorage.setItem(STORAGE_KEYS.COLLECTIONS, JSON.stringify(normalized));
      }
      return normalized;
    } catch {
      return SEED_COLLECTIONS;
    }
  },

  saveCollection(col: AdminCollection): AdminCollection[] {
    const current = this.getCollections();
    const index = current.findIndex((c) => c.id === col.id);
    let updated: AdminCollection[];
    if (index >= 0) {
      updated = [...current];
      updated[index] = col;
    } else {
      updated = [...current, col];
    }
    localStorage.setItem(STORAGE_KEYS.COLLECTIONS, JSON.stringify(updated));
    this.notifyUpdates('collections', updated);

    (async () => {
      try {
        await supabaseAdmin.from('collections').upsert(col);
      } catch {
        // Ignored
      }
    })();

    return updated;
  },

  deleteCollection(colId: string): AdminCollection[] {
    const current = this.getCollections();
    const updated = current.filter((c) => c.id !== colId);
    localStorage.setItem(STORAGE_KEYS.COLLECTIONS, JSON.stringify(updated));
    this.notifyUpdates('collections', updated);

    (async () => {
      try {
        await supabaseAdmin.from('collections').delete().eq('id', colId);
      } catch {
        // Ignored
      }
    })();

    return updated;
  },

  // ORDERS
  getOrders(): AdminOrder[] {
    const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
    if (!raw) {
      const seededOrders = SEED_ORDERS.map(normalizeOrderPayments);
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(seededOrders));
      return seededOrders;
    }
    try {
      const orders = (JSON.parse(raw) as AdminOrder[])
        .map(normalizeOrderPayments)
        .map((order) => ({
          ...order,
          items: order.items.map((item) => ({
            ...item,
            image: resolveStoreImageUrl(item.image, STORE_IMAGE_ASSETS.claraWhite),
          })),
        }));
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
      return orders;
    } catch {
      return SEED_ORDERS.map(normalizeOrderPayments);
    }
  },

  async addOrder(order: AdminOrder, fulfillment: Fulfillment, requestId: string): Promise<AdminOrder> {
    const { data, error } = await supabase.rpc('place_web_order', {
      request_id: requestId,
      customer_name: order.customerName,
      customer_phone: order.customerPhone,
      customer_email: order.customerEmail,
      delivery_city: order.city,
      delivery_address: order.address,
      fulfillment,
      expected_total: order.totalAmount,
      order_items: order.items.map(({ productId, size, color, quantity }) => ({ productId, size, color, quantity })),
    });

    if (error) {
      if (error.code === 'P0001') throw new Error(error.message);
      throw new Error('Online checkout is unavailable right now. You can order on WhatsApp below.');
    }

    const receipt = normalizeOrderPayments({
      ...order,
      orderNumber: data.orderNumber,
      totalAmount: Number(data.totalAmount),
      createdAt: data.createdAt,
      updatedAt: data.createdAt,
    });

    try {
      const updated = [receipt, ...this.getOrders().filter((entry) => entry.id !== receipt.id)];
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
      this.notifyUpdates('orders', updated);
    } catch {
      // The order has already been saved in Supabase.
    }

    void this.fetchProducts().catch(() => {});
    return receipt;
  },

  async fetchOrders(): Promise<AdminOrder[] | null> {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user.app_metadata.role !== 'admin') return null;

    const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (error) throw new Error(error.message);

    return data.map((row) => normalizeOrderPayments({
      id: row.id,
      orderNumber: row.order_number,
      customerName: row.customer_name,
      customerPhone: row.customer_phone,
      customerEmail: row.customer_email,
      city: row.city,
      address: row.address,
      discreetPackaging: row.discreet_packaging,
      paymentMethod: row.payment_method,
      paymentStatus: row.payment_status,
      cashReceivingStatus: row.cash_receiving_status,
      orderStatus: row.order_status,
      totalAmount: Number(row.total_amount),
      items: row.items,
      notes: row.notes,
      courier: row.address === PICKUP_ADDRESS ? null : row.courier,
      trackingNumber: row.tracking_number,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }));
  },

  updateOrderStatus(
    orderId: string,
    orderStatus: OrderStatus,
    paymentStatus?: PaymentStatus
  ): AdminOrder[] {
    const current = this.getOrders();
    const updated = current.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          orderStatus,
          paymentStatus: paymentStatus !== undefined ? paymentStatus : order.paymentStatus,
          updatedAt: new Date().toISOString(),
        };
      }
      return order;
    });
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
    this.notifyUpdates('orders', updated);

    (async () => {
      try {
        await supabaseAdmin
          .from('orders')
          .update({
            order_status: orderStatus,
            payment_status: paymentStatus,
            updated_at: new Date().toISOString(),
          })
          .eq('id', orderId);
      } catch {
        // Ignored
      }
    })();

    return updated;
  },

  updatePaymentStatus(orderId: string, paymentStatus: PaymentStatus): AdminOrder[] {
    const current = this.getOrders();
    const updated = current.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          paymentStatus,
          updatedAt: new Date().toISOString(),
        };
      }
      return order;
    });
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
    this.notifyUpdates('orders', updated);

    (async () => {
      try {
        await supabaseAdmin
          .from('orders')
          .update({
            payment_status: paymentStatus,
            updated_at: new Date().toISOString(),
          })
          .eq('id', orderId);
      } catch {
        // Ignored
      }
    })();

    return updated;
  },

  updateCashReceivingStatus(
    orderId: string,
    cashReceivingStatus: CashReceivingStatus
  ): AdminOrder[] {
    const current = this.getOrders();
    const updated = current.map((order) =>
      order.id === orderId
        ? { ...order, cashReceivingStatus, updatedAt: new Date().toISOString() }
        : order
    );
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(updated));
    this.notifyUpdates('orders', updated);

    (async () => {
      try {
        await supabaseAdmin
          .from('orders')
          .update({
            cash_receiving_status: cashReceivingStatus,
            updated_at: new Date().toISOString(),
          })
          .eq('id', orderId);
      } catch {
        // Local storage remains the active fallback.
      }
    })();

    return updated;
  },

  // BRAND SETTINGS (Governed from Admin Dashboard Only)
  getBrandSettings(): BrandSettings {
    const raw = localStorage.getItem(STORAGE_KEYS.BRAND_SETTINGS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.BRAND_SETTINGS, JSON.stringify(DEFAULT_BRAND_SETTINGS));
      return DEFAULT_BRAND_SETTINGS;
    }
    try {
      return { ...DEFAULT_BRAND_SETTINGS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_BRAND_SETTINGS;
    }
  },

  updateBrandSettings(settings: Partial<BrandSettings>): BrandSettings {
    const current = this.getBrandSettings();
    const updated: BrandSettings = {
      ...current,
      ...settings,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.BRAND_SETTINGS, JSON.stringify(updated));
    this.notifyUpdates('brand_settings', updated);
    return updated;
  },

  resetBrandSettings(): BrandSettings {
    localStorage.setItem(STORAGE_KEYS.BRAND_SETTINGS, JSON.stringify(DEFAULT_BRAND_SETTINGS));
    this.notifyUpdates('brand_settings', DEFAULT_BRAND_SETTINGS);
    return DEFAULT_BRAND_SETTINGS;
  },

  // OPERATIONAL KPIS (Fabric restock 23%, Fiscal Cycle 2026, Direct Orders 12%, Courier Ratio 1.24)
  getOperationalKPIs(): OperationalKPIs {
    const raw = localStorage.getItem(STORAGE_KEYS.OPERATIONAL_KPIS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.OPERATIONAL_KPIS, JSON.stringify(DEFAULT_OPERATIONAL_KPIS));
      return DEFAULT_OPERATIONAL_KPIS;
    }
    try {
      return { ...DEFAULT_OPERATIONAL_KPIS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_OPERATIONAL_KPIS;
    }
  },

  updateOperationalKPIs(kpis: Partial<OperationalKPIs>): OperationalKPIs {
    const current = this.getOperationalKPIs();
    const updated: OperationalKPIs = {
      ...current,
      ...kpis,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.OPERATIONAL_KPIS, JSON.stringify(updated));
    this.notifyUpdates('operational_kpis', updated);
    return updated;
  },
};
