// state.js - one SPROUT game: rounds, hearts, score, timer, prunes.
// A round starts from a seed word and ends in a harvest: either the word
// goes ripe (no letter fits anywhere) or the player harvests early.

import { SEEDS_BY_LEVEL } from './words.js';
import { countOpenings, dealLetter, isRipe, plantLetter, pruneWord } from './growth.js';

export const MAX_HEARTS = 3;
export const MAX_PRUNES_HELD = 3;
export const HINT_COST = 10;

export function turnSeconds(level) {
  return Math.max(10, 24 - (level - 1) * 2);
}

function pickSeed(level, random) {
  const tier = Math.min(level, 3);
  const seeds = SEEDS_BY_LEVEL[tier] || SEEDS_BY_LEVEL[1];
  return seeds[Math.floor(random() * seeds.length)];
}

export function createGame(random = Math.random) {
  const game = {
    score: 0,
    hearts: MAX_HEARTS,
    prunes: 2,
    harvests: 0,
    level: 1,
    streak: 0,
    bestStreak: 0,
    longestWord: '',
    bestLadder: [],
    over: false,
    random,
  };
  startRound(game);
  return game;
}

export function startRound(game) {
  game.word = pickSeed(game.level, game.random);
  game.ladder = [game.word];
  game.dealt = dealLetter(game.word, game.level, game.random);
  game.openings = countOpenings(game.word);
  game.secondsLeft = turnSeconds(game.level);
  game.message = 'Plant the golden letter in a gap.';
  game.lastPlantedGap = -1;
  game.harvest = null;
  return game;
}

function finishHarvest(game, natural) {
  const length = game.word.length;
  const bonus = natural ? 100 + 20 * length : 5 * length;
  game.score += bonus;
  game.harvests += 1;
  game.level = Math.min(9, game.harvests + 1);
  game.prunes = Math.min(MAX_PRUNES_HELD, game.prunes + 1);
  if (game.word.length > game.longestWord.length) game.longestWord = game.word;
  if (game.ladder.length > game.bestLadder.length) game.bestLadder = [...game.ladder];
  game.harvest = { word: game.word, bonus, natural, ladder: [...game.ladder] };
  game.message = natural
    ? `Ripe! No letter fits ${game.word} — harvest bonus +${bonus}.`
    : `Harvested ${game.word} early for +${bonus}.`;
  return game.harvest;
}

// Plant the dealt letter at `gap`. Returns a small report the renderer
// turns into feedback: score gained, openings after, harvest or game over.
export function plant(game, gap) {
  if (game.over || game.harvest) return { ok: false, reason: 'round-over' };
  const nextWord = plantLetter(game.word, game.dealt, gap);
  if (!nextWord) {
    game.streak = 0;
    game.secondsLeft = Math.max(1, game.secondsLeft - 2);
    game.message = `✕ ${game.dealt} there does not make a word. −2s.`;
    return { ok: false, reason: 'not-a-word' };
  }

  game.word = nextWord;
  game.ladder.push(nextWord);
  game.lastPlantedGap = gap;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.openings = countOpenings(nextWord);

  let gained = 10 * nextWord.length + Math.min(30, 2 * game.openings);
  if (game.streak >= 3) gained += game.streak * 5;
  game.score += gained;

  if (isRipe(nextWord)) {
    const harvest = finishHarvest(game, true);
    return { ok: true, gained, harvest, openings: 0 };
  }

  game.dealt = dealLetter(nextWord, game.level, game.random);
  game.secondsLeft = turnSeconds(game.level);
  game.message = `✓ ${nextWord} +${gained} · ${game.openings} way${game.openings === 1 ? '' : 's'} to grow`;
  return { ok: true, gained, openings: game.openings };
}

export function harvestEarly(game) {
  if (game.over || game.harvest) return null;
  return finishHarvest(game, false);
}

// Remove the letter at `index` when a prune is available and legal.
export function prune(game, index) {
  if (game.over || game.harvest) return { ok: false, reason: 'round-over' };
  if (game.prunes <= 0) {
    game.message = 'No prunes left. Harvest a word to earn one.';
    return { ok: false, reason: 'no-prunes' };
  }
  const nextWord = pruneWord(game.word, index);
  if (!nextWord) {
    game.message = '✕ That prune would not leave a word.';
    return { ok: false, reason: 'not-a-word' };
  }
  game.prunes -= 1;
  game.word = nextWord;
  game.ladder.push(nextWord);
  game.lastPlantedGap = -1;
  game.openings = countOpenings(nextWord);
  if (isRipe(nextWord)) {
    const harvest = finishHarvest(game, true);
    return { ok: true, harvest, openings: 0 };
  }
  game.dealt = dealLetter(nextWord, game.level, game.random);
  game.secondsLeft = turnSeconds(game.level);
  game.message = `Pruned to ${nextWord} · ${game.openings} ways to grow`;
  return { ok: true, openings: game.openings };
}

export function useHint(game, lettersThatFit) {
  if (game.over || game.harvest) return null;
  game.score = Math.max(0, game.score - HINT_COST);
  const letters = lettersThatFit(game.word);
  game.message = `Hint (−${HINT_COST}): ${letters.join(' · ')} fit somewhere.`;
  return letters;
}

// One second of the turn clock. Returns 'timeout' when a heart is lost.
export function tick(game) {
  if (game.over || game.harvest) return null;
  game.secondsLeft -= 1;
  if (game.secondsLeft > 0) return null;
  game.hearts -= 1;
  game.streak = 0;
  if (game.hearts <= 0) {
    game.over = true;
    game.message = 'Out of hearts. The garden rests.';
    return 'game-over';
  }
  game.secondsLeft = turnSeconds(game.level);
  game.dealt = dealLetter(game.word, game.level, game.random);
  game.message = `⏰ Too slow — one heart lost. ${game.hearts} left.`;
  return 'timeout';
}
