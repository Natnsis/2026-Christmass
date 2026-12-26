import { redirect } from "next/navigation";
import { JoinScreen } from "@/components/app/join-screen";
import { findGroup, isMember } from "@/lib/exchange";
import { allow } from "@/lib/rate-limit";
import { readToken } from "@/lib/session";
import { normalizeCode } from "@/lib/text";

export const metadata = { title: "Join a group", robots: { index: false } };

export default async function JoinPage({ params }: { params: Promise<{ code: string }> }) {
  const code = normalizeCode((await params).code);
  if (!(await allow("lookup"))) return <JoinScreen code={code} group={{ error: "tooMany" }} />;

  const group = await findGroup(code);
  if (!group) return <JoinScreen code={code} group={{ error: "notFound" }} />;

  const token = await readToken("g", group.id);
  if (token && (await isMember(group.id, token))) redirect(`/exchange/g/${group.id}`);

  return <JoinScreen code={code} group={group.started ? { error: "started" } : { name: group.name }} />;
}
