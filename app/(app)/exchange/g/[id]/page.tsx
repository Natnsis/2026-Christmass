import { GroupScreen } from "@/components/app/group-screen";
import { getGroupView } from "@/lib/exchange";
import { readToken } from "@/lib/session";

export const metadata = { title: "Gift Exchange", robots: { index: false } };

export default async function GroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const token = await readToken("g", id);
  return (
    <GroupScreen id={id} initial={await getGroupView(id, token)} privatePath={`/exchange/me/${id}/${token ?? ""}`} />
  );
}
