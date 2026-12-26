"use server";

import { BOX_STYLES, type BoxStyle, type BoxView } from "@/lib/box-types";
import * as boxes from "@/lib/boxes";
import { allow } from "@/lib/rate-limit";
import { readToken, saveToken } from "@/lib/session";
import { cleanLine } from "@/lib/text";

// Anyone can call these with any arguments, so nothing here trusts its input.

export type WrapResult = { id: string } | { error: "missing" | "tooMany" };

export async function wrapBox(input: { style: BoxStyle; message: string; name: string }): Promise<WrapResult> {
  const message = cleanLine(input?.message, 200);
  const name = cleanLine(input?.name, 30);
  if (!message || !name || !BOX_STYLES.includes(input.style)) return { error: "missing" };
  if (!(await allow("box"))) return { error: "tooMany" };
  const { id, token } = await boxes.createBox(input.style, message, name);
  await saveToken("b", id, token);
  return { id };
}

export async function guess(boxId: string, name: string): Promise<{ box: BoxView | null } | { error: "tooMany" }> {
  const id = String(boxId);
  const cleaned = cleanLine(name, 30);
  if (!(await allow("guess"))) return { error: "tooMany" };
  const token = await readToken("b", id);
  if (cleaned) await boxes.guessSender(id, token, cleaned);
  return { box: await boxes.getBoxView(id, token) };
}

export async function report(boxId: string): Promise<void> {
  await boxes.reportBox(String(boxId));
}
