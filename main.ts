// Twin Tides — The Keeper's Album
// A spot-the-difference keepsake: four seaside scenes, thirty-one hidden
// changes between each pair of pictures. Click a spot where the two sides
// disagree; find every difference in a scene to turn the album page.
//
// This entry point only packages the finished game. It mirrors the playable
// folder and its screenshots into the output directory the bounty asks for,
// then asks the vendored helper to summarise that bundle as dossier.json.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out'));

// The two folders that make up the hand-in, copied exactly as they sit here.
const parcels = ['game', 'screenshots'] as const;

mkdirSync(destination, { recursive: true });
for (const parcel of parcels) {
  cpSync(join(here, parcel), join(destination, parcel), { recursive: true });
}

// Caps mirror the bounty's gate limits for a browser game hand-in.
const dossierBytes = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

writeFileSync(join(destination, 'dossier.json'), dossierBytes);
console.log(`Twin Tides packaged into ${destination} (dossier ${dossierBytes.length} bytes)`);
