import { resolveSpoilerString } from '../lib/spoilerText';
import type { EditionMode, NavTabId } from '../types/guide';
import { DLC_GAUNTLETS, SIDE_MISSIONS } from './sideMissionsData';
import { WALKTHROUGH_STOPS } from './walkthroughData';

export interface SearchDoc {
  id: string;
  tab: NavTabId;
  targetId: string;
  category: string;
  title: string;
  safeTitle: string;
  subtitle: string;
  safeSubtitle: string;
  body: string;
  safeBody: string;
  keywords: string;
  safeKeywords: string;
  editionOnly?: 'complete-dlc';
}

export interface SearchOptions {
  spoilerSafe?: boolean;
  editionMode?: EditionMode;
  limit?: number;
}

// Prevents stop-word collisions (e.g. "Warriors" + "of" + "Lightbringer") from returning false hits
// when querying redacted multi-word spoiler names under spoilerSafe=true.
const REDACTED_SPOILER_QUERY_RE =
  /\b(?:jack\s+garland|garland|warrior\s+of\s+light|darkness\s+manifest|the\s+transcendent|transcendent|from\s+hell\s+risen|death\s+machine|cyclic\s+warrior|light\s+of\s+order|emperor\s+mateus|the\s+emperor|emperor|omega|dissidia|nil|astos|chaos\s+advent)\b/i;

// Mirrors BestiaryEntry.spoilerAlias without statically importing encyclopediaData.ts
const INLINE_ENEMY_SPOILER_ALIAS: Record<string, string> = {
  'Chaos Advent': 'Chaos Shrine Boss',
  Astos: 'The Dark Elf',
  'Party Companions / The Possessed': 'Cornelia Interlude Bosses',
  'Darkness Manifest': 'Final Story Boss',
  'Warrior of Light': 'DLC 1 Final Boss',
  'Death Machine': 'DLC 2 Floor 21 Boss',
  Omega: 'DLC 3 Mid-Boss',
  'The Transcendent': 'DLC 3 Mission 1 Boss',
  'From Hell Risen': 'DLC 3 Secret Boss',
  'Light of Order': 'DLC 3 Mission 3 Boss',
  'Jack Garland': 'DLC 3 Epilogue Boss',
};

function buildDoc(params: {
  id: string;
  tab: NavTabId;
  targetId: string;
  category: string;
  rawTitle: string;
  explicitSafeTitle?: string;
  rawSubtitle: string;
  explicitSafeSubtitle?: string;
  rawBody: string;
  explicitSafeBody?: string;
  rawKeywords: string;
  explicitSafeKeywords?: string;
  editionOnly?: 'complete-dlc';
}): SearchDoc {
  return {
    id: params.id,
    tab: params.tab,
    targetId: params.targetId,
    category: params.category,
    title: resolveSpoilerString(params.rawTitle, false),
    safeTitle: params.explicitSafeTitle ?? resolveSpoilerString(params.rawTitle, true),
    subtitle: resolveSpoilerString(params.rawSubtitle, false),
    safeSubtitle: params.explicitSafeSubtitle ?? resolveSpoilerString(params.rawSubtitle, true),
    body: resolveSpoilerString(params.rawBody, false),
    safeBody: params.explicitSafeBody ?? resolveSpoilerString(params.rawBody, true),
    keywords: resolveSpoilerString(params.rawKeywords, false),
    safeKeywords: params.explicitSafeKeywords ?? resolveSpoilerString(params.rawKeywords, true),
    editionOnly: params.editionOnly,
  };
}

export const CORE_SEARCH_DOCS: SearchDoc[] = [
  ...WALKTHROUGH_STOPS.map((stop) => {
    const bossFull = stop.boss
      ? [
          stop.boss.name,
          stop.boss.phases,
          stop.boss.keyAttacks,
          stop.boss.recommendedJobs,
          stop.boss.strategy.join(' '),
          stop.boss.rewards,
        ].join(' ')
      : '';
    const bossSafe = stop.boss
      ? [
          stop.boss.spoilerAlias ?? resolveSpoilerString(stop.boss.name, true),
          resolveSpoilerString(stop.boss.phases, true),
          resolveSpoilerString(stop.boss.keyAttacks, true),
          resolveSpoilerString(stop.boss.recommendedJobs, true),
          resolveSpoilerString(stop.boss.strategy.join(' '), true),
          resolveSpoilerString(stop.boss.rewards, true),
        ].join(' ')
      : '';

    const sharedRawBody = [
      stop.summary,
      stop.extraModeNote ?? '',
      stop.orbWarning ?? '',
      stop.steps.join(' '),
      stop.pickups.map((p) => `${p.name} ${p.location}`).join(' '),
    ].join(' ');

    const rawBody = `${sharedRawBody} ${bossFull} ${stop.inlineEnemies.join(' ')}`;
    const safeEnemies = stop.inlineEnemies
      .map((name) => INLINE_ENEMY_SPOILER_ALIAS[name] ?? resolveSpoilerString(name, true))
      .join(' ');
    const safeBody = `${resolveSpoilerString(sharedRawBody, true)} ${bossSafe} ${safeEnemies}`;

    const rawKeywords = [
      stop.arcLabel,
      stop.location,
      stop.ffHomage,
      stop.inlineEnemies.join(' '),
      stop.boss ? stop.boss.name : '',
    ].join(' ');

    const safeKeywords = [
      resolveSpoilerString(stop.arcLabel, true),
      resolveSpoilerString(stop.location, true),
      resolveSpoilerString(stop.ffHomage, true),
      safeEnemies,
      stop.boss ? (stop.boss.spoilerAlias ?? resolveSpoilerString(stop.boss.name, true)) : '',
    ].join(' ');

    return buildDoc({
      id: `doc-${stop.id}`,
      tab: 'walkthrough',
      targetId: stop.id,
      category: stop.arcLabel,
      rawTitle: `${stop.order}. ${stop.title}`,
      explicitSafeTitle: stop.spoilerTitle
        ? `${stop.order}. ${stop.spoilerTitle}`
        : `${stop.order}. ${resolveSpoilerString(stop.title, true)}`,
      rawSubtitle: `${stop.location} · ${stop.ffHomage}`,
      rawBody,
      explicitSafeBody: safeBody,
      rawKeywords,
      explicitSafeKeywords: safeKeywords,
      editionOnly: stop.editionOnly,
    });
  }),

  ...SIDE_MISSIONS.map((sm) =>
    buildDoc({
      id: `doc-${sm.id}`,
      tab: 'side-missions',
      targetId: sm.id,
      category: sm.purpleOrb ? 'Purple Orb Side Mission' : 'Base Side Mission',
      rawTitle: sm.name,
      rawSubtitle: `${sm.location}${sm.missionLevel ? ` (${sm.missionLevel})` : ''} · ${sm.unlockMethod}`,
      rawBody: [
        sm.objective ?? '',
        sm.orbExactGuide ?? '',
        sm.lorePickup ?? '',
        sm.rewards,
        sm.tip,
        ...(sm.routeSteps ?? []),
      ].join(' '),
      rawKeywords: `${sm.location} ${sm.missionLevel ?? ''} ${sm.purpleOrb ? 'purple orb memory memento hidden side mission' : 'side mission'}`,
    }),
  ),

  ...DLC_GAUNTLETS.map((dg) =>
    buildDoc({
      id: `doc-${dg.id}`,
      tab: 'side-missions',
      targetId: dg.id,
      category: `${dg.pack} Gauntlet`,
      rawTitle: dg.name,
      rawSubtitle: `${dg.location} · ${dg.pack}`,
      rawBody: [
        dg.unlockGate ?? '',
        dg.bosses,
        dg.extraModeAllowed,
        dg.tip,
        ...(dg.phasePlan ?? []),
      ].join(' '),
      rawKeywords: `${dg.pack} gauntlet boss rush ${dg.location}`,
      editionOnly: 'complete-dlc',
    }),
  ),
];

let extendedDocsPromise: Promise<SearchDoc[]> | null = null;

export function loadExtendedSearchDocs(): Promise<SearchDoc[]> {
  if (extendedDocsPromise) return extendedDocsPromise;

  extendedDocsPromise = Promise.all([
    import('./jobsData'),
    import('./endgameData'),
    import('./achievementsData'),
    import('./encyclopediaData'),
  ])
    .then(([jobsMod, endgameMod, achievementsMod, encyclopediaMod]) => {
      const docs: SearchDoc[] = [];

      for (const job of jobsMod.JOBS) {
        const safeName = job.spoilerAlias ?? resolveSpoilerString(job.name, true);
        docs.push(
          buildDoc({
            id: `doc-${job.id}`,
            tab: 'jobs',
            targetId: job.id,
            category: `${job.tier} Job (${job.pack})`,
            rawTitle: job.name,
            explicitSafeTitle: safeName,
            rawSubtitle: `${job.tier} · ${job.weapons}`,
            rawBody: [job.prerequisite, job.jobAction, job.commandAbility, job.subclasses].join(' '),
            rawKeywords: `${job.tier} ${job.pack} ${job.weapons} ${job.jobAction} ${job.commandAbility}`,
            editionOnly: job.editionOnly,
          }),
        );
      }

      for (const wpn of jobsMod.WEAPON_TYPES) {
        docs.push(
          buildDoc({
            id: `doc-${wpn.id}`,
            tab: 'jobs',
            targetId: wpn.id,
            category: `Weapon Type (${wpn.pack})`,
            rawTitle: wpn.name,
            rawSubtitle: `${wpn.handedness} · ${wpn.pack}`,
            rawBody: wpn.mechanic,
            rawKeywords: `weapon ${wpn.pack} ${wpn.handedness}`,
            editionOnly: wpn.editionOnly,
          }),
        );
      }

      for (const aff of endgameMod.AFFINITY_BREAKPOINTS) {
        docs.push(
          buildDoc({
            id: `doc-${aff.id}`,
            tab: 'endgame',
            targetId: aff.id,
            category: `Affinity Breakpoint (${aff.pack})`,
            rawTitle: `${aff.jobAndTier} — ${aff.bonusName}`,
            rawSubtitle: `Job Affinity · ${aff.pack}`,
            rawBody: `${aff.effect} ${aff.synergy}`,
            rawKeywords: `affinity breakpoint build ${aff.pack} ${aff.jobAndTier}`,
            editionOnly: aff.editionOnly,
          }),
        );
      }

      for (let idx = 0; idx < endgameMod.LIMIT_RELEASE_TIERS.length; idx += 1) {
        const tier = endgameMod.LIMIT_RELEASE_TIERS[idx];
        const tierId = `limit-tier-${idx + 1}`;
        docs.push(
          buildDoc({
            id: `doc-${tierId}`,
            tab: 'endgame',
            targetId: 'limit-releases',
            category: 'Limit Release Tier',
            rawTitle: `${tier.stage} (${tier.maxJobLevel})`,
            rawSubtitle: tier.missionCap,
            rawBody: tier.source,
            rawKeywords: `limit release level cap master points ${tier.maxJobLevel}`,
            editionOnly: tier.editionOnly,
          }),
        );
      }

      for (const rule of endgameMod.FUSE_AND_BLESSING_RULES) {
        docs.push(
          buildDoc({
            id: `doc-${rule.id}`,
            tab: 'endgame',
            targetId: rule.id,
            category: `Endgame Rule (${rule.pack})`,
            rawTitle: rule.title,
            rawSubtitle: `Smithy, Fuse & Rift · ${rule.pack}`,
            rawBody: rule.detail,
            rawKeywords: `fuse replication summon blessing chaos effects extra mode ${rule.pack}`,
            editionOnly: rule.editionOnly,
          }),
        );
      }

      for (const tm of achievementsMod.TROPHY_MILESTONES) {
        docs.push(
          buildDoc({
            id: `doc-${tm.id}`,
            tab: 'achievements',
            targetId: tm.id,
            category: `Trophy Milestone (${tm.pack})`,
            rawTitle: tm.title,
            rawSubtitle: `${tm.grade} · ${tm.pack}`,
            rawBody: `${tm.requirement} ${tm.extraModeTip}`,
            rawKeywords: `trophy achievement ${tm.grade} ${tm.pack}`,
            editionOnly: tm.editionOnly,
          }),
        );
      }

      for (const boss of encyclopediaMod.BESTIARY_ENTRIES) {
        const safeName = boss.spoilerAlias ?? resolveSpoilerString(boss.name, true);
        docs.push(
          buildDoc({
            id: `doc-${boss.id}`,
            tab: 'codex',
            targetId: boss.id,
            category: boss.category,
            rawTitle: boss.name,
            explicitSafeTitle: safeName,
            rawSubtitle: boss.mission,
            rawBody: `${boss.weaknesses} ${boss.keyAttacks} ${boss.tactics}`,
            rawKeywords: `boss bestiary ${boss.category} ${boss.mission}`,
            editionOnly: boss.editionOnly,
          }),
        );
      }

      for (const col of encyclopediaMod.ARCHIVE_COLLECTIONS) {
        docs.push(
          buildDoc({
            id: `doc-${col.id}`,
            tab: 'codex',
            targetId: col.id,
            category: 'Archive Collection',
            rawTitle: col.title,
            rawSubtitle: `${col.count} · ${col.trophyRequired}`,
            rawBody: `${col.details} ${col.notableLocations.join(' ')}`,
            rawKeywords: `archive collectibles missives reports purple orbs ${col.count}`,
          }),
        );
      }

      return docs;
    })
    .catch((err: unknown) => {
      extendedDocsPromise = null;
      throw err;
    });

  return extendedDocsPromise;
}

export function mergeSearchDocs(core: SearchDoc[], extended: SearchDoc[]): SearchDoc[] {
  const seen = new Set<string>();
  const merged: SearchDoc[] = [];
  for (const doc of core) {
    if (!seen.has(doc.id)) {
      seen.add(doc.id);
      merged.push(doc);
    }
  }
  for (const doc of extended) {
    if (!seen.has(doc.id)) {
      seen.add(doc.id);
      merged.push(doc);
    }
  }
  return merged;
}

export function searchDocs(
  docs: SearchDoc[],
  query: string,
  options?: SearchOptions,
): SearchDoc[];
export function searchDocs(
  docs: SearchDoc[],
  query: string,
  limit: number,
  spoilerSafe?: boolean,
  editionMode?: EditionMode,
): SearchDoc[];
export function searchDocs(
  docs: SearchDoc[],
  query: string,
  optionsOrLimit: SearchOptions | number = {},
  positionalSpoilerSafe?: boolean,
  positionalEditionMode?: EditionMode,
): SearchDoc[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const isPositional = typeof optionsOrLimit === 'number';
  const spoilerSafe = isPositional
    ? (positionalSpoilerSafe ?? true)
    : (optionsOrLimit.spoilerSafe ?? true);
  const editionMode = isPositional
    ? (positionalEditionMode ?? 'complete-dlc')
    : (optionsOrLimit.editionMode ?? 'complete-dlc');
  const limit = isPositional ? optionsOrLimit : (optionsOrLimit.limit ?? 24);

  if (spoilerSafe && REDACTED_SPOILER_QUERY_RE.test(normalized)) {
    return [];
  }

  const scored: { doc: SearchDoc; score: number }[] = [];

  for (const doc of docs) {
    if (editionMode === 'base-only' && doc.editionOnly === 'complete-dlc') {
      continue;
    }

    const title = (spoilerSafe ? doc.safeTitle : doc.title).toLowerCase();
    const subtitle = (spoilerSafe ? doc.safeSubtitle : doc.subtitle).toLowerCase();
    const body = (spoilerSafe ? doc.safeBody : doc.body).toLowerCase();
    const keywords = (spoilerSafe ? doc.safeKeywords : doc.keywords).toLowerCase();
    const haystack = `${title} ${subtitle} ${keywords} ${body}`;

    let allMatched = true;
    for (const token of tokens) {
      if (!haystack.includes(token)) {
        allMatched = false;
        break;
      }
    }
    if (!allMatched) continue;

    let score = 0;
    if (title === normalized) score += 100;
    else if (title.startsWith(normalized)) score += 60;
    else if (title.includes(normalized)) score += 40;

    if (subtitle.includes(normalized)) score += 20;
    if (keywords.includes(normalized)) score += 15;

    for (const token of tokens) {
      if (title.includes(token)) score += 12;
      if (subtitle.includes(token)) score += 6;
      if (keywords.includes(token)) score += 5;
      if (body.includes(token)) score += 2;
    }

    const resultDoc: SearchDoc = spoilerSafe
      ? {
          ...doc,
          title: doc.safeTitle,
          subtitle: doc.safeSubtitle,
          body: doc.safeBody,
          keywords: doc.safeKeywords,
        }
      : doc;

    scored.push({ doc: resultDoc, score });
  }

  scored.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));
  return scored.slice(0, limit).map((entry) => entry.doc);
}
