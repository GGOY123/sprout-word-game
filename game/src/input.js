// input.js - mouse and keyboard controls.
// Click a dashed gap (or move with ←/→ and press Enter/Space) to plant
// the dealt letter. P arms prune mode, H buys a hint, R restarts,
// Esc pauses. Every control is also printed in the footer strip.

export function bindInput(handlers) {
  const wordRow = document.getElementById('word-row');

  wordRow.addEventListener('click', (event) => {
    const gapButton = event.target.closest('.gap');
    if (gapButton) {
      handlers.onPlant(Number(gapButton.dataset.gap));
      return;
    }
    const tile = event.target.closest('.tile');
    if (tile && !tile.disabled) {
      handlers.onPruneTile(Number(tile.dataset.index));
    }
  });

  wordRow.addEventListener('pointerover', (event) => {
    const gapButton = event.target.closest('.gap');
    if (gapButton) handlers.onHoverGap(Number(gapButton.dataset.gap));
  });

  document.getElementById('btn-prune').addEventListener('click', handlers.onTogglePrune);
  document.getElementById('btn-hint').addEventListener('click', handlers.onHint);
  document.getElementById('btn-harvest').addEventListener('click', handlers.onHarvest);
  document.getElementById('btn-pause').addEventListener('click', handlers.onTogglePause);
  document.getElementById('btn-mute').addEventListener('click', handlers.onToggleMute);
  document.getElementById('btn-next-seed').addEventListener('click', handlers.onNextSeed);
  document.getElementById('btn-start').addEventListener('click', handlers.onStart);
  document.getElementById('btn-again').addEventListener('click', handlers.onRestart);

  document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key === 'ArrowLeft') {
      handlers.onMoveGap(-1);
      event.preventDefault();
    } else if (key === 'ArrowRight') {
      handlers.onMoveGap(1);
      event.preventDefault();
    } else if (key === 'Enter' || key === ' ') {
      handlers.onPlantSelected();
      event.preventDefault();
    } else if (key === 'p' || key === 'P') {
      handlers.onTogglePrune();
    } else if (key === 'h' || key === 'H') {
      handlers.onHint();
    } else if (key === 'r' || key === 'R') {
      handlers.onRestart();
    } else if (key === 'Escape') {
      handlers.onTogglePause();
    } else if (key === 'n' || key === 'N') {
      handlers.onNextSeed();
    }
  });
}
