import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/products";
import { fmt } from "@/lib/pricing";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="bg-white/60 rounded-2xl overflow-hidden border border-sand flex flex-col">
      <Link to="/product/$id" params={{ id: product.id }}>
        {product.image
          ? <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" loading="lazy" />
          : <div className="w-full aspect-square bg-sand" />}
      </Link>
      <div className="p-4 flex flex-col gap-1 grow">
        <Link to="/product/$id" params={{ id: product.id }} className="serif text-lg leading-tight lowercase">{product.name}</Link>
        <p className="text-xs uppercase tracking-widest text-dusty-dark">
          {product.category === "nice" ? "Nice · GF + vegan" : product.category === "naughty" ? "Naughty" : "Merch"}
        </p>
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="font-semibold">{fmt(product.priceCents)}</span>
          <button onClick={() => add(product.id)}
            className="bg-dusty text-white px-4 py-1.5 rounded-full text-sm hover:bg-dusty-dark">Add</button>
        </div>
      </div>
    </div>
  );
}
