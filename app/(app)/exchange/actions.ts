"use server";

import * as exchange from "@/lib/exchange";
import type { Gender } from "@/lib/matching";
import { allow } from "@/lib/rate-limit";
import { readToken, saveToken } from "@/lib/session";
import { cleanLine, isDate, normalizeCode } from "@/lib/text";

// Anyone can call these with any arguments, so nothing here trusts its input.

export type FormError = "missing" | "tooMany" | "notFound" | "started" | "nameTaken" | "budget" | "date";
export type FormResult = { id: string } | { error: FormError };

const parseGender = (value: unknown): Gender | null => (value === "girl" || value === "boy" ? value : null);

export type CreateInput = {
  groupName: string;
  name: string;
  takingPart: boolean;
  gender: Gender | null;
  wishlist: string;
  budget: string;
  date: string;
};

export async function createGroup(input: CreateInput): Promise<FormResult> {
  const groupName = cleanLine(input?.groupName, 40);
  const name = cleanLine(input?.name, 30);
  const takingPart = input?.takingPart === true;
  const gender = parseGender(input?.gender);
  if (!groupName || !name || (takingPart && !gender)) return { error: "missing" };

  const budgetText = cleanLine(input.budget, 10);
  if (budgetText && !/^[1-9]\d{0,6}$/.test(budgetText)) return { error: "budget" };
  const date = cleanLine(input.date, 10);
  if (date && !isDate(date)) return { error: "date" };

  if (!(await allow("create"))) return { error: "tooMany" };
  const { id, token } = await exchange.createGroup(
    { name: groupName, budget: budgetText ? Number(budgetText) : null, date: date || null },
    { name, gender, takingPart, wishlist: cleanLine(input.wishlist, 120) || null },
  );
  await saveToken("g", id, token);
  return { id };
}

export type JoinInput = { code: string; name: string; gender: Gender | null; wishlist: string };

export async function askToJoin(input: JoinInput): Promise<FormResult> {
  const name = cleanLine(input?.name, 30);
  const gender = parseGender(input?.gender);
  if (!name || !gender) return { error: "missing" };
  if (!(await allow("join"))) return { error: "tooMany" };

  const result = await exchange.askToJoin(normalizeCode(input.code), {
    name,
    gender,
    wishlist: cleanLine(input.wishlist, 120) || null,
  });
  if ("error" in result) return result;
  await saveToken("g", result.id, result.token);
  return { id: result.id };
}

export async function approve(groupId: string, memberId: string) {
  return exchange.approve(String(groupId), await readToken("g", String(groupId)), String(memberId));
}

export async function removeMember(groupId: string, memberId: string) {
  return exchange.removeMember(String(groupId), await readToken("g", String(groupId)), String(memberId));
}

export async function startExchange(groupId: string) {
  return exchange.start(String(groupId), await readToken("g", String(groupId)));
}

export async function openBox(groupId: string) {
  await exchange.openBox(String(groupId), await readToken("g", String(groupId)));
}

export async function setGiftReady(groupId: string, ready: boolean) {
  await exchange.setGiftReady(String(groupId), await readToken("g", String(groupId)), ready === true);
}
