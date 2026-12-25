# Sawah Langit — Kurir Layangan Nusantara

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/sam666-byte/sawah-langit-20261225/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/sam666-byte/sawah-langit-20261225/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

Entered in make.fun's best open world game bounty:
https://make.fun/bounty/best-open-world-game-20261224-0000

A complete open world game in one static page. You are a kite courier
crossing a 3200 x 2400 Nusantara valley on foot or by motor becak:
terraced rice fields, a village, a night market, a harbor with boats,
and a kite hill, joined by dirt roads, a winding river, and wooden
bridges.

## The world

- Five zones: Sawah Terasering, Kampung Kurir, Pasar Malam,
  Pelabuhan, and Bukit Layangan.
- Six named landmarks: Menara Air, Masjid Kubah Biru, Pasar Malam,
  Dermaga Pelabuhan, Bukit Angin, and Mercusuar Timur.
- A chain of six parcel deliveries between landmarks, with a golden
  route line, an edge arrow, and a live minimap showing the whole map.
- Villagers walking the roads, kites drifting overhead, collectible
  chilies and coins, and a day cycle from morning to starry night.

## Controls

- WASD or arrow keys: walk. Shift: run.
- E near the motor becak: ride it (much faster) or get off.
- Mouse click: set a waypoint and head there.
- Space: bell or horn. P: pause. M: mute.

## Run it

Serve `game/` with any static file server and open `index.html` in
desktop Chrome. No network, no build step, no libraries: plain
canvas 2D and WebAudio in a single file.

- `game/index.html` — the whole game.
- `main.ts` — builds the make.fun dossier with `vendor/makefun-game.ts`.
- `screenshots/` — real renders of the game in a browser.
