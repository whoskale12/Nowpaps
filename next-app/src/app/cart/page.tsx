"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, FormEvent } from "react";
import { useCart, CartItem } from "@/context/CartContext";

export default function CartPage() {
  const { cart, removeItem, updateQuantity, clearCart, subtotal, totalItems } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<{ items: CartItem[]; total: number; count: number; name: string; orderNumber: string } | null>(null);

  function money(pence: number) {
    return "£" + (pence / 100).toFixed(2).replace(/\.00$/, "");
  }

  async function checkout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim() || cart.length === 0) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          notes: notes.trim(),
          items: cart.map(i => ({ id: i.id, size: i.size, quantity: i.quantity })),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Checkout failed");
      const snapshot = { items: cart, total: result.totalPence, count: totalItems, name: name.trim(), orderNumber: result.orderNumber };
      clearCart();
      setReceipt(snapshot);
      const waNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
      const lines = snapshot.items.map(i => `${i.name}${i.size ? ` (${i.size})` : ""} x${i.quantity}: ${money(i.price * i.quantity)}`).join("%0A");
      const text = `Halo NOWPAPS, saya ingin konfirmasi pesanan ${snapshot.orderNumber}.%0A${lines}%0ATotal: ${money(snapshot.total)}%0ANama: ${encodeURIComponent(name)}%0ANo. HP: ${encodeURIComponent(phone)}%0AAlamat: ${encodeURIComponent(address)}%0ACatatan: ${encodeURIComponent(notes || "-")}`;
      if (waNumber) window.open(`https://wa.me/${waNumber}?text=${text}`, "_blank");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed");
    } finally {
      setBusy(false);
    }
  }

  if (receipt) {
    return (
      <main className="cart px-5 py-24 max-w-3xl mx-auto">
        <h1 className="capsize text-xl font-bold">Order {receipt.orderNumber}</h1>
        <p className="mt-3">Pesanan tercatat sebagai pending. Lanjutkan konfirmasi melalui WhatsApp.</p>
        <ul className="mt-6 divide-y">
          {receipt.items.map((item) => (
            <li key={`${item.id}-${item.size ?? ""}`} className="py-2 flex justify-between">
              <span>{item.name} {item.size ? `(${item.size})` : ""} × {item.quantity}</span>
              <span>{money(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 font-bold">Total: {money(receipt.total)}</p>
        <Link className="cta inline-flex mt-6" href="/shop"><span>Continue Shopping</span></Link>
      </main>
    );
  }

  return (
    <main className="cart px-5 py-24 max-w-4xl mx-auto">
      <h1 className="capsize text-xl font-bold mb-8">Your Basket</h1>
      {cart.length === 0 ? (
        <div className="cart__empty">
          <p className="cart__message capsize mb-6">Your cart is currently empty.</p>
          <Link className="cart__cta" href="/shop"><span className="capsize">Continue Shopping</span></Link>
        </div>
      ) : (
        <>
          <ul className="cart__list divide-y divide-neutral-300">
            {cart.map((item) => (
              <li key={`${item.id}-${item.size ?? ""}`} className="cart__line flex items-center justify-between gap-4 py-5">
                <div className="flex min-w-0 items-center gap-4">
                  {item.image && <Image src={item.image} alt={item.name} width={80} height={80} className="object-cover" />}
                  <div className="min-w-0">
                    <Link className="cart__line-name font-bold uppercase" href={item.href}>{item.name} {item.size ? `(${item.size})` : ""}</Link>
                    <p className="cart__line-price text-neutral-600">{money(item.price)} each</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <label className="sr-only" htmlFor={`qty-${item.id}-${item.size ?? "none"}`}>Quantity for {item.name}</label>
                  <input id={`qty-${item.id}-${item.size ?? "none"}`} aria-label={`Quantity for ${item.name}`} className="w-16 border border-neutral-400 p-2" type="number" min={1} value={item.quantity} onChange={(e) => updateQuantity(item.id, Number(e.target.value), item.size)} />
                  <button className="cart__remove underline" type="button" onClick={() => removeItem(item.id, item.size)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="cart__total my-6 flex justify-between text-lg font-bold"><span>Subtotal ({totalItems} items)</span><span>{money(subtotal)}</span></p>
          <div className="my-6 border border-neutral-400 p-4 text-sm font-bold">Demo Checkout. No payment or real order will be sent.</div>
          <form className="cart__checkout-form max-w-xl" onSubmit={checkout}>
            <h2 className="capsize font-bold mb-4">Customer Information</h2>
            <input className="footer__field mb-3 w-full" type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            <input className="footer__field mb-3 w-full" type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            <textarea className="footer__field mb-4 w-full min-h-24 resize-y" placeholder="Delivery Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
            <textarea className="footer__field mb-4 w-full min-h-20 resize-y" placeholder="Catatan (opsional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
            {error && <p role="alert">{error}</p>}
            <button className="cta" type="submit" disabled={busy}><span>{busy ? "Saving order…" : "Checkout via WhatsApp"}</span></button>
          </form>
          <Link className="cta inline-flex mt-6" href="/shop" style={{ background: "transparent", color: "inherit", border: "1px solid currentColor" }}><span className="capsize">Continue Shopping</span></Link>
        </>
      )}
    </main>
  );
}
