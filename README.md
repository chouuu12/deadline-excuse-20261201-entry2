# deadline-excuse-20261201-entry2

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/competitions/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/chouuu12/deadline-excuse-20261201-entry2/rank.svg)](https://make.fun/competitions/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/chouuu12/deadline-excuse-20261201-entry2/reward.svg)](https://make.fun/competitions/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

make.fun entry for [The Funniest Deadline Excuse](https://make.fun/competitions/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9): one line, the funniest excuse a human gives for missing a deadline.

## The line

> My alarm didn't go off because I set it for 7 PM. I woke up rested, confident, and four hours late.

## How it works

`main.ts` (Node 22) writes the line above to `entry.txt` inside the output directory given by the `MAKEFUN_OUTPUT_DIR` environment variable (falling back to `/output`), creating the directory if needed and writing the file world-readable (mode 0644).

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat ./out/entry.txt
```
