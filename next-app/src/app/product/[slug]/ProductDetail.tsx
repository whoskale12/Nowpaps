"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/catalog";

function formatPrice(pence: number) {
  return "£" + (pence / 100).toFixed(2).replace(/\.00$/, "");
}

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  function handleAddToCart() {
    if (!size) {
      window.alert("Please select a size first.");
      return;
    }
    addItem(product, size);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  const sizes = ["S", "M", "L", "XL", "2XL"];

  return (
    <main className="product-detail product-detail--catalog" data-product-page>
      <Link className="product-detail__back" href="/shop" aria-label="Back to web shop">
        <svg className="product-detail__back-icon" width={10} height={10} viewBox="0 0 123.96 123.96" fill="currentColor" aria-hidden="true">
          <path d="M85.742,1.779l-56,56c-2.3,2.3-2.3,6.1,0,8.401l56,56c3.801,3.8,10.2,1.1,10.2-4.2v-112C95.942,0.679,89.543-2.021,85.742,1.779z" />
        </svg>
        <span className="product-detail__back-label">Back</span>
      </Link>
      <div className="product-detail__layout" data-product-content>
        <div className="product-detail__media-col">
          <figure className="product-detail__gallery">
            <Image src={product.imageUrls[0]} alt={product.title} width={600} height={600} className="object-cover" priority />
          </figure>
        </div>
        <section className="product-detail__info" aria-labelledby="product-title">
          <div className="product-detail__info-head">
            <h1 id="product-title" className="capsize">{product.title}</h1>
            <p className="product-detail__price capsize">{formatPrice(product.price)}</p>
          </div>
          <div className="product-detail__info-body">
            <ul className="product-detail__bullets capsize" data-product-bullets>
              {product.description.split("\n").map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
            <fieldset className="product-detail__sizes">
              <legend className="capsize">Size</legend>
              <div className="product-detail__size-list" data-product-size-list>
                {sizes.map((s) => (
                  <button
                    key={s}
                    className="product-detail__size capsize"
                    type="button"
                    aria-pressed={size === s}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
            <button className="product-detail__add capsize" type="button" onClick={handleAddToCart}>
              {added ? "Added" : "Add to Cart"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}