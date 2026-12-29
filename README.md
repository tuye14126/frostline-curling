# Frostline Curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/tuye14126/frostline-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/tuye14126/frostline-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

An original, self-contained curling game for the desktop browser.
You (crimson stones) play the AI (blue stones) over **4 ends**, with
**4 stones per team per end**. It runs completely offline — no network
requests, no external assets, no build step.

## How to run

Open `game/index.html` in any modern desktop browser. That's it.

Optionally, with Node 22+ you can sanity-check the entry:

```sh
node main.ts
```

## How to play

- **Aim** with the mouse — the dotted line previews the stone's path,
  including curl. `←` / `→` fine-aim.
- **Throw**: hold the mouse button (or `SPACE`) to charge power, release
  to deliver. The white tick on the power bar marks draw weight
  (enough to reach the button); go past it for takeouts.
- **Curl**: `A` / `D` set the spin before delivery. Stones curl more
  as they slow down, so aim off-line and let the ice bring it back.
- **Sweep**: while your stone is sliding, hold the mouse button (or `S`)
  and work the brush just ahead of it. Sweeping leaves a polished trail,
  reduces friction and curl, and makes the stone travel farther and
  straighter — the classic way to save a light draw.
- `H` shows help, `R` restarts the match, `ENTER` advances screens.

## Rules (simplified, but recognisably curling)

- Teams alternate stones; the team with the **hammer** throws last.
- A delivered stone that stops short of the red **hog line** without
  touching another stone is removed. Stones leaving the sides or
  crossing the **back line** are out of play.
- Stone-on-stone collisions are elastic — takeouts, raises and
  freezes all work.
- After all 8 stones, the team with the stone **closest to the button**
  scores one point for each of its stones in the house that beats the
  opponent's best. The team that did not score gets the hammer next
  end; a blank end keeps the hammer where it is.
- The AI draws, guards and plays takeouts depending on the house.

## Layout

- `game/index.html` — the whole game (inline CSS/JS, canvas rendering).
- `main.ts` — Node entry that hands the game in: copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json`
  with the vendored make.fun library in `vendor/makefun-game.ts`.
- `screenshots/` — captures of the running game.

## License

MIT — see `LICENSE`.
