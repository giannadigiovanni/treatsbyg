import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { fmt } from "@/lib/pricing";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const { items, setQty, remove, priced } = useCart();
  if (!items.length || !priced) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl sm:text-5xl lowercase">your cart is empty</h1>
        <Link to="/shop" className="inline-block mt-6 bg-dusty text-white px-8 py-3 rounded-full uppercase tracking-widest text-sm">Shop treats</Link>
      </div>
    );
  }
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl sm:text-5xl lowercase">your cart</h1>
      <div className="mt-8 flex flex-col divide-y divide-sand">
        {priced.lines.map(({ product, qty, lineCents }) => (
          <div key={product.id} className="py-4 flex items-center gap-4">
            {product.image && <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-contain" />}
            <div className="grow">
              <p className="serif text-lg lowercase">{product.name}</p>
              <p className="text-sm">{fmt(product.priceCents)} each</p>
            </div>
            <div className="flex items-center border border-sand rounded-full bg-white">
              <button className="px-3 py-1" onClick={() => setQty(product.id, qty - 1)} aria-label="Decrease">−</button>
              <span className="w-7 text-center">{qty}</span>
              <button className="px-3 py-1" onClick={() => setQty(product.id, qty + 1)} aria-label="Increase">+</button>
            </div>
            <span className="w-20 text-right font-semibold">{fmt(lineCents)}</span>
            <button className="text-sm underline" onClick={() => remove(product.id)}>Remove</button>
          </div>
        ))}
      </div>
      <div className="mt-6 text-right flex flex-col gap-1">
        <p>Subtotal: {fmt(priced.subtotalCents)}</p>
        {priced.bundleDiscountCents > 0 && (
          <p className="text-dusty-dark">Bundle discount ({Math.round(priced.bundleRate * 100)}% off {priced.cookieCount} cookies): −{fmt(priced.bundleDiscountCents)}</p>
        )}
        <p className="text-xl font-semibold">Total: {fmt(priced.totalAfterDiscountsCents)}</p>
        <p className="text-sm">Delivery fee calculated at checkout.</p>
      </div>
      <Link to="/checkout" className="block text-center mt-8 bg-dusty text-white px-8 py-4 rounded-full uppercase tracking-widest text-sm hover:bg-dusty-dark">
        Checkout
      </Link>
    </div>
  );
}
