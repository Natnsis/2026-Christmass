/** Midnight at the start of January 7, 2027 in Ethiopia (UTC+3). */
export const CHRISTMAS = Date.UTC(2027, 0, 6, 21, 0, 0);

export const MAX_GUESSES = 3;

/** A Mystery Box sender stays secret until guessed or until Christmas. */
export function senderIsRevealed(guessed: boolean, now: number): boolean {
  return guessed || now >= CHRISTMAS;
}
