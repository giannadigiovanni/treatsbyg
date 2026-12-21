import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { STORE } from "@/lib/store-config";

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/shop", label: "Treats" },
    { to: "/cakes", label: "Cakes" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
    { to: "/faq", label: "FAQ" },
  ] as const;
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-sand">
      <div className="bg-ink text-amber-100 text-center text-xs sm:text-sm py-2 px-3 italic serif">
        5% off 4, 10% off 6, 15% off 12
      </div>
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" aria-label="treats by g home"><img src="/images/logo.png" alt="treats by g" className="h-20 w-20 sm:h-24 sm:w-24 object-contain" /></Link>
        <nav className="hidden md:flex gap-8 text-base serif">
          {links.map((l) => <Link key={l.to} to={l.to} className="hover:text-dusty-dark">{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/shop" className="bg-dusty text-white px-6 py-3 rounded uppercase tracking-widest text-sm hover:bg-dusty-dark">Order</Link>
          <Link to="/cart" aria-label="Cart" className="relative text-2xl leading-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>{count ? <span className="absolute -top-2 -right-3 bg-dusty-dark text-white text-xs rounded-full px-1.5 py-0.5">{count}</span> : null}
          </Link>
          <button className="md:hidden text-2xl" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
      {open && (
        <nav className="md:hidden flex flex-col px-4 pb-4 gap-2 uppercase tracking-widest text-sm">
          {links.map((l) => <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    try {
      const r = await fetch("/api/subscribe", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const d = await r.json().catch(() => ({}));
      setMsg(r.ok ? "You're in! Watch your inbox for 10% off your first order." : (d.error ?? "Something went wrong."));
      if (r.ok) setEmail("");
    } catch { setMsg("Something went wrong. Try again?"); }
  }
  return (
    <footer className="bg-ink text-cream mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-2 items-start">
        <div className="bg-cream text-ink rounded-lg p-6 max-w-md">
          <p className="serif text-2xl">Join G&rsquo;s Crew!</p>
          <p className="serif mt-3">Receive updates and offers delivered straight to your inbox! Plus, enjoy 10% off on your first order!</p>
          <form onSubmit={subscribe} className="mt-4 space-y-3">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address" aria-label="Email address"
              className="w-full bg-white border border-dusty/60 rounded px-4 py-3 serif placeholder:text-ink/40 focus:outline-none focus:border-dusty-dark" />
            <button className="w-full bg-dusty text-white py-3 rounded uppercase tracking-widest text-sm hover:bg-dusty-dark">Subscribe</button>
          </form>
          {msg && <p className="serif text-sm mt-3">{msg}</p>}
        </div>
        <div className="flex flex-col items-center md:items-end gap-6 text-center md:text-right">
          <img src="/images/logo.png" alt="treats by g" className="h-24 w-24 object-contain brightness-0 invert opacity-80" />
          <nav className="flex gap-6 serif">
            <Link to="/shop" className="hover:text-dusty">Treats</Link>
            <Link to="/cakes" className="hover:text-dusty">Cakes</Link>
            <Link to="/about" className="hover:text-dusty">About</Link>
            <Link to="/contact" className="hover:text-dusty">Contact</Link>
            <Link to="/faq" className="hover:text-dusty">FAQ</Link>
          </nav>
          <div className="flex gap-3">
            <a href="https://instagram.com/gettreatsbyg" target="_blank" rel="noreferrer" aria-label="Instagram"
              className="bg-cream text-ink rounded-full h-10 w-10 flex items-center justify-center hover:bg-dusty hover:text-white">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor"/></svg>
            </a>
            <a href="https://tiktok.com/@gettreatsbyg" target="_blank" rel="noreferrer" aria-label="TikTok"
              className="bg-cream text-ink rounded-full h-10 w-10 flex items-center justify-center hover:bg-dusty hover:text-white">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.3a4.8 4.8 0 0 1-3.5-4.6h-3.4v13.1a2.9 2.9 0 1 1-2-2.7V8.6a6.3 6.3 0 1 0 5.4 6.2V8.1a8 8 0 0 0 4.6 1.4V6.1c-.4 0-.8.1-1.1.2z"/></svg>
            </a>
          </div>
          <p className="text-xs text-cream/60">© treats by g</p>
        </div>
      </div>
    </footer>
  );
}
