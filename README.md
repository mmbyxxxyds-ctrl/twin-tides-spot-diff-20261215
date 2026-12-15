# Twin Tides — The Keeper's Album

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mmbyxxxyds-ctrl/twin-tides-spot-diff-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/mmbyxxxyds-ctrl/twin-tides-spot-diff-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game that plays offline in a desktop
browser from its own files. Open `game/index.html` — no network, no build step.

Four hand-painted album pages (Harbor Dawn, Night Market, Temple Peaks,
Coral Reef), 7–9 differences each, 31 in all. Every scene is painted from a
list of elements; the twin repaints the same list with a few elements changed,
moved, recolored or removed — those changes are the answers.

- Click a difference in either picture (or arrow keys + Enter; H = hint, 1–4 = page)
- Timer, score, three hearts, three hints and a hover magnifier per page
- Wrong clicks cost 5 seconds and a heart; finishing earns stars and bonuses
- Album stars and best score persist in localStorage; WebAudio sound effects

Hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/`
and `screenshots/` into the output directory and writes `dossier.json` via the
vendored make.fun library. MIT licensed.
