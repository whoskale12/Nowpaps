import { notFound } from "next/navigation";
import ProductDetail from "./ProductDetail";
import { getProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const products = await getProducts();
  const index = products.findIndex((p) => p.slug === slug || p.id === slug);
  if (index === -1) notFound();
  const product = products[index];
  const prev = index > 0 ? products[index - 1] : null;
  const next = index < products.length - 1 ? products[index + 1] : null;
  return <ProductDetail product={product} prev={prev} next={next} />;
}
