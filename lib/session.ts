import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";

// There are no accounts. Each group membership or sent box has its own random
// token, kept in a cookie on the phone. The database stores only its hash.

type Kind = "g" | "b"; // group membership, sent box

const MAX_AGE = 60 * 60 * 24 * 120;

export function newToken(): string {
  return randomBytes(24).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function saveToken(kind: Kind, id: string, token: string): Promise<void> {
  (await cookies()).set(`${kind}_${id}`, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function readToken(kind: Kind, id: string): Promise<string | null> {
  return (await cookies()).get(`${kind}_${id}`)?.value ?? null;
}

export async function readAllTokens(kind: Kind): Promise<string[]> {
  return (await cookies())
    .getAll()
    .filter((c) => c.name.startsWith(`${kind}_`))
    .map((c) => c.value);
}
