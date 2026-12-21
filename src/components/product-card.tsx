import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/products";
import { fmt } from "@/lib/pricing";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="group flex flex-col">
      <Link to="/product/$id" params={{ id: product.id }} className="relative block">
        {product.image
          ? <img src={product.image} alt={product.name} className="w-full aspect-square object-contain p-3" loading="lazy" />
          : <div className="w-full aspect-square bg-sand" />}
        {product.hoverImage && (
          <img src={product.hoverImage} alt="" aria-hidden="true" loading="lazy"
            className="absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100" />
        )}
      </Link>
      <div className="p-4 flex flex-col gap-1 grow text-center items-center">
        <Link to="/product/$id" params={{ id: product.id }} className="serif text-lg leading-tight lowercase">{product.name}</Link>
        <p className="text-xs uppercase tracking-widest text-dusty-dark">
          {product.category === "nice" ? "Nice · GF + vegan" : product.category === "naughty" ? "Naughty" : "Merch"}
        </p>
        <div className="mt-auto pt-3 flex items-center gap-4">
          <span className="font-semibold">{fmt(product.priceCents)}</span>
          <button onClick={() => add(product.id)}
            className="bg-dusty text-white px-4 py-1.5 rounded-full text-sm hover:bg-dusty-dark">Add</button>
        </div>
      </div>
    </div>
  );
}
