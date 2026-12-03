// shots.js - staged scenes for the entry screenshots.
// ?shot=play|howto|harvest|over&seed=1 puts the game into a real,
// reachable state through its own engine, so every screenshot shows
// the actual game mid-play, never a mock-up.

import { createGame, plant, startRound } from './state.js';

// A tiny deterministic random source so screenshot scenes are stable.
export function seededRandom(seed) {
  let value = seed >>> 0 || 1;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function playChain(game, moves) {
  for (const [letter, gap] of moves) {
    game.dealt = letter;
    plant(game, gap);
  }
}

export function stageShot(name, seed) {
  const random = seededRandom(seed);
  const game = createGame(random);

  if (name === 'howto') {
    return { game, screen: 'howto' };
  }

  if (name === 'play') {
    // AT → CAT → CART, with H dealt: the player is about to plant CHART.
    game.word = 'AT';
    game.ladder = ['AT'];
    game.score = 0;
    game.level = 1;
    playChain(game, [['C', 0], ['R', 2]]);
    game.dealt = 'H';
    game.secondsLeft = 17;
    game.message = '✓ CART +38 · 2 ways to grow — plant H for CHART?';
    return { game, screen: 'play', selectedGap: 1 };
  }

  if (name === 'harvest') {
    // OUT → POUT → SPOUT → SPROUT → SPROUTS: ripe, harvest banner up.
    game.word = 'OUT';
    game.ladder = ['OUT'];
    game.score = 120;
    game.level = 2;
    playChain(game, [['P', 0], ['S', 0], ['R', 2], ['S', 6]]);
    return { game, screen: 'play' };
  }

  if (name === 'over') {
    game.word = 'AT';
    game.ladder = ['AT'];
    game.score = 0;
    playChain(game, [['C', 0], ['R', 2], ['H', 1], ['S', 5]]);
    startRound(game);
    game.word = 'OUT';
    game.ladder = ['OUT'];
    playChain(game, [['P', 0], ['S', 0], ['R', 2], ['S', 6]]);
    game.hearts = 0;
    game.over = true;
    game.message = 'Out of hearts. The garden rests.';
    return { game, screen: 'over' };
  }

  return null;
}

export function shotFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('shot');
  if (!name) return null;
  return stageShot(name, Number(params.get('seed') || 1));
}
