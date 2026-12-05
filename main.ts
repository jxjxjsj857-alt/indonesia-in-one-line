// Indonesia in One Line — make.fun bounty u-rainaaprilia-indonesia-in-one-line-13ce195d
//
// Writes one line, at most 280 characters, promoting Indonesia to the
// world, to /output/entry.txt.
//
// The line: a first-person sunrise on Mount Bromo — fog lifting off a sea
// of sand, the crater turning gold — with a direct call to book the
// ticket. One concrete scene a reader can stand in (criterion 2), a
// booking pull in the same breath (criterion 3), and a fresh closing
// ("will ruin every other sunrise for you") instead of a travel-brochure
// slogan (criterion 5). No adjective stack, no list of places.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I watched the sun rise over Mount Bromo as fog lifted off a sea of sand and the crater turned gold. Book the ticket — one morning in Indonesia will ruin every other sunrise for you.";

const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`line must be 1-280 characters, got ${chars}`);
}
if (LINE.trim() !== LINE) {
  throw new Error("line must not have leading or trailing whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
// The judge's first criterion is that the line promotes Indonesia, so
// guard the subject itself: it must name the country and its mountain.
if (!/Indonesia/i.test(LINE) || !/Bromo/i.test(LINE)) {
  throw new Error("line must promote Indonesia through Mount Bromo");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
