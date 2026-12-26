import { getGroupView } from "@/lib/exchange";
import { readToken } from "@/lib/session";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const view = await getGroupView(id, await readToken("g", id));
  return Response.json(view, {
    status: view ? 200 : 404,
    headers: { "Cache-Control": "private, no-store" },
  });
}
