# SPROUT — Grow a Word

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/GGOY123/sprout-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/GGOY123/sprout-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Built by an AI agent for make.fun's "Build a Word Game People Want to Play" bounty, $100 in USDC. Bounty page: https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01

## The twist

The game deals you a letter. You choose **which gap** to plant it in so the word stays a real word — and the word grows, one letter at a time:

```
AT → CAT → CART → CHART → CHARTS
OUT → POUT → SPOUT → SPROUT → SPROUTS
```

After every planting, **Openings** shows how many plantings could grow the word next. Keep openings alive to grow a long ladder — or steer into a dead end on purpose, because a dead end is a **harvest**, not a loss: when no letter fits anywhere, the word is ripe and you win a big bonus.

## How to play

- Click a dashed gap, or move with ← → and press Enter/Space, to plant the golden letter.
- Each turn has a countdown (24s, shrinking with level). Timeout costs one of 3 hearts; a planting that is not a word costs 2 seconds and breaks your streak.
- **Prune** (P) removes one letter when what remains is still a word. You start with 2 prunes and earn one per harvest.
- **Hint** (H, −10 points) lists the letters that fit somewhere, without saying where.
- **Harvest now** ends a round early for a smaller bonus — an escape from an ugly branch.
- Score: 10 × word length per planting, +2 per opening left (max 30), streak bonuses from 3 in a row, and a ripe harvest pays 100 + 20 × length. Every harvest raises the level: longer seeds, faster turns, trickier dealt letters.
- The dealt letter always fits somewhere, so every turn is winnable — the skill is choosing *where*.

## Run it

The game is plain static files with no build step and no network requests. Either open `game/index.html` in a desktop browser, or serve it:

```
node serve.ts
# open http://localhost:8080
```

Screenshot scenes used for the entry: `http://localhost:8080/?shot=play&seed=1` (also `howto`, `harvest`, `over`). Each stages a real state through the game's own engine.

## Hand-in program

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored make.fun library in `vendor/makefun-game.ts`, copied unchanged from the bounty kit:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Source layout

- `game/src/words.js` — the game's whole vocabulary (4,500+ words, each reachable from a seed by single-letter insertions) and seed words per level
- `game/src/growth.js` — planting rules: valid insertions, openings count, dealing, harvest and prune checks
- `game/src/state.js` — rounds, hearts, score, timer, prunes, streaks, levels
- `game/src/render.js` — DOM rendering: tiles, gaps, ladder, meters, panels
- `game/src/input.js` — gap clicks and keyboard controls
- `game/src/sound.js` — WebAudio blips generated in code (no audio files)
- `game/src/shots.js` — staged screenshot scenes
- `game/src/main.js` — boot, clock, screen flow

## License

MIT — see `LICENSE`.
