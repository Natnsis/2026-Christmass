import { redirect } from "next/navigation";
import { isMember } from "@/lib/exchange";
import { saveToken } from "@/lib/session";

/** A private link: gives this phone the same access as the one it came from. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string; token: string }> }) {
  const { id, token } = await params;
  if (!(await isMember(id, token))) redirect("/exchange");
  await saveToken("g", id, token);
  redirect(`/exchange/g/${id}`);
}
