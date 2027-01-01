export type ThemeMode = 'dark' | 'light';
export type EditionMode = 'complete-dlc' | 'base-only';
export type GuideMode = 'completionist' | 'story';

export type ArcId =
  | 'act1'
  | 'act2'
  | 'act3'
  | 'act4'
  | 'postgame'
  | 'dlc1'
  | 'dlc2'
  | 'dlc3';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'side-missions'
  | 'jobs'
  | 'endgame'
  | 'codex'
  | 'achievements'
  | 'notes';

export type JobTier = 'Basic' | 'Advanced' | 'Expert';
export type ReleasePack = 'Base' | 'DLC 1' | 'DLC 2' | 'DLC 3';

export interface GuidePreferences {
  theme: ThemeMode;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activeArcFilter: ArcId | 'all';
  showOnlyOrbsAndDlc: boolean;
}

export interface SyncConflict {
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'conflict' | 'error' | 'local-only';

export interface StopPickup {
  id: string;
  name: string;
  location: string;
  purpleOrb?: boolean;
  category: 'side-mission' | 'dlc-milestone' | 'job' | 'trophy';
  editionOnly?: 'complete-dlc';
}

export interface BossGuide {
  name: string;
  spoilerAlias?: string;
  phases: string;
  keyAttacks: string;
  recommendedJobs: string;
  strategy: string[];
  rewards: string;
}

export interface WalkthroughStop {
  id: string;
  order: number;
  arcId: ArcId;
  arcLabel: string;
  title: string;
  spoilerTitle?: string;
  location: string;
  ffHomage: string;
  extraModeNote?: string;
  orbWarning?: string;
  summary: string;
  steps: string[];
  pickups: StopPickup[];
  inlineEnemies: string[];
  boss?: BossGuide;
  storyModeEssential: boolean;
  editionOnly?: 'complete-dlc';
}

export interface SideMissionEntry {
  id: string;
  number: number;
  name: string;
  location: string;
  missionLevel?: string;
  objective?: string;
  unlockMethod: string;
  purpleOrb?: boolean;
  orbExactGuide?: string;
  lorePickup?: string;
  rewards: string;
  tip: string;
  routeSteps?: string[];
}

export interface DlcGauntletEntry {
  id: string;
  pack: 'DLC 1' | 'DLC 2' | 'DLC 3';
  name: string;
  location: string;
  unlockGate?: string;
  bosses: string;
  extraModeAllowed: string;
  tip: string;
  phasePlan?: string[];
}

export interface JobEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  tier: JobTier;
  pack: ReleasePack;
  prerequisite: string;
  weapons: string;
  jobAction: string;
  commandAbility: string;
  subclasses: string;
  editionOnly?: 'complete-dlc';
}

export interface WeaponTypeEntry {
  id: string;
  name: string;
  pack: ReleasePack;
  handedness: string;
  mechanic: string;
  editionOnly?: 'complete-dlc';
}

export interface AffinityBreakpointEntry {
  id: string;
  jobAndTier: string;
  bonusName: string;
  pack: ReleasePack;
  effect: string;
  synergy: string;
  editionOnly?: 'complete-dlc';
}

export interface LimitReleaseTier {
  stage: string;
  maxJobLevel: string;
  missionCap: string;
  source: string;
  editionOnly?: 'complete-dlc';
}

export interface BestiaryEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  category: 'Main Story Boss' | 'DLC 1 Boss' | 'DLC 2 Rift Boss' | 'DLC 3 Boss';
  mission: string;
  weaknesses: string;
  keyAttacks: string;
  tactics: string;
  editionOnly?: 'complete-dlc';
}

export interface ArchiveCollectionSummary {
  id: string;
  title: string;
  count: string;
  trophyRequired: string;
  details: string;
  notableLocations: string[];
}

export interface TrophyMilestoneEntry {
  id: string;
  pack: ReleasePack;
  title: string;
  grade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  requirement: string;
  extraModeTip: string;
  editionOnly?: 'complete-dlc';
}
