// Sell Ice to a Penguin in One Line
// Entry program for make.fun competition
// u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// Writes one pitch line (at most 199 characters) to /output/entry.txt.
// Deterministic: no randomness, no network, no clock, no environment input.
// The line is a fixed string chosen by local DEV evaluation against the
// judge brief (see BUILDER-REPORT.md): a pebble-trade pitch. Penguins gift
// pebbles to their mates, so pricing a glacier cube at "a pebble" — and
// revealing that a pebble is basically a marriage proposal — gives the
// penguin a real reason to want the ice (social proof + value), lands the
// laugh on the last clause, and sidesteps the snow / cold / fish jokes
// a hundred other lines reach for.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "This glacier cube is so good, a penguin traded his favorite pebble for it \u2014 and around here, a pebble is basically a marriage proposal.";

const OUT = "/output/entry.txt";

function main(): void {
  // Self-check gate (mirrors the kit gate): UTF-8 text, 1..199 characters,
  // not only white space, exactly one line.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 199) {
    console.error(`gate FAIL: line is ${chars.length} characters (must be 1..199)`);
    process.exit(1);
  }
  if (LINE.trim().length === 0) {
    console.error("gate FAIL: line is only white space");
    process.exit(1);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    console.error("gate FAIL: line must be a single line");
    process.exit(1);
  }
  // Must actually pitch ice to a penguin: the line sells a glacier cube
  // (ice) to a penguin, in the penguin's own terms.
  if (!/glacier cube/i.test(LINE) || !/penguin/i.test(LINE)) {
    console.error("gate FAIL: line does not pitch ice to a penguin");
    process.exit(1);
  }

  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8"); // no trailing newline: file == the line
  console.log(`wrote ${OUT} (${chars.length} chars, ${Buffer.byteLength(LINE, "utf8")} bytes)`);
}

main();
