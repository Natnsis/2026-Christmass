import "server-only";
import { env } from "cloudflare:workers";

type Value = string | number | null;

export function sql(text: string, ...values: Value[]): D1PreparedStatement {
  return env.DB.prepare(text).bind(...values);
}

export async function all<T>(text: string, ...values: Value[]): Promise<T[]> {
  return (await sql(text, ...values).all<T>()).results;
}

/** Runs one change and says how many rows it touched. */
export async function run(text: string, ...values: Value[]): Promise<number> {
  return (await sql(text, ...values).run()).meta.changes;
}

/** Runs changes in order, as one unit: all of them happen or none do. */
export async function batch(...statements: D1PreparedStatement[]): Promise<number[]> {
  return (await env.DB.batch(statements)).map((result) => result.meta.changes);
}

export function isUniqueViolation(error: unknown, column: string): boolean {
  const message = String(error);
  return message.includes("UNIQUE constraint failed") && message.includes(column);
}
