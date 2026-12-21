import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({ component: About });

function About() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl sm:text-6xl uppercase tracking-wide">About Treats by G</h1>
      <div className="serif text-xl sm:text-2xl leading-relaxed mt-12 space-y-10">
        <p>Treats by G began with my simple love for baking — and grew into something much more meaningful. After being diagnosed with food allergies of my own, I quickly realized that if I wanted a sweet treat, I&rsquo;d have to create it myself.</p>
        <p>My small kitchen experiments soon became a passion I was able to share with everyone, regardless of their dietary needs or limitations.</p>
        <p>At Treats by G, everything is rooted in two core values: transparency and trust — knowing exactly what&rsquo;s in your treats, and trusting that every ingredient is high-quality, clean, and thoughtfully chosen. Because the best part of a treat isn&rsquo;t just how it tastes — it&rsquo;s how it makes you feel.</p>
        <p>Whether you&rsquo;re gluten-free, vegan, or have zero food limitations at all - my goal is to make sure everyone has something a little naughty or nice they can truly indulge in.</p>
        <p>Treats by G is here to bring joy, spark smiles, and remind you that — no matter your needs — there&rsquo;s always a treat to look forward to.</p>
        <p>With love always,<br />G</p>
      </div>
    </section>
  );
}
