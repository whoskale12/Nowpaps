"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/catalog";

function formatPrice(pence: number) {
  return "£" + (pence / 100).toFixed(2).replace(/\.00$/, "");
}

type ProductDetailProps = {
  product: Product;
  prev: Product | null;
  next: Product | null;
};

export default function ProductDetail({ product, prev, next }: ProductDetailProps) {
  const { addItem } = useCart();
  const [size, setSize] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [modal, setModal] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const technicalRef = useRef<HTMLButtonElement>(null);
  const sizechartRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!modal) return;
    document.body.style.overflow = "hidden";
    (modal === "technical-details-modal" ? technicalRef.current : sizechartRef.current)?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setModal(null);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modal]);

  const sizes = product.sizes.length
    ? product.sizes.map((variant) => variant.size)
    : ["S", "M", "L", "XL"];

  const images = product.imageUrls.length ? product.imageUrls : [""];
  const descriptionLines = product.description
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  function handleAddToCart() {
    if (!product.available) return;
    addItem(product, size);
    setAdded(true);
    setStatus("Added to cart.");
    window.setTimeout(() => {
      setAdded(false);
      setStatus("");
    }, 1200);
  }

  return (
    <>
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
              <Image
                src={images[activeImage] ?? ""}
                alt={product.title}
                width={600}
                height={600}
                priority={activeImage === 0}
              />
            </figure>
            {images.length > 1 && (
              <div className="product-detail__thumbs" data-product-thumbs>
                {images.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    className={`product-detail__thumb${idx === activeImage ? " product-detail__thumb--active" : ""}`}
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => setActiveImage(idx)}
                  >
                    <Image src={imgSrc} alt={`${product.title} ${idx + 1}`} width={72} height={72} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <section className="product-detail__info" aria-labelledby="product-title">
            <div className="product-detail__info-head">
              <h1 id="product-title" className="capsize">{product.title}</h1>
              <p className="product-detail__status-text capsize">{product.available ? "Available" : "Sold Out"}</p>
            </div>
            <div className="product-detail__info-body">
              {descriptionLines.length > 0 && (
                <ul className="product-detail__bullets capsize" data-product-bullets>
                  {descriptionLines.map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              )}
              <p className="product-detail__model capsize">MODEL IS 188CM WEARING SIZE LARGE</p>
              <div className="product-detail__accordions">
                <div className="product-detail__accordion">
                  <h2>
                    <button
                      type="button"
                      className="product-detail__accordion-button capsize"
                      data-open-modal="technical-details-modal"
                      onClick={() => setModal("technical-details-modal")}
                    >
                      <span className="product-detail__accordion-label">Technical Details</span>
                      <svg className="product-detail__accordion-icon" width={10} height={10} viewBox="0 0 123.96 123.96" fill="currentColor" aria-hidden="true">
                        <path d="M117.98 28.02 62.04 83.96 6.02 27.93 0 33.95l62.03 62.03 61.93-61.93-5.98-6.03z" />
                      </svg>
                    </button>
                  </h2>
                </div>
                <div className="product-detail__accordion">
                  <h2>
                    <button
                      type="button"
                      className="product-detail__accordion-button capsize"
                      data-open-modal="size-chart-modal"
                      onClick={() => setModal("size-chart-modal")}
                    >
                      <span className="product-detail__accordion-label">Size Chart</span>
                      <svg className="product-detail__accordion-icon" width={10} height={10} viewBox="0 0 123.96 123.96" fill="currentColor" aria-hidden="true">
                        <path d="M117.98 28.02 62.04 83.96 6.02 27.93 0 33.95l62.03 62.03 61.93-61.93-5.98-6.03z" />
                      </svg>
                    </button>
                  </h2>
                </div>
              </div>
              <p className="product-detail__price capsize" data-product-price>{formatPrice(product.price)}</p>
              <div className="product-detail__pager" data-product-pager>
                <Link
                  className="product-detail__pager-link capsize"
                  href={prev ? `/product/${prev.slug}` : "/shop"}
                >
                  ‹ Previous
                </Link>
                <Link
                  className="product-detail__pager-link capsize"
                  href={next ? `/product/${next.slug}` : "/shop"}
                >
                  Next ›
                </Link>
              </div>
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
              <p className="product-detail__status" data-product-status role="status" aria-live="polite">{status}</p>
            </div>
          </section>
        </div>
      </main>

      <div className="product-modal" id="technical-details-modal" data-modal={modal === "technical-details-modal"} aria-hidden={modal !== "technical-details-modal"}>
        <div className="product-modal__panel" role="dialog" aria-modal="true" aria-labelledby="technical-details-title">
          <button
            type="button"
            className="product-modal__close capsize"
            data-modal-close
            ref={technicalRef}
            onClick={() => setModal(null)}
          >
            Close
          </button>
          <div className="product-modal__content">
            <h2 className="capsize">Technical Details</h2>
            <h3 className="capsize" id="technical-details-title">{product.title}</h3>
            <ul className="product-detail__specs" data-technical-details-list>
              {descriptionLines.map((line, idx) => (
                <li key={idx} className="capsize">{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="product-modal" id="size-chart-modal" data-modal={modal === "size-chart-modal"} aria-hidden={modal !== "size-chart-modal"}>
        <div className="product-modal__panel" role="dialog" aria-modal="true" aria-labelledby="size-chart-title">
          <button
            type="button"
            className="product-modal__close capsize"
            data-modal-close
            ref={sizechartRef}
            onClick={() => setModal(null)}
          >
            Close
          </button>
          <div className="product-modal__content">
            <h2 className="capsize">Size Chart</h2>
            <h3 className="capsize" id="size-chart-title">{product.title}</h3>
            <div className="product-detail__table-wrap">
              <table className="product-detail__table">
                <thead>
                  <tr>
                    <th scope="col">Measurement</th>
                    <th scope="col">XS</th>
                    <th scope="col">S</th>
                    <th scope="col">M</th>
                    <th scope="col">L</th>
                    <th scope="col">XL</th>
                    <th scope="col">2XL</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Chest</th>
                    <td>108</td>
                    <td>114</td>
                    <td>120</td>
                    <td>126</td>
                    <td>132</td>
                    <td>138</td>
                  </tr>
                  <tr>
                    <th scope="row">Body Length</th>
                    <td>71</td>
                    <td>73</td>
                    <td>75</td>
                    <td>77</td>
                    <td>80</td>
                    <td>83</td>
                  </tr>
                  <tr>
                    <th scope="row">Sleeve Length</th>
                    <td>79</td>
                    <td>81</td>
                    <td>83</td>
                    <td>85</td>
                    <td>87</td>
                    <td>89</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="product-detail__chart-note">
              <ul className="capsize">
                <li>All measurements in centimetres and taken with the garment laying flat.</li>
                <li>Sleeve and body length measured from side neck point.</li>
                <li>Chest, waist and hem measured as circumference.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
