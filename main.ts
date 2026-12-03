// main.ts - hands SPROUT in for the "Build a Word Game People Want to
// Play" bounty (Node 22, standard library only).
//
// The game itself is the plain static site in game/: open game/index.html
// in a desktop browser and it plays offline with keyboard and mouse, no
// network requests, no library. This program copies game/ and
// screenshots/ beside this file into /output (or $MAKEFUN_OUTPUT_DIR
// locally) and writes /output/dossier.json with the vendored make.fun
// library, unchanged, so the gate's rebuilt dossier matches byte-for-byte.
//
// SPROUT in one line: the game deals you a letter, you choose which gap
// to plant it in so the word stays a real word, and a word that cannot
// grow any more is a harvest, not a loss.
//
// Play locally with `node serve.ts`, then open http://localhost:8080.
// Check the hand-in locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The gate's own caps: the dossier text budget, at most 4 screenshots of
// at most 256 KiB each, and the game tree limits (993 entries, 48 MiB,
// paths under 1000 bytes). Passing them here means a local run refuses
// exactly what the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`SPROUT handed in: dossier.json written (${dossier.byteLength} bytes).`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused${err.limit ? ` [${err.limit}]` : ''}: ${err.message}`);
    console.error('Fix the named file or cap, then run this again locally before submitting.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
