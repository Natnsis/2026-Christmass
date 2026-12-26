import { Home } from "@/components/app/home";
import { listMyGroups } from "@/lib/exchange";
import { readAllTokens } from "@/lib/session";

export default async function HomePage() {
  const tokens = await readAllTokens("g");
  // The countdown should work even if the database doesn't.
  const groups = await listMyGroups(tokens).catch((error) => {
    console.error("Couldn't load groups for the home page", error);
    return [];
  });
  return <Home boxesReady={groups.filter((g) => g.state === "box").length} />;
}
