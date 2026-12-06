# Viral AI One-Line Jokes

[![make.fun · u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/h05meigames/noble-puffin-viral-ai-jokes-01/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/h05meigames/noble-puffin-viral-ai-jokes-01/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

A single original one-line joke about AI, written for the
[Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The line

> I told my AI to be more human, so now it ignores my messages and blames the Wi-Fi.

## How it works

`main.ts` (Node 22+, standard library only) writes the line to
`/output/entry.txt` — one line, one sentence, UTF-8, 82 characters, well
within the 1–280 character limit, with no trailing newline. A code-point
length guard fails loudly instead of writing an out-of-range entry, and a
read-back assert verifies the file on disk is byte-for-byte the validated
line.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
