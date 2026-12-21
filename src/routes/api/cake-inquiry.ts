import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { env, sendEmail, esc } from "@/lib/server-email";
import { STORE } from "@/lib/store-config";

const schema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(5).max(50),
  eventDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/),
  cakeSize: z.enum(["6 inch", "8 inch", "10 inch", "Tiered / wedding", "Not sure yet"]),
  designInspiration: z.string().trim().min(1).max(5000),
  dietaryNeeds: z.string().trim().max(5000).optional().default(""),
  additionalNotes: z.string().trim().max(5000).optional().default(""),
});

export const Route = createFileRoute("/api/cake-inquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body;
        try { body = schema.parse(await request.json()); }
        catch { return Response.json({ error: "Please complete the required fields." }, { status: 400 }); }

        const row = (label: string, value: string) =>
          value ? `<p><strong>${label}:</strong><br>${esc(value).replace(/\n/g, "<br>")}</p>` : "";
        const ok = await sendEmail({
          to: env("ORDER_NOTIFY_TO") ?? STORE.email,
          subject: `Custom cake inquiry — ${body.name} — ${body.eventDate}`,
          html: [
            `<h2>Custom cake inquiry</h2>`,
            row("Name", body.name),
            row("Email", body.email),
            row("Phone", body.phone),
            row("Event date", body.eventDate),
            row("Cake size", body.cakeSize),
            row("Design inspiration", body.designInspiration),
            row("Dietary needs", body.dietaryNeeds),
            row("Additional notes", body.additionalNotes),
          ].join(""),
          replyTo: body.email,
        });
        return ok
          ? Response.json({ ok: true })
          : Response.json({ error: `Email is not configured yet — write to ${STORE.email}.` }, { status: 500 });
      },
    },
  },
});
