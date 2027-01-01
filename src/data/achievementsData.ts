import type { ReleasePack, TrophyMilestoneEntry } from '../types/guide';

export interface TrophyPackBreakdown {
  pack: ReleasePack;
  title: string;
  count: number;
  grades: string;
  gamerscore: string;
  releaseDate: string;
  editionOnly?: 'complete-dlc';
}

export const TROPHY_PACK_SUMMARY: {
  totalAllDlc: number;
  totalBaseOnly: number;
  xboxGamerscoreTotal: number;
  psnPointsTotal: number;
  epicCount: number;
  packs: TrophyPackBreakdown[];
  platformNotes: string[];
} = {
  totalAllDlc: 83,
  totalBaseOnly: 46,
  xboxGamerscoreTotal: 1585,
  psnPointsTotal: 1890,
  epicCount: 46,
  packs: [
    {
      pack: 'Base',
      title: 'Base Game (incl. Platinum / Meta-Achievement)',
      count: 46,
      grades: '1P / 3G / 7S / 35B',
      gamerscore: '1,000G (1,305 PSN pts)',
      releaseDate: 'Mar 18, 2022 (Steam: Apr 6, 2023)',
    },
    {
      pack: 'DLC 1',
      title: 'Trials of the Dragon King',
      count: 12,
      grades: '0G / 1S / 11B',
      gamerscore: '195G (195 PSN pts)',
      releaseDate: 'Jul 20, 2022',
      editionOnly: 'complete-dlc',
    },
    {
      pack: 'DLC 2',
      title: 'Wanderer of the Rift',
      count: 13,
      grades: '0G / 0S / 13B',
      gamerscore: '195G (195 PSN pts)',
      releaseDate: 'Oct 26, 2022',
      editionOnly: 'complete-dlc',
    },
    {
      pack: 'DLC 3',
      title: 'Different Future',
      count: 12,
      grades: '0G / 1S / 11B',
      gamerscore: '195G (195 PSN pts)',
      releaseDate: 'Jan 27, 2023',
      editionOnly: 'complete-dlc',
    },
  ],
  platformNotes: [
    'PS5, PS4, Xbox One/Series X|S (1,585G), and Steam all share the complete 83-trophy/achievement list (including A Tale of Origins and Endings on Xbox and Steam).',
    'Epic Games Store ONLY contains the 46 Base Game achievements (1,000 XP) — the 37 Season Pass DLC achievements were never added to the Epic Games Store.',
    'PlayStation has separate PS4 and PS5 83-trophy lists with 2-way cross-save and autopop (occasionally individual Expert Job trophies need a quick Job Tree toggle to pop).',
    'Xbox uses Smart Delivery (single shared 83-achievement list; not Xbox Play Anywhere).',
    'Multiplayer supports cross-gen co-op within console families (PS4 ↔ PS5, Xbox One ↔ Series X|S), with NO cross-platform play (including no Steam ↔ Epic cross-play).',
  ],
};

export const TROPHY_MILESTONES: TrophyMilestoneEntry[] = [
  // =========================================================================
  // BASE GAME KEY MILESTONES (tm-base-01 .. tm-base-10)
  // =========================================================================
  {
    id: 'tm-base-01',
    pack: 'Base',
    title: 'A Tale of Origins and Endings',
    grade: 'Platinum',
    requirement: 'Acquire all 46 Base Game trophies / achievements (0 permanently missable; every mission is infinitely replayable).',
    extraModeTip:
      'Extra Mode does NOT disable any Base Game trophy—pair it with Knight 400% for effortless CHAOS and Lv. 200 clears.',
  },
  {
    id: 'tm-base-02',
    pack: 'Base',
    title: 'Terminus of Fate',
    grade: 'Silver',
    requirement:
      'Complete the 16th and final Main Mission, Warriors of Calamity (in-game trophy text still displays the pre-release title "A Fraught Journey").',
    extraModeTip:
      'Can be cleared on Story (Casual) difficulty; unlocks CHAOS difficulty, Master Points, and postgame side missions.',
  },
  {
    id: 'tm-base-03',
    pack: 'Base',
    title: 'Cycle of Darkness',
    grade: 'Gold',
    requirement: 'Complete any Mission Level 200 or higher quest on CHAOS difficulty.',
    extraModeTip:
      'Spend Anima Crystals to unlock Mission Lv. 200 on Coral Memories: The Greedy and sprint straight to the objective chest (Extra Mode allowed).',
  },
  {
    id: 'tm-base-04',
    pack: 'Base',
    title: 'Origin of True Chaos',
    grade: 'Silver',
    requirement:
      '1-MISSION QUIRK: Description reads "Completed the game on CHAOS difficulty," but it unlocks upon clearing ANY SINGLE mission (including a quick side mission!) on CHAOS difficulty.',
    extraModeTip:
      'Run Coral Memories: The Greedy (Cavern of Earth) on CHAOS with Extra Mode ON or Ninja Invisible/Flee for a 90-second unlock.',
  },
  {
    id: 'tm-base-05',
    pack: 'Base',
    title: "Strangers' Memories",
    grade: 'Gold',
    requirement:
      'Complete all 24 Base Game Side Missions (17 story/postgame unlocks + 7 hidden Purple Orb Memory Mementos; the 8 Weapon Tutorials do NOT count).',
    extraModeTip:
      'All 24 side missions can be cleared on Story (Casual) difficulty; remember Azure Memories: The Rebel is story-unlocked, not an orb.',
  },
  {
    id: 'tm-base-06',
    pack: 'Base',
    title: 'Jack-of-All-Trades',
    grade: 'Silver',
    requirement: 'Unlock all 28 Base Game Jobs (8 Basic, 10 Advanced, 9 Tree Expert + post-story [[SPOILER:Postgame Expert Job|Cyclic Warrior]]).',
    extraModeTip:
      'Use Anima Shards/Crystals on the Battle Settings screen to rapidly level Basic and Advanced jobs and buy their unlock nodes.',
  },
  {
    id: 'tm-base-07',
    pack: 'Base',
    title: 'Job Master',
    grade: 'Gold',
    requirement:
      'Achieve MASTER★★★★ rank on any single job by collecting all 3 CHAOS Limit Releases (30 → 55 → 80 → 99) and leveling that job to Lv. 99.',
    extraModeTip:
      'Clearing a higher CHAOS Mission Level (up to Lv. 280) awards all lower Limit Releases for that mission at once—Extra Mode works!',
  },
  {
    id: 'tm-base-08',
    pack: 'Base',
    title: 'Polymath',
    grade: 'Silver',
    requirement: 'Unlock every base Job Affinity bonus for a single job by reaching 400%+ Job Affinity on Jack.',
    extraModeTip:
      'Equipping the Season Pass Armor of Light grants instant 400% Knight affinity; in Base-only, use Smithy Job Affinity upgrades (Smith’s Hammer III) + Artifacts.',
  },
  {
    id: 'tm-base-09',
    pack: 'Base',
    title: 'Crest Bearer',
    grade: 'Bronze',
    requirement:
      'Use a Job Crest at the Smithy (requires Smith’s Hammer III from hidden postgame Purple Orb mission Indigo Memories: The Stabbed).',
    extraModeTip:
      'Grab Purple Orb #7 in Terra Tortūra (leftmost pink gate, rightmost bone hole), clear Indigo Memories: The Stabbed in postgame, then upgrade any gear affinity.',
  },
  {
    id: 'tm-base-10',
    pack: 'Base',
    title: '[[SPOILER:Postgame Job Unlock|His Name Is Garland]]',
    grade: 'Silver',
    requirement: 'Unlock the postgame Expert Job [[SPOILER:Postgame Expert Job|Cyclic Warrior]].',
    extraModeTip: 'Automatically unlocks upon completing the final Base Main Mission (Warriors of Calamity) on any difficulty.',
  },

  // =========================================================================
  // DLC 1: TRIALS OF THE DRAGON KING MILESTONES (tm-dlc1-01 .. tm-dlc1-05)
  // =========================================================================
  {
    id: 'tm-dlc1-01',
    pack: 'DLC 1',
    title: "Cornelia's Hope",
    grade: 'Silver',
    requirement:
      'Complete the DLC 1 finale mission Cornelia’s Hope (Ancient Chaos Shrine, BAHAMUT) against [[SPOILER:DLC 1 Final Boss|Warrior of Light]].',
    extraModeTip:
      'Extra Mode + Knight 400% unlocks this trophy cleanly—still watch out for buff-dispelling Radiant Slash if relying on Mighty Guard.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc1-02',
    pack: 'DLC 1',
    title: 'Hope and Despair',
    grade: 'Bronze',
    requirement:
      'Complete the 5-boss DLC 1 gauntlet Ebon Memories: Hope Within Despair (Tiamat → Marilith → Lich → Kraken → [[SPOILER:Final Story Boss|Darkness Manifest]]).',
    extraModeTip: 'Extra Mode allowed; focus Break Gauge damage on Tiamat Phase 2 and avoid Kraken’s Phase 1 buff-stripping grab.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc1-03',
    pack: 'DLC 1',
    title: 'Decked Out',
    grade: 'Bronze',
    requirement: 'Equip a ★4 or better accessory in the Accessory slot.',
    extraModeTip:
      'EXTRA MODE NOTE: Later patches (Ver 1.23 / Ver 1.30) relaxed Extra Mode’s launch-era ★3 drop cap and Dragon Treasure limits, though older guides still note them. If a ★4+ accessory does not drop in Extra Mode, clear one quick non-Extra Mode BAHAMUT mission or buy one with Dragon Treasures in the Exchange Shop.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc1-04',
    pack: 'DLC 1',
    title: 'Beyond Power',
    grade: 'Bronze',
    requirement: 'Unlock every panel in either the Evocation or Ultima Class Tree for any Lv. 30 job (~60 Rat Tails).',
    extraModeTip:
      'First-time BAHAMUT clears with Dragon Trials ON shower you in Rat Tails—Extra Mode still awards first-time Rat Tail rewards!',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc1-05',
    pack: 'DLC 1',
    title: 'Path of the Summoner',
    grade: 'Bronze',
    requirement:
      'Unlock the Summoner Expert Job by defeating Bahamut in Trials of the Dragon King and viewing his final Conversation with Bahamut.',
    extraModeTip:
      'You can reach the ~12,000 Dragon Treasure story gauge fast by clearing one Lv. 400 mission with high Dragon Trials in Extra Mode.',
    editionOnly: 'complete-dlc',
  },

  // =========================================================================
  // DLC 2: WANDERER OF THE RIFT MILESTONES (tm-dlc2-01 .. tm-dlc2-05)
  // =========================================================================
  {
    id: 'tm-dlc2-01',
    pack: 'DLC 2',
    title: 'Deep Delver',
    grade: 'Bronze',
    requirement: 'Complete over 30 Rift Labyrinth floors (clear Floor 30 Null Void / reach Floor 31).',
    extraModeTip:
      'EXTRA MODE IS DISABLED AT FLOOR 22+! Build a real Fused Relic setup (Dark Knight 400% + Berserker 250% + Breaker/Sage/[[SPOILER:Postgame Expert Job|Cyclic Warrior]] 600% + Liberator 600% NPCs) or clear in co-op.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc2-02',
    pack: 'DLC 2',
    title: 'Interdimensional Interference',
    grade: 'Bronze',
    requirement:
      'Defeat [[SPOILER:DLC 2 Floor 21 Boss|Death Machine]] in the Rift Labyrinth Floor 21 Null Void (completes DLC 2 story & unlocks DLC 3).',
    extraModeTip:
      'Floor 21 is the LAST Rift floor where Extra Mode is permitted—use Knight 400% + Extra Mode to clear it cleanly and unlock DLC 3.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc2-03',
    pack: 'DLC 2',
    title: 'His Name Is Cid Tonberrini',
    grade: 'Bronze',
    requirement:
      'Max out affinity with the Tonberry Blacksmith by summoning BOTH Cactuar and Tonberry from Flawless Summonstones in the Hall of the Dark Crystal and completing their Grudge Knife quest.',
    extraModeTip:
      'Unidentified Relics and Flawless Summonstones are scarce in Extra Mode—farm non-Extra Mode Rift portals on Floors 22–30 to finish this smoothly.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc2-04',
    pack: 'DLC 2',
    title: 'The Blessings of the Summoned',
    grade: 'Bronze',
    requirement:
      'Obtain Relics bearing blessings from all 12 distinct summons: Alexander, Bahamut, Carbuncle, Fenrir, Ifrit, Leviathan, Odin, Phoenix, Ramuh, Shiva, Sylph, and Titan.',
    extraModeTip:
      'Identify cursed dark-blue Relics with Arcanium at the Tonberry Blacksmith (non-Extra Mode Rift drops Relics dramatically faster).',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc2-05',
    pack: 'DLC 2',
    title: 'The Laws of the Universe Are In Chaos!',
    grade: 'Bronze',
    requirement: 'Activate the Dimension Bringer command ability (unlocked from Rift Floor 9 Null Void Gilgamesh).',
    extraModeTip:
      'NON-EXTRA MODE REQUIRED: Extra Mode permanently locks Chaosbringer active—load any non-Extra Mode mission, equip Dimension Bringer, and activate it once.',
    editionOnly: 'complete-dlc',
  },

  // =========================================================================
  // DLC 3: DIFFERENT FUTURE MILESTONES (tm-dlc3-01 .. tm-dlc3-04)
  // =========================================================================
  {
    id: 'tm-dlc3-01',
    pack: 'DLC 3',
    title: 'The Technology of Lufenia',
    grade: 'Bronze',
    requirement:
      'Use Replication at the Smithy for the first time (unlocked after clearing A Hopeful Future; costs Manikin Materials dropped by purple-plasma Manikins).',
    extraModeTip: 'Replicate a low-level armor or weapon piece first to keep Manikin Material costs minimal.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc3-02',
    pack: 'DLC 3',
    title: 'Path to a Different Future',
    grade: 'Bronze',
    requirement:
      'Defeat [[SPOILER:DLC 3 Mission 1 Boss|The Transcendent]] in A Hopeful Future (Path to Legend) and [[SPOILER:DLC 3 Secret Boss|From Hell Risen]] in Different Future (unlocks 800% Job Affinities!).',
    extraModeTip: 'Extra Mode IS re-enabled for all DLC 3 LUFENIA story missions—Knight 400% + Guns or Void Knight Runic handles Starfall & Flare mines easily.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc3-03',
    pack: 'DLC 3',
    title: 'Battle Across Time and Space',
    grade: 'Bronze',
    requirement:
      'Complete the 4-boss DLC 3 gauntlet Distant Memories: Supreme Illusions (Gilgamesh → Bahamut → [[SPOILER:DLC 1 Final Boss|Warrior of Light]] → [[SPOILER:Jack|Jack Garland]]).',
    extraModeTip: 'Extra Mode is allowed; watch out for Radiant Slash and Dark Crystal dispels if relying on extra buffs.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'tm-dlc3-04',
    pack: 'DLC 3',
    title: 'The Cycle Ends',
    grade: 'Silver',
    requirement:
      'Defeat [[SPOILER:Jack|Jack Garland]] in the True Epilogue mission Despair Advent while playing as [[SPOILER:DLC 1 Final Boss|Warrior of Light]].',
    extraModeTip:
      'Uses your currently equipped Jobs and gear (Extra Mode allowed!)—clearing unlocks the [[SPOILER:DLC 1 Final Boss|Warrior of Light]] appearance and completes the DLC 3 storyline.',
    editionOnly: 'complete-dlc',
  },
];
