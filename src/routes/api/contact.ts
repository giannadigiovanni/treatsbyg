import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { env, sendEmail, esc } from "@/lib/server-email";
import { STORE } from "@/lib/store-config";

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body;
        try {
          body = z.object({
            name: z.string().trim().max(200).optional().default(""),
            email: z.string().trim().email().max(255),
            message: z.string().trim().min(1).max(5000),
          }).parse(await request.json());
        } catch { return Response.json({ error: "Please complete the form." }, { status: 400 }); }
        const ok = await sendEmail({
          to: env("ORDER_NOTIFY_TO") ?? STORE.email,
          subject: `Website message from ${body.name || body.email}`,
          html: `<p><strong>From:</strong> ${esc(body.name)} (${esc(body.email)})</p><p>${esc(body.message).replace(/\n/g, "<br>")}</p>`,
          replyTo: body.email,
        });
        return ok
          ? Response.json({ ok: true })
          : Response.json({ error: `Email is not configured yet — write to ${STORE.email}.` }, { status: 500 });
      },
    },
  },
});
