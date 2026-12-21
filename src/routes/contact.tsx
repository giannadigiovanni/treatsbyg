import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { STORE } from "@/lib/store-config";
export const Route = createFileRoute("/contact")({ component: Contact });
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [msg, setMsg] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const r = await fetch("/api/contact", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const d = await r.json().catch(() => ({}));
      setMsg(r.ok ? "Thanks! We'll reply soon." : (d.error ?? "Something went wrong — email us instead."));
      if (r.ok) setForm({ name: "", email: "", message: "" });
    } catch { setMsg("Something went wrong — email us instead."); }
  }
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-5xl text-center lowercase">contact</h1>
      <p className="text-center mt-4">Email <a className="underline" href={`mailto:${STORE.email}`}>{STORE.email}</a> or send a message:</p>
      <form onSubmit={submit} className="mt-8 flex flex-col gap-4">
        <div><label htmlFor="name">Full name</label><input id="name" value={form.name} onChange={set("name")} /></div>
        <div><label htmlFor="email">Email *</label><input id="email" type="email" required value={form.email} onChange={set("email")} /></div>
        <div><label htmlFor="message">Message *</label><textarea id="message" rows={6} required value={form.message} onChange={set("message")} /></div>
        {msg && <p className="text-sm">{msg}</p>}
        <button className="bg-dusty text-white py-3 rounded-full uppercase tracking-widest text-sm hover:bg-dusty-dark">Send</button>
      </form>
    </div>
  );
}
