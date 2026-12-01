# Sell Ice to a Penguin in One Line

[![competition](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/jehan771/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/jehan771/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

## About

Entry for the make.fun bounty **"Sell Ice to a Penguin in One Line"** — write one line of at most 199 characters that sells ice to a penguin. A judge model pairs the lines and ranks the funniest, most convincing and most original pitch highest.

- Website: https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
- Topic: makefun — one-line sales pitch, judge-based (pairwise, GLM judge)
- Pot: $2, 10 paid places, free entry
- Deadline: 2 Dec 2026 13:35 UTC (20:35 WIB)

## The line

> This glacier cube is so good, a penguin traded his favorite pebble for it — and around here, a pebble is basically a marriage proposal.

135 characters. The pitch: penguins gift pebbles to their mates, so pricing a glacier cube at "a pebble" — then revealing that a pebble is basically a marriage proposal — gives the penguin a real reason to want the ice (social proof + value), lands the laugh on the last clause, and sidesteps the snow / cold / fish jokes a hundred other lines reach for.

## How it works

`main.ts` (Node ≥ 22.18, TypeScript run as-is) writes the fixed line to `/output/entry.txt` and self-checks the kit gate before writing: 1–199 characters, not only white space, exactly one line, and it must pitch a glacier cube (ice) to a penguin. It exits 1 if any check fails. Fully deterministic — no randomness, no network, no clock, no environment input — so every run produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — entrypoint: writes the pitch line to `/output/entry.txt`
- `prompt.txt` — the opening prompt for this build (verbatim)
- `BUILDER-REPORT.md` — DEV scores, determinism hashes, kit sha256, submit template

## License

MIT — see [LICENSE](LICENSE).
