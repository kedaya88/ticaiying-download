import { createFileRoute } from "@tanstack/react-router";
import { getSql } from "@/lib/db";
import { validId } from "@/lib/promo-record";

const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "access-control-allow-origin": "*",
  "cache-control": "no-store",
};

export const Route = createFileRoute("/api/clicks")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const clickId = validId(url.searchParams.get("click_id"));
        const vid = validId(url.searchParams.get("vid"));
        if (!clickId && !vid) {
          return new Response(JSON.stringify({ error: "vid or click_id required" }), {
            status: 400,
            headers: JSON_HEADERS,
          });
        }
        const sql = await getSql();
        const rows = await sql`
          select click_id, vid, event, path, referrer, channel, dest, batch,
                 coalesce(ts, created_at) as ts
          from promo_clicks
          where (${clickId} <> '' and click_id = ${clickId})
             or (${vid} <> '' and vid = ${vid})
          order by coalesce(ts, created_at) desc
          limit 100
        `;
        return new Response(JSON.stringify({ clicks: rows }), { headers: JSON_HEADERS });
      },
    },
  },
});
