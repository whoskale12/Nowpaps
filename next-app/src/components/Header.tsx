"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems: cartCount } = useCart();

  return (
    <>
      <header className="site-header">
        <div className="pill">
          <Link className="pill__logo" href="/" aria-label="NOWPAPS home">
            <Image src="/images/logo/logo-nowpaps-wordmark.svg" alt="NOWPAPS" width={88} height={20} priority />
          </Link>
          <nav className="pill__nav" aria-label="Main">
            <Link href="/shop"><span className="capsize">Web Shop</span></Link>
            <Link href="/shops"><span className="capsize">Shops</span></Link>
            <Link href="/advice"><span className="capsize">Advice</span></Link>
            <Link href="/cart">
              <span className="capsize">
                <span className="pill__nav__inner">
                  <span>Cart</span>
                  <span className="pill__count" hidden={cartCount === 0}>{cartCount}</span>
                </span>
              </span>
            </Link>
          </nav>
          <button className="pill__menu" type="button" aria-haspopup="dialog" aria-controls="menu-overlay" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(true)}>
            <span className="capsize" aria-hidden="true">Menu</span>
            <span className="capsize" aria-hidden="true">Close</span>
            <span className="capsize pill__menu__live" aria-hidden="true"><span className="pill__menu__word" data-menu-word="menu">Menu</span><span className="pill__menu__word" data-menu-word="close">Close</span></span>
          </button>
        </div>
      </header>
      <MenuOverlay open={menuOpen} cartCount={cartCount} onClose={() => setMenuOpen(false)} />
    </>
  );
}

function MenuOverlay({ open, cartCount, onClose }: { open: boolean; cartCount: number; onClose: () => void }) {
  const categories = ["All", "New", "Jackets", "Knitwear", "Shirting", "Tops", "Bottoms", "Shorts", "Tracksuits", "Hoods", "Sweatshirts", "Longsleeves", "T-Shirts", "Hats", "Underwear", "Footwear", "Bags", "Accessories", "Hardware"];
  return <div className="menu-overlay" id="menu-overlay" data-open={open} aria-hidden={!open} role="dialog" aria-modal="true" aria-label="Menu" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }} onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}>
    <div className="menu-overlay__panel"><div className="menu-overlay__scroll"><button className="menu-overlay__close" onClick={onClose}><span className="capsize">Close</span></button><nav className="menu-overlay__categories" aria-label="Shop categories">{categories.map((c) => <Link key={c} href="/shop" onClick={onClose}><span className="capsize">{c}</span></Link>)}</nav></div><div className="menu-overlay__foot"><nav className="menu-overlay__links" aria-label="More pages"><Link href="/shops" onClick={onClose}><span className="capsize">Shops</span></Link><Link href="/advice" onClick={onClose}><span className="capsize">Advice</span></Link><a href="https://manorplace.com"><span className="capsize">Manor Place</span></a><a href="https://www.instagram.com/nowpaps.warehouse/"><span className="capsize">Boring Stuff</span></a></nav><Link className="menu-overlay__cart" href="/cart" onClick={onClose}><span className="capsize">Cart</span><span className="pill__count" hidden={cartCount === 0}>{cartCount}</span></Link></div><div className="menu-overlay__cards"><a className="menu-overlay__card" href="https://www.instagram.com/nowpaps.studios/"><div className="menu-overlay__card-body"><p className="menu-overlay__card-title">Nowpaps Holiday <span>Range</span></p><p className="menu-overlay__card-view">View</p></div><div className="menu-overlay__card-thumb" aria-hidden="true" /></a></div></div>
  </div>;
}
