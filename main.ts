// Sawah Langit — hand-in program for the make.fun open world bounty.
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json with the kit's buildDossier, byte for byte reproducible.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const DOSSIER_MAX_BYTES = Math.floor(1.5 * 1024 * 1024);

// The output directory gets emptied before anything is copied into
// it, so refuse targets where that wipe would be catastrophic or
// meaningless: a blank value, the filesystem root, or this repo.
function checkedOutputDir(raw: string): string {
  if (raw.trim().length === 0) {
    throw new Error('MAKEFUN_OUTPUT_DIR must not be empty');
  }
  const target = resolve(raw);
  if (target === sep) {
    throw new Error('refusing to use the filesystem root as output directory');
  }
  if (target === resolve(repoRoot)) {
    throw new Error('refusing to use the repository directory as output directory');
  }
  return target;
}

const outputDir = checkedOutputDir(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function clearContents(dir: string): void {
  // The grader bind-mounts the output directory, so removing the
  // directory itself would throw EBUSY. Clear only what is inside.
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function copyTree(name: string): void {
  const source = join(repoRoot, name);
  if (!existsSync(source)) {
    throw new Error('missing required directory: ' + name);
  }
  cpSync(source, join(outputDir, name), { recursive: true });
}

clearContents(outputDir);
copyTree('game');
copyTree('screenshots');

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
const dossierPath = join(outputDir, 'dossier.json');
writeFileSync(dossierPath, dossier);

// Re-read the size from disk rather than trusting the in-memory
// value: an empty file or one past the competition dossier cap
// must fail the run loudly instead of handing in a bad dossier.
const dossierBytes = statSync(dossierPath).size;
if (dossierBytes === 0) {
  throw new Error('dossier.json is empty after writing');
}
if (dossierBytes > DOSSIER_MAX_BYTES) {
  throw new Error(
    'dossier.json is ' + dossierBytes + ' bytes, over the ' + DOSSIER_MAX_BYTES + ' byte limit',
  );
}
console.log('sawah-langit: dossier.json written (' + dossierBytes + ' bytes)');
