// sound.js - tiny WebAudio blips generated in code. No audio files,
// so the game stays fully offline. Every sound can be muted.

let audioContext = null;
let muted = false;

function context() {
  if (!audioContext) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    audioContext = new AudioCtor();
  }
  if (audioContext.state === 'suspended') audioContext.resume();
  return audioContext;
}

function tone(frequency, seconds, type = 'sine', volume = 0.12, delay = 0) {
  if (muted) return;
  const ctx = context();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + seconds);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + seconds);
}

export function setMuted(value) {
  muted = Boolean(value);
}

export function isMuted() {
  return muted;
}

export function playPlant() {
  tone(523, 0.12, 'triangle');
  tone(784, 0.16, 'triangle', 0.1, 0.06);
}

export function playReject() {
  tone(160, 0.18, 'sawtooth', 0.07);
}

export function playHarvest() {
  [523, 659, 784, 1047].forEach((note, index) => {
    tone(note, 0.22, 'triangle', 0.11, index * 0.09);
  });
}

export function playTimeout() {
  tone(392, 0.15, 'square', 0.06);
  tone(262, 0.22, 'square', 0.06, 0.12);
}

export function playClick() {
  tone(880, 0.05, 'sine', 0.05);
}
