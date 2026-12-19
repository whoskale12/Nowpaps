import { createClient } from "@supabase/supabase-js";
import { formatPrice } from "./format";
export { formatPrice };
export type ProductRow = {
  id: string;
  slug: string;
  title: string;
  description: string;
  price_pence: number;
  image_urls: string[];
  availability: "available" | "out_of_stock";
  active: boolean;
};

export type VariantRow = {
  product_id: string;
  size: string;
  stock: number;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  imageUrls: string[];
  available: boolean;
  sizes: { size: string; stock: number }[];
};

export function productFromRow(row: ProductRow, variants: VariantRow[]): Product {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    name: row.title,
    description: row.description,
    price: row.price_pence,
    images: row.image_urls ?? [],
    imageUrls: row.image_urls ?? [],
    available: row.active && row.availability === "available",
    sizes: variants
      .filter((variant) => variant.product_id === row.id)
      .map((variant) => ({ size: variant.size, stock: variant.stock })),
  };
}

export async function getProducts(): Promise<Product[]> {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!rawUrl || !key) return [];
  const url = rawUrl.replace(/\/rest\/v1\/?$/, "");
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const [productsResult, variantsResult] = await Promise.all([
    supabase.from("products").select("*").eq("active", true).order("title"),
    supabase.from("product_variants").select("product_id,size,stock"),
  ]);
  if (productsResult.error || variantsResult.error) return [];
  const variants = variantsResult.data ?? [];
  return (productsResult.data ?? []).map((row) => productFromRow(row as ProductRow, variants));
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((product) => product.slug === slug || product.id === slug);
}
