type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};
let p: Promise<ServerEntry> | undefined;
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      p ??= import("@tanstack/react-start/server-entry").then(
        (m) => ((m as { default?: ServerEntry }).default ?? (m as unknown as ServerEntry)),
      );
      const handler = await p;
      return await handler.fetch(request, env, ctx);
    } catch (error) {
      console.error(error);
      return new Response("Something went wrong. Please try again.", { status: 500 });
    }
  },
};
