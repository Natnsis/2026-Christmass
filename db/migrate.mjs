// Applies db/schema.sql. Safe to run more than once.
import { readFile } from "node:fs/promises";
import pg from "pg";

if (!process.env.DATABASE_URL) {
  console.error("Set DATABASE_URL first (see README.md).");
  process.exit(1);
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
try {
  await client.query(await readFile(new URL("./schema.sql", import.meta.url), "utf8"));
  console.log("Database schema is up to date.");
} finally {
  await client.end();
}
