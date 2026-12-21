import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { STORE } from "@/lib/store-config";

export const Route = createFileRoute("/cakes")({ component: Cakes });

const SIZES = ["6 inch", "8 inch", "10 inch", "Tiered / wedding", "Not sure yet"];

const inputCls =
  "bg-white border border-[#d9b98a] rounded px-3 py-3 w-full focus:outline-none focus:border-dusty-dark";
const labelCls = "serif block text-base font-normal mb-2";

function Req() {
  return <span className="text-red-500"> *</span>;
}

function Cakes() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", eventDate: "", cakeSize: "",
    designInspiration: "", dietaryNeeds: "", additionalNotes: "",
  });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const set = (k: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const r = await fetch("/api/cake-inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok) setState("sent");
      else {
        setState("error");
        setError(d.error ?? `Something went wrong — email us at ${STORE.email} instead.`);
      }
    } catch {
      setState("error");
      setError(`Something went wrong — email us at ${STORE.email} instead.`);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 pt-6 pb-16">
      <nav className="text-sm serif">
        <Link to="/" className="underline">Home</Link>
        <span className="mx-2">›</span>
        <span className="text-ink/60">Cakes</span>
      </nav>

      <div className="max-w-xl mx-auto mt-10">
        <h1 className="text-4xl sm:text-5xl text-center">Order your custom cake</h1>
        <p className="serif text-center mt-6 leading-relaxed">
          Fill out the form below and we&rsquo;ll get back to you within 24 hours
          with a quote.
        </p>

        {state === "sent" ? (
          <p className="serif text-center text-xl mt-12">
            Thanks! We&rsquo;ll get back to you within 24 hours with a quote.
          </p>
        ) : (
          <form onSubmit={submit} className="mt-10 flex flex-col gap-6">
            <div>
              <label htmlFor="name" className={labelCls}>Name<Req /></label>
              <input id="name" required value={form.name} onChange={set("name")} className={inputCls} />
            </div>
            <div>
              <label htmlFor="email" className={labelCls}>Email<Req /></label>
              <input id="email" type="email" required value={form.email} onChange={set("email")} className={inputCls} />
            </div>
            <div>
              <label htmlFor="phone" className={labelCls}>Phone<Req /></label>
              <input id="phone" type="tel" required value={form.phone} onChange={set("phone")} className={inputCls} />
            </div>
            <div>
              <label htmlFor="eventDate" className={labelCls}>Event date<Req /></label>
              <input id="eventDate" type="date" required value={form.eventDate} onChange={set("eventDate")} className={inputCls} />
            </div>
            <div>
              <label htmlFor="cakeSize" className={labelCls}>Cake size<Req /></label>
              <select id="cakeSize" required value={form.cakeSize} onChange={set("cakeSize")} className={inputCls}>
                <option value="" disabled>Select a size</option>
                {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="designInspiration" className={labelCls}>Design inspiration<Req /></label>
              <textarea id="designInspiration" rows={4} required value={form.designInspiration}
                onChange={set("designInspiration")} className={inputCls}
                placeholder="Tell us about your vision, colors, theme, or flavors. Email any reference images you have" />
            </div>
            <div>
              <label htmlFor="dietaryNeeds" className={labelCls}>Dietary needs</label>
              <textarea id="dietaryNeeds" rows={4} value={form.dietaryNeeds}
                onChange={set("dietaryNeeds")} className={inputCls}
                placeholder="Any allergies, dietary restrictions, or special requests? (e.g., gluten-free, vegan)" />
            </div>
            <div>
              <label htmlFor="additionalNotes" className={labelCls}>Additional notes</label>
              <textarea id="additionalNotes" rows={4} value={form.additionalNotes}
                onChange={set("additionalNotes")} className={inputCls}
                placeholder="Any other details we should know?" />
            </div>
            {state === "error" && <p className="text-sm text-red-600">{error}</p>}
            <button type="submit" disabled={state === "sending"}
              className="bg-dusty text-white w-full py-4 rounded uppercase tracking-widest text-sm hover:bg-dusty-dark disabled:opacity-60">
              {state === "sending" ? "Sending…" : "Submit order request"}
            </button>
          </form>
        )}

        <p className="text-center text-sm mt-10 leading-relaxed">
          Custom cakes need <strong>1–2 weeks&rsquo; notice</strong>, and full payment is
          due upfront to confirm your order.
        </p>
      </div>
    </div>
  );
}
