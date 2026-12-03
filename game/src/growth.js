// growth.js - the planting rules of SPROUT.
// A word grows by planting one dealt letter into one of its gaps.
// The gap before the first letter and the gap after the last letter count too.

import { WORDS } from './words.js';

export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

// Every way one letter can be planted into `word` and still leave a real word.
// Returns a list of { letter, gap, nextWord } where gap 0 is before the
// first letter and gap word.length is after the last one.
export function validPlantings(word) {
  const plantings = [];
  for (const letter of ALPHABET) {
    for (let gap = 0; gap <= word.length; gap += 1) {
      const nextWord = word.slice(0, gap) + letter + word.slice(gap);
      if (WORDS.has(nextWord)) {
        plantings.push({ letter, gap, nextWord });
      }
    }
  }
  return plantings;
}

// The word that results from planting `letter` at `gap`, or null when the
// planting does not make a real word.
export function plantLetter(word, letter, gap) {
  if (gap < 0 || gap > word.length) return null;
  const nextWord = word.slice(0, gap) + letter + word.slice(gap);
  return WORDS.has(nextWord) ? nextWord : null;
}

// How many plantings can grow this word next. Zero means the word is ripe:
// no letter fits anywhere, so the round ends in a harvest.
export function countOpenings(word) {
  return validPlantings(word).length;
}

// The distinct letters that fit somewhere in this word.
export function lettersThatFit(word) {
  const letters = new Set(validPlantings(word).map((p) => p.letter));
  return [...letters].sort();
}

// Deal the next letter. The dealt letter always fits somewhere, so the
// player is never handed an impossible turn. At higher levels the deal
// favours letters with exactly one valid gap, which are harder to place.
export function dealLetter(word, level, random = Math.random) {
  const plantings = validPlantings(word);
  if (plantings.length === 0) return null;

  const gapsPerLetter = new Map();
  for (const planting of plantings) {
    gapsPerLetter.set(planting.letter, (gapsPerLetter.get(planting.letter) || 0) + 1);
  }

  const letters = [...gapsPerLetter.keys()];
  const singleGapLetters = letters.filter((letter) => gapsPerLetter.get(letter) === 1);

  // From level 3 on, half of the deals come from the single-gap letters
  // when any exist; the rest stay weighted toward letters that keep the
  // word growing, so the player can steer toward a long ladder.
  if (level >= 3 && singleGapLetters.length > 0 && random() < 0.5) {
    return singleGapLetters[Math.floor(random() * singleGapLetters.length)];
  }

  const weighted = [];
  for (const letter of letters) {
    const weight = Math.min(gapsPerLetter.get(letter), 4);
    for (let i = 0; i < weight; i += 1) weighted.push(letter);
  }
  return weighted[Math.floor(random() * weighted.length)];
}

// A prune removes one letter. It is legal only when what remains is still
// a real word of at least two letters.
export function pruneWord(word, index) {
  if (index < 0 || index >= word.length || word.length <= 2) return null;
  const nextWord = word.slice(0, index) + word.slice(index + 1);
  return WORDS.has(nextWord) ? nextWord : null;
}

export function isRipe(word) {
  return countOpenings(word) === 0;
}
