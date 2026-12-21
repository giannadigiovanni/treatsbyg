import { createFileRoute } from "@tanstack/react-router";
import { env, sendEmail, esc } from "@/lib/server-email";
import { STORE } from "@/lib/store-config";

async function verifyStripeSignature(payload: string, header: string, secret: string): Promise<boolean> {
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const timestamp = parts.t, signature = parts.v1;
  if (!timestamp || !signature) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${timestamp}.${payload}`));
  const expected = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  if (expected.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  return diff === 0;
}

export const Route = createFileRoute("/api/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = env("STRIPE_WEBHOOK_SECRET");
        if (!secret) return new Response("Webhook not configured", { status: 500 });
        const payload = await request.text();
        const sig = request.headers.get("stripe-signature") ?? "";
        if (!(await verifyStripeSignature(payload, sig, secret))) {
          return new Response("Invalid signature", { status: 400 });
        }
        let event;
        try { event = JSON.parse(payload); } catch { return new Response("Bad JSON", { status: 400 }); }

        if (event.type === "checkout.session.completed") {
          const s = event.data.object;
          const m = s.metadata ?? {};
          const total = `$${((s.amount_total ?? 0) / 100).toFixed(2)}`;
          const customerEmail = s.customer_details?.email ?? s.customer_email ?? "";
          const rows: [string, string][] = [
            ["Fulfillment", m.fulfillment === "pickup" ? `Pickup — ${STORE.pickupAddress}` : "Local delivery"],
            ["Date", m.date ?? ""], ["Name", m.name ?? ""], ["Phone", m.phone ?? ""],
            ["Email", customerEmail], ["Address", m.address ?? ""],
            ["Items", m.items ?? ""], ["Notes", m.notes ?? ""], ["Total paid", total],
          ];
          const html = `<h2>New treats by g order</h2><table cellpadding="6">` +
            rows.filter(([, v]) => v).map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${esc(v)}</td></tr>`).join("") +
            `</table>`;
          await sendEmail({
            to: env("ORDER_NOTIFY_TO") ?? STORE.email,
            subject: `New order — ${m.fulfillment ?? ""} ${m.date ?? ""} — ${total}`,
            html, replyTo: customerEmail || undefined,
          });
          if (customerEmail) {
            await sendEmail({
              to: customerEmail,
              subject: "Your treats by g order is confirmed",
              html: `<h2>Thank you, ${esc(m.name ?? "")}!</h2>
                <p>Your order is confirmed for <strong>${esc(m.date ?? "")}</strong> (${esc(m.fulfillment ?? "")}).</p>
                <p>${esc(m.items ?? "")}</p><p>Total paid: ${total}</p>
                <p>Questions? Reply to this email or write to ${STORE.email}.</p>`,
              replyTo: STORE.email,
            });
          }
        }
        return Response.json({ received: true });
      },
    },
  },
});
