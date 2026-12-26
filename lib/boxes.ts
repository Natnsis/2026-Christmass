import "server-only";
import { randomBytes } from "node:crypto";
import type { BoxStyle, BoxView } from "./box-types";
import { MAX_GUESSES, senderIsRevealed } from "./christmas";
import { query, transaction } from "./db";
import { hashToken, newToken } from "./session";
import { sameName } from "./text";

export async function createBox(style: BoxStyle, message: string, senderName: string) {
  const id = randomBytes(9).toString("base64url");
  const token = newToken();
  await query(
    "insert into boxes (id, style, message, sender_name, token_hash) values ($1, $2, $3, $4, $5)",
    [id, style, message, senderName, hashToken(token)],
  );
  return { id, token };
}

type Row = {
  style: BoxStyle;
  message: string;
  sender_name: string;
  token_hash: string;
  guesses_used: number;
  guessed: boolean;
};

/** Returns null if there is no such box, or it was reported. */
export async function getBoxView(id: string, token: string | null): Promise<BoxView | null> {
  const [box] = await query<Row>(
    `select style, message, sender_name, token_hash, guesses_used, guessed_at is not null as guessed
     from boxes where id = $1 and reported_at is null`,
    [id],
  );
  if (!box) return null;
  const isSender = token !== null && hashToken(token) === box.token_hash;
  // The only place a sender's name may leave the server.
  const revealed = isSender || senderIsRevealed(box.guessed, Date.now());
  return {
    style: box.style,
    message: box.message,
    isSender,
    guessed: box.guessed,
    guessesLeft: MAX_GUESSES - box.guesses_used,
    sender: revealed ? box.sender_name : null,
  };
}

export async function guessSender(id: string, token: string | null, guess: string): Promise<void> {
  await transaction(async (db) => {
    // Locked, so guesses sent at the same time can't go past the limit.
    const { rows } = await db.query<Row>(
      `select sender_name, token_hash, guesses_used, guessed_at is not null as guessed
       from boxes where id = $1 and reported_at is null for update`,
      [id],
    );
    const box = rows[0];
    if (!box || box.guessed || box.guesses_used >= MAX_GUESSES) return;
    if (token !== null && hashToken(token) === box.token_hash) return;
    if (sameName(guess, box.sender_name)) {
      await db.query("update boxes set guessed_at = now() where id = $1", [id]);
    } else {
      await db.query("update boxes set guesses_used = guesses_used + 1 where id = $1", [id]);
    }
  });
}

export async function reportBox(id: string): Promise<void> {
  await query("update boxes set reported_at = coalesce(reported_at, now()) where id = $1", [id]);
}
