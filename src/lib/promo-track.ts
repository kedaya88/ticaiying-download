export const PROMO_EVENTS = [
  "guide_open",
  "download_open",
  "ios_click",
  "android_click",
  "tf_store_click",
  "tf_join_click",
  "rank_click",
  "community_click",
] as const;

export type PromoEvent = (typeof PROMO_EVENTS)[number];

const ALLOWED = new Set<string>(PROMO_EVENTS);

export function isPromoEvent(value: unknown): value is PromoEvent {
  return typeof value === "string" && ALLOWED.has(value);
}

export const CHANNEL = "ticaiying";

function newId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(16)}${Math.random().toString(16).slice(2)}`;
}

function readCookie(name: string): string {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : "";
}

function writeCookie(name: string, value: string, days: number) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

export function ensureVid(): string {
  const existing = readCookie("ty_vid");
  if (existing) return existing;
  const vid = newId();
  writeCookie("ty_vid", vid, 365);
  return vid;
}

export function readBatch(): string {
  const fromQuery = new URLSearchParams(location.search).get("batch") ?? "";
  if (fromQuery) {
    writeCookie("ty_batch", fromQuery.slice(0, 64), 30);
    return fromQuery.slice(0, 64);
  }
  return readCookie("ty_batch");
}

export function trackPromo(event: PromoEvent) {
  const body = JSON.stringify({
    click_id: newId(),
    vid: ensureVid(),
    event,
    ts: new Date().toISOString(),
    path: location.pathname,
    referrer: document.referrer || "",
    channel: CHANNEL,
    dest: "",
    batch: readBatch(),
  });
  if (typeof navigator.sendBeacon === "function") {
    navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    return;
  }
  void fetch("/api/track", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  });
}

/** Leave through /go so this site sets the visitor cookie before the download or community. */
export function leave(event: PromoEvent) {
  const params = new URLSearchParams({
    e: event,
    click_id: newId(),
    vid: ensureVid(),
    channel: CHANNEL,
    path: location.pathname,
  });
  const batch = readBatch();
  if (batch) params.set("batch", batch);
  location.assign(`/go?${params}`);
}
