import type { ArcId, EditionMode, NavTabId, SyncStatus } from '../types/guide';

export const GUIDE_SLUG = 'ff-sop';
export const GUIDE_TITLE = 'Stranger of Paradise: Final Fantasy Origin';
export const GUIDE_SUBTITLE = 'Chaos Shrine 100% Codex — Base + 3 Season Pass DLCs & Rift Labyrinth';

export const STORAGE_KEY = 'ffSopGuide.state.v2';
export const THEME_STORAGE_KEY = 'ffSopGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff-sop';

export const SYNC_STATUS_LABELS: Record<SyncStatus, string> = {
  idle: 'Not signed in',
  syncing: 'Syncing…',
  synced: 'Synced to cloud',
  conflict: 'Needs review',
  error: 'Sync paused',
  'local-only': 'Saved on this device',
};

export const ARC_META: {
  id: ArcId;
  order: number;
  label: string;
  shortLabel: string;
  scope: string;
  highlight?: string;
  editionOnly?: 'complete-dlc';
}[] = [
  { id: 'act1', order: 1, label: 'Act I: Cornelia & Crystals', shortLabel: 'Act I', scope: 'Missions 1–6 (FF1/14/2/13/3/4)', highlight: '2 PURPLE ORBS' },
  { id: 'act2', order: 2, label: 'Act II: Fire & Earth Branches', shortLabel: 'Act II', scope: 'Missions 7–10 (FF9/8/10/12)', highlight: '3 PURPLE ORBS' },
  { id: 'act3', order: 3, label: 'Act III: Water & Ancients', shortLabel: 'Act III', scope: 'Missions 11–13 (FF5/7/11)', highlight: '1 PURPLE ORB' },
  { id: 'act4', order: 4, label: 'Act IV: Paradise & Finale', shortLabel: 'Act IV', scope: 'Missions 14–16 (FF15/6/1)', highlight: 'FINAL PURPLE ORB' },
  { id: 'postgame', order: 5, label: 'Base Postgame: CHAOS Mode', shortLabel: 'CHAOS', scope: '24 Side Missions & Lv. 200', highlight: 'LV. 99 LIMIT RELEASES' },
  { id: 'dlc1', order: 6, label: 'DLC 1: Trials of the Dragon King', shortLabel: 'DLC 1', scope: 'BAHAMUT Lv. 200–400 · Staff · 3 Jobs', highlight: 'EXTRA MODE & CLASSES', editionOnly: 'complete-dlc' },
  { id: 'dlc2', order: 7, label: 'DLC 2: Wanderer of the Rift', shortLabel: 'DLC 2', scope: 'GILGAMESH · Rift F1–30+ · Fuse', highlight: 'F22+ NO EXTRA MODE!', editionOnly: 'complete-dlc' },
  { id: 'dlc3', order: 8, label: 'DLC 3: Different Future', shortLabel: 'DLC 3', scope: 'LUFENIA · Guns · 3 Jobs · Replication', highlight: '800% AFFINITY & EPILOGUE', editionOnly: 'complete-dlc' },
];

export const EDITION_META: Record<
  EditionMode,
  {
    label: string;
    shortLabel: string;
    platforms: string;
    contentScope: string;
    jobCapSummary: string;
    extraModeNote: string;
  }
> = {
  'complete-dlc': {
    label: 'Complete / Season Pass (Base + All 3 DLCs)',
    shortLabel: 'Complete + 3 DLCs',
    platforms: 'PS5 · PS4 · Xbox One/Series · PC (Steam 83 / Epic 46 base)',
    contentScope: '83 Trophies/Achievements · 35 Jobs · 10 Weapons · Rift Labyrinth F1–100+',
    jobCapSummary: 'Job Lv. 300 (Rift F101+) · 600% / 800% Affinity · Fuse & Replication',
    extraModeNote: 'Extra Mode allowed on CHAOS/BAHAMUT/GILGAMESH/LUFENIA & Rift F1–21 (OFF at F22+)',
  },
  'base-only': {
    label: 'Base Game Only (Platinum / 46 Achievements)',
    shortLabel: 'Base Only',
    platforms: 'PS5 · PS4 · Xbox · Steam · Epic Games Store',
    contentScope: '46 Base Trophies (incl. Platinum) · 28 Jobs · 8 Weapons · 24 Side Missions',
    jobCapSummary: 'Job Lv. 99 (CHAOS Limit Releases) · 400% Max Job Affinity · Lv. 300 Gear',
    extraModeNote: 'Extra Mode patch is FREE for Base Game owners (trophies still unlock; Ver 1.23+ relaxed its launch ★3 drop cap)',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Chaos Shrine Hub', shortLabel: 'Hub', description: '100% progress, Edition Lens, Extra Mode rules & DLC roadmap' },
  { id: 'walkthrough', label: 'Campaign & 3 DLCs', shortLabel: 'Campaign', description: '16 Main Missions (FF1–15 homages), 7 Purple Orbs & DLC 1–3 progression' },
  { id: 'side-missions', label: '24 Side Missions & Orbs', shortLabel: 'Side Missions', description: 'All 24 Base Side Missions, 7 Purple Orb guides & 3 DLC Gauntlets' },
  { id: 'jobs', label: '35 Jobs & 10 Weapons', shortLabel: '35 Jobs', description: '10 Basic, 12 Advanced, 13 Expert Jobs + Evocation/Ultima & 10 Weapons' },
  { id: 'endgame', label: 'Builds, Fuse & Rift', shortLabel: 'Endgame', description: '400%/600%/800% Affinities, Limit Releases (30→300), Fuse & Summon Blessings' },
  { id: 'codex', label: 'Bosses & Archives', shortLabel: 'Codex', description: 'Boss weak points, mechanics & Fool’s Missives / Lufenian Reports' },
  { id: 'achievements', label: '83 Trophies & DLCs', shortLabel: 'Trophies', description: 'Base (46) + DLC 1 (12) + DLC 2 (13) + DLC 3 (12) & platform quirks' },
  { id: 'notes', label: 'Chaos Log', shortLabel: 'Log', description: 'Personal build notes, backup file & cloud sync' },
];
