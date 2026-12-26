import assert from "node:assert/strict";
import { randomInt } from "node:crypto";
import { test } from "node:test";
import { makeMatches, type Player } from "../lib/matching.ts";

const people = (girls: number, boys: number): Player[] => [
  ...Array.from({ length: girls }, (_, i) => ({ id: `g${i}`, gender: "girl" as const })),
  ...Array.from({ length: boys }, (_, i) => ({ id: `b${i}`, gender: "boy" as const })),
];

test("every group from 3 to 24 people is matched fairly", () => {
  for (let girls = 0; girls <= 12; girls++) {
    for (let boys = 0; boys <= 12; boys++) {
      if (girls + boys < 3) continue;
      for (let run = 0; run < 40; run++) {
        const players = people(girls, boys);
        const matches = makeMatches(players, randomInt);
        assert.equal(matches.size, players.length);
        assert.equal(new Set(matches.values()).size, players.length);
        let mixed = 0;
        for (const [giver, receiver] of matches) {
          assert.notEqual(giver, receiver);
          assert.notEqual(matches.get(receiver), giver);
          if (giver[0] !== receiver[0]) mixed++;
        }
        assert.equal(mixed, 2 * Math.min(girls, boys));
      }
    }
  }
});

test("anyone eligible can be drawn", () => {
  const seen = new Set<string>();
  for (let i = 0; i < 2000; i++) seen.add(makeMatches(people(3, 3), randomInt).get("g0")!);
  assert.deepEqual([...seen].sort(), ["b0", "b1", "b2"]);
});

test("fewer than 3 people is refused", () => {
  assert.throws(() => makeMatches(people(1, 1), randomInt));
});
