import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
config({ path: path.join(root, '.env') });
const sourcePath = path.join(root, 'src', 'lib', 'supabase.ts');
const source = await fs.readFile(sourcePath, 'utf8');

const url = process.env.VITE_SUPABASE_URL;
const secretKey = (process.env.SUPABASE_SECRET_KEY || process.env.VITE_SUPABASE_SECRET_KEY);
const bucket = process.env.VITE_SUPABASE_BUCKET || 'Vanity';
if (!url || !secretKey) throw new Error('Missing Supabase values in .env');
const supabase = createClient(url, secretKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const assetFiles = {
  claraWhite: 'bra_clara_white_bg_1792335880503.jpg',
  claraDetail: 'bra_clara_detail_1792335882282.jpg',
  laceWhite: 'bra_lace_white_bg_1792335882217.jpg',
  laceDetail: 'bra_lace_detail_1792335882244.jpg',
  cottonWhite: 'bra_cotton_white_bg_1792335897739.jpg',
  cottonDetail: 'bra_cotton_detail_1792335899091.jpg',
  straplessWhite: 'bra_strapless_white_bg_1792335916326.jpg',
  straplessDetail: 'bra_strapless_detail_1792335916716.jpg',
  supportWhite: 'bra_support_white_bg_1792335898126.jpg',
  supportDetail: 'bra_support_detail_1792335899785.jpg',
  plungeWhite: 'bra_plunge_white_bg_1792335917573.jpg',
  plungeDetail: 'bra_plunge_detail_1792335916824.jpg',
};

const seedStart = source.indexOf('export const SEED_PRODUCTS: AdminProduct[] =');
const seedEnd = source.indexOf('export const SEED_ORDERS:', seedStart);
if (seedStart < 0 || seedEnd < 0) throw new Error('Could not locate SEED_PRODUCTS');
const arrayStart = source.indexOf('[', seedStart);
const seedLiteral = source.slice(arrayStart, seedEnd).trim().replace(/;$/, '');
const placeholderAssets = Object.fromEntries(
  Object.keys(assetFiles).map((key) => [key, `asset:${key}`])
);
const products = Function('STORE_IMAGE_ASSETS', `return (${seedLiteral})`)(placeholderAssets);

const { data: buckets, error: listBucketError } = await supabase.storage.listBuckets();
if (listBucketError) throw listBucketError;
if (!buckets.some((item) => item.id === bucket || item.name === bucket)) {
  const { error } = await supabase.storage.createBucket(bucket, {
    public: true,
    fileSizeLimit: 10 * 1024 * 1024,
    allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
  });
  if (error) throw error;
} else {
  const { error } = await supabase.storage.updateBucket(bucket, { public: true });
  if (error) throw error;
}

const publicUrls = {};
const { data: existingObjects, error: listObjectsError } = await supabase.storage
  .from(bucket)
  .list('products', { limit: 100 });
if (listObjectsError) throw listObjectsError;
const existingNames = new Set((existingObjects ?? []).map((item) => item.name));

for (const [key, fileName] of Object.entries(assetFiles)) {
  const objectPath = `products/${fileName}`;
  if (!existingNames.has(fileName)) {
    const localPath = path.join(root, 'src', 'assets', 'images', fileName);
    const body = await fs.readFile(localPath);
    let uploadError = null;
    for (let attempt = 1; attempt <= 5; attempt += 1) {
      const { error } = await supabase.storage
        .from(bucket)
        .upload(objectPath, new Blob([body], { type: 'image/jpeg' }), {
          contentType: 'image/jpeg',
          cacheControl: '31536000',
          upsert: true,
        });
      uploadError = error;
      if (!error) break;
      if (attempt < 5) await new Promise((resolve) => setTimeout(resolve, attempt * 1500));
    }
    if (uploadError) {
      throw new Error(`Upload failed for ${fileName}: ${uploadError.message}`);
    }
  }
  publicUrls[key] = supabase.storage.from(bucket).getPublicUrl(objectPath).data.publicUrl;
}

const databaseProducts = products.map((product) => ({
  ...product,
  whiteBgImage: publicUrls[product.whiteBgImage.replace('asset:', '')],
  hoverImage: publicUrls[product.hoverImage.replace('asset:', '')],
}));

const { error: upsertError } = await supabase
  .from('products')
  .upsert(databaseProducts, { onConflict: 'id' });
if (upsertError) throw new Error(`Product upsert failed: ${upsertError.message}`);

const { data: storedProducts, error: verifyError } = await supabase
  .from('products')
  .select('id,name,sku,whiteBgImage,hoverImage')
  .order('id');
if (verifyError) throw new Error(`Verification failed: ${verifyError.message}`);

console.log(JSON.stringify({
  bucket,
  uploadedImages: Object.keys(publicUrls).length,
  storedProducts: storedProducts.length,
  products: storedProducts,
}, null, 2));
