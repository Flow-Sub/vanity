import { useState, useEffect } from 'react';
import { Product, BraCategory } from '../types/product';
import { AdminDataManager, AdminProduct, AdminCategory } from '../lib/supabase';
import { resolveStoreImageUrl, STORE_IMAGE_ASSETS } from '../assets/imageUrls';

export const HERO_IMAGE = STORE_IMAGE_ASSETS.heroEditorial;

const SISTER_SIZE_MAP: Record<string, string[]> = {
  '30B': ['28C', '32A'],
  '32B': ['30C', '34A'],
  '32C': ['30D', '34B'],
  '34B': ['32C', '36A'],
  '34C': ['32D', '36B'],
  '34D': ['32DD', '36C'],
  '36B': ['34C', '38A'],
  '36C': ['34D', '38B'],
  '36D': ['34DD', '38C'],
  '38B': ['36C', '40A'],
  '38C': ['36D', '40B'],
  '40B': ['38C', '42A'],
};

export function adminProductToStorefrontProduct(ap: AdminProduct): Product {
  const defaultLabels: Record<string, string> = {
    'padded-tshirt': 'Padded & T-Shirt',
    'daily-comfort': 'Daily Comfort',
    'fancy-lace': 'Fancy & Lace',
    'full-support': 'Full Support',
    'strapless': 'Strapless & Multiway',
    'under-1000': 'Under Rs. 1000',
    'bridal-silk': 'Bridal & Silk',
    'shapewear': 'Shapewear & Bodysuits',
  };

  const categoryKey = (ap.category as BraCategory) || 'padded-tshirt';
  const categoryLabel = ap.categoryLabel || defaultLabels[categoryKey] || 'Bras & Essentials';
  const slug = ap.slug || ap.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  // Stable catalog defaults: use the complete ID so products sharing a prefix differ.
  const productSeed = Array.from(ap.id).reduce((seed, character) =>
    (seed * 31 + character.charCodeAt(0)) >>> 0, 0);

  return {
    id: ap.id,
    name: ap.name,
    slug,
    category: categoryKey,
    categoryLabel,
    price: ap.price,
    originalPrice: ap.originalPrice,
    rating: [4.7, 4.8, 4.9, 5.0][productSeed % 4],
    reviewCount: 42 + (productSeed % 180),
    whiteBgImage: resolveStoreImageUrl(ap.whiteBgImage, STORE_IMAGE_ASSETS.claraWhite),
    hoverImage: resolveStoreImageUrl(
      ap.hoverImage || ap.whiteBgImage,
      STORE_IMAGE_ASSETS.claraDetail
    ),
    description: ap.description || 'Crafted with premium soft-touch fabric for all-day comfort and seamless support.',
    tagline: ap.tagline || 'Signature everyday sculpted lift with invisible contours.',
    fabric: ap.fabric || '85% Micro-Modal Nylon, 15% Spandex blend',
    coverage: (ap.coverage as any) || 'Demi Cup',
    padding: (ap.padding as any) || 'Lightly Padded',
    underwire: (ap.underwire as any) || 'Wired',
    availableSizes:
      ap.availableSizes && ap.availableSizes.length > 0
        ? ap.availableSizes
        : ['32B', '34B', '36B', '38B'],
    colors:
      ap.colors && ap.colors.length > 0
        ? ap.colors
        : [
            { name: 'Dusty Rose', hex: '#BA7A83' },
            { name: 'Classic Black', hex: '#1C1917' },
          ],
    sisterSizes: SISTER_SIZE_MAP,
    inStock: ap.inStock && ap.stock > 0,
    featured: !!ap.featured,
    bestSeller: !!ap.bestSeller,
  };
}

export const BASE_PRODUCTS: Product[] = [
  {
    id: 'vanity-clara-contour',
    name: 'Clara Seamless T-Shirt Bra',
    slug: 'clara-seamless-tshirt-bra',
    category: 'padded-tshirt',
    categoryLabel: 'Padded & T-Shirt',
    price: 1850,
    originalPrice: 2250,
    rating: 4.9,
    reviewCount: 142,
    whiteBgImage: STORE_IMAGE_ASSETS.claraWhite,
    hoverImage: STORE_IMAGE_ASSETS.claraDetail,
    tagline: 'Signature everyday sculpted lift with invisible contours under kurtas & tees.',
    description: 'The Clara is our award-winning everyday t-shirt bra engineered specifically for South Asian weather and styling. Built with ultra-thin breathable memory foam cups that mold naturally to your shape, zero poke underwire, and brushed microfiber wings that prevent back bulges. Wear comfortably for 14+ hours without red strap marks.',
    fabric: '85% Micro-Modal Nylon, 15% Spandex blend with rose gold hardware',
    coverage: 'Demi Cup',
    padding: 'Lightly Padded',
    underwire: 'Wired',
    availableSizes: ['32B', '32C', '34B', '34C', '34D', '36B', '36C', '36D', '38B', '38C'],
    colors: [
      { name: 'Dusty Rose', hex: '#BA7A83' },
      { name: 'Nude Almond', hex: '#E2BFB0' },
      { name: 'Classic Black', hex: '#1C1917' },
    ],
    sisterSizes: {
      '32B': ['30C', '34A'],
      '32C': ['30D', '34B'],
      '34B': ['32C', '36A'],
      '34C': ['32D', '36B'],
      '36B': ['34C', '38A'],
      '36C': ['34D', '38B'],
      '38B': ['36C', '40A'],
      '38C': ['36D', '40B'],
    },
    inStock: true,
    featured: true,
    bestSeller: true,
  },
  {
    id: 'vanity-marseille-lace',
    name: 'Marseille Scalloped Lace Bralette',
    slug: 'marseille-scalloped-lace-bralette',
    category: 'fancy-lace',
    categoryLabel: 'Fancy & Lace',
    price: 2450,
    originalPrice: 2800,
    rating: 4.8,
    reviewCount: 96,
    whiteBgImage: STORE_IMAGE_ASSETS.laceWhite,
    hoverImage: STORE_IMAGE_ASSETS.laceDetail,
    tagline: 'Sensual French scalloped lace with soft stretch mesh and deep crimson lining.',
    description: 'An ode to delicate European craftsmanship adapted with comfortable modesty. The Marseille features intricate floral corded lace over a soft crimson inner cup, delicate scalloped neckline, and double-lined mesh side wings. Offers light support without any rigid underwire, making it a luxurious evening choice.',
    fabric: '90% Polyamide French Lace, 10% Elastane with 24K gold-plated sliders',
    coverage: 'Plunge',
    padding: 'Non-Padded',
    underwire: 'Wired',
    availableSizes: ['32B', '32C', '34B', '34C', '36B', '36C', '38B'],
    colors: [
      { name: 'Crimson Noir', hex: '#58111A' },
      { name: 'Onyx Black', hex: '#18181B' },
      { name: 'Champagne Silk', hex: '#F3E5D8' },
    ],
    sisterSizes: {
      '32B': ['34A', '30C'],
      '34B': ['32C', '36A'],
      '34C': ['32D', '36B'],
      '36B': ['34C', '38A'],
      '36C': ['34D', '38B'],
      '38B': ['36C', '40A'],
    },
    inStock: true,
    featured: true,
    bestSeller: true,
  },
  {
    id: 'vanity-breeze-cotton',
    name: 'Breeze Pure Organic Cotton Wireless',
    slug: 'breeze-pure-organic-cotton-wireless',
    category: 'daily-comfort',
    categoryLabel: 'Daily Comfort',
    price: 990,
    originalPrice: 1350,
    rating: 4.9,
    reviewCount: 218,
    whiteBgImage: STORE_IMAGE_ASSETS.cottonWhite,
    hoverImage: STORE_IMAGE_ASSETS.cottonDetail,
    tagline: '100% Breathable combed cotton for Pakistan’s sweltering summer heat.',
    description: 'Designed in Karachi for 40°C summer afternoons. Made with 100% organic long-staple combed cotton that wicks away sweat effortlessly. Features soft ribbed double-layer fabric cups, non-dig elastic band, and wirefree construction so gentle you can sleep in it.',
    fabric: '95% Combed Organic Cotton, 5% Spandex stretch band',
    coverage: 'Full Coverage',
    padding: 'Non-Padded',
    underwire: 'Wireless',
    availableSizes: ['30B', '32B', '32C', '34B', '34C', '36B', '36C', '38B', '38C', '40B', '42B'],
    colors: [
      { name: 'Sand Dune', hex: '#DECBB7' },
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Blush Cream', hex: '#F7E7E2' },
    ],
    sisterSizes: {
      '32B': ['34A'],
      '34B': ['32C', '36A'],
      '36B': ['34C', '38A'],
      '38B': ['36C', '40A'],
      '40B': ['38C', '42A'],
    },
    inStock: true,
    featured: true,
    bestSeller: true,
  },
  {
    id: 'vanity-noir-support',
    name: 'Empress Full Coverage Support Bra',
    slug: 'empress-full-coverage-support-bra',
    category: 'full-support',
    categoryLabel: 'Full Support',
    price: 2190,
    originalPrice: 2600,
    rating: 4.9,
    reviewCount: 164,
    whiteBgImage: STORE_IMAGE_ASSETS.supportWhite,
    hoverImage: STORE_IMAGE_ASSETS.supportDetail,
    tagline: 'High-lift reinforcement for D+ cups with cushioned anti-gravity shoulder straps.',
    description: 'Engineered specifically for fuller busts needing all-day posture support without heavy bulk. Features a three-section cup design with side sling reinforcement, wide back wings with 4-hook closure, and thick ergonomic shoulder cushioning to eliminate neck strain.',
    fabric: 'Powernet Mesh & High-density microtech fabric with memory wire',
    coverage: 'Full Coverage',
    padding: 'Lightly Padded',
    underwire: 'Wired',
    availableSizes: ['34C', '34D', '36C', '36D', '38C', '38D', '40C', '40D', '42C', '42D'],
    colors: [
      { name: 'Midnight Onyx', hex: '#121212' },
      { name: 'Deep Berry', hex: '#4A1525' },
      { name: 'Mocha Tan', hex: '#826655' },
    ],
    sisterSizes: {
      '34C': ['32D', '36B'],
      '34D': ['36C', '32DD'],
      '36C': ['34D', '38B'],
      '36D': ['38C', '34DD'],
      '38C': ['36D', '40B'],
      '38D': ['40C', '36DD'],
      '40C': ['38D', '42B'],
      '40D': ['42C', '38DD'],
    },
    inStock: true,
    featured: true,
    bestSeller: true,
  },
  {
    id: 'vanity-aurelia-strapless',
    name: 'Aurelia 5-Way Stay-Put Strapless',
    slug: 'aurelia-stay-put-strapless-bra',
    category: 'strapless',
    categoryLabel: 'Strapless & Multiway',
    price: 2250,
    originalPrice: 2700,
    rating: 4.7,
    reviewCount: 88,
    whiteBgImage: STORE_IMAGE_ASSETS.straplessWhite,
    hoverImage: STORE_IMAGE_ASSETS.straplessDetail,
    tagline: 'Medical-grade non-slip silicone wave technology that never slips down.',
    description: 'The ultimate solution for wedding formal wear, bridal lehengas, off-shoulder maxis, and sheer necklines. Engineered with patented silicone wave grips along the top and bottom bands that lock securely against skin without irritation. Includes detachable clear and matching fabric straps for 5 wear styles.',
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
    sisterSizes: {
      '32B': ['34A', '30C'],
      '34B': ['32C', '36A'],
      '34C': ['32D', '36B'],
      '36B': ['34C', '38A'],
      '36C': ['34D', '38B'],
      '38B': ['36C', '40A'],
    },
    inStock: true,
    featured: false,
    bestSeller: true,
  },
  {
    id: 'vanity-emerald-plunge',
    name: 'Siren Emerald Satin Plunge Push-Up',
    slug: 'siren-emerald-satin-plunge-pushup',
    category: 'fancy-lace',
    categoryLabel: 'Fancy & Lace',
    price: 2390,
    originalPrice: 2850,
    rating: 4.8,
    reviewCount: 73,
    whiteBgImage: STORE_IMAGE_ASSETS.plungeWhite,
    hoverImage: STORE_IMAGE_ASSETS.plungeDetail,
    tagline: 'Lustrous jewel-toned satin with graduated push-up boost and front clasp.',
    description: 'Crafted for deep V-necklines and special festive occasions. Features lustrous jewel-toned emerald satin cups trimmed in scalloped eyelash lace, a gold front barrel closure for effortless wear, and angled graduated boost cushions that create a naturally enhanced cleavage.',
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
    sisterSizes: {
      '32B': ['34A', '30C'],
      '34B': ['32C', '36A'],
      '34C': ['32D', '36B'],
      '36B': ['34C', '38A'],
      '36C': ['34D', '38B'],
    },
    inStock: true,
    featured: false,
    bestSeller: false,
  },
  {
    id: 'vanity-everyday-basic',
    name: 'Cotton Blossom Non-Padded Everyday Bra',
    slug: 'cotton-blossom-non-padded-everyday-bra',
    category: 'under-1000',
    categoryLabel: 'Under Rs. 1000',
    price: 890,
    originalPrice: 1150,
    rating: 4.7,
    reviewCount: 189,
    whiteBgImage: STORE_IMAGE_ASSETS.cottonWhite,
    hoverImage: STORE_IMAGE_ASSETS.cottonDetail,
    tagline: 'Essential non-padded cotton cup with soft cotton stretch band for home wear.',
    description: 'Our most budget-friendly everyday staple without sacrificing stitching standards. Clean cut, unlined breathable cotton that keeps you fresh and airy all day long under loose kurtis and loungewear.',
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
    sisterSizes: {
      '32B': ['34A'],
      '34B': ['32C', '36A'],
      '36B': ['34C', '38A'],
    },
    inStock: true,
    featured: false,
    bestSeller: true,
  }
];

export const PAKISTAN_CITIES = [
  { name: 'Karachi', province: 'Sindh', transitDays: '1-2 Days', codAvailable: true },
  { name: 'Lahore', province: 'Punjab', transitDays: '2-3 Days', codAvailable: true },
  { name: 'Islamabad', province: 'Federal Capital', transitDays: '2-3 Days', codAvailable: true },
  { name: 'Rawalpindi', province: 'Punjab', transitDays: '2-3 Days', codAvailable: true },
  { name: 'Faisalabad', province: 'Punjab', transitDays: '2-3 Days', codAvailable: true },
  { name: 'Multan', province: 'Punjab', transitDays: '2-4 Days', codAvailable: true },
  { name: 'Peshawar', province: 'Khyber Pakhtunkhwa', transitDays: '3-4 Days', codAvailable: true },
  { name: 'Quetta', province: 'Balochistan', transitDays: '3-5 Days', codAvailable: true },
  { name: 'Sialkot', province: 'Punjab', transitDays: '2-3 Days', codAvailable: true },
  { name: 'Gujranwala', province: 'Punjab', transitDays: '2-3 Days', codAvailable: true },
  { name: 'Hyderabad', province: 'Sindh', transitDays: '2-3 Days', codAvailable: true },
  { name: 'Abbottabad', province: 'Khyber Pakhtunkhwa', transitDays: '3-4 Days', codAvailable: true },
  { name: 'Bahawalpur', province: 'Punjab', transitDays: '3-4 Days', codAvailable: true },
  { name: 'Sargodha', province: 'Punjab', transitDays: '2-3 Days', codAvailable: true },
  { name: 'Sukkur', province: 'Sindh', transitDays: '3-4 Days', codAvailable: true },
];

export const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    userName: 'Ayesha K.',
    city: 'Lahore, DHA Phase 5',
    rating: 5,
    title: 'Finally found a bra that does not pinch by 4 PM!',
    comment: 'I was hesitant to buy lingerie online in Pakistan, but Vanity.pk exceeded expectations. The parcel arrived in a completely unbranded, discreet brown box with no lingerie mentions. The Clara bra fits like a dream under lawn suits.',
    verified: true,
    sizePurchased: '34B (Dusty Rose)',
    date: '3 days ago',
  },
  {
    id: 'rev-2',
    userName: 'Zainab F.',
    city: 'Karachi, Clifton',
    rating: 5,
    title: 'Breeze Cotton is a savior in Karachi humidity',
    comment: 'The organic cotton bra is so light and breathable. The underbust elastic does not roll or leave red marks. Ordered 3 more for my sister immediately.',
    verified: true,
    sizePurchased: '36C (Sand Dune)',
    date: '1 week ago',
  },
  {
    id: 'rev-3',
    userName: 'Mahnoor S.',
    city: 'Islamabad, F-7',
    rating: 5,
    title: 'The size guide and sister size advice was 100% accurate',
    comment: 'I usually wore 34B and had cup spillage. Their online fit finder suggested 32C as sister size. It transformed my posture and silhouette completely. Free COD delivery was super fast too!',
    verified: true,
    sizePurchased: '32C (Marseille Lace)',
    date: '2 weeks ago',
  },
];

// ─────────────────────────────────────────────────────────────
// Live Synchronized Data Accessors (Admin <-> Storefront Two-Way Sync)
// ─────────────────────────────────────────────────────────────

export function getLiveProducts(): Product[] {
  try {
    const adminProducts = AdminDataManager.getProducts();
    if (adminProducts && adminProducts.length > 0) {
      // Map all admin products into storefront format
      const converted = adminProducts.map(adminProductToStorefrontProduct);

      // Also ensure any base products with special IDs or slugs match
      return converted;
    }
  } catch (err) {
    console.error('Failed to retrieve live admin products:', err);
  }
  return BASE_PRODUCTS;
}

export function getLiveProduct(idOrSlug: string): Product | undefined {
  if (!idOrSlug) return undefined;
  const live = getLiveProducts();
  const clean = idOrSlug.trim().toLowerCase();

  const found = live.find(
    (p) =>
      p.id.toLowerCase() === clean ||
      p.slug.toLowerCase() === clean ||
      (p.id === 'prod-1' && (clean === 'vanity-clara-contour' || clean.includes('clara'))) ||
      (p.id === 'prod-2' && (clean === 'vanity-marseille-lace' || clean.includes('marseille'))) ||
      (p.id === 'prod-3' && (clean === 'vanity-breeze-cotton' || clean.includes('breeze'))) ||
      (p.id === 'prod-4' && (clean === 'vanity-aurelia-strapless' || clean === 'aurelia-stay-put-strapless-bra' || clean.includes('aurelia') || clean.includes('aria'))) ||
      (p.id === 'prod-5' && (clean === 'vanity-noir-support' || clean === 'empress-full-coverage-support-bra' || clean.includes('empress') || clean.includes('seraphina'))) ||
      (p.id === 'prod-6' && (clean === 'vanity-emerald-plunge' || clean === 'siren-emerald-satin-plunge-pushup' || clean.includes('emerald') || clean.includes('plunge'))) ||
      (p.id === 'prod-7' && (clean === 'vanity-everyday-basic' || clean === 'cotton-blossom-non-padded-everyday-bra' || clean.includes('cotton-blossom')))
  );

  if (found) return found;

  return BASE_PRODUCTS.find((p) => p.id.toLowerCase() === clean || p.slug.toLowerCase() === clean);
}

// Dynamic PRODUCTS array proxy so imports like `import { PRODUCTS } from '../data/products'`
// automatically retrieve live state on property access
export const PRODUCTS: Product[] = new Proxy(BASE_PRODUCTS, {
  get(target, prop, receiver) {
    const live = getLiveProducts();
    const result = Reflect.get(live, prop, receiver);
    if (typeof result === 'function') {
      return result.bind(live);
    }
    return result;
  },
});

export function useLiveProducts(): Product[] {
  const [products, setProducts] = useState<Product[]>(() => getLiveProducts());

  useEffect(() => {
    let active = true;

    AdminDataManager.fetchProducts()
      .then((databaseProducts) => {
        if (active) setProducts(databaseProducts.map(adminProductToStorefrontProduct));
      })
      .catch((error) => {
        console.error('Could not load products from Supabase:', error);
      });

    const handleUpdate = () => {
      setProducts(getLiveProducts());
    };

    window.addEventListener('vanity_data_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      active = false;
      window.removeEventListener('vanity_data_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return products;
}

export function useLiveCategories(): AdminCategory[] {
  const [categories, setCategories] = useState<AdminCategory[]>(() =>
    AdminDataManager.getCategories()
  );

  useEffect(() => {
    const handleUpdate = () => {
      setCategories(AdminDataManager.getCategories());
    };

    window.addEventListener('vanity_data_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('vanity_data_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return categories;
}
