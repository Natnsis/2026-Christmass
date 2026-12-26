import "server-only";
import { randomInt, randomUUID } from "node:crypto";
import { all, batch, isUniqueViolation, run, sql } from "./db";
import type { GroupView, MyGroup } from "./exchange-types";
import { makeMatches, MIN_PLAYERS, type Gender, type Player } from "./matching";
import { hashToken, newToken } from "./session";
import { nameKey } from "./text";

// No vowels, so codes don't spell words, and nothing that looks like a digit.
const LETTERS = "BCDFGHJKMNPQRTVWXYZ";
const DIGITS = "23456789";
const REVEAL_DELAY_MS = 10_000;

function newCode(): string {
  const pick = (from: string) => from[randomInt(from.length)];
  return [LETTERS, LETTERS, LETTERS, DIGITS, DIGITS, LETTERS].map(pick).join("");
}

export type Person = { name: string; gender: Gender | null; wishlist: string | null };
type Joined = { id: string; token: string };

export async function createGroup(
  group: { name: string; budget: number | null; date: string | null },
  owner: Person & { takingPart: boolean },
): Promise<Joined> {
  const id = randomUUID();
  const token = newToken();
  const now = Date.now();
  for (let attempt = 0; ; attempt++) {
    try {
      await batch(
        sql(
          "insert into groups (id, code, name, budget, exchange_date, created_at) values (?, ?, ?, ?, ?, ?)",
          id,
          newCode(),
          group.name,
          group.budget,
          group.date,
          now,
        ),
        sql(
          `insert into members (id, group_id, name, name_key, gender, wishlist, is_owner, taking_part, status, token_hash, created_at)
           values (?, ?, ?, ?, ?, ?, 1, ?, 'approved', ?, ?)`,
          randomUUID(),
          id,
          owner.name,
          nameKey(owner.name),
          owner.takingPart ? owner.gender : null,
          owner.takingPart ? owner.wishlist : null,
          owner.takingPart ? 1 : 0,
          hashToken(token),
          now,
        ),
      );
      return { id, token };
    } catch (error) {
      if (attempt < 5 && isUniqueViolation(error, "groups.code")) continue;
      throw error;
    }
  }
}

export async function findGroup(code: string) {
  const [group] = await all<{ id: string; name: string; started: number }>(
    "select id, name, started_at is not null as started from groups where code = ?",
    code,
  );
  return group ? { ...group, started: group.started === 1 } : null;
}

export async function askToJoin(
  code: string,
  person: Person,
): Promise<Joined | { error: "notFound" | "started" | "nameTaken" }> {
  const group = await findGroup(code);
  if (!group) return { error: "notFound" };
  const token = newToken();
  try {
    const added = await run(
      `insert into members (id, group_id, name, name_key, gender, wishlist, status, token_hash, created_at)
       select ?, id, ?, ?, ?, ?, 'pending', ?, ? from groups where id = ? and started_at is null`,
      randomUUID(),
      person.name,
      nameKey(person.name),
      person.gender,
      person.wishlist,
      hashToken(token),
      Date.now(),
      group.id,
    );
    return added ? { id: group.id, token } : { error: "started" };
  } catch (error) {
    if (isUniqueViolation(error, "members.name_key")) return { error: "nameTaken" };
    throw error;
  }
}

type Me = {
  id: string;
  name: string;
  is_owner: number;
  taking_part: number;
  status: "pending" | "approved";
  gives_to: string | null;
  opened_at: number | null;
  gift_ready: number;
};

async function findMe(groupId: string, token: string | null): Promise<Me | null> {
  if (!token) return null;
  const [me] = await all<Me>(
    `select id, name, is_owner, taking_part, status, gives_to, opened_at, gift_ready
     from members where group_id = ? and token_hash = ?`,
    groupId,
    hashToken(token),
  );
  return me ?? null;
}

export async function isMember(groupId: string, token: string): Promise<boolean> {
  return (await findMe(groupId, token)) !== null;
}

/**
 * Everything one person may see about their group, and nothing more. Gender
 * never leaves the server, and a match goes only to its giver, once opened.
 */
export async function getGroupView(groupId: string, token: string | null): Promise<GroupView | null> {
  const me = await findMe(groupId, token);
  if (!me) return null;

  const [group] = await all<{
    code: string;
    name: string;
    budget: number | null;
    exchange_date: string | null;
    reveal_at: number | null;
  }>("select code, name, budget, exchange_date, reveal_at from groups where id = ?", groupId);
  if (!group) return null;

  const view: GroupView = {
    now: Date.now(),
    name: group.name,
    budget: group.budget,
    date: group.exchange_date,
    me: { name: me.name, isOwner: me.is_owner === 1, takingPart: me.taking_part === 1, status: me.status },
    code: null,
    members: [],
    requests: [],
    revealAt: group.reveal_at,
    ready: null,
    match: null,
  };
  if (me.status !== "approved") return view;

  const people = await all<{
    id: string;
    name: string;
    status: string;
    is_owner: number;
    taking_part: number;
    gift_ready: number;
    wishlist: string | null;
  }>(
    `select id, name, status, is_owner, taking_part, gift_ready, wishlist
     from members where group_id = ? order by is_owner desc, created_at`,
    groupId,
  );
  view.members = people
    .filter((p) => p.status === "approved" && p.taking_part)
    .map((p) => ({ id: p.id, name: p.name, isMe: p.id === me.id, isOwner: p.is_owner === 1 }));

  const revealed = view.revealAt !== null && view.now >= view.revealAt;
  if (me.is_owner) {
    view.code = group.code;
    view.requests = people.filter((p) => p.status === "pending").map((p) => ({ id: p.id, name: p.name }));
    if (revealed) view.ready = people.filter((p) => p.gift_ready).length;
  }
  if (revealed && me.opened_at !== null) {
    const match = people.find((p) => p.id === me.gives_to);
    if (match) view.match = { name: match.name, wishlist: match.wishlist, giftReady: me.gift_ready === 1 };
  }
  return view;
}

// Part of every owner's change, so the database itself checks that the caller
// owns the group and that it hasn't started. Takes the group and token hash.
const OWNER_BEFORE_START = `exists (
  select 1 from members o join groups g on g.id = o.group_id
  where g.id = ? and g.started_at is null and o.token_hash = ? and o.is_owner = 1)`;

export async function approve(groupId: string, token: string | null, memberId: string): Promise<boolean> {
  if (!token) return false;
  const changed = await run(
    `update members set status = 'approved' where id = ? and group_id = ? and ${OWNER_BEFORE_START}`,
    memberId,
    groupId,
    groupId,
    hashToken(token),
  );
  return changed > 0;
}

/** Declines a request or removes a member. The owner can't be removed. */
export async function removeMember(groupId: string, token: string | null, memberId: string): Promise<boolean> {
  if (!token) return false;
  const changed = await run(
    `delete from members where id = ? and group_id = ? and is_owner = 0 and ${OWNER_BEFORE_START}`,
    memberId,
    groupId,
    groupId,
    hashToken(token),
  );
  return changed > 0;
}

export async function start(groupId: string, token: string | null): Promise<boolean> {
  const me = await findMe(groupId, token);
  if (!me?.is_owner) return false;

  // Try again if someone was approved or removed while matches were being made.
  for (let attempt = 0; attempt < 3; attempt++) {
    const players = await all<Player>(
      "select id, gender from members where group_id = ? and status = 'approved' and taking_part = 1",
      groupId,
    );
    if (players.length < MIN_PLAYERS) return false;

    const matches = JSON.stringify(Object.fromEntries(makeMatches(players, randomInt)));
    const startId = randomUUID();
    const now = Date.now();
    const [started] = await batch(
      // Starts only if nobody has, and the players are still the ones matched.
      sql(
        `update groups set started_at = ?1, reveal_at = ?2, start_id = ?3
         where id = ?4 and started_at is null
           and ?5 = (select count(*) from members
             where group_id = ?4 and status = 'approved' and taking_part = 1)
           and ?5 = (select count(*) from members
             where group_id = ?4 and status = 'approved' and taking_part = 1
               and id in (select key from json_each(?6)))`,
        now,
        now + REVEAL_DELAY_MS,
        startId,
        groupId,
        players.length,
        matches,
      ),
      sql(
        `update members set gives_to = (select value from json_each(?1) where key = members.id)
         where group_id = ?2 and status = 'approved' and taking_part = 1
           and exists (select 1 from groups where id = ?2 and start_id = ?3)`,
        matches,
        groupId,
        startId,
      ),
      sql(
        `delete from members where group_id = ?1 and status = 'pending'
           and exists (select 1 from groups where id = ?1 and start_id = ?2)`,
        groupId,
        startId,
      ),
    );
    if (started) return true;
    const [group] = await all<{ started_at: number | null }>("select started_at from groups where id = ?", groupId);
    if (!group || group.started_at !== null) return false;
  }
  return false;
}

export async function openBox(groupId: string, token: string | null): Promise<void> {
  if (!token) return;
  const now = Date.now();
  await run(
    `update members set opened_at = ? where group_id = ? and token_hash = ? and opened_at is null
       and gives_to is not null and exists (select 1 from groups where id = ? and reveal_at <= ?)`,
    now,
    groupId,
    hashToken(token),
    groupId,
    now,
  );
}

export async function setGiftReady(groupId: string, token: string | null, ready: boolean): Promise<void> {
  if (!token) return;
  await run(
    "update members set gift_ready = ? where group_id = ? and token_hash = ? and opened_at is not null",
    ready ? 1 : 0,
    groupId,
    hashToken(token),
  );
}

export async function listMyGroups(tokens: string[]): Promise<MyGroup[]> {
  if (tokens.length === 0) return [];
  return all<MyGroup>(
    `select g.id, g.name,
       case
         when m.status = 'pending' then 'pending'
         when g.reveal_at is null and m.is_owner = 1 and exists (
           select 1 from members p where p.group_id = g.id and p.status = 'pending') then 'requests'
         when g.reveal_at is null then 'waiting'
         when m.taking_part = 1 and m.opened_at is null then 'box'
         else 'open'
       end as state
     from members m join groups g on g.id = m.group_id
     where m.token_hash in (select value from json_each(?)) order by g.created_at desc`,
    JSON.stringify(tokens.map(hashToken)),
  );
}
