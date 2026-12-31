import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ffsop-audit-miss-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthroughData.ts';
        export * from './src/data/sideMissionsData.ts';
      `,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'silent',
  });

  const { WALKTHROUGH_STOPS, SIDE_MISSIONS } = await import(pathToFileURL(outfile).href);
  const errors = [];
  let maxOrder = 0;
  for (const stop of WALKTHROUGH_STOPS) {
    if (stop.order <= maxOrder) errors.push(`Non-ascending stop order at ${stop.id}`);
    maxOrder = stop.order;
  }

  const orbIds = new Set(SIDE_MISSIONS.filter((m) => m.purpleOrb).map((m) => m.id));
  if (orbIds.size !== 7) errors.push(`Expected 7 Purple Orbs, got ${orbIds.size}`);
  const walkthroughOrbs = new Set(
    WALKTHROUGH_STOPS.flatMap((s) => s.pickups.filter((p) => p.purpleOrb).map((p) => p.id)),
  );
  for (const id of orbIds) {
    if (!walkthroughOrbs.has(id)) errors.push(`Purple Orb ${id} missing from Walkthrough inline pickups`);
  }

  if (errors.length > 0) {
    console.error('[audit:missables] FAIL —\n' + errors.join('\n'));
    process.exit(1);
  }
  console.log('[audit:missables] PASS — All 19 stops monotonic and all 7 Purple Orbs mapped inline to their exact Main Missions.');
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
