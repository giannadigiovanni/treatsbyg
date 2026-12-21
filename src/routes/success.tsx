import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
export const Route = createFileRoute("/success")({ component: Success });
function Success() {
  const { clear } = useCart();
  useEffect(() => { clear(); }, []);
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h1 className="text-4xl sm:text-5xl lowercase">thank you!</h1>
      <p className="mt-4">Your order is confirmed. A confirmation email is on its way, and we'll be in touch about timing.</p>
      <Link to="/shop" className="inline-block mt-8 bg-dusty text-white px-8 py-3 rounded-full uppercase tracking-widest text-sm">More treats</Link>
    </div>
  );
}
