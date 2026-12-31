import type { ArcId, NavTabId } from '../types/guide';
import { DLC_GAUNTLETS, SIDE_MISSIONS } from './sideMissionsData';
import { WALKTHROUGH_STOPS } from './walkthroughData';

export type TrackableCategory =
  | 'walkthrough'
  | 'side-mission'
  | 'dlc-gauntlet'
  | 'job'
  | 'trophy';

export interface TrackableItem {
  id: string;
  label: string;
  category: TrackableCategory;
  tab: NavTabId;
  arcId?: ArcId;
  purpleOrb?: boolean;
  editionOnly?: 'complete-dlc';
}

const SIDE_MISSION_ARC: Record<string, ArcId> = {
  'sm-01': 'act1',
  'sm-02': 'act1',
  'sm-03': 'act2',
  'sm-04': 'act2',
  'sm-05': 'act2',
  'sm-06': 'act3',
  'sm-07': 'postgame',
  'sm-08': 'act1',
  'sm-09': 'act1',
  'sm-10': 'act1',
  'sm-11': 'act1',
  'sm-12': 'act1',
  'sm-13': 'act2',
  'sm-14': 'act3',
  'sm-15': 'act3',
  'sm-16': 'act3',
  'sm-17': 'act3',
  'sm-18': 'act3',
  'sm-19': 'act3',
  'sm-20': 'act4',
  'sm-21': 'act4',
  'sm-22': 'act4',
  'sm-23': 'postgame',
  'sm-24': 'postgame',
};

const GAUNTLET_ARC: Record<string, ArcId> = {
  'dg-dlc1': 'dlc1',
  'dg-dlc2': 'dlc2',
  'dg-dlc3': 'dlc3',
};

// Lightweight inline job registry — ZERO static import from lazy jobsData chunk!
const JOB_TRACKABLES: TrackableItem[] = [
  // 10 Basic Jobs
  { id: 'job-swordsman', label: 'Swordsman', category: 'job', tab: 'jobs', arcId: 'act1' },
  { id: 'job-duelist', label: 'Duelist', category: 'job', tab: 'jobs', arcId: 'act1' },
  { id: 'job-pugilist', label: 'Pugilist', category: 'job', tab: 'jobs', arcId: 'act1' },
  { id: 'job-mage', label: 'Mage', category: 'job', tab: 'jobs', arcId: 'act1' },
  { id: 'job-lancer', label: 'Lancer', category: 'job', tab: 'jobs', arcId: 'act1' },
  { id: 'job-swordfighter', label: 'Swordfighter', category: 'job', tab: 'jobs', arcId: 'act1' },
  { id: 'job-ronin', label: 'Ronin', category: 'job', tab: 'jobs', arcId: 'act1' },
  { id: 'job-marauder', label: 'Marauder', category: 'job', tab: 'jobs', arcId: 'act1' },
  { id: 'job-pilgrim', label: 'Pilgrim', category: 'job', tab: 'jobs', arcId: 'dlc1', editionOnly: 'complete-dlc' },
  { id: 'job-marksman', label: 'Marksman', category: 'job', tab: 'jobs', arcId: 'dlc3', editionOnly: 'complete-dlc' },
  // 12 Advanced Jobs
  { id: 'job-warrior', label: 'Warrior', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-knight', label: 'Knight', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-berserker', label: 'Berserker', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-thief', label: 'Thief', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-monk', label: 'Monk', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-white-mage', label: 'White Mage', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-black-mage', label: 'Black Mage', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-red-mage', label: 'Red Mage', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-dragoon', label: 'Dragoon', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-samurai', label: 'Samurai', category: 'job', tab: 'jobs', arcId: 'act2' },
  { id: 'job-evoker', label: 'Evoker', category: 'job', tab: 'jobs', arcId: 'dlc1', editionOnly: 'complete-dlc' },
  { id: 'job-hunter', label: 'Hunter', category: 'job', tab: 'jobs', arcId: 'dlc3', editionOnly: 'complete-dlc' },
  // 13 Expert Jobs
  { id: 'job-dark-knight', label: 'Dark Knight', category: 'job', tab: 'jobs', arcId: 'act3' },
  { id: 'job-paladin', label: 'Paladin', category: 'job', tab: 'jobs', arcId: 'act3' },
  { id: 'job-ninja', label: 'Ninja', category: 'job', tab: 'jobs', arcId: 'act3' },
  { id: 'job-assassin', label: 'Assassin', category: 'job', tab: 'jobs', arcId: 'act3' },
  { id: 'job-liberator', label: 'Liberator', category: 'job', tab: 'jobs', arcId: 'act3' },
  { id: 'job-breaker', label: 'Breaker', category: 'job', tab: 'jobs', arcId: 'act3' },
  { id: 'job-void-knight', label: 'Void Knight', category: 'job', tab: 'jobs', arcId: 'act3' },
  { id: 'job-tyrant', label: 'Tyrant', category: 'job', tab: 'jobs', arcId: 'act3' },
  { id: 'job-sage', label: 'Sage', category: 'job', tab: 'jobs', arcId: 'act3' },
  {
    id: 'job-cyclic-warrior',
    label: '[[SPOILER:Postgame Expert Job|Cyclic Warrior]]',
    category: 'job',
    tab: 'jobs',
    arcId: 'postgame',
  },
  { id: 'job-summoner', label: 'Summoner', category: 'job', tab: 'jobs', arcId: 'dlc1', editionOnly: 'complete-dlc' },
  { id: 'job-blue-mage', label: 'Blue Mage', category: 'job', tab: 'jobs', arcId: 'dlc2', editionOnly: 'complete-dlc' },
  { id: 'job-gambler', label: 'Gambler', category: 'job', tab: 'jobs', arcId: 'dlc3', editionOnly: 'complete-dlc' },
];

// Lightweight inline trophy milestone registry — ZERO static import from lazy achievementsData chunk!
const TROPHY_TRACKABLES: TrackableItem[] = [
  // Base (10)
  { id: 'tm-base-01', label: 'A Tale of Origins and Endings', category: 'trophy', tab: 'achievements', arcId: 'postgame' },
  { id: 'tm-base-02', label: 'Terminus of Fate', category: 'trophy', tab: 'achievements', arcId: 'act4' },
  { id: 'tm-base-03', label: 'Cycle of Darkness', category: 'trophy', tab: 'achievements', arcId: 'postgame' },
  { id: 'tm-base-04', label: 'Origin of True Chaos', category: 'trophy', tab: 'achievements', arcId: 'postgame' },
  { id: 'tm-base-05', label: "Strangers' Memories", category: 'trophy', tab: 'achievements', arcId: 'postgame' },
  { id: 'tm-base-06', label: 'Jack-of-All-Trades', category: 'trophy', tab: 'achievements', arcId: 'postgame' },
  { id: 'tm-base-07', label: 'Job Master', category: 'trophy', tab: 'achievements', arcId: 'postgame' },
  { id: 'tm-base-08', label: 'Polymath', category: 'trophy', tab: 'achievements', arcId: 'postgame' },
  { id: 'tm-base-09', label: 'Crest Bearer', category: 'trophy', tab: 'achievements', arcId: 'postgame' },
  {
    id: 'tm-base-10',
    label: '[[SPOILER:Postgame Job Unlock|His Name Is Garland]]',
    category: 'trophy',
    tab: 'achievements',
    arcId: 'postgame',
  },
  // DLC 1 (5)
  { id: 'tm-dlc1-01', label: "Cornelia's Hope", category: 'trophy', tab: 'achievements', arcId: 'dlc1', editionOnly: 'complete-dlc' },
  { id: 'tm-dlc1-02', label: 'Hope and Despair', category: 'trophy', tab: 'achievements', arcId: 'dlc1', editionOnly: 'complete-dlc' },
  { id: 'tm-dlc1-03', label: 'Decked Out', category: 'trophy', tab: 'achievements', arcId: 'dlc1', editionOnly: 'complete-dlc' },
  { id: 'tm-dlc1-04', label: 'Beyond Power', category: 'trophy', tab: 'achievements', arcId: 'dlc1', editionOnly: 'complete-dlc' },
  { id: 'tm-dlc1-05', label: 'Path of the Summoner', category: 'trophy', tab: 'achievements', arcId: 'dlc1', editionOnly: 'complete-dlc' },
  // DLC 2 (5)
  { id: 'tm-dlc2-01', label: 'Deep Delver', category: 'trophy', tab: 'achievements', arcId: 'dlc2', editionOnly: 'complete-dlc' },
  {
    id: 'tm-dlc2-02',
    label: 'Interdimensional Interference',
    category: 'trophy',
    tab: 'achievements',
    arcId: 'dlc2',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc2-03',
    label: 'His Name Is Cid Tonberrini',
    category: 'trophy',
    tab: 'achievements',
    arcId: 'dlc2',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc2-04',
    label: 'The Blessings of the Summoned',
    category: 'trophy',
    tab: 'achievements',
    arcId: 'dlc2',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc2-05',
    label: 'The Laws of the Universe Are In Chaos!',
    category: 'trophy',
    tab: 'achievements',
    arcId: 'dlc2',
    editionOnly: 'complete-dlc',
  },
  // DLC 3 (4)
  {
    id: 'tm-dlc3-01',
    label: 'The Technology of Lufenia',
    category: 'trophy',
    tab: 'achievements',
    arcId: 'dlc3',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc3-02',
    label: 'Path to a Different Future',
    category: 'trophy',
    tab: 'achievements',
    arcId: 'dlc3',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc3-03',
    label: 'Battle Across Time and Space',
    category: 'trophy',
    tab: 'achievements',
    arcId: 'dlc3',
    editionOnly: 'complete-dlc',
  },
  { id: 'tm-dlc3-04', label: 'The Cycle Ends', category: 'trophy', tab: 'achievements', arcId: 'dlc3', editionOnly: 'complete-dlc' },
];

const RAW_TRACKABLES: TrackableItem[] = [
  ...WALKTHROUGH_STOPS.map(
    (stop): TrackableItem => ({
      id: stop.id,
      label: stop.title,
      category: 'walkthrough',
      tab: 'walkthrough',
      arcId: stop.arcId,
      editionOnly: stop.editionOnly,
    }),
  ),
  ...SIDE_MISSIONS.map(
    (sm): TrackableItem => ({
      id: sm.id,
      label: sm.name,
      category: 'side-mission',
      tab: 'side-missions',
      arcId: SIDE_MISSION_ARC[sm.id] ?? 'postgame',
      purpleOrb: sm.purpleOrb,
    }),
  ),
  ...DLC_GAUNTLETS.map(
    (dg): TrackableItem => ({
      id: dg.id,
      label: dg.name,
      category: 'dlc-gauntlet',
      tab: 'side-missions',
      arcId: GAUNTLET_ARC[dg.id] ?? 'dlc1',
      editionOnly: 'complete-dlc',
    }),
  ),
  ...JOB_TRACKABLES,
  ...TROPHY_TRACKABLES,
];

function dedupeTrackables(items: TrackableItem[]): TrackableItem[] {
  const seen = new Set<string>();
  const out: TrackableItem[] = [];
  for (const item of items) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    out.push(item);
  }
  return out;
}

export const TRACKABLE_ITEMS: TrackableItem[] = dedupeTrackables(RAW_TRACKABLES);

export const TRACKABLE_MAP: Record<string, TrackableItem> = Object.fromEntries(
  TRACKABLE_ITEMS.map((item) => [item.id, item]),
);

export const ALL_TRACKABLE_IDS: string[] = TRACKABLE_ITEMS.map((item) => item.id);
