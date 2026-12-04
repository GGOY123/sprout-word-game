// main.js - SPROUT boot: wires state, rendering, input and the clock.
// The twist in one line: the game deals you a letter, you choose which
// gap to plant it in so the word stays a real word — and a word that
// cannot grow any more is a harvest, not a loss.

import { lettersThatFit } from './growth.js';
import {
  createGame, harvestEarly, plant, prune, startRound, tick, useHint,
} from './state.js';
import {
  floatScore, grabElements, renderAll, renderGameOver, renderMessage,
  renderMute, renderPaused, renderTimer, shakeWord, showScreen,
} from './render.js';
import { bindInput } from './input.js';
import { isMuted, playClick, playHarvest, playPlant, playReject, playTimeout, setMuted } from './sound.js';
import { shotFromUrl } from './shots.js';

const BEST_KEY = 'sprout-best-score';

let game = null;
let selectedGap = 0;
let pruneMode = false;
let paused = false;
let screen = 'howto';
let clock = null;

function bestScore() {
  return Number(window.localStorage.getItem(BEST_KEY) || 0);
}

function saveBest() {
  if (game.score > bestScore()) {
    window.localStorage.setItem(BEST_KEY, String(game.score));
  }
}

function refresh(kind = '') {
  renderAll(game, bestScore(), selectedGap, pruneMode);
  if (kind) renderMessage(game, kind);
}

function clampGap() {
  selectedGap = Math.max(0, Math.min(game.word.length, selectedGap));
}

function afterMove(report) {
  clampGap();
  if (!report) return;
  if (report.ok) {
    playPlant();
    if (report.gained) floatScore(`+${report.gained}`);
    if (report.harvest) {
      playHarvest();
      floatScore(`Harvest +${report.harvest.bonus}`);
    }
    refresh('good');
  } else {
    playReject();
    shakeWord();
    refresh('bad');
  }
  saveBest();
}

function startClock() {
  stopClock();
  clock = window.setInterval(() => {
    if (paused || screen !== 'play') return;
    const event = tick(game);
    if (event === 'timeout') {
      playTimeout();
      shakeWord();
      refresh('bad');
    } else if (event === 'game-over') {
      playTimeout();
      saveBest();
      screen = 'over';
      showScreen('over');
      renderGameOver(game, bestScore());
    } else {
      renderTimer(game);
    }
  }, 1000);
}

function stopClock() {
  if (clock) window.clearInterval(clock);
  clock = null;
}

function newGame() {
  game = createGame();
  selectedGap = 0;
  pruneMode = false;
  paused = false;
  screen = 'play';
  showScreen('play');
  renderPaused(false);
  refresh();
  startClock();
}

const handlers = {
  onStart() {
    playClick();
    newGame();
  },
  onRestart() {
    playClick();
    newGame();
  },
  onPlant(gap) {
    if (screen !== 'play' || paused || pruneMode) return;
    selectedGap = gap;
    afterMove(plant(game, gap));
  },
  onPlantSelected() {
    if (screen === 'howto') return handlers.onStart();
    if (screen === 'over') return handlers.onRestart();
    if (game.harvest) return handlers.onNextSeed();
    return handlers.onPlant(selectedGap);
  },
  onHoverGap(gap) {
    selectedGap = gap;
    clampGap();
    refresh();
  },
  onMoveGap(delta) {
    selectedGap += delta;
    clampGap();
    refresh();
  },
  onTogglePrune() {
    if (screen !== 'play' || game.harvest) return;
    pruneMode = !pruneMode;
    playClick();
    refresh();
  },
  onPruneTile(index) {
    if (!pruneMode) return;
    pruneMode = false;
    afterMove(prune(game, index));
  },
  onHint() {
    if (screen !== 'play' || paused) return;
    if (useHint(game, lettersThatFit)) playClick();
    refresh();
  },
  onHarvest() {
    if (screen !== 'play' || paused) return;
    const harvest = harvestEarly(game);
    if (harvest) {
      playHarvest();
      floatScore(`Harvest +${harvest.bonus}`);
      saveBest();
    }
    refresh('good');
  },
  onNextSeed() {
    if (!game.harvest) return;
    startRound(game);
    selectedGap = 0;
    pruneMode = false;
    playClick();
    refresh();
  },
  onTogglePause() {
    if (screen !== 'play') return;
    paused = !paused;
    renderPaused(paused);
    playClick();
  },
  onToggleMute() {
    setMuted(!isMuted());
    renderMute(isMuted());
  },
};

function boot() {
  grabElements();
  bindInput(handlers);
  renderMute(false);

  const shot = shotFromUrl();
  if (shot) {
    document.body.classList.add('shot');
    game = shot.game;
    screen = shot.screen;
    selectedGap = shot.selectedGap || 0;
    showScreen(screen);
    if (screen === 'over') renderGameOver(game, Math.max(bestScore(), game.score));
    refresh(screen === 'play' && game.harvest ? 'good' : '');
    return;
  }

  game = createGame();
  screen = 'howto';
  showScreen('howto');
  refresh();
}

boot();
