import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';

config({ quiet: true });
const client = createClient(process.env.VITE_SUPABASE_URL, (process.env.SUPABASE_SECRET_KEY || process.env.VITE_SUPABASE_SECRET_KEY), {
  auth: { persistSession: false },
});
const bucket = process.env.VITE_SUPABASE_BUCKET || 'Vanity';
const path = 'homepage/redefining-intimates-burgundy-lace.png';
const { error } = await client.storage.from(bucket).upload(
  path,
  readFileSync('Redefining Intimates in Burgundy and Lace.png'),
  { contentType: 'image/png', upsert: true, cacheControl: '31536000' },
);
if (error) throw error;
const { data } = client.storage.from(bucket).getPublicUrl(path);
const response = await fetch(data.publicUrl, { method: 'HEAD' });
if (!response.ok) throw new Error(`Public image returned ${response.status}`);
console.log(data.publicUrl);
