// last-cookie-b25 — entry for the make.fun bounty
// "Last Cookie Excuse: A One-Line Comedy Bout".
//
// The program writes a single line to /output/entry.txt: an excuse for
// eating the last Christmas cookie. The speaker did not steal dessert;
// they ran a protection operation. Uncle Mark, who hides spare cookies
// in his sock, was the threat, the cookie needed witness protection,
// and the only safe house on short notice was the speaker.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I ate the last Christmas cookie in witness protection from Uncle Mark, who hides spares in his sock. Safe house: me.";

// The bounty gate accepts UTF-8 text of 1 to 120 characters that is not
// only white space, and the judge wants one family-friendly line with
// no brands or links. Guard every one of those limits here so a future
// edit to the line can never silently break the entry: fail loudly
// instead of writing an invalid file.
const charCount = [...excuse].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`excuse must be 1-120 characters, got ${charCount}`);
}
if (excuse.trim().length === 0) {
  throw new Error("excuse must not be only white space");
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must be a single line");
}
if (!excuse.toLowerCase().includes("last christmas cookie")) {
  throw new Error("excuse must name the last Christmas cookie");
}
if (/https?:\/\/|www\./i.test(excuse)) {
  throw new Error("excuse must not contain links");
}

// Round-trip through UTF-8 so an encoding problem fails here, not at
// the gate.
const bytes = Buffer.from(excuse, "utf8");
if (bytes.toString("utf8") !== excuse) {
  throw new Error("excuse must round-trip as UTF-8");
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, excuse, "utf8");
console.log(
  `wrote ${charCount} characters (${bytes.length} bytes) to ${outputDir}/entry.txt`,
);
console.log(excuse);
