import Image from "next/image";
import { getProducts, formatPrice, type Product } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const products = await getProducts();
  return <ShopClient products={products} />;
}

function ShopClient({ products }: { products: Product[] }) {
  const categories = ["All", "New", "Jackets", "Knitwear", "Shirting", "Tops", "Bottoms", "Shorts", "Tracksuits", "Hoods", "Sweatshirts", "Longsleeves", "T-Shirts", "Hats", "Underwear", "Footwear", "Bags", "Accessories", "Hardware"];
  return (
    <main>
      <nav className="shop-rail" aria-label="Product categories"><ul className="shop-rail__list">
        {categories.map((category) => <li className="shop-rail__item" key={category}><a className="shop-rail__link capsize" href="/shop">{category}</a></li>)}
      </ul></nav>
      <section className="shop-container"><div className="shop-grid" data-shop-grid>
        {products.map((product) => <article className="product-card" key={product.id}>
          <a className="product-card__link" href={"/product/" + product.slug} aria-label={product.title}>
            <div className="product-card__media"><Image src={product.imageUrls[0]} alt={product.title} width={400} height={400} loading="lazy" /></div>
            <div className="product-card__caption"><h3 className="product-card__title capsize">{product.title}</h3><p className="product-card__price capsize">{formatPrice(product.price)}</p></div>
          </a>
          <button className="product-card__add" type="button" data-product-add={product.id}>Add to Cart</button>
        </article>)}
      </div></section>
    </main>
  );
}
