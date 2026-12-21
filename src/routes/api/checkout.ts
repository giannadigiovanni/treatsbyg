import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { priceCart } from "@/lib/pricing";
import { STORE, isDeliveryZip, isValidFulfillmentDate } from "@/lib/store-config";
import { env } from "@/lib/server-email";

const schema = z.object({
  items: z.array(z.object({ id: z.string(), qty: z.number() })).min(1).max(50),
  fulfillment: z.enum(["delivery", "pickup"]),
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(5).max(50),
  address: z.string().trim().max(500).optional().default(""),
  zip: z.string().trim().max(10).optional().default(""),
  date: z.string(),
  notes: z.string().trim().max(2000).optional().default(""),
  promo: z.string().trim().max(50).optional().default(""),
});

export const Route = createFileRoute("/api/checkout")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secretKey = env("STRIPE_SECRET_KEY");
        if (!secretKey) return Response.json({ error: "Payments not configured yet." }, { status: 500 });

        let body;
        try { body = schema.parse(await request.json()); }
        catch { return Response.json({ error: "Invalid checkout details." }, { status: 400 }); }

        if (!isValidFulfillmentDate(body.date)) {
          return Response.json({ error: "Please choose a date at least 24 hours ahead (we're closed holidays)." }, { status: 400 });
        }
        if (body.fulfillment === "delivery") {
          if (!body.address || !isDeliveryZip(body.zip)) {
            return Response.json({ error: "We deliver in Manhattan, Williamsburg and DUMBO only — check your ZIP, or choose pickup." }, { status: 400 });
          }
        }

        const promoCode = env("PROMO_CODE_10");
        const promoApplied = !!promoCode && body.promo.toLowerCase() === promoCode.toLowerCase();
        if (body.promo && !promoApplied) {
          return Response.json({ error: "That promo code isn't valid." }, { status: 400 });
        }

        let priced;
        try { priced = priceCart(body.items, promoApplied); }
        catch (e) { return Response.json({ error: e instanceof Error ? e.message : "Invalid cart." }, { status: 400 }); }

        if (body.fulfillment === "delivery" && priced.totalAfterDiscountsCents < STORE.deliveryMinimumCents) {
          return Response.json({ error: `Delivery minimum is $${(STORE.deliveryMinimumCents / 100).toFixed(0)} after discounts.` }, { status: 400 });
        }

        const origin = new URL(request.url).origin;
        const params = new URLSearchParams();
        params.set("mode", "payment");
        params.set("success_url", `${origin}/success`);
        params.set("cancel_url", `${origin}/checkout`);
        params.set("customer_email", body.email);
        let i = 0;
        const addLine = (name: string, amountCents: number, qty = 1) => {
          params.set(`line_items[${i}][price_data][currency]`, "usd");
          params.set(`line_items[${i}][price_data][product_data][name]`, name);
          params.set(`line_items[${i}][price_data][unit_amount]`, String(amountCents));
          params.set(`line_items[${i}][quantity]`, String(qty));
          i++;
        };
        for (const line of priced.lines) addLine(line.product.name, line.product.priceCents, line.qty);
        // Discounts as negative line items are not allowed by Stripe; fold the
        // total discount into a single adjusted line via amount_off coupon is
        // complex, so instead reduce via a one-off discount line using
        // `discounts` with a dynamically created coupon.
        const discountCents = priced.bundleDiscountCents + priced.promoDiscountCents;
        if (body.fulfillment === "delivery") addLine("Local delivery", STORE.deliveryFeeCents);

        const metadata: Record<string, string> = {
          fulfillment: body.fulfillment,
          date: body.date,
          name: body.name,
          phone: body.phone,
          address: body.fulfillment === "delivery" ? `${body.address}, ${body.zip}` : STORE.pickupAddress,
          notes: body.notes,
          items: priced.lines.map((l) => `${l.qty}x ${l.product.name}`).join(", ").slice(0, 500),
          discount_cents: String(discountCents),
        };
        for (const [k, v] of Object.entries(metadata)) params.set(`metadata[${k}]`, v);

        try {
          if (discountCents > 0) {
            const couponRes = await fetch("https://api.stripe.com/v1/coupons", {
              method: "POST",
              headers: { authorization: `Bearer ${secretKey}`, "content-type": "application/x-www-form-urlencoded" },
              body: new URLSearchParams({
                amount_off: String(discountCents), currency: "usd", duration: "once",
                name: promoApplied && priced.bundleDiscountCents ? "Bundle + promo discount"
                  : promoApplied ? "10% first order" : "Bundle discount",
              }),
            });
            const coupon = await couponRes.json().catch(() => ({}));
            if (!couponRes.ok || !coupon.id) throw new Error("coupon failed");
            params.set("discounts[0][coupon]", coupon.id);
          }
          const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
            method: "POST",
            headers: { authorization: `Bearer ${secretKey}`, "content-type": "application/x-www-form-urlencoded" },
            body: params,
          });
          const session = await r.json().catch(() => ({}));
          if (!r.ok || !session.url) {
            console.error("Stripe session error", r.status, session?.error?.message);
            return Response.json({ error: "Payment setup failed. Please try again." }, { status: 502 });
          }
          return Response.json({ url: session.url });
        } catch (e) {
          console.error("checkout error", e);
          return Response.json({ error: "Payment setup failed. Please try again." }, { status: 502 });
        }
      },
    },
  },
});
