# Mira and the Drowned Bell

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/nayr66/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/nayr66/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A point and click adventure that runs in a desktop browser from static files, offline.
Fog has drowned the harbour at Tanjung Layar, the great bell's rope has rotted through,
and ferryman Ranu will not row Mira home until the bell rings again.

Three painted rooms — the fogged pier, Nara's boathouse, and the bell chamber —
one story-shaped puzzle chain, and two people who remember everything Mira does.

## Play

Serve the game folder with any static server, or use the bundled one:

```
node serve.ts
```

Then open http://localhost:8080 in a desktop browser.

- **Click** a glinting place: Mira walks there and uses it
- **Click an object** in the satchel strip, then a place, to use them together
- **Click the object again** (or right-click anything) to look at it
- **TAB** cycles hotspots, **E** uses the nearest, **A/D** or arrows walk
- **1 / 2** pick a dialogue reply, **H** asks Mira for a hint, **M** mutes

The cursor always names what a click will do. The objective banner keeps the
story in view, and every wrong combination answers in character — nothing is
solved by rubbing everything against everything else.

## Structure

The game's own source lives in `game/src/`, one file per job:

- `config.js` — every fixed number, item and chapter name
- `paint.js` — the painter's toolbox: brushwork, skies, water, wood, stone
- `characters.js` — Mira, Ranu and Nara, drawn by silhouette first
- `art-pier.js` — Chapter One: the fogged pier at dusk, and the dawn crossing
- `art-boathouse.js` — Chapter Two: inside the boathouse, lamplit and tarry
- `art-bell.js` — Chapter Three: the bell chamber above the fog
- `story.js` — hotspots, objectives, hints, and what everyone says
- `dialogue.js` — the conversation panel, portraits and choices
- `inventory.js` — the satchel strip and its painted objects
- `audio.js` — harbour water, gulls, footsteps and the bell, synthesised live
- `input.js` — mouse and keyboard folded into plain callbacks
- `render.js` — composing the frame: scene, glints, verb label, banners
- `shots.js` — the deterministic screenshot scenes (`?shot=cover` and friends)
- `main.js` — boot, the loop, Mira's walking, and every puzzle answer

`main.ts` at the root hands the game in: it copies `game/` and `screenshots/`
to the output and writes the dossier with the vendored make.fun library.

## License

MIT — see LICENSE.
