import { createFileRoute } from "@tanstack/react-router";
import { CHANNEL, isPromoEvent, type PromoEvent } from "@/lib/promo-track";
import { clip, saveClick, validId } from "@/lib/promo-record";

const RANK = "https://www.taoguba.cc/m/rank";
const COMMUNITY = "https://www.taoguba.cc/";
const TF_APP = "https://apps.apple.com/cn/app/testflight/id899247664";
const TF_JOIN = "https://testflight.apple.com/join/rqEVfjRV";

function destination(event: PromoEvent, clickId: string, vid: string, batch: string): string | null {
  if (event === "android_click") return "/taoguba.apk";
  if (event === "tf_store_click") return TF_APP;
  if (event === "tf_join_click") return TF_JOIN;
  if (event === "rank_click") return withIdentity(RANK, clickId, vid, batch);
  if (event === "community_click") return withIdentity(COMMUNITY, clickId, vid, batch);
  return null;
}

function withIdentity(base: string, clickId: string, vid: string, batch: string): string {
  const url = new URL(base);
  url.searchParams.set("utm_source", CHANNEL);
  url.searchParams.set("utm_medium", "landing");
  url.searchParams.set("utm_campaign", "wechat");
  url.searchParams.set("click_id", clickId);
  url.searchParams.set("vid", vid);
  url.searchParams.set("channel", CHANNEL);
  if (batch) url.searchParams.set("batch", batch);
  return url.href;
}

function fromCookie(header: string | null, name: string): string {
  if (!header) return "";
  const match = header.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  if (!match) return "";
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return "";
  }
}

function cookie(name: string, value: string, maxAge: number): string {
  return `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
}

export const Route = createFileRoute("/go")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const eventName = url.searchParams.get("e");
        if (!isPromoEvent(eventName)) return new Response("not found", { status: 404 });
        const jar = request.headers.get("cookie");
        const clickId = validId(url.searchParams.get("click_id")) || crypto.randomUUID();
        const vid = validId(url.searchParams.get("vid")) || validId(fromCookie(jar, "ty_vid")) || crypto.randomUUID();
        const batch = clip(url.searchParams.get("batch"), 64) || clip(fromCookie(jar, "ty_batch"), 64);
        const dest = destination(eventName, clickId, vid, batch);
        if (!dest) return new Response("not found", { status: 404 });
        const path = clip(url.searchParams.get("path"), 300);
        await saveClick({
          event: eventName,
          click_id: clickId,
          vid,
          path: path.startsWith("/") ? path : "/download",
          referrer: clip(request.headers.get("referer"), 500),
          dest,
          batch,
          ts: new Date().toISOString(),
        });
        const headers = new Headers({
          location: dest,
          "cache-control": "no-store",
        });
        headers.append("set-cookie", cookie("ty_vid", vid, 365 * 86400));
        headers.append("set-cookie", cookie("ty_click", clickId, 30 * 86400));
        if (batch) headers.append("set-cookie", cookie("ty_batch", batch, 30 * 86400));
        return new Response(null, { status: 302, headers });
      },
    },
  },
});
