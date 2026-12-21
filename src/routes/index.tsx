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
        <h1 className="text-5xl sm:text-7xl leading-tight">Because <em>everyone</em> deserves something sweet</h1>
        <p className="serif text-xl sm:text-2xl mt-8">
          from <span className="text-dusty-dark italic">&lsquo;naughty&rsquo;</span> classics to <span className="text-dusty-dark italic">&lsquo;nice&rsquo;</span> treats made without gluten, dairy, eggs, or refined sugar
        </p>
      </section>
      <section className="max-w-7xl mx-auto px-4 pb-8">
        <h2 className="text-3xl text-center lowercase">the lineup</h2>
        <p className="text-center text-sm mt-2">Nice = gluten-free + vegan · Naughty = the classics</p>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="text-center mt-10">
          <Link to="/shop" className="underline uppercase tracking-widest text-sm">See all treats</Link>
        </div>
      </section>
      
    </div>
  );
}
