import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { CartProvider } from "@/lib/cart";
import { Header, Footer } from "@/components/layout";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "treats by g — small-batch cookies, NYC" },
      { name: "description", content: "Because everyone deserves a sweet moment. Small-batch cookies made in NYC, delivered in Manhattan, Williamsburg & DUMBO." },
      { property: "og:title", content: "treats by g" },
      { property: "og:description", content: "Because everyone deserves a sweet moment." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/images/logo.png" },
      { rel: "apple-touch-icon", href: "/images/logo.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Petrona:ital,wght@0,300;0,400;0,500;0,600;1,400&family=La+Belle+Aurore&display=swap" },
    ],
    scripts: [
      {
        type: "module",
        src: "https://static.cloudflareinsights.com/beacon.min.js",
        "data-cf-beacon": '{"token": "4a65cb6b5b7f4d468436a064da5d5793"}',
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: () => (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl">404</h1>
      <p className="mt-4">This page doesn't exist.</p>
      <Link to="/" className="underline">Go home</Link>
    </div>
  ),
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  return (
    <CartProvider>
      <Header />
      <main className="min-h-[60vh]"><Outlet /></main>
      <Footer />
    </CartProvider>
  );
}
