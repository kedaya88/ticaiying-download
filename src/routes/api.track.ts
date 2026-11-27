import { createFileRoute } from "@tanstack/react-router";
import { readClickBody, saveClick } from "@/lib/promo-record";

export const Route = createFileRoute("/api/track")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const row = readClickBody(await request.json());
          if (row) await saveClick(row);
        } catch {
          // A failed beacon must not break the page.
        }
        return new Response(null, { status: 204 });
      },
    },
  },
});
