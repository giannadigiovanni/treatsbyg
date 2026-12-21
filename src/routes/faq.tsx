import { createFileRoute } from "@tanstack/react-router";
import { STORE } from "@/lib/store-config";
import { fmt } from "@/lib/pricing";
export const Route = createFileRoute("/faq")({ component: Faq });
const faqs: [string, string][] = [
  ["Where do you deliver?", "Local delivery in Manhattan, Williamsburg and DUMBO. Enter your ZIP at checkout to confirm you're in our area."],
  ["How much is delivery?", `${fmt(STORE.deliveryFeeCents)} per order, with a ${fmt(STORE.deliveryMinimumCents)} order minimum (after discounts).`],
  ["How much notice do you need?", "At least 24 hours for cookie orders — pick your delivery or pickup date at checkout. We're available every day except holidays. Custom cakes and catering need 1–2 weeks' notice."],
  ["Can I pick up instead?", `Yes — pickup at ${STORE.pickupAddress}, same 24-hour lead time, no minimum and no fee.`],
  ["What do the treat codes mean?", "0.xxx = Naughty (regular). 3.xxx = Nice (gluten-free + vegan). The code is part of each treat's name."],
  ["Bundle discounts?", "Automatic: 5% off 4+ cookies, 10% off 6+, 15% off 12+. Applied in your cart."],
  ["Allergens", "Nice treats are gluten-free and vegan, but everything is made in a kitchen that handles wheat, dairy, eggs, peanuts, tree nuts and sesame. Check each product's ingredients, and note allergies in your order notes."],
  ["Gift packaging?", "Cookies are individually packaged. Add a note at checkout for gift messages."],
  ["Payment", "Card payment via Stripe at checkout. Custom orders are paid in full upfront."],
];
function Faq() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl sm:text-5xl text-center lowercase">faq</h1>
      <div className="mt-10 flex flex-col divide-y divide-sand">
        {faqs.map(([q, a]) => (
          <div key={q} className="py-5">
            <h2 className="text-2xl">{q}</h2>
            <p className="mt-2 leading-relaxed">{a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
