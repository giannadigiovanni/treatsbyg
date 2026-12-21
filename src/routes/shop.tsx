import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { visibleProducts, type Category } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/shop")({ component: Shop });
type Tab = "all" | Category;

function Shop() {
  const [tab, setTab] = useState<Tab>("all");
  const items = visibleProducts.filter((p) => tab === "all" || p.category === tab);
  const tabs: { id: Tab; label: string }[] = [
    { id: "all", label: "All treats" },
    { id: "nice", label: "Nice · GF + vegan" },
    { id: "naughty", label: "Naughty" },
    { id: "merch", label: "Merch" },
  ];
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl sm:text-5xl text-center lowercase">treats</h1>
      <div className="flex flex-wrap justify-center gap-2 mt-8">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`px-5 py-2 rounded-full text-sm uppercase tracking-widest border ${tab === t.id ? "bg-dusty text-white border-dusty" : "border-dusty text-dusty-dark"}`}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-10">
        {items.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
