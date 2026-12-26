import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { query } from "./db";

// Generous, because many phones on one mobile network can share an address.
const LIMITS = {
  lookup: { max: 100, minutes: 10 },
  create: { max: 40, minutes: 60 },
  join: { max: 100, minutes: 60 },
  box: { max: 60, minutes: 60 },
  guess: { max: 60, minutes: 10 },
} as const;

/** Counts one use of an action. Returns false once the limit is passed. */
export async function allow(action: keyof typeof LIMITS): Promise<boolean> {
  const { max, minutes } = LIMITS[action];
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
  // Keyed hash, so the table never holds an address that can be read back.
  const key = createHmac("sha256", process.env.DATABASE_URL ?? "").update(`${action}:${ip}`).digest("hex");

  const [row] = await query<{ count: number }>(
    `insert into rate_limits as r (key, count, expires_at)
     values ($1, 1, now() + make_interval(mins => $2))
     on conflict (key) do update set
       count = case when r.expires_at < now() then 1 else r.count + 1 end,
       expires_at = case when r.expires_at < now() then excluded.expires_at else r.expires_at end
     returning count`,
    [key, minutes],
  );
  if (Math.random() < 0.01) await query("delete from rate_limits where expires_at < now()");
  return row.count <= max;
}
