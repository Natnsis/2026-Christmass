import assert from "node:assert/strict";
import { test } from "node:test";
import { CHRISTMAS, senderIsRevealed } from "../lib/christmas.ts";
import { cleanLine, formatCode, isDate, normalizeCode, sameName } from "../lib/text.ts";

test("names ignore case and spacing", () => {
  assert.ok(sameName("  hana ", "Hana"));
  assert.ok(sameName("Hana  Bekele", "hana bekele"));
  assert.ok(!sameName("Hana", "Hanna"));
});

test("codes survive however they are typed", () => {
  assert.equal(normalizeCode("gnb 27k"), "GNB27K");
  assert.equal(normalizeCode("GNB-27K"), "GNB27K");
  assert.equal(formatCode("GNB27K"), "GNB 27K");
});

test("text is tidied and cut", () => {
  assert.equal(cleanLine(" a\n\tb ", 10), "a b");
  assert.equal(cleanLine("abcdef", 3), "abc");
  assert.equal(cleanLine(null, 3), "");
});

test("only real dates pass", () => {
  assert.ok(isDate("2027-01-07"));
  assert.ok(!isDate("2027-02-30"));
  assert.ok(!isDate("tomorrow"));
});

test("the sender unlocks when guessed or at Christmas", () => {
  assert.ok(!senderIsRevealed(false, CHRISTMAS - 1));
  assert.ok(senderIsRevealed(false, CHRISTMAS));
  assert.ok(senderIsRevealed(true, CHRISTMAS - 1));
});
