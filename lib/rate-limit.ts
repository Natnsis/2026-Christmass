import "server-only";
import { env } from "cloudflare:workers";
import { headers } from "next/headers";

/**
 * Counts one use of an action by this visitor. Returns false once they pass
 * the limit in wrangler.jsonc. Cloudflare keeps the count, not our database.
 */
export async function allow(action: "lookup" | "create" | "join" | "box" | "guess"): Promise<boolean> {
  const ip = (await headers()).get("cf-connecting-ip") ?? "local";
  return (await env.LIMITER.limit({ key: `${action}:${ip}` })).success;
}
