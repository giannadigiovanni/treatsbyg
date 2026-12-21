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
    <footer className="border-t border-sand mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <p className="serif text-2xl lowercase">treats by g</p>
          <p className="text-sm mt-2">Small-batch cookies made in NYC.<br />{STORE.tagline}.</p>
          <p className="text-sm mt-3">
            <a className="underline" href="https://instagram.com/gettreatsbyg" target="_blank" rel="noreferrer">Instagram</a>
            {" · "}
            <a className="underline" href="https://tiktok.com/@gettreatsbyg" target="_blank" rel="noreferrer">TikTok</a>
            {" · @gettreatsbyg"}
          </p>
        </div>
        <div className="text-sm flex flex-col gap-2">
          <Link to="/shop">Treats</Link><Link to="/cakes">Cakes</Link>
          <Link to="/about">About</Link><Link to="/faq">FAQ</Link><Link to="/contact">Contact</Link>
          <a href={`mailto:${STORE.email}`}>{STORE.email}</a>
        </div>
        <div>
          <p className="serif text-xl">Join G's Crew!</p>
          <p className="text-sm mt-1">Receive updates and offers… plus enjoy 10% off your first order.</p>
          <form onSubmit={subscribe} className="flex gap-2 mt-3">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" />
            <button className="bg-dusty text-white px-4 rounded-lg hover:bg-dusty-dark shrink-0">Subscribe</button>
          </form>
          {msg && <p className="text-sm mt-2">{msg}</p>}
        </div>
      </div>
      <p className="text-center text-xs pb-6">© {new Date().getFullYear()} treats by g · New York</p>
    </footer>
  );
}
