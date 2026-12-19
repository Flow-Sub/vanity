import angelaAvatar from './images/angela_avatar_1792759046003.jpg';
import claraDetail from './images/bra_clara_detail_1792335882282.jpg';
import claraWhite from './images/bra_clara_white_bg_1792335880503.jpg';
import cottonDetail from './images/bra_cotton_detail_1792335899091.jpg';
import cottonWhite from './images/bra_cotton_white_bg_1792335897739.jpg';
import laceDetail from './images/bra_lace_detail_1792335882244.jpg';
import laceWhite from './images/bra_lace_white_bg_1792335882217.jpg';
import plungeDetail from './images/bra_plunge_detail_1792335916824.jpg';
import plungeWhite from './images/bra_plunge_white_bg_1792335917573.jpg';
import straplessDetail from './images/bra_strapless_detail_1792335916716.jpg';
import straplessWhite from './images/bra_strapless_white_bg_1792335916326.jpg';
import supportDetail from './images/bra_support_detail_1792335899785.jpg';
import supportWhite from './images/bra_support_white_bg_1792335898126.jpg';
import packagingBox from './images/discreet_packaging_box_1792499602393.jpg';
import heroEditorial from './images/hero_lingerie_editorial_1792335880077.jpg';
// Free Pexels editorial by Anna Chernysheva:
// https://www.pexels.com/photo/woman-wearing-beige-brassiere-2309344/
import heroEditorialPexels from './images/hero_editorial_pexels_anna_chernysheva.jpg';

/**
 * Vite-processed URLs for images that ship with the storefront.
 *
 * Keep remote Supabase URLs as data; only local fallbacks should use these
 * imports so production builds fingerprint and emit the files correctly.
 */
export const STORE_IMAGE_ASSETS = {
  heroLaceMobile: 'https://jcehpkdtblbubrjtoeeh.supabase.co/storage/v1/object/public/Vanity/homepage/elegant-lace-mobile-hero.png',
  brandStoryBurgundy: 'https://jcehpkdtblbubrjtoeeh.supabase.co/storage/v1/object/public/Vanity/homepage/redefining-intimates-burgundy-lace.png',
  heroLacePedestals: 'https://jcehpkdtblbubrjtoeeh.supabase.co/storage/v1/object/public/Vanity/homepage/luxury-lace-cream-pedestals.png',
  angelaAvatar,
  claraDetail,
  claraWhite,
  cottonDetail,
  cottonWhite,
  laceDetail,
  laceWhite,
  plungeDetail,
  plungeWhite,
  straplessDetail,
  straplessWhite,
  supportDetail,
  supportWhite,
  packagingBox,
  heroEditorial,
  heroEditorialPexels,
} as const;

const LEGACY_LOCAL_IMAGE_URLS: Record<string, string> = {
  '/src/assets/images/angela_avatar_1792759046003.jpg': angelaAvatar,
  '/src/assets/images/bra_clara_detail_1792335882282.jpg': claraDetail,
  '/src/assets/images/bra_clara_white_bg_1792335880503.jpg': claraWhite,
  '/src/assets/images/bra_cotton_detail_1792335899091.jpg': cottonDetail,
  '/src/assets/images/bra_cotton_white_bg_1792335897739.jpg': cottonWhite,
  '/src/assets/images/bra_lace_detail_1792335882244.jpg': laceDetail,
  '/src/assets/images/bra_lace_white_bg_1792335882217.jpg': laceWhite,
  '/src/assets/images/bra_plunge_detail_1792335916824.jpg': plungeDetail,
  '/src/assets/images/bra_plunge_white_bg_1792335917573.jpg': plungeWhite,
  '/src/assets/images/bra_strapless_detail_1792335916716.jpg': straplessDetail,
  '/src/assets/images/bra_strapless_white_bg_1792335916326.jpg': straplessWhite,
  '/src/assets/images/bra_support_detail_1792335899785.jpg': supportDetail,
  '/src/assets/images/bra_support_white_bg_1792335898126.jpg': supportWhite,
  '/src/assets/images/discreet_packaging_box_1792499602393.jpg': packagingBox,
  '/src/assets/images/hero_lingerie_editorial_1792335880077.jpg': heroEditorial,
};

/** Converts legacy dev-only `/src/assets/...` values while leaving CDN,
 * Supabase, data/blob, and other externally supplied URLs untouched. */
export function resolveStoreImageUrl(
  value: string | null | undefined,
  fallback: string = claraWhite
): string {
  const trimmed = value?.trim();
  if (!trimmed) return fallback;

  const normalized = trimmed.replace(/\\/g, '/');
  const lookupKey = normalized.startsWith('/') ? normalized : `/${normalized}`;
  return LEGACY_LOCAL_IMAGE_URLS[lookupKey] ?? trimmed;
}
