import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { env } from "@/lib/server-email";

export const Route = createFileRoute("/api/subscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let email: string;
        try {
          email = z.object({ email: z.string().trim().email().max(255) })
            .parse(await request.json()).email.toLowerCase();
        } catch { return Response.json({ error: "Enter a valid email." }, { status: 400 }); }

        const url = env("SUPABASE_URL"), key = env("SUPABASE_SERVICE_ROLE_KEY");
        if (url && key) {
          const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/treats_email_signups`, {
            method: "POST",
            headers: {
              apikey: key, authorization: `Bearer ${key}`,
              "content-type": "application/json",
              prefer: "resolution=ignore-duplicates",
            },
            body: JSON.stringify({ email }),
          });
          if (!r.ok) {
            console.error("subscribe insert failed", r.status, await r.text().catch(() => ""));
            return Response.json({ error: "Something went wrong. Try again?" }, { status: 500 });
          }
        } else {
          console.warn("Supabase env not set; signup not stored:", email);
        }
        return Response.json({ ok: true });
      },
    },
  },
});
