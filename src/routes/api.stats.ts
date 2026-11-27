import { createFileRoute } from "@tanstack/react-router";
import { getSql } from "@/lib/db";
import { PROMO_EVENTS } from "@/lib/promo-track";

export const Route = createFileRoute("/api/stats")({
  server: {
    handlers: {
      GET: async () => {
        const sql = await getSql();
        const rows = await sql<{ event: string; total: number; today: number }>`
          select event,
                 count(*) as total,
                 count(*) filter (
                   where coalesce(ts, created_at) >= (date_trunc('day', now() at time zone 'Asia/Shanghai') at time zone 'Asia/Shanghai')
                 ) as today
          from promo_clicks
          group by event
        `;
        const byEvent = Object.fromEntries(rows.map((row) => [row.event, row]));
        const counts = Object.fromEntries(
          PROMO_EVENTS.map((event) => [
            event,
            {
              total: Number(byEvent[event]?.total ?? 0),
              today: Number(byEvent[event]?.today ?? 0),
            },
          ]),
        );
        return new Response(JSON.stringify({ counts, updated_at: new Date().toISOString() }), {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "access-control-allow-origin": "*",
            "cache-control": "no-store",
          },
        });
      },
    },
  },
});
