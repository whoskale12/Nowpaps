"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const slides = [
  { title: "BEIJING SHOP", label: "VIEW SHOP", href: "https://www.instagram.com/nowpaps.store/", desktop: "/images/hero/hero-nowpaps-beijing-desktop.jpg", mobile: "/images/hero/hero-nowpaps-beijing-mobile.jpg", bg: "#FEEE5A", text: "#000000", overlay: "0 0 0" },
  { title: "HOLIDAY 2026 RANGE", label: "VIEW RANGE", href: "https://www.instagram.com/nowpaps.studios/", desktop: "/images/hero/hero-nowpaps-range-desktop.jpg", mobile: "/images/hero/hero-nowpaps-range-mobile.jpg", bg: "#854D3E", text: "#FFFFFF", overlay: "228 228 228", fit: "contain", stage: "#EBE5DF" },
  { title: "HOLIDAY 2026 LOOKBOOK", label: "VIEW LOOKBOOK", href: "https://www.instagram.com/nowpaps.studios/", desktop: "/images/hero/hero-nowpaps-lookbook-desktop.jpg", mobile: "/images/hero/hero-nowpaps-lookbook-mobile.jpg", bg: "#854D3E", text: "#FFFFFF", overlay: "228 228 228", fit: "contain", stage: "#EBE5DF" },
  { title: "NOWPAPS BAPE", label: "VIEW", href: "https://www.instagram.com/nowpaps.studios/", desktop: "/images/hero/hero-nowpaps-bape-desktop.jpg", mobile: "/images/hero/hero-nowpaps-bape-mobile.jpg", bg: "#FFFF66", text: "#000000", overlay: "0 0 0" },
  { title: "LONDON SHOP", label: "VIEW SHOP", href: "https://www.instagram.com/nowpaps.store/", desktop: "/images/hero/hero-nowpaps-london-desktop.jpg", mobile: "/images/hero/hero-nowpaps-london-mobile.jpg", bg: "#1517F9", text: "#FFFFFF", overlay: "228 228 228" },
];

const OFFSETS = [-84.5564, -73.0222, -56.9251, -35.5045, -8, 19.5045, 40.9251, 57.0222, 68.5564];
const OPACITIES = [0, 0.037037, 0.171468, 0.470508, 1, 0.470508, 0.171468, 0.037037, 0];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const show = useCallback((index: number) => {
    setActive((index + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion || document.hidden) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      if (event.key === "ArrowLeft") show(active - 1);
      if (event.key === "ArrowRight") show(active + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, show]);

  const slide = slides[active];

  return (
    <section className="hero" data-hero aria-label="Featured stories">
      <div className="hero__media">
        {slides.map((item, index) => (
          <div
            className="hero__slide"
            data-active={index === active}
            key={item.title}
            style={{
              "--color-button-bg": item.bg,
              "--color-button-text": item.text,
              "--overlay-color": item.overlay,
              "--stage-color": item.stage,
            } as React.CSSProperties}
          >
            <picture>
              <source media="(max-width: 767px)" srcSet={item.mobile} />
              <Image src={item.desktop} alt={item.title} fill priority={index === 0} sizes="100vw" />
            </picture>
          </div>
        ))}
        <div className="hero__overlay" aria-hidden="true" />
        <div className="ticker" aria-hidden="true">
          <ul className="ticker__list">
            {OFFSETS.map((offset, index) => {
              const story = slides[(active + index - 4 + slides.length * 2) % slides.length];
              return (
                <li className="ticker__item" key={index} style={{ opacity: OPACITIES[index], transform: `translateY(${offset}px)`, pointerEvents: OPACITIES[index] === 0 ? "none" : "auto" }}>
                  <a className="capsize" href={story.href} tabIndex={OPACITIES[index] === 0 ? -1 : 0}>{story.title}</a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="hero__cta-slot">
          <a className="cta" href={slide.href} style={{ "--color-button-bg": slide.bg, "--color-button-text": slide.text } as React.CSSProperties}>
            <span className="capsize">{slide.label}</span>
          </a>
        </div>
        <div className="hero__bar">
          <button className="u-visually-hidden" type="button" onClick={() => show(active - 1)} aria-label="Previous homepage feature">Previous homepage feature</button>
          <div className="hero__title-wrap">
            <h1 className="hero__title" aria-label={slide.title}><span>{slide.title}</span></h1>
          </div>
          <a className="cta" href={slide.href} style={{ "--color-button-bg": slide.bg, "--color-button-text": slide.text } as React.CSSProperties}>
            <span className="capsize">{slide.label}</span>
          </a>
          <button className="u-visually-hidden" type="button" onClick={() => show(active + 1)} aria-label="Next homepage feature">Next homepage feature</button>
        </div>
      </div>
    </section>
  );
}