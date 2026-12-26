export type Gender = "girl" | "boy";
export type Player = { id: string; gender: Gender };

export const MIN_PLAYERS = 3;

/** Returns an integer from 0 up to, but not including, max. */
export type RandomInt = (max: number) => number;

function shuffle<T>(items: readonly T[], random: RandomInt): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = random(i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Decides who gives to whom: a map of giver id to receiver id.
 *
 * Everyone stands in one circle and gives to the next person, so nobody gets
 * themselves and, with three or more people, no two people swap gifts. Each
 * person from the smaller gender group stands in their own gap between two
 * people from the larger one, which gives the most girl-boy pairs possible.
 */
export function makeMatches(players: readonly Player[], random: RandomInt): Map<string, string> {
  if (players.length < MIN_PLAYERS) throw new Error("Not enough players to match");

  const girls = shuffle(players.filter((p) => p.gender === "girl"), random);
  const boys = shuffle(players.filter((p) => p.gender === "boy"), random);
  const [few, many] = girls.length < boys.length ? [girls, boys] : [boys, girls];

  // Gap i is the space right after many[i].
  const gaps = shuffle(many.map((_, i) => i), random).slice(0, few.length);
  const inGap = new Map(gaps.map((gap, i) => [gap, few[i]]));
  const circle = many.flatMap((player, i) => {
    const guest = inGap.get(i);
    return guest ? [player, guest] : [player];
  });

  return new Map(circle.map((p, i) => [p.id, circle[(i + 1) % circle.length].id]));
}
