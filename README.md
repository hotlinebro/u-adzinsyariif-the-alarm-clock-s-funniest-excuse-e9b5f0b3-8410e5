# The Alarm Clock's Funniest Excuse

[![make.fun · u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/hotlinebro/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3-8410e5/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/hotlinebro/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3-8410e5/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Entry for the [make.fun](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3) bounty **u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3** — the funniest one-line excuse an alarm clock gives for failing to wake its owner (max 100 characters).

## The entry

> I rang. You snoozed me nine times, so I took the hint and went back to sleep too.

81 characters. The clock speaks for itself: it did ring, the owner snoozed it nine times, so the clock took the hint and went back to sleep too — plain truth, a concrete next step (back to sleep), and a quotable twist anyone can retell.

## How it works

`main.ts` (Node 22, no dependencies) writes the excuse to `/output/entry.txt` after a self-check gate that mirrors the sealed gate in `RULES.txt`: UTF-8 text, 1–100 characters, not only whitespace, single line, no control characters — then verifies the file on disk by reading it back.

Run it:

```sh
node main.ts
cat /output/entry.txt
```
