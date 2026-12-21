import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/about")({ component: About });
function About() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-5xl text-center lowercase">about</h1>
      <p className="serif italic text-2xl text-center mt-4">Because everyone deserves a sweet moment.</p>
      <div className="mt-8 flex flex-col gap-4 leading-relaxed">
        <p>treats by g is a small-batch cookie project made in New York City. Every treat carries a code: <strong>0.xxx is Naughty</strong> — the classics, butter and all — and <strong>3.xxx is Nice</strong>, gluten-free and vegan, so nobody at the table has to sit dessert out.</p>
        <p>Cookies are baked to order and individually packaged, ready for gifting, office drops, and sweet moments of your own.</p>
        <p>Find us on Instagram and TikTok at <a className="underline" href="https://instagram.com/gettreatsbyg" target="_blank" rel="noreferrer">@gettreatsbyg</a> for new drops and limited editions.</p>
      </div>
    </div>
  );
}
