import { getSql } from "@/lib/db";
import { CHANNEL, isPromoEvent, type PromoEvent } from "@/lib/promo-track";

const ID = /^[A-Za-z0-9_-]{8,80}$/;

export function validId(value: unknown): string {
  return typeof value === "string" && ID.test(value) ? value : "";
}

export function clip(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f]/g, "").slice(0, max);
}

export function clickTime(value: unknown): string {
  if (typeof value !== "string") return new Date().toISOString();
  const time = Date.parse(value);
  if (!Number.isFinite(time)) return new Date().toISOString();
  if (Math.abs(Date.now() - time) > 2 * 864e5) return new Date().toISOString();
  return new Date(time).toISOString();
}

export async function saveClick(row: {
  event: PromoEvent;
  click_id: string;
  vid: string;
  path: string;
  referrer: string;
  dest: string;
  batch: string;
  ts: string;
}) {
  const sql = await getSql();
  await sql`
    insert into promo_clicks (event, click_id, vid, path, referrer, channel, dest, batch, ts)
    values (
      ${row.event},
      ${row.click_id},
      ${row.vid},
      ${row.path},
      ${row.referrer},
      ${CHANNEL},
      ${row.dest},
      ${row.batch},
      ${row.ts}
    )
  `;
}

export function readClickBody(body: unknown): {
  event: PromoEvent;
  click_id: string;
  vid: string;
  path: string;
  referrer: string;
  dest: string;
  batch: string;
  ts: string;
} | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Record<string, unknown>;
  if (!isPromoEvent(raw.event)) return null;
  return {
    event: raw.event,
    click_id: validId(raw.click_id) || crypto.randomUUID(),
    vid: validId(raw.vid) || crypto.randomUUID(),
    path: clip(raw.path, 300),
    referrer: clip(raw.referrer, 500),
    dest: clip(raw.dest, 500),
    batch: clip(raw.batch, 64),
    ts: clickTime(raw.ts),
  };
}
