import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/contact")({ component: Contact });

const inputCls = "w-full bg-white border border-dusty/60 rounded px-4 py-3 serif placeholder:text-ink/40 focus:outline-none focus:border-dusty-dark";
const labelCls = "serif block mb-2";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const r = await fetch("/api/contact", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok) setState("sent");
      else { setState("error"); setError(d.error ?? "Something went wrong. Please try again."); }
    } catch { setState("error"); setError("Something went wrong. Please try again."); }
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl sm:text-5xl uppercase tracking-wide text-center">Have a question or craving?</h1>
      <p className="serif text-center mt-8">
        Fill out the form below or email us at{" "}
        <a href="mailto:contact@treatsbyg.com" className="text-dusty-dark underline">contact@treatsbyg.com</a>
        {" "}— we&rsquo;d love to hear from you!
      </p>
      {state === "sent" ? (
        <p className="serif text-2xl text-center mt-16">Thanks for reaching out — we&rsquo;ll be in touch soon!</p>
      ) : (
        <form onSubmit={submit} className="mt-12 space-y-8">
          <div className="grid sm:grid-cols-2 gap-8">
            <div>
              <label htmlFor="name" className={labelCls}>Full name</label>
              <input id="name" className={inputCls} placeholder="Enter your full name" value={form.name} onChange={set("name")} />
            </div>
            <div>
              <label htmlFor="email" className={labelCls}>Email <span className="text-red-500">*</span></label>
              <input id="email" type="email" required className={inputCls} placeholder="Enter your email" value={form.email} onChange={set("email")} />
            </div>
          </div>
          <div>
            <label htmlFor="message" className={labelCls}>Message <span className="text-red-500">*</span></label>
            <textarea id="message" required rows={6} className={inputCls} placeholder="How can we help?" value={form.message} onChange={set("message")} />
          </div>
          {state === "error" && <p className="text-red-600 serif text-center">{error}</p>}
          <div className="text-center">
            <button type="submit" disabled={state === "sending"}
              className="bg-dusty text-white px-10 py-4 rounded uppercase tracking-widest text-sm hover:bg-dusty-dark disabled:opacity-60">
              {state === "sending" ? "Sending…" : "Send message"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
