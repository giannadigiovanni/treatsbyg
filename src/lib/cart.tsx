import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { productById } from "@/data/products";
import { priceCart, type PricedCart } from "@/lib/pricing";

export interface CartItem { id: string; qty: number }
interface CartCtx {
  items: CartItem[];
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  priced: PricedCart | null;
}
const Ctx = createContext<CartCtx | null>(null);
const KEY = "treatsbyg-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY) ?? "[]")); } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* ignore */ }
  }, [items]);

  const value = useMemo<CartCtx>(() => ({
    items,
    add: (id, qty = 1) => setItems((prev) => {
      const found = prev.find((i) => i.id === id);
      return found ? prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)) : [...prev, { id, qty }];
    }),
    setQty: (id, qty) => setItems((prev) => qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))),
    remove: (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
    clear: () => setItems([]),
    count: items.reduce((n, i) => n + i.qty, 0),
    priced: items.length && items.every((i) => productById.get(i.id)?.visible)
      ? priceCart(items, false) : null,
  }), [items]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart outside CartProvider");
  return ctx;
}
