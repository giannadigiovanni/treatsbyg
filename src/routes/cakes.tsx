import { createFileRoute, Link } from "@tanstack/react-router";
import { STORE } from "@/lib/store-config";
export const Route = createFileRoute("/cakes")({ component: Cakes });
function Cakes() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <h1 className="text-5xl lowercase">cakes</h1>
      <p className="serif italic text-2xl mt-4">Custom cakes, wedding cakes &amp; dessert tables</p>
      <p className="mt-6 leading-relaxed">
        Every cake is made to order. Please allow <strong>1–2 weeks' notice</strong> for custom and
        wedding cakes and catering orders. Full payment is due upfront for custom orders.
      </p>
      <p className="mt-4 leading-relaxed">
        Tell us the date, servings, flavors you love, and any inspiration — we'll reply with
        options and pricing. Local delivery in Manhattan, Williamsburg &amp; DUMBO, or pickup at {STORE.pickupAddress}.
      </p>
      <a href={`mailto:${STORE.email}?subject=Cake inquiry`}
        className="inline-block mt-8 bg-dusty text-white px-8 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-dusty-dark">
        Start a cake inquiry
      </a>
      <p className="mt-6 text-sm">Or use the <Link to="/contact" className="underline">contact form</Link> · DM <a className="underline" href="https://instagram.com/gettreatsbyg" target="_blank" rel="noreferrer">@gettreatsbyg</a></p>
    </div>
  );
}
