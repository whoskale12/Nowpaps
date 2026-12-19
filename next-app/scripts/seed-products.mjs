import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const catalogPath = path.join(here, '..', 'data', 'catalog.json');
const required = ['NEXT_PUBLIC_SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'];
for (const key of required) {
  if (!process.env[key]) throw new Error(`Missing environment variable: ${key}`);
}

const { products } = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
if (!Array.isArray(products) || products.length !== 75) {
  throw new Error(`Expected 75 catalog products, found ${products?.length ?? 0}; refusing to seed.`);
}

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL.replace(/\/rest\/v1\/$/, ''), process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const sizes = (process.env.SEED_DEFAULT_SIZES || 'S,M,L,XL,2XL').split(',').map(s => s.trim()).filter(Boolean);
const defaultStock = Number.parseInt(process.env.SEED_DEFAULT_STOCK || '10', 10);
if (!Number.isInteger(defaultStock) || defaultStock < 0) throw new Error('SEED_DEFAULT_STOCK must be a non-negative integer');

let done = 0;
for (const source of products) {
  const slug = String(source.slug || source.id || '').trim();
  if (!slug) throw new Error('Catalog row is missing slug/id');
  const title = String(source.title || source.name || `Archive ${slug}`).trim();
  const pricePence = Number(source.price);
  if (!Number.isInteger(pricePence) || pricePence < 0) throw new Error(`Invalid integer pence price for ${slug}`);
  const imagePaths = Array.isArray(source.images) ? source.images : [];
  const imageUrls = imagePaths.map(p => String(p).replace(/^assets\//, '/'));
  const { data: product, error } = await supabase.from('products').upsert({
    slug,
    title,
    description: String(source.description || ''),
    price_pence: pricePence,
    availability: source.availability === 'sold_out' ? 'out_of_stock' : 'available',
    image_urls: imageUrls,
  }, { onConflict: 'slug' }).select('id,slug').single();
  if (error) throw new Error(`Product ${slug}: ${error.message}`);

  const variants = sizes.map(size => ({ product_id: product.id, size, stock: defaultStock }));
  const { error: variantError } = await supabase.from('product_variants').upsert(variants, { onConflict: 'product_id,size' });
  if (variantError) throw new Error(`Variants for ${slug}: ${variantError.message}`);
  done++;
}
console.log(`Seeded ${done} products; default variants=${sizes.join(',')}; stock=${defaultStock} each.`);
console.log('WARNING: default stock is placeholder inventory. Confirm actual stock before accepting orders.');
