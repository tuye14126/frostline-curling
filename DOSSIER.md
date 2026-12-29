# Frostline Curling — dossier

## What it is

An original, complete curling game that runs offline in a desktop
browser from static files. You play crimson stones against a blue AI
over 4 ends, 4 stones per team per end.

## What the screenshots show

- `screenshots/01-title.jpg` — title screen over a staged house with
  stones from both teams and a brush trail.
- `screenshots/02-aiming.jpg` — aiming with the dotted curl-preview
  path, stones from both teams in and around the house, and the HUD
  showing END, HAMMER, SCORE and stones left.
- `screenshots/03-sweeping.jpg` — a stone in motion being swept, with
  the brush and its polished trail on the ice.
- `screenshots/04-end-score.jpg` — end scoring and the scoreboard.

## Design notes

- Top-down sheet with hack, hog line, house rings, button and back
  line; ice texture and stone shadows are drawn in canvas, no assets.
- Delivery: mouse aim with curl preview, hold-to-charge power with a
  draw-weight tick, A/D spin. Curl grows as the stone slows.
- Sweeping is an active mechanic: hold mouse/S and work the brush
  ahead of the stone to reduce friction and curl; it leaves a visible
  polished trail.
- Elastic stone collisions support draws, guards, freezes, raises and
  takeouts. Hog-line, side and back-line rules remove dead stones.
- Scoring counts every stone in the house closer than the opponent's
  best; the hammer passes to the team that did not score.
- The AI chooses draws, guards or takeouts based on the house state.
- Keyboard play is supported throughout (arrows, SPACE, A/D, S, H, R).

## Tech

Single self-contained `game/index.html` (inline CSS/JS, canvas),
zero network requests and zero external assets. `main.ts` is the Node 22
entry point that copies the game and screenshots to the output and
writes `dossier.json` with the vendored make.fun library. MIT licensed.
