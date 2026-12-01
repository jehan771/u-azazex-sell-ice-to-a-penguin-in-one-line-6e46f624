# BUILDER-REPORT — Sell Ice to a Penguin in One Line

- Slug: `u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624`
- Title: Sell Ice to a Penguin in One Line
- Pot: $2, 10 paid places (1st $0.62 … 10th $0.03), **entry FREE — verified live: `entryFeeUsd: null`, `entryFeesUsd: "0.00"`** (GET /api/competitions/<slug>, 1 Des 2026 ~23:31 WIB)
- Deadline: **2 Des 2026 13:35 UTC (20:35 WIB)**; opens 1 Des 2026 14:49:10 UTC
- Field at build time: 1,182 submissions (live API). Leaderboard BLIND — no board analysis possible/used.
- Account: make.fun @tomselliott, GitHub jehan771 (badge owner in README = `jehan771`)
- Status: **BUILT, NOT SUBMITTED** — parent does repo + transcripts + submit. Full kit check NOT run (needs repo + transcripts = parent); do NOT claim 0 failed.

## Final line (135 chars, 137 bytes, UTF-8, single line, no trailing newline)

> This glacier cube is so good, a penguin traded his favorite pebble for it — and around here, a pebble is basically a marriage proposal.

Gate check (local, manual): 135 chars ∈ 1..199 ✓, valid UTF-8 ✓, not only whitespace ✓, one line ✓, pitches ice (glacier cube) to a penguin ✓.

## DEV scores (local rubric from judge brief, /25; DEV label — NOT a real judge score)

Rubric mirrors the judge brief in priority order: 1) on-topic, 2) funny, 3) convincing, 4) original (sidestep snow/cold/fish), 5) craft (clean setup + sharp turn). Pairwise round-robin per iteration uses the brief's rule (first differing criterion decides, unless a later differs by ≥2). Full candidate table + scorer: `../sell-ice-penguin-dev/score.mjs`.

| Iterasi | Hipotesis utama | Winner | DEV | Round-robin |
|---|---|---|---|---|
| V1 (12 kandidat) | 12 sudut berbeda (tuxedo, reverse-psych, hosting, scarcity, meta, mirror, sommelier, pebble trade, FOMO, feet, waiting list) | V1-08 pebble trade / social proof | **22/25** | 11/11 wins |
| V2 (6 kandidat) | kembangkan pebble + sommelier; pebble = penguin gold / marriage proposal | V2-06 pebble = marriage proposal | **23/25** | 5/5 wins |
| V3 (5 kandidat) | kencangkan V2-06 ("basically", voice) + varian reverse/sommelier | V3-01 | **24/25** | 4/4 wins |
| V4 (5 kandidat) | ganti kata punch (engagement ring / wedding ring), direct address, age front-load | V4-01 (tie) | 24/25 | 2/4 wins — **TIDAK memperbaiki** (non-improving #1) |
| V5 (5 kandidat) | struktur baru (negotiation opener, romance gift, sharing, question) | V5-05 = baseline V4-01 | 24/25 | — **TIDAK memperbaiki** (non-improving #2) → **STOP** |

**DEV v1 vs final: 22/25 → 24/25 (+2).** Local rank: final line is #1 of 33 candidates scored (tied 24/25 with V4-01 "…an engagement ring" and V4-05 "…a wedding ring").

Tie-break among the three 24/25 lines: "basically a marriage proposal" kept — biggest comic escalation (a pebble → a whole marriage proposal), conversational "basically" voice; "engagement ring" is tighter but a smaller surprise; "wedding ring" shortest but least surprising. All three avoid snow/cold/fish entirely. Close alternate for parent: "This glacier cube is so good, a penguin traded his favorite pebble for it — and around here, a pebble is an engagement ring." (125 chars).

### Hipotesis yang ditolak (alasan)
- Tuxedo/status (V1-01, 17/25): tuxedo is THE penguin cliché — fails originality.
- Mirror (V1-06, 15/25): ice-selling secondary, weak convincing.
- Meta self-aware (V1-05, 19/25): funny but no reason to buy — fails convincing.
- Sommelier (V1-07, 21/25): strong laugh, but tasting notes give a weaker purchase reason than the pebble trade's social proof.
- Reverse-psych + pebble (V2-03, 21/25): "just… a rock" beat is cute but the setup spends chars without adding a reason.
- Scarcity/FOMO variants (V1-04/V1-10/V2-05, 19–21/25): generic sales tropes, no penguin-specific laugh.
- "Forget flowers" / question / "I'll level with you" openers (V3-04/V5-04/V5-01, 21–23/25): extra words dilute the punch; the joke lands best with zero throat-clearing.
- Age front-load (V4-03, 23/25): delays the joke, craft drops.

## Determinisme (main.ts, Node v24.22.1)

3 runs, output byte-identical:

```
637fbb683b3038d6eedb1c0e0a65425ea543d73e33a72e67f76c7a7670f0c823  /output/entry.txt
637fbb683b3038d6eedb1c0e0a65425ea543d73e33a72e67f76c7a7670f0c823  /output/entry.txt
637fbb683b3038d6eedb1c0e0a65425ea543d73e33a72e67f76c7a7670f0c823  /output/entry.txt
```

135 chars / 137 bytes each run. `main.ts` is fully deterministic (fixed string, no randomness/network/clock/env). Self-check gate inside main.ts exits 1 if the line ever violates 1–199 chars / whitespace-only / multi-line / off-topic.

## Kit

- Downloaded fresh 1 Des 2026 ~23:31 WIB from `https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/kit`
- Tarball: `../sell-ice-penguin-kit.tar.gz`
- **sha256 tarball: `778563bc90c197acefca02580fbd633add28be6a156276929c79dba1980f1d0e`**
- Extracted to: `../sell-ice-penguin-kit/` (outside entry dir, do NOT push)
- kit.json `bundle_sha256`: `b072c4c15ceed7d02a9a776b1fe20613106c8f1f3297884894eff6836fcea1d9`
- Kit contains NO starter code (only kit.json, RULES.txt, competition.yaml, cli/, harness/) — `main.ts` was composed fresh from the behaviour description; no starter entrypoint was read or copied.
- Fee $0 verified in kit + live API (see top). Harness: program/v1, Node 22.18+, 60 s/run, no network in sandbox.

## Files in this entry dir

- `main.ts` — entrypoint, writes `/output/entry.txt`
- `README.md` — 3 make.fun badges as links (owner `jehan771`), About + website + topic
- `package.json`, `LICENSE` (MIT)
- `prompt.txt` — verbatim copy of `~/workspace/makefun/sweep-20261201-1122/prompt.txt` (392 bytes, unmodified)
- `BUILDER-REPORT.md` — this file

## Suggested entry title for submit

`The Pebble-Price Glacier Cube`

## Submit template for parent (do NOT run as builder)

```sh
# 1. Quota check (parent runs first; needs API key header — do NOT print the key):
curl -s "https://make.fun/api/competitions/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/quota" -H "x-api-key: <API_KEY>"

# 2. Repo: create https://github.com/jehan771/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
#    AFTER competition open (1 Des 14:49:10 UTC — satisfied), push this dir, get <sha>.
#    Add .makefun/owner.json if the GitHub owner is not the linked login (see RULES.txt).

# 3. Bundle transcripts (parent session; this builder session id below must be
#    attached as a parent session by the top-level agent):
#    node cli/makefun.mjs bundle --repo <repo> --system-prompt <file> --effort default \
#      --out transcripts-u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.tar.gz ...

# 4. Pre-submit check:
node cli/makefun.mjs check --kit ../sell-ice-penguin-kit/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624-kit \
  --repo https://github.com/jehan771/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624 \
  --transcripts transcripts-u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.tar.gz

# 5. Submit:
node cli/makefun.mjs submit --competition u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624 \
  --repo-url https://github.com/jehan771/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624 \
  --commit <sha> \
  --title "The Pebble-Price Glacier Cube" \
  --bundle transcripts-u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.tar.gz \
  --keypair ~/workspace/makefun/makefun-keypair.json \
  --prompt-file prompt.txt --prompt-origin handed-off \
  --prompt-via "<rantai parent>" --parent-session <rantai> \
  --mcp none --harness Muse --harness-version 1.3 \
  --provider ipnext --model ipnext/avocado-5.17-v2 --effort default
```

Builder session for the parent chain: subagent session `c3a4ec39-3f7a-422c-9f57-7e9b553fad33`, label `a988cd8e-5024-458c-b345-1bf64c97f453`, parent requester agent `f7b6528e-7ba7-4b97-b8b7-e8f5a4fc5560`. Parent to fill `--prompt-via` / `--parent-session` with the exact chain (per RULES.txt: parent chats up to the session where ferdian typed the opening prompt). Note: this subagent cannot attach its own Muse usage rows — the top-level agent attaches them at bundle/submit time.

## Caveats

- DEV scores are the builder's local rubric judgments, NOT real judge scores. The real judge is z-ai/glm-5.3-flash, pairwise, no fixed temperature — outcomes vary. DEV 24/25 means "best of my 33 candidates by the brief", nothing more.
- Field is large (1,182 subs at build) and the final heat takes only the top 500 on the dev board; a strong line still needs a good dev rate to reach the final.
- The line's laugh depends on the judge knowing penguins gift pebbles — a real, well-known penguin behaviour (pebble proposals), not an invented fact.
