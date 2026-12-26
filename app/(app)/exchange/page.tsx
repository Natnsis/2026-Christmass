import { ExchangeStart } from "@/components/app/exchange-start";
import { listMyGroups } from "@/lib/exchange";
import { readAllTokens } from "@/lib/session";

export const metadata = { title: "Gift Exchange" };

export default async function ExchangePage() {
  return <ExchangeStart groups={await listMyGroups(await readAllTokens("g"))} />;
}
