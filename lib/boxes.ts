import "server-only";
import { randomBytes } from "node:crypto";
import type { BoxStyle, BoxView } from "./box-types";
import { MAX_GUESSES, senderIsRevealed } from "./christmas";
import { all, run } from "./db";
import { hashToken, newToken } from "./session";
import { sameName } from "./text";

export async function createBox(style: BoxStyle, message: string, senderName: string) {
  const id = randomBytes(9).toString("base64url");
  const token = newToken();
  await run(
    "insert into boxes (id, style, message, sender_name, token_hash, created_at) values (?, ?, ?, ?, ?, ?)",
    id,
    style,
    message,
    senderName,
    hashToken(token),
    Date.now(),
  );
  return { id, token };
}

type Row = {
  style: BoxStyle;
  message: string;
  sender_name: string;
  token_hash: string;
  guesses_used: number;
  guessed_at: number | null;
};

async function findBox(id: string): Promise<Row | null> {
  const [box] = await all<Row>(
    `select style, message, sender_name, token_hash, guesses_used, guessed_at
     from boxes where id = ? and reported_at is null`,
    id,
  );
  return box ?? null;
}

const isFrom = (box: Row, token: string | null) => token !== null && hashToken(token) === box.token_hash;

/** Returns null if there is no such box, or it was reported. */
export async function getBoxView(id: string, token: string | null): Promise<BoxView | null> {
  const box = await findBox(id);
  if (!box) return null;
  const isSender = isFrom(box, token);
  const guessed = box.guessed_at !== null;
  // The only place a sender's name may leave the server.
  const revealed = isSender || senderIsRevealed(guessed, Date.now());
  return {
    style: box.style,
    message: box.message,
    isSender,
    guessed,
    guessesLeft: MAX_GUESSES - box.guesses_used,
    sender: revealed ? box.sender_name : null,
  };
}

export async function guessSender(id: string, token: string | null, guess: string): Promise<void> {
  const box = await findBox(id);
  if (!box || isFrom(box, token)) return;
  // The limit is checked in the update itself, so guesses sent together can't pass it.
  const canGuess = "id = ? and guessed_at is null and guesses_used < ?";
  if (sameName(guess, box.sender_name)) {
    await run(`update boxes set guessed_at = ? where ${canGuess}`, Date.now(), id, MAX_GUESSES);
  } else {
    await run(`update boxes set guesses_used = guesses_used + 1 where ${canGuess}`, id, MAX_GUESSES);
  }
}

export async function reportBox(id: string): Promise<void> {
  await run("update boxes set reported_at = ? where id = ? and reported_at is null", Date.now(), id);
}
