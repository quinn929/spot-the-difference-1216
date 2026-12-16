[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/quinn929/spot-the-difference-1216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/quinn929/spot-the-difference-1216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# ODD CURIO: The Wandering Cabinet

An original spot-the-difference game drawn entirely with Canvas 2D vectors and synthesized WebAudio sound — no images, fonts, libraries or network requests at runtime.

Six curious rooms of a wandering cabinet hide **45 oddities** (6 / 7 / 7 / 8 / 8 / 9). Two nearly identical hand-drawn pictures sit side by side: **ORIGINAL** and **VARIANT**. Click an oddity on either picture to mark it with a gold ring and a check. Clicking a spot where nothing differs costs 3 seconds; a hint (`H`) highlights one remaining oddity for 10 seconds. Each room gives you 2:00 on the clock.

## The six rooms

| Room | Scene | Oddities |
|---|---|---|
| I | Sunken Aquarium | 6 |
| II | Starlit Bakery | 7 |
| III | Clockwork Aviary | 7 |
| IV | Tea Garden Pagoda | 8 |
| V | Alchemist's Cellar | 8 |
| VI | Aurora Train Car | 9 |

## Controls

- **Mouse** — click a difference in either picture
- **H** — hint (costs 10 seconds)
- **R** — restart the current room
- **M** — mute / unmute synthesized sound
- **1–6** — jump to a room
- **Esc / P** — pause
- **Enter** — start, continue to the next room, retry after time-up

## Scoring

Each cleared room earns 1–3 stars based on time left, wrong clicks and hints used; the HUD always shows how many oddities remain (`X LEFT`) and the time bar. After the sixth room the cabinet is mastered with a total star count out of 18.

## Screenshots

Real 1280×720 renders of the game's own code, reproducible with the query strings in `shots.json`:

1. `screenshots/1-hunt.jpg` — `?shot=hunt&seed=1` — Room I, two finds marked, `4 LEFT`
2. `screenshots/2-hint.jpg` — `?shot=hint&seed=1` — hint reticle pulsing on an unfound oddity
3. `screenshots/3-title.jpg` — `?shot=title&seed=1` — title screen and wandering cabinet
4. `screenshots/4-clear.jpg` — `?shot=clear&seed=1` — Room I cleared, three stars

## Source layout

- `game/index.html` — page shell and canvas
- `game/src/main.js` — boot, screenshot modes, render loop, status text
- `game/src/config.js` — layout, palette, timing, button and tile rectangles
- `game/src/state.js` — game state machine, scoring, hit testing
- `game/src/input.js` — pointer/keyboard handling and UI hit testing
- `game/src/render.js` — HUD, picture panels, markers, overlays, title screen
- `game/src/paint.js` — shared Canvas 2D drawing helpers
- `game/src/audio.js` — WebAudio synthesizer for all sound effects
- `game/src/shots.js` — deterministic `?shot=` states for screenshots
- `game/src/scenes/*.js` — the six original vector scenes plus `index.js`
- `main.ts` / `vendor/makefun-game.ts` — make.fun hand-in program (Node 22, standard library)

## Run it

```bash
# Play locally at http://localhost:8080
node serve.ts --port 8080

# Build the dossier (writes out/dossier.json)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
