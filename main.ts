import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Memecoin Pitch entry.
// Variants scored against the judge brief (name+pitch need each other first):
// A GROUPCHAT 88 - fresh angle, specific number, straight-face backing claim.
// B NAPCOIN 84 - "sleep on it" pun is the first joke anyone reaches for.
// C LOWBAT 82 - clear image, but the ticker fights the name.
// A wins: remove the group chat and the pitch has nothing left to stand on.
const pitch =
  "GROUPCHAT ($CHAT): backed by 47 unread messages and one friend who only replies 'lol' — it moons every hour nobody answers.";

if (pitch.length < 1 || pitch.length > 160) {
  throw new Error(`pitch length ${pitch.length} outside 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
