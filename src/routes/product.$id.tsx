import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { productById } from "@/data/products";
import { fmt } from "@/lib/pricing";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/product/$id")({ component: ProductPage });

function ProductPage() {
  const { id } = Route.useParams();
  const product = productById.get(id);
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  if (!product || !product.visible) {
    return <div className="max-w-xl mx-auto px-4 py-24 text-center"><h1 className="text-4xl">Not found</h1><Link to="/shop" className="underline">Back to treats</Link></div>;
  }
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
      <div>
        {product.image && <img src={product.image} alt={product.name} className="w-full rounded-2xl object-contain aspect-square bg-white/60 border border-sand p-4" />}
        {product.hoverImage && <img src={product.hoverImage} alt={`${product.name} treat code`} className="w-full rounded-2xl object-cover aspect-square mt-4 border border-sand" />}
      </div>
      <div>
        <p className="uppercase tracking-widest text-dusty-dark text-sm">
          {product.category === "nice" ? "Nice · gluten-free + vegan" : product.category === "naughty" ? "Naughty" : "Merch"}
        </p>
        <h1 className="text-4xl sm:text-5xl mt-2 lowercase">{product.name}</h1>
        <p className="text-xl font-semibold mt-3">{fmt(product.priceCents)}</p>
        {product.bundleEligible && <p className="text-sm mt-1">Bundle &amp; save: 5% off 4 · 10% off 6 · 15% off 12 cookies.</p>}
        <p className="mt-5 leading-relaxed whitespace-pre-line">{product.description}</p>
        <div className="flex items-center gap-3 mt-8">
          <div className="flex items-center border border-sand rounded-full bg-white">
            <button className="px-4 py-2 text-lg" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
            <span className="w-8 text-center">{qty}</span>
            <button className="px-4 py-2 text-lg" onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
          </div>
          <button className="bg-dusty text-white px-8 py-3 rounded-full uppercase tracking-widest text-sm hover:bg-dusty-dark"
            onClick={() => { add(product.id, qty); setAdded(true); }}>
            Add to cart
          </button>
        </div>
        {added && <p className="mt-4 text-sm">Added! <Link to="/cart" className="underline">View cart</Link> or <Link to="/shop" className="underline">keep shopping</Link>.</p>}
        <p className="text-sm mt-8">Local delivery (Manhattan, Williamsburg, DUMBO) or pickup — order at least 24 hours ahead.</p>
      </div>
    </div>
  );
}
