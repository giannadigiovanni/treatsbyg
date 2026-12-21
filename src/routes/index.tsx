import { createFileRoute, Link } from "@tanstack/react-router";
import { visibleProducts } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { STORE } from "@/lib/store-config";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const featured = visibleProducts.filter((p) => p.bundleEligible).slice(0, 8);
  return (
    <div>
      <section className="max-w-4xl mx-auto px-4 py-16 sm:py-24 text-center">
        <p className="uppercase tracking-[0.3em] text-dusty-dark text-sm">small-batch cookies · made in nyc</p>
        <h1 className="text-5xl sm:text-7xl mt-4 lowercase">treats by g</h1>
        <p className="serif italic text-2xl mt-4">{STORE.tagline}</p>
        <p className="mt-4 text-sm sm:text-base">
          Local delivery in Manhattan, Williamsburg &amp; DUMBO · pickup at {STORE.pickupAddress} · order 24 hours ahead
        </p>
        <Link to="/shop" className="inline-block mt-8 bg-dusty text-white px-8 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-dusty-dark">
          Order now
        </Link>
      </section>
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <h2 className="text-3xl text-center lowercase">the lineup</h2>
        <p className="text-center text-sm mt-2">Nice = gluten-free + vegan · Naughty = the classics</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="text-center mt-10">
          <Link to="/shop" className="underline uppercase tracking-widest text-sm">See all treats</Link>
        </div>
      </section>
    </div>
  );
}
