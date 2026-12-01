// Sell Ice to a Penguin in One Line
// make.fun entry — u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// Writes a single pitch line (at most 199 characters) to /output/entry.txt.
// Fully deterministic: fixed string, no randomness, no network, no clock,
// no environment input.
//
// The pitch: a penguin trades his favourite pebble for a glacier cube, and
// the sting is that around here a pebble is basically a marriage proposal.
// Penguins really do gift pebbles to their mates, so the line sells the ice
// in the penguin's own currency — social proof plus a real reason to want
// it — and it steers clear of the snow / cold / fish jokes everyone else
// will reach for.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "This glacier cube is so good, a penguin traded his favorite pebble for it \u2014 and around here, a pebble is basically a marriage proposal.";

const OUT = "/output/entry.txt";
const MAX_CHARS = 199;

function fail(reason: string): never {
  console.error(`gate FAIL: ${reason}`);
  process.exit(1);
}

function checkLength(line: string): void {
  const n = [...line].length;
  if (n < 1 || n > MAX_CHARS) fail(`line is ${n} characters (must be 1..${MAX_CHARS})`);
}

function checkShape(line: string): void {
  if (line.trim().length === 0) fail("line is only white space");
  if (line.includes("\n") || line.includes("\r")) fail("line must be a single line");
  // No control characters: the entry must be clean printable text.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(line)) fail("line contains control characters");
}

function checkTopic(line: string): void {
  // The line must actually pitch ice to a penguin.
  if (!/glacier cube/i.test(line)) fail("line does not pitch ice");
  if (!/penguin/i.test(line)) fail("line is not aimed at a penguin");
}

function main(): void {
  checkLength(LINE);
  checkShape(LINE);
  checkTopic(LINE);

  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8"); // no trailing newline: file == the line
  // Round-trip check: what landed on disk must be exactly the gated line.
  if (readFileSync(OUT, "utf8") !== LINE) fail("round-trip mismatch: file differs from the line");
  const chars = [...LINE].length;
  console.log(`wrote ${OUT} (${chars} chars, ${Buffer.byteLength(LINE, "utf8")} bytes)`);
}

main();
