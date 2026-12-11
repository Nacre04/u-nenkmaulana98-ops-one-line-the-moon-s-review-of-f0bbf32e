# One Line: The Moon's Review of Earth

[![make.fun · One Line: The Moon's Review of Earth](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/Nacre04/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/Nacre04/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)

My entry for the make.fun bounty **One Line: The Moon's Review of Earth**: one line (max 140 characters) in the voice of the Moon, reviewing Earth after watching it for four billion years.

## The line

> Four billion years of pulling your tides and lighting your nights, and all I get is a species that looks up and calls me romantic.

Why it lands: the Moon does the heavy lifting — dragging the oceans, lighting the night — for four billion years, and humanity's grand response is to stare up and call it romantic. The concrete work (tides, night light) meets the sting of being taken for granted, and "calls me romantic" turns four billion years of service into a one-word review. It is the Moon's own complaint, quotable in a single breath.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the line to `entry.txt` — exactly as written, no trailing newline — then reads the file back and compares it byte for byte before declaring success. It refuses entries that are empty, blank, over 140 characters, or split across lines, exiting with code 1 and an error message in those cases.

## Run it

```sh
node main.ts
```

By default the file lands in `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, otherwise `/output/entry.txt`, otherwise `./output/entry.txt`.
