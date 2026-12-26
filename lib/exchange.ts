import "server-only";
import { randomInt } from "node:crypto";
import type { PoolClient } from "pg";
import { isUniqueViolation, query, transaction } from "./db";
import type { GroupView, MyGroup } from "./exchange-types";
import { makeMatches, MIN_PLAYERS, type Gender, type Player } from "./matching";
import { hashToken, newToken } from "./session";

// No vowels, so codes don't spell words, and nothing that looks like a digit.
const LETTERS = "BCDFGHJKMNPQRTVWXYZ";
const DIGITS = "23456789";
const REVEAL_DELAY_SECONDS = 10;

const isUuid = (id: string) => /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id);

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
  const token = newToken();
  for (let attempt = 0; ; attempt++) {
    try {
      const id = await transaction(async (db) => {
        const { rows } = await db.query<{ id: string }>(
          "insert into groups (code, name, budget, exchange_date) values ($1, $2, $3, $4) returning id",
          [newCode(), group.name, group.budget, group.date],
        );
        await db.query(
          `insert into members (group_id, name, gender, wishlist, is_owner, taking_part, status, token_hash)
           values ($1, $2, $3, $4, true, $5, 'approved', $6)`,
          [
            rows[0].id,
            owner.name,
            owner.takingPart ? owner.gender : null,
            owner.takingPart ? owner.wishlist : null,
            owner.takingPart,
            hashToken(token),
          ],
        );
        return rows[0].id;
      });
      return { id, token };
    } catch (error) {
      if (attempt < 5 && isUniqueViolation(error, "groups_code_key")) continue;
      throw error;
    }
  }
}

export async function findGroup(code: string) {
  const [group] = await query<{ id: string; name: string; started: boolean }>(
    "select id, name, started_at is not null as started from groups where code = $1",
    [code],
  );
  return group ?? null;
}

/** Locks the group's row, so approvals, removals and the start can't overlap. */
async function lockGroup(db: PoolClient, id: string): Promise<{ started: boolean } | null> {
  const { rows } = await db.query<{ started: boolean }>(
    "select started_at is not null as started from groups where id = $1 for update",
    [id],
  );
  return rows[0] ?? null;
}

export async function askToJoin(
  code: string,
  person: Person,
): Promise<Joined | { error: "notFound" | "started" | "nameTaken" }> {
  const token = newToken();
  const group = await findGroup(code);
  if (!group) return { error: "notFound" };
  try {
    return await transaction(async (db) => {
      const locked = await lockGroup(db, group.id);
      if (!locked) return { error: "notFound" as const };
      if (locked.started) return { error: "started" as const };
      await db.query(
        `insert into members (group_id, name, gender, wishlist, status, token_hash)
         values ($1, $2, $3, $4, 'pending', $5)`,
        [group.id, person.name, person.gender, person.wishlist, hashToken(token)],
      );
      return { id: group.id, token };
    });
  } catch (error) {
    if (isUniqueViolation(error, "members_group_name")) return { error: "nameTaken" };
    throw error;
  }
}

type Me = {
  id: string;
  name: string;
  is_owner: boolean;
  taking_part: boolean;
  status: "pending" | "approved";
  gives_to: string | null;
  opened: boolean;
  gift_ready: boolean;
};

async function findMe(groupId: string, token: string | null): Promise<Me | null> {
  if (!token || !isUuid(groupId)) return null;
  const [me] = await query<Me>(
    `select id, name, is_owner, taking_part, status, gives_to, opened_at is not null as opened, gift_ready
     from members where group_id = $1 and token_hash = $2`,
    [groupId, hashToken(token)],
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

  const [group] = await query<{
    code: string;
    name: string;
    budget: number | null;
    date: string | null;
    reveal_at: Date | null;
    now: Date;
  }>(
    `select code, name, budget, exchange_date::text as date, reveal_at, clock_timestamp() as now
     from groups where id = $1`,
    [groupId],
  );
  if (!group) return null;

  const view: GroupView = {
    now: group.now.getTime(),
    name: group.name,
    budget: group.budget,
    date: group.date,
    me: { name: me.name, isOwner: me.is_owner, takingPart: me.taking_part, status: me.status },
    code: null,
    members: [],
    requests: [],
    revealAt: group.reveal_at?.getTime() ?? null,
    ready: null,
    match: null,
  };
  if (me.status !== "approved") return view;

  const people = await query<{
    id: string;
    name: string;
    status: string;
    is_owner: boolean;
    taking_part: boolean;
    gift_ready: boolean;
  }>(
    `select id, name, status, is_owner, taking_part, gift_ready
     from members where group_id = $1 order by is_owner desc, created_at`,
    [groupId],
  );
  view.members = people
    .filter((p) => p.status === "approved" && p.taking_part)
    .map((p) => ({ id: p.id, name: p.name, isMe: p.id === me.id, isOwner: p.is_owner }));

  const revealed = view.revealAt !== null && view.now >= view.revealAt;
  if (me.is_owner) {
    view.code = group.code;
    view.requests = people.filter((p) => p.status === "pending").map((p) => ({ id: p.id, name: p.name }));
    if (revealed) view.ready = people.filter((p) => p.gift_ready).length;
  }
  if (revealed && me.opened && me.gives_to) {
    const [match] = await query<{ name: string; wishlist: string | null }>(
      "select name, wishlist from members where id = $1",
      [me.gives_to],
    );
    if (match) view.match = { ...match, giftReady: me.gift_ready };
  }
  return view;
}

/** Runs a change as the group's owner, before the exchange has started. */
async function asOwner(
  groupId: string,
  token: string | null,
  change: (db: PoolClient) => Promise<boolean>,
): Promise<boolean> {
  const me = await findMe(groupId, token);
  if (!me?.is_owner) return false;
  return transaction(async (db) => {
    const group = await lockGroup(db, groupId);
    if (!group || group.started) return false;
    return change(db);
  });
}

export function approve(groupId: string, token: string | null, memberId: string) {
  return asOwner(groupId, token, async (db) => {
    await db.query("update members set status = 'approved' where id = $1 and group_id = $2", [memberId, groupId]);
    return true;
  });
}

/** Declines a request or removes a member. The owner can't be removed. */
export function removeMember(groupId: string, token: string | null, memberId: string) {
  return asOwner(groupId, token, async (db) => {
    await db.query("delete from members where id = $1 and group_id = $2 and not is_owner", [memberId, groupId]);
    return true;
  });
}

export function start(groupId: string, token: string | null) {
  return asOwner(groupId, token, async (db) => {
    const { rows: players } = await db.query<Player>(
      "select id, gender from members where group_id = $1 and status = 'approved' and taking_part",
      [groupId],
    );
    if (players.length < MIN_PLAYERS) return false;

    const matches = makeMatches(players, randomInt);
    await db.query("delete from members where group_id = $1 and status = 'pending'", [groupId]);
    await db.query(
      `update members m set gives_to = pair.receiver
       from unnest($1::uuid[], $2::uuid[]) as pair (giver, receiver) where m.id = pair.giver`,
      [[...matches.keys()], [...matches.values()]],
    );
    await db.query(
      `update groups set started_at = clock_timestamp(),
         reveal_at = clock_timestamp() + make_interval(secs => $2) where id = $1`,
      [groupId, REVEAL_DELAY_SECONDS],
    );
    return true;
  });
}

export async function openBox(groupId: string, token: string | null): Promise<void> {
  const me = await findMe(groupId, token);
  if (!me) return;
  await query(
    `update members m set opened_at = coalesce(m.opened_at, now())
     from groups g where g.id = m.group_id and m.id = $1 and m.gives_to is not null and g.reveal_at <= clock_timestamp()`,
    [me.id],
  );
}

export async function setGiftReady(groupId: string, token: string | null, ready: boolean): Promise<void> {
  const me = await findMe(groupId, token);
  if (!me) return;
  await query("update members set gift_ready = $2 where id = $1 and opened_at is not null", [me.id, ready]);
}

export async function listMyGroups(tokens: string[]): Promise<MyGroup[]> {
  if (tokens.length === 0) return [];
  return query<MyGroup>(
    `select g.id, g.name,
       case
         when m.status = 'pending' then 'pending'
         when g.reveal_at is null and m.is_owner and exists (
           select 1 from members p where p.group_id = g.id and p.status = 'pending') then 'requests'
         when g.reveal_at is null then 'waiting'
         when m.taking_part and m.opened_at is null then 'box'
         else 'open'
       end as state
     from members m join groups g on g.id = m.group_id
     where m.token_hash = any($1) order by g.created_at desc`,
    [tokens.map(hashToken)],
  );
}
