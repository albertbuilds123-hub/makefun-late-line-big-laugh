# Late Line, Big Laugh

[![Competition](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/albertbuilds123-hub/makefun-late-line-big-laugh/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/albertbuilds123-hub/makefun-late-line-big-laugh/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

An entry for the [Late Line, Big Laugh](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, one paid place.

`main.ts` (Node 22, standard library only) writes one short line to
`/output/entry.txt`: the funniest excuse for being late to work. The line
stays in character as an excuse a boss might actually hear, and the joke
is the twist itself — the GPS, the one device whose whole job is knowing
where you are, got lost on the way to the one place you go every day:

> Sorry I'm late — my GPS rerouted me past my own office three times before admitting it was lost.

Before writing, the program checks the line against the gate (UTF-8 text,
1 to 140 characters, not only whitespace, a single line) so a bad line
fails loudly instead of silently at the gate.

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
