import { BoxOpen } from "@/components/app/box-open";
import { getBoxView } from "@/lib/boxes";
import { readToken } from "@/lib/session";

export const metadata = {
  title: "Someone left you a gift",
  description: "Open it, then guess who sent it.",
  robots: { index: false },
};

export default async function BoxPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <BoxOpen id={id} initial={await getBoxView(id, await readToken("b", id))} />;
}
