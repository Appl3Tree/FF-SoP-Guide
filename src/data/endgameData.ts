import type { AffinityBreakpointEntry, LimitReleaseTier } from '../types/guide';

export interface FuseAndBlessingRule {
  id: string;
  title: string;
  detail: string;
  pack: 'Base Patch' | 'DLC 1' | 'DLC 2' | 'DLC 3';
  editionOnly?: 'complete-dlc';
}

export const AFFINITY_BREAKPOINTS: AffinityBreakpointEntry[] = [
  {
    id: 'aff-knight-400',
    jobAndTier: 'Knight 400%',
    bonusName: 'Invincible',
    pack: 'Base',
    effect:
      'Reduces all incoming HP damage to 0 while Lightbringer, Chaosbringer, or Dimension Bringer is active (hits drain Bringer duration instead).',
    synergy:
      'Grants permanent invincibility in Extra Mode (Armor of Light gives instant Knight 400%), though status ailments and buff-dispelling attacks still apply.',
  },
  {
    id: 'aff-dark-knight-400',
    jobAndTier: 'Dark Knight 400%',
    bonusName: 'Last Resort',
    pack: 'Base',
    effect: 'Activates all Near-Death effects permanently regardless of current HP.',
    synergy:
      'Backbone of nearly every Rift Floor 22+ build—enables permanent Near Death: Damage Dealt, Near Death: Damage Taken, and Berserker 250%.',
  },
  {
    id: 'aff-berserker-250',
    jobAndTier: 'Berserker 250%',
    bonusName: 'Savage Awakening',
    pack: 'Base',
    effect: 'Grants automatic Protect and Shell while Near Death (does not stack with White Magic Protect/Shell on updated versions).',
    synergy: 'Pair with Dark Knight 400% for permanent, undispellable Protect and Shell without spending MP.',
  },
  {
    id: 'aff-berserker-600',
    jobAndTier: 'Berserker 600%',
    bonusName: 'Memories of a Berserker',
    pack: 'DLC 2',
    effect: 'Automatically triggers a full-duration Lightbringer every time you Soul Burst an enemy.',
    synergy: 'Core sustain engine for mobbing and Breaker Zantetsuken boss-rush loops in Rift Labyrinth Floors 22–100+.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'aff-void-knight-400',
    jobAndTier: 'Void Knight 400% / 600%',
    bonusName: 'Power of Void / Memories of a Void Knight',
    pack: 'Base',
    effect:
      '400%: Command Ability MP Cost -34% (cuts MP cost by ~25% on its own under the updated cost formula, including Bringers). 600% (DLC 2): Permanent Haste whenever Max MP >= 400.',
    synergy: 'Essential for Infinite Lightbringer loops and cutting Dimension Bringer / Chaosbringer activation cost.',
  },
  {
    id: 'aff-paladin-400',
    jobAndTier: 'Paladin 400%',
    bonusName: 'Holy Light',
    pack: 'Base',
    effect: 'Grants complete immunity to all status ailments (Poison, Curse, Slow, Paralysis, Petrification, Silence).',
    synergy: 'Mandatory comfort tier for high Dragon Trial modifiers, Battle on the Big Bridge, and Rift Labyrinth ailment portals.',
  },
  {
    id: 'aff-monk-400',
    jobAndTier: 'Monk 400% / 600%',
    bonusName: 'Mantra / Memories of a Monk',
    pack: 'Base',
    effect:
      '400%: Max HP +50%. 600% (DLC 2): Adds non-elemental defense-ignoring bonus damage scaling off Max HP on physical attacks.',
    synergy: 'Strong on tanky Rift Floor 22+ setups and synergizes with Sentinel / Mighty Guard survivability.',
  },
  {
    id: 'aff-samurai-600',
    jobAndTier: 'Samurai 600%',
    bonusName: 'Memories of a Samurai',
    pack: 'DLC 2',
    effect: 'Triggering any Combo Ability Effect also triggers all "On Successful Parry" effects.',
    synergy:
      'Pair with Samurai 400% (guaranteed critical hit on parry) and Parry: MP Recovery Master Points for effortless infinite MP during combos.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'aff-tyrant-400',
    jobAndTier: 'Tyrant 400%',
    bonusName: 'Enlightenment',
    pack: 'Base',
    effect: 'Every attack against an enemy afflicted with any status ailment (including elemental vulnerability) is a guaranteed critical hit.',
    synergy: 'Pairs explosively with Tyrant Enchant, Hunter Analyze, or Sage spells + Critical: MP Recovery and Critical Break Damage.',
  },
  {
    id: 'aff-liberator-600',
    jobAndTier: 'Liberator 600%',
    bonusName: 'Memories of a Liberator',
    pack: 'DLC 2',
    effect:
      'Shares ~12% of the wearer’s base stats (Strength, Agility, Stamina, Intellect, Spirit, Luck) with all party members (stacks across multiple allies; 400% shares Potions & revives allies).',
    synergy: 'Strongest support affinity for BOTH AI party companions—stack high Summon Blessing stats + Liberator 600% on allies to supercharge Jack.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'aff-evoker-120',
    jobAndTier: 'Evoker 120% / 400%',
    bonusName: 'Soul Shield MP Share / Clear Mind',
    pack: 'DLC 1',
    effect:
      '120%: Soul Shield restores ally MP (+30%; also restores caster MP when triggered via [[SPOILER:Postgame Expert Job|Cyclic Warrior]] 600%). 400%: Recovers ~10 MP/sec while at Max HP.',
    synergy: 'Key battery inside the Infinite Lightbringer loop alongside Void Knight 400% and Leviathan Blessing.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'aff-summoner-400',
    jobAndTier: 'Summoner 400% / 600%',
    bonusName: 'Trance Soul / Memories of a Summoner',
    pack: 'DLC 1',
    effect:
      '400%: Successful Soul Shield extends active buff durations by ~10% (non-Bringer buffs). 600% (DLC 2): Doubles the potency of your Primary Summon Blessing.',
    synergy: 'Doubles Bahamut (+40 stats), Ifrit (+60% damage), or Leviathan (double Soul Shield MP) and extends buffs via [[SPOILER:Postgame Expert Job|Cyclic Warrior]] 600%.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'aff-breaker-400',
    jobAndTier: 'Breaker 400% / 600%',
    bonusName: 'Shadowbreaker / Memories of a Breaker',
    pack: 'Base',
    effect:
      '400%: Soul Bursting enemies increases damage dealt (stacks up to 5x for 20 seconds). 600% (DLC 2): Successful Soul Shield stacks Strength up to 20x (~+30 Strength).',
    synergy: 'Cornerstone of one-shot Zantetsuken / Shin-Zantetsuken boss-deletion builds across Rift Floors 22–100+.',
  },
  {
    id: 'aff-cyclic-warrior-250',
    jobAndTier: '[[SPOILER:Postgame Expert Job|Cyclic Warrior]] 250% / 600%',
    bonusName: 'Soul of Chaos Regen / Infinite Bringer Engine',
    pack: 'Base',
    effect:
      '250%: Gradually restores Max MP up to 200 (100 every 10s). 600% (DLC 2 Rift F13+): Activating any Bringer triggers all "On Successful Soul Shield" effects.',
    synergy:
      'Unlocks the premier Rift F22+ Infinite Lightbringer loop when combined with Void Knight 400%, Evoker 120%, Summoner 400%/600%, and Leviathan Blessing.',
  },
];

export const LIMIT_RELEASE_TIERS: LimitReleaseTier[] = [
  {
    stage: 'Base Story (Story / Action / Hard)',
    maxJobLevel: 'Lv. 30',
    missionCap: 'Mission Lv. ~130',
    source: 'Default cap; grants enough Job Points to complete the entire base Job Tree (5 base Master Points unlocked at Lv. 30).',
  },
  {
    stage: 'Base Postgame: CHAOS Difficulty',
    maxJobLevel: 'Lv. 99 (30 → 55 → 80 → 99)',
    missionCap: 'Mission Lv. 300',
    source: '3 Limit Releases per job from first-time clear rewards on CHAOS Main Missions (up to Mission Lv. 280); higher clears auto-grant lower releases.',
  },
  {
    stage: 'DLC 1: BAHAMUT Difficulty',
    maxJobLevel: 'Lv. 150 (120 → 135 → 150)',
    missionCap: 'Mission Lv. 400',
    source: 'World-map Main Missions on BAHAMUT difficulty (up to Mission Lv. ~350–370) plus the Bahamut Exchange Shop (Dragon Treasures).',
    editionOnly: 'complete-dlc',
  },
  {
    stage: 'DLC 2: GILGAMESH & Rift F1–100',
    maxJobLevel: 'Lv. 200',
    missionCap: 'Mission Lv. 500',
    source: 'Arcanium Chests inside the Hall of the Dark Crystal (opened with Arcanium Powder/Elixirs/Crystals) and Bahamut Exchange Shop.',
    editionOnly: 'complete-dlc',
  },
  {
    stage: 'DLC 3: LUFENIA & Rift F1–100',
    maxJobLevel: 'Lv. 250',
    missionCap: 'Mission Lv. 500',
    source: 'Lufenian Limit Releases in the Bahamut Exchange Shop plus Rift Labyrinth Floors 1–100 Arcanium Chests (DLC 3 jobs Marksman/Hunter/Gambler get 200→250 via Rift chests).',
    editionOnly: 'complete-dlc',
  },
  {
    stage: 'DLC 3: Rift Labyrinth Floor 101+',
    maxJobLevel: 'Lv. 300 (270 → 285 → 300)',
    missionCap: 'Lv. 500+ (Trial Scaling)',
    source: 'Final 3 Limit Releases per job (250 → 270 → 285 → 300) drop exclusively from Arcanium Chests on Rift Labyrinth Floor 101 and above.',
    editionOnly: 'complete-dlc',
  },
];

export const FUSE_AND_BLESSING_RULES: FuseAndBlessingRule[] = [
  {
    id: 'rule-class-trees',
    pack: 'DLC 1',
    title: 'Evocation (Blue) vs. Ultima (Purple) Class Trees',
    detail:
      'Unlocked via Conversations with Bahamut after earning your first Rat Tail on BAHAMUT difficulty (~60 Rat Tails maxes one branch on any Lv. 30 job for Beyond Power). Each job gains two subclasses that alter its signature Job Action, add +6 Master Points, +18% Status Ailment Resistance, and +40% Elemental Vulnerability Resistance, and sum gear subclass affinity toward Ranked Chaos Effects.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'rule-chaos-effects',
    pack: 'DLC 1',
    title: 'Chaos Effects Scaling (1.5x Yellow → 1.8x–4.5x Ranks I–X)',
    detail:
      'Standard smithed stats = 1.0x. Unranked yellow Chaos Effects = 1.5x. Ranked Ultima (purple) and Evocation (blue) Chaos Effects scale by +0.3x per rank from Rank I (1.8x) to Rank V (3.0x) up to Rank X (4.5x, dropping around Rift Floor 200+). Activating Rank X requires >= 2,500% total Ultima or Evocation affinity across gear + Rift Piscodaemon monster bonus (up to +900%).',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'rule-extra-mode-caveats',
    pack: 'Base Patch',
    title: 'Extra Mode Limits & Cutoff Rules',
    detail:
      'Extra Mode does NOT disable trophies on CHAOS/BAHAMUT/GILGAMESH/LUFENIA. Later patches (Ver 1.23 / Ver 1.30) relaxed its launch-era ★3 drop cap and Dragon Treasure restrictions (though non-Extra Mode runs or the Exchange Shop remain the safest fallback for Decked Out), while it still disables itself permanently at Rift Labyrinth Floor 22+ (blocking Deep Delver & Extradimensional Gift) and locks Chaosbringer on (blocking manual Dimension Bringer).',
  },
  {
    id: 'rule-smithy-fuse',
    pack: 'DLC 2',
    title: 'Smithy Fuse (DLC 2) & Maximum Gear Affinity Caps',
    detail:
      'Unlocked at Rift Floor 3 (Tonberry Blacksmith). Fuse destroys a same-slot Material piece to transfer Job Affinities (base/Ultima/Evocation), Weapon Abilities, and Special/Chaos Effects onto your Base piece using Job Crests, Rat Tails, and Anima Crystals (keep item levels within ~5 levels for low Anima Crystal costs). Max gear affinities: 1H/single armor = 250% (190%+60%), Shields = 77% (57%+20%), 2H Weapons = 350% (270%+80%), 2-Slot Armor = 557% (437%+120%).',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'rule-summon-blessing-base',
    pack: 'DLC 2',
    title: 'CRITICAL: Summon Blessing Base-Item Rule (Cannot Transfer!)',
    detail:
      'You CANNOT transfer or change a Summon Blessing onto a different item via Fuse! Always start with a Relic carrying your target Summon Blessing as the BASE item, then Fuse your desired Job Affinities and Chaos Effects onto it. Fusing another Relic with the EXACT SAME Summon Blessing and a higher % upgrades the Base item’s Blessing % (up to 999% per slot, multiplying base job stats even when not set as Primary).',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'rule-12-summons',
    pack: 'DLC 2',
    title: 'All 12 Summon Blessings Roster',
    detail:
      'Identified from cursed Relics via Arcanium at the Tonberry Blacksmith: Alexander, Bahamut, Carbuncle, Fenrir, Ifrit, Leviathan, Odin, Phoenix, Ramuh, Shiva, Sylph, and Titan. Holding Relics covering all 12 distinct summons unlocks The Blessings of the Summoned; standout Primary Blessings include Leviathan (Soul Shield MP recovery), Ifrit (+damage), Bahamut (+all stats on Soul Shield), and Phoenix (auto-reraise).',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'rule-replication',
    pack: 'DLC 3',
    title: 'Smithy Replication & Manikin Materials (DLC 3)',
    detail:
      'Unlocked after clearing A Hopeful Future on LUFENIA difficulty. Defeating purple-plasma Manikins drops Manikin Materials, which substitute for standard Smithy materials (not Rift Identification) and power Replication to duplicate perfected gear—including its Chaos Effects and Summon Blessing—for allies or alternate builds (unlocks The Technology of Lufenia).',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'rule-800-affinity',
    pack: 'DLC 3',
    title: '10 Affinity Tiers & 800% Essence Scaling (DLC 3)',
    detail:
      'Base tiers: 20% / 30% / 50% / 80% / 120% / 160% / 250% / 400%. DLC 2 Rift Floor 13 adds 600% (doubles Wisdom stats + Memories passive). Clearing Different Future unlocks 800% ([Job]’s Essence), which scales base stats continuously past 800% (up to 1,500%+ via Lv. 300 Master Points and Fused Relics).',
    editionOnly: 'complete-dlc',
  },
];
