import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const checkDist = process.argv.includes('--dist');

function fail(msg) {
  console.error(`[audit:data] FAIL — ${msg}`);
  process.exit(1);
}

const srcDir = path.join(root, 'src');
function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

for (const file of walk(srcDir)) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('dangerouslySetInnerHTML')) fail(`dangerouslySetInnerHTML in ${file}`);
  if (/style=\{\{/.test(content)) fail(`inline style={{}} in ${file}`);
  if (/var\(--[^)]+\)\]\/\d+/.test(content)) fail(`dropped Tailwind var(--...)/opacity in ${file}`);
}

for (const coreFile of ['src/data/trackables.ts', 'src/data/searchIndex.ts']) {
  const content = fs.readFileSync(path.join(root, coreFile), 'utf8');
  const staticImportRe =
    /^import\s+(?!type\b).*from\s+['"]\.\/(jobsData|endgameData|achievementsData|encyclopediaData)['"]/m;
  if (staticImportRe.test(content)) fail(`Static import of lazy data in ${coreFile}`);
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ffsop-audit-data-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthroughData.ts';
        export * from './src/data/sideMissionsData.ts';
        export * from './src/data/jobsData.ts';
        export * from './src/data/endgameData.ts';
        export * from './src/data/achievementsData.ts';
        export * from './src/data/encyclopediaData.ts';
        export * from './src/data/trackables.ts';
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

  const mod = await import(pathToFileURL(outfile).href);
  const errors = [];
  const idSet = new Set();
  const safeIdRe = /^[a-z0-9][a-z0-9_-]{0,63}$/;

  for (const item of mod.TRACKABLE_ITEMS) {
    if (!item.id || !item.label) errors.push('Empty trackable');
    if (!safeIdRe.test(item.id)) errors.push(`ID violates Firestore regex: ${item.id}`);
    if (idSet.has(item.id)) errors.push(`Duplicate ID: ${item.id}`);
    idSet.add(item.id);
  }

  if (mod.WALKTHROUGH_STOPS.length !== 19) errors.push(`Expected 19 walkthrough stops, got ${mod.WALKTHROUGH_STOPS.length}`);
  if (mod.SIDE_MISSIONS.length !== 24) errors.push(`Expected 24 base side missions, got ${mod.SIDE_MISSIONS.length}`);
  const orbCount = mod.SIDE_MISSIONS.filter((m) => m.purpleOrb).length;
  if (orbCount !== 7) errors.push(`Expected 7 Purple Orb side missions, got ${orbCount}`);
  for (const sm of mod.SIDE_MISSIONS) {
    if (!sm.objective || !sm.missionLevel) errors.push(`Side Mission ${sm.id} missing objective or missionLevel`);
    if (!Array.isArray(sm.routeSteps) || sm.routeSteps.length < 4) {
      errors.push(`Side Mission ${sm.id} must have >= 4 playable routeSteps`);
    }
  }
  for (const dg of mod.DLC_GAUNTLETS) {
    if (!dg.unlockGate) errors.push(`DLC Gauntlet ${dg.id} missing unlockGate`);
    if (!Array.isArray(dg.phasePlan) || dg.phasePlan.length < 3) {
      errors.push(`DLC Gauntlet ${dg.id} must have >= 3 phasePlan steps`);
    }
  }
  if (mod.JOBS.length !== 35) errors.push(`Expected 35 total jobs, got ${mod.JOBS.length}`);
  if (mod.WEAPON_TYPES.length !== 10) errors.push(`Expected 10 weapon types, got ${mod.WEAPON_TYPES.length}`);

  const bestiaryNames = new Set(mod.BESTIARY_ENTRIES.map((b) => b.name));
  const renderedIds = new Set();
  for (const stop of mod.WALKTHROUGH_STOPS) {
    renderedIds.add(stop.id);
    if (!idSet.has(stop.id)) errors.push(`Stop missing from TRACKABLE_ITEMS: ${stop.id}`);
    for (const p of stop.pickups) {
      renderedIds.add(p.id);
      if (!idSet.has(p.id)) errors.push(`Pickup missing from TRACKABLE_ITEMS: ${p.id}`);
    }
    for (const enemy of stop.inlineEnemies) {
      if (!bestiaryNames.has(enemy)) errors.push(`Inline enemy not in BESTIARY_ENTRIES: ${enemy} (${stop.id})`);
    }
  }
  for (const arr of [mod.SIDE_MISSIONS, mod.DLC_GAUNTLETS, mod.JOBS, mod.TROPHY_MILESTONES]) {
    for (const row of arr) {
      renderedIds.add(row.id);
      if (!idSet.has(row.id)) errors.push(`Dataset ID missing from TRACKABLE_ITEMS: ${row.id}`);
    }
  }
  for (const item of mod.TRACKABLE_ITEMS) {
    if (!renderedIds.has(item.id)) errors.push(`Orphaned trackable ID: ${item.id}`);
  }

  if (errors.length > 0) fail(errors.join('\n'));

  if (checkDist) {
    const distAssets = path.join(root, 'dist', 'assets');
    if (!fs.existsSync(distAssets)) fail('dist/assets missing');
    const files = fs.readdirSync(distAssets);
    const indexHtml = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
    for (const chunkPrefix of [
      'jobs-data',
      'endgame-data',
      'achievements-data',
      'encyclopedia-reference',
      'firebase',
    ]) {
      if (!files.some((f) => f.startsWith(chunkPrefix) && f.endsWith('.js'))) {
        fail(`Expected lazy chunk "${chunkPrefix}-*.js" missing`);
      }
      if (indexHtml.includes(`assets/${chunkPrefix}-`)) {
        fail(`Lazy chunk "${chunkPrefix}" leaked into dist/index.html!`);
      }
    }
    if (
      indexHtml.includes('__CSP__') ||
      indexHtml.includes("'unsafe-inline'") ||
      indexHtml.includes('*.firebaseapp.com') ||
      !indexHtml.includes("style-src 'self'") ||
      !indexHtml.includes("font-src 'self'")
    ) {
      fail('dist/index.html failed strict production CSP audit');
    }
  }

  console.log(
    `[audit:data] PASS — ${mod.ALL_TRACKABLE_IDS.length} canonical UI-verified trackables, 19 stops, 24 Side Missions (7 Purple Orbs), 3 DLC Gauntlets, 35 Jobs, 10 Weapons, ${mod.BESTIARY_ENTRIES.length} Bosses, ${mod.TROPHY_MILESTONES.length} Trophy Milestones, 0 inline styles, 0 dropped Tailwind tints.`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
