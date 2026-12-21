import { productById, type Product } from "@/data/products";
import { bundleDiscountRate, STORE } from "./store-config";

export interface CartItemInput { id: string; qty: number }
export interface PricedLine { product: Product; qty: number; lineCents: number }
export interface PricedCart {
  lines: PricedLine[];
  subtotalCents: number;
  cookieCount: number;
  bundleRate: number;
  bundleDiscountCents: number;
  promoDiscountCents: number;
  totalAfterDiscountsCents: number;
}

// Server-side pricing: never trust client prices. Throws on unknown/hidden items.
export function priceCart(items: CartItemInput[], promoApplied: boolean): PricedCart {
  const lines: PricedLine[] = [];
  let subtotal = 0, cookieSubtotal = 0, cookieCount = 0;
  for (const item of items) {
    const product = productById.get(item.id);
    if (!product || !product.visible) throw new Error(`Unknown item: ${item.id}`);
    const qty = Math.floor(item.qty);
    if (qty < 1 || qty > 200) throw new Error(`Invalid quantity for ${product.name}`);
    const lineCents = product.priceCents * qty;
    lines.push({ product, qty, lineCents });
    subtotal += lineCents;
    if (product.bundleEligible) { cookieSubtotal += lineCents; cookieCount += qty; }
  }
  if (!lines.length) throw new Error("Cart is empty");
  const bundleRate = bundleDiscountRate(cookieCount);
  const bundleDiscountCents = Math.round(cookieSubtotal * bundleRate);
  const afterBundle = subtotal - bundleDiscountCents;
  const promoDiscountCents = promoApplied ? Math.round(afterBundle * 0.1) : 0;
  return {
    lines, subtotalCents: subtotal, cookieCount, bundleRate,
    bundleDiscountCents, promoDiscountCents,
    totalAfterDiscountsCents: afterBundle - promoDiscountCents,
  };
}

export const fmt = (cents: number) => `$${(cents / 100).toFixed(2)}`;
export { STORE };
