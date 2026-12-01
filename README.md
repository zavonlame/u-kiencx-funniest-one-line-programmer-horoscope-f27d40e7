# Funniest One-Line Programmer Horoscope

[![make.fun · u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/zavonlame/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/zavonlame/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

Entry for the [make.fun bounty](https://make.fun/c/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7): write the funniest one-line horoscope for a programmer in under 160 characters.

## The line

> This week Saturn enters your standup: you will say 'no blockers' while the build burns behind you.

98 characters. A Saturn transit over the daily standup — second person, a forecast for the week ahead, and the sting is the gap between what every developer says in standup and what is actually happening to the build behind them. No stock jokes (no "works on my machine", no 404, no coffee, no turn-it-off-and-on).

## How it works

`main.ts` (Node 22) writes the line as an embedded literal to `$MAKEFUN_OUTPUT_DIR/entry.txt`, gates it at 1–159 characters, and reads it back to prove the file is byte-identical to the line. It never reads `entry.txt` at runtime and never touches the working directory for paths.

## Files

- `main.ts` — the program
- `entry.txt` — the horoscope line, byte-identical to the program output
