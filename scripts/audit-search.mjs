import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ffsop-audit-search-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    entryPoints: [path.join(root, 'src/data/searchIndex.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'silent',
  });

  const { CORE_SEARCH_DOCS, loadExtendedSearchDocs, mergeSearchDocs, searchDocs } = await import(
    pathToFileURL(outfile).href
  );
  const ext = await loadExtendedSearchDocs();
  const all = mergeSearchDocs(CORE_SEARCH_DOCS, ext);

  const queries = [
    'Bound by Crimson Memories',
    'Coral Memories',
    'Knight 400%',
    'Dark Knight',
    'Summoner',
    'Blue Mage',
    'Marksman',
    'Replication',
    'Summon Blessing',
    'Deep Delver',
    'Cid Tonberrini',
    'Tiamat',
    'Gilgamesh',
    'Rat Tail',
  ];

  const failures = [];
  for (const q of queries) {
    if (searchDocs(all, q, { spoilerSafe: false, limit: 5 }).length === 0) {
      failures.push(`Zero hits for: ${q}`);
    }
  }

  for (const secret of [
    'Jack Garland',
    'Warrior of Light',
    'Darkness Manifest',
    'The Transcendent',
    'From Hell Risen',
    'Death Machine',
    'Omega',
    'Cyclic Warrior',
  ]) {
    const safeHits = searchDocs(all, secret, { spoilerSafe: true, limit: 5 });
    if (safeHits.length > 0) {
      failures.push(`Spoiler leaked under spoilerSafe=true for "${secret}": ${safeHits[0].id}`);
    }
  }

  if (failures.length > 0) {
    console.error('[audit:search] FAIL —\n' + failures.join('\n'));
    process.exit(1);
  }
  console.log(`[audit:search] PASS — ${all.length} deduplicated search docs. All ${queries.length} veteran queries verified with 0 spoiler leaks.`);
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
