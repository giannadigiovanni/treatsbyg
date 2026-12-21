import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import { fmt } from "@/lib/pricing";
import { STORE, earliestDateISO, isDeliveryZip } from "@/lib/store-config";

export const Route = createFileRoute("/checkout")({ component: CheckoutPage });

function CheckoutPage() {
  const { items, priced } = useCart();
  const [fulfillment, setFulfillment] = useState<"delivery" | "pickup">("delivery");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", zip: "", date: earliestDateISO(), notes: "", promo: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const zipOk = useMemo(() => fulfillment === "pickup" || !form.zip || isDeliveryZip(form.zip), [fulfillment, form.zip]);
  if (!items.length || !priced) {
    return <div className="max-w-xl mx-auto px-4 py-24 text-center"><h1 className="text-4xl sm:text-5xl lowercase">your cart is empty</h1><Link to="/shop" className="underline">Shop treats</Link></div>;
  }
  const deliveryFee = fulfillment === "delivery" ? STORE.deliveryFeeCents : 0;
  const belowMin = fulfillment === "delivery" && priced.totalAfterDiscountsCents < STORE.deliveryMinimumCents;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (fulfillment === "delivery" && !isDeliveryZip(form.zip)) {
      setError("Sorry — we deliver in Manhattan, Williamsburg and DUMBO only. Pickup is available at " + STORE.pickupAddress + ".");
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("/api/checkout", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ items, fulfillment, ...form }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.url) { window.location.href = d.url; return; }
      setError(d.error ?? "Checkout failed. Please try again.");
    } catch { setError("Checkout failed. Please try again."); }
    setBusy(false);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl sm:text-5xl lowercase">checkout</h1>
      <form onSubmit={submit} className="mt-8 flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-3">
          {(["delivery", "pickup"] as const).map((f) => (
            <button type="button" key={f} onClick={() => setFulfillment(f)}
              className={`py-3 rounded-xl border uppercase tracking-widest text-sm ${fulfillment === f ? "bg-dusty text-white border-dusty" : "border-dusty text-dusty-dark bg-white/60"}`}>
              {f === "delivery" ? "Local delivery" : "Pickup"}
            </button>
          ))}
        </div>
        {fulfillment === "pickup"
          ? <p className="text-sm">Pickup at {STORE.pickupAddress}. We'll confirm timing by email.</p>
          : <p className="text-sm">Delivery in Manhattan, Williamsburg &amp; DUMBO · {fmt(STORE.deliveryFeeCents)} fee · {fmt(STORE.deliveryMinimumCents)} minimum.</p>}
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label htmlFor="name">Name *</label><input id="name" required value={form.name} onChange={set("name")} /></div>
          <div><label htmlFor="email">Email *</label><input id="email" type="email" required value={form.email} onChange={set("email")} /></div>
          <div><label htmlFor="phone">Phone *</label><input id="phone" type="tel" required value={form.phone} onChange={set("phone")} /></div>
          <div>
            <label htmlFor="date">{fulfillment === "delivery" ? "Delivery date" : "Pickup date"} *</label>
            <input id="date" type="date" required min={earliestDateISO()} value={form.date} onChange={set("date")} />
            <p className="text-xs mt-1">Please order at least 24 hours ahead. Closed holidays.</p>
          </div>
        </div>
        {fulfillment === "delivery" && (
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2"><label htmlFor="address">Delivery address *</label><input id="address" required value={form.address} onChange={set("address")} placeholder="Street, apt" /></div>
            <div>
              <label htmlFor="zip">ZIP *</label>
              <input id="zip" required inputMode="numeric" maxLength={5} value={form.zip} onChange={set("zip")} />
              {!zipOk && <p className="text-xs mt-1 text-red-700">Outside our delivery area (Manhattan, Williamsburg, DUMBO).</p>}
            </div>
          </div>
        )}
        <div><label htmlFor="notes">Notes</label><textarea id="notes" rows={3} value={form.notes} onChange={set("notes")} placeholder="Allergies, gift note, timing…" /></div>
        <div className="sm:w-1/2"><label htmlFor="promo">Promo code</label><input id="promo" value={form.promo} onChange={set("promo")} placeholder="10% off first order code" /></div>

        <div className="bg-white/60 border border-sand rounded-2xl p-5 flex flex-col gap-1">
          {priced.lines.map(({ product, qty, lineCents }) => (
            <p key={product.id} className="flex justify-between text-sm"><span>{qty} × {product.name}</span><span>{fmt(lineCents)}</span></p>
          ))}
          {priced.bundleDiscountCents > 0 && <p className="flex justify-between text-sm text-dusty-dark"><span>Bundle discount</span><span>−{fmt(priced.bundleDiscountCents)}</span></p>}
          {fulfillment === "delivery" && <p className="flex justify-between text-sm"><span>Delivery fee</span><span>{fmt(deliveryFee)}</span></p>}
          <p className="flex justify-between font-semibold text-lg pt-2"><span>Total</span><span>{fmt(priced.totalAfterDiscountsCents + deliveryFee)}</span></p>
          {form.promo && <p className="text-xs">Promo discount (if valid) is applied on the payment page total.</p>}
          {belowMin && <p className="text-sm text-red-700">Delivery minimum is {fmt(STORE.deliveryMinimumCents)} after discounts — add {fmt(STORE.deliveryMinimumCents - priced.totalAfterDiscountsCents)} more, or choose pickup.</p>}
        </div>
        {error && <p className="text-red-700 text-sm">{error}</p>}
        <button disabled={busy || belowMin} className="bg-dusty text-white py-4 rounded-full uppercase tracking-widest text-sm hover:bg-dusty-dark disabled:opacity-50">
          {busy ? "Redirecting to payment…" : "Pay with card"}
        </button>
        <p className="text-xs text-center">Secure payment by Stripe.</p>
      </form>
    </div>
  );
}
