"use client";

import {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
  ReactNode,
} from "react";
import { type Product } from "@/lib/catalog";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  href: string;
  size: string | null;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addItem: (
    product: Product,
    size?: string | null
  ) => void;
  removeItem: (id: string, size?: string | null) => void;
  updateQuantity: (id: string, qty: number, size?: string | null) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = "nowpaps-cart";
const CART_EVENT = "nowpaps-cart-change";
const EMPTY_CART: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;

function readStorage(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_CART;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? parsed : EMPTY_CART;
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function writeStorage(next: CartItem[]) {
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // ignore storage errors
  }
}

function subscribe(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getSnapshot(): CartItem[] {
  return readStorage();
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addItem = useCallback<CartContextType["addItem"]>(
    (product, size = null) => {
      const normalizedSize = size ?? null;
      const prev = readStorage();
      const existing = prev.find(
        (item) => item.id === product.id && item.size === normalizedSize
      );
      const next = existing
        ? prev.map((item) =>
            item.id === product.id && item.size === normalizedSize
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [
            ...prev,
            {
              id: product.id,
              name: product.name,
              price: product.price ?? 0,
              image: product.images?.[0] ?? "",
              href: `/product/${product.slug || product.id}`,
              size: normalizedSize,
              quantity: 1,
            },
          ];
      writeStorage(next);
    },
    []
  );

  const removeItem = useCallback<CartContextType["removeItem"]>(
    (id, size = null) => {
      const normalizedSize = size ?? null;
      const prev = readStorage();
      writeStorage(
        prev.filter((item) => !(item.id === id && item.size === normalizedSize))
      );
    },
    []
  );

  const updateQuantity = useCallback<CartContextType["updateQuantity"]>(
    (id, qty, size = null) => {
      const normalizedSize = size ?? null;
      const prev = readStorage();
      const next =
        qty <= 0
          ? prev.filter(
              (item) => !(item.id === id && item.size === normalizedSize)
            )
          : prev.map((item) =>
              item.id === id && item.size === normalizedSize
                ? { ...item, quantity: qty }
                : item
            );
      writeStorage(next);
    },
    []
  );

  const clearCart = useCallback(() => {
    writeStorage([]);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
