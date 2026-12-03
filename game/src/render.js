// render.js - everything the player sees: letter tiles with clickable
// gaps, the dealt golden letter, the ladder of grown words, meters for
// score/hearts/time/openings, and the how-to, harvest and game-over panels.

const $ = (id) => document.getElementById(id);

export const els = {};

export function grabElements() {
  for (const id of [
    'screen-howto', 'screen-play', 'screen-over',
    'hud-score', 'hud-best', 'hud-hearts', 'hud-level', 'hud-harvests',
    'hud-timer-fill', 'hud-timer-text', 'hud-openings', 'hud-streak',
    'dealt-letter', 'word-row', 'ladder', 'message',
    'btn-prune', 'btn-hint', 'btn-harvest', 'btn-pause', 'btn-mute',
    'harvest-banner', 'harvest-title', 'harvest-detail', 'btn-next-seed',
    'over-stats', 'btn-again', 'btn-start', 'prune-count', 'pause-banner',
  ]) {
    els[id] = $(id);
  }
  return els;
}

export function showScreen(name) {
  els['screen-howto'].hidden = name !== 'howto';
  els['screen-play'].hidden = name !== 'play';
  els['screen-over'].hidden = name !== 'over';
}

function heartsText(hearts) {
  return '♥'.repeat(Math.max(0, hearts)) + '♡'.repeat(Math.max(0, 3 - hearts));
}

export function renderHud(game, best) {
  els['hud-score'].textContent = game.score;
  els['hud-best'].textContent = best;
  els['hud-hearts'].textContent = heartsText(game.hearts);
  els['hud-level'].textContent = game.level;
  els['hud-harvests'].textContent = game.harvests;
  els['hud-streak'].textContent = game.streak >= 2 ? `🔥 streak ${game.streak}` : '';
  els['prune-count'].textContent = game.prunes;
  els['hud-openings'].textContent = game.harvest
    ? 'ripe — 0 openings'
    : `${game.openings} opening${game.openings === 1 ? '' : 's'}`;
  renderTimer(game);
}

export function renderTimer(game) {
  const total = Math.max(1, game.secondsLeft);
  const fraction = Math.max(0, Math.min(1, game.secondsLeft / 24));
  els['hud-timer-fill'].style.width = `${fraction * 100}%`;
  els['hud-timer-fill'].classList.toggle('low', total <= 5);
  els['hud-timer-text'].textContent = `${Math.ceil(game.secondsLeft)}s`;
}

// The word as big tiles with a dashed gap slot before, between and after
// the letters. `selectedGap` is the keyboard cursor; `plantedGap` flashes
// the letter that just landed.
export function renderWord(game, selectedGap, pruneMode) {
  const row = els['word-row'];
  row.innerHTML = '';
  const word = game.word;

  const makeGap = (gap) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gap' + (gap === selectedGap ? ' selected' : '');
    button.dataset.gap = gap;
    button.setAttribute('aria-label', `Plant ${game.dealt} at gap ${gap + 1}`);
    button.textContent = game.dealt;
    return button;
  };

  for (let gap = 0; gap <= word.length; gap += 1) {
    row.appendChild(makeGap(gap));
    if (gap < word.length) {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'tile' + (gap === game.lastPlantedGap ? ' fresh' : '');
      tile.dataset.index = gap;
      tile.textContent = word[gap];
      tile.disabled = !pruneMode;
      tile.setAttribute('aria-label', pruneMode ? `Prune letter ${word[gap]}` : word[gap]);
      row.appendChild(tile);
    }
  }

  els['dealt-letter'].textContent = game.dealt || '—';
  row.classList.toggle('pruning', pruneMode);
}

export function renderLadder(game) {
  els.ladder.innerHTML = '';
  game.ladder.forEach((word, index) => {
    if (index > 0) {
      const arrow = document.createElement('span');
      arrow.className = 'ladder-arrow';
      arrow.textContent = '→';
      els.ladder.appendChild(arrow);
    }
    const chip = document.createElement('span');
    chip.className = 'ladder-word' + (index === game.ladder.length - 1 ? ' current' : '');
    chip.textContent = word;
    els.ladder.appendChild(chip);
  });
}

export function renderMessage(game, kind = '') {
  els.message.textContent = game.message;
  els.message.className = 'message' + (kind ? ` ${kind}` : '');
}

// A floating "+24" that rises from the word row and fades.
export function floatScore(text) {
  const pop = document.createElement('span');
  pop.className = 'score-pop';
  pop.textContent = text;
  els['word-row'].appendChild(pop);
  window.setTimeout(() => pop.remove(), 1100);
}

export function shakeWord() {
  els['word-row'].classList.remove('shake');
  void els['word-row'].offsetWidth;
  els['word-row'].classList.add('shake');
}

export function renderHarvest(game) {
  const banner = els['harvest-banner'];
  if (!game.harvest) {
    banner.hidden = true;
    return;
  }
  const { word, bonus, natural, ladder } = game.harvest;
  els['harvest-title'].textContent = natural
    ? `🌾 Ripe! ${word} cannot grow`
    : `🌾 Harvested ${word}`;
  els['harvest-detail'].textContent = natural
    ? `No letter fits anywhere — that is a win. Harvest bonus +${bonus}. Ladder: ${ladder.join(' → ')}. Level ${game.level} next.`
    : `Early harvest +${bonus}. Ladder: ${ladder.join(' → ')}. Level ${game.level} next.`;
  banner.hidden = false;
}

export function renderGameOver(game, best) {
  const rows = [
    ['Final score', game.score],
    ['Best score', best],
    ['Harvests', game.harvests],
    ['Longest word', game.longestWord || game.word],
    ['Best streak', game.bestStreak],
    ['Best ladder', (game.bestLadder.length ? game.bestLadder : game.ladder).join(' → ')],
  ];
  els['over-stats'].innerHTML = '';
  for (const [label, value] of rows) {
    const row = document.createElement('div');
    row.className = 'stat-row';
    const name = document.createElement('span');
    name.textContent = label;
    const val = document.createElement('strong');
    val.textContent = value;
    row.append(name, val);
    els['over-stats'].appendChild(row);
  }
}

export function renderPaused(paused) {
  els['pause-banner'].hidden = !paused;
  els['btn-pause'].textContent = paused ? '▶ Resume' : '⏸ Pause';
}

export function renderMute(muted) {
  els['btn-mute'].textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
}

export function renderAll(game, best, selectedGap, pruneMode) {
  renderHud(game, best);
  renderWord(game, selectedGap, pruneMode);
  renderLadder(game);
  renderMessage(game);
  renderHarvest(game);
  els['btn-prune'].classList.toggle('armed', pruneMode);
  els['btn-prune'].textContent = pruneMode
    ? '✂️ Tap a letter to prune (P to cancel)'
    : `✂️ Prune (${game.prunes})`;
}
