import type { ArchiveCollectionSummary, BestiaryEntry } from '../types/guide';

export const BESTIARY_ENTRIES: BestiaryEntry[] = [
  // =========================================================================
  // 16 MAIN MISSION BOSSES + 1 CORNELIA INTERLUDE BOSS ENTRY (17 BASE)
  // =========================================================================
  {
    id: 'boss-chaos-advent',
    name: 'Chaos Advent',
    spoilerAlias: 'Chaos Shrine Boss',
    category: 'Main Story Boss',
    mission: "Illusion at Journey's End (Mission 1 — Chaos Shrine)",
    weaknesses: 'Holy (reported; not confirmed across all guides). Water douses Firebringer and Fire melts Ice Sword.',
    keyAttacks: 'Blaze, Firebringer, Inferno, Ice Sword, Stinger II, Blizzaga, and unblockable Fiery Hold.',
    tactics:
      'Soul Shield Blaze and save the Instant Ability for Phase 2. When Ice Sword forms, return Blaze to melt the blade and punish the opening. Dodge Fiery Hold to the side.',
  },
  {
    id: 'boss-captain-bikke',
    name: 'Captain Bikke',
    category: 'Main Story Boss',
    mission: 'The Journey Begins (Mission 2 — Pravoka Seagrot)',
    weaknesses: 'No consistent elemental weakness; long recovery after axe slams',
    keyAttacks: 'Assist, Rush, Upheaval, Moon Slash, Spin, Molotov, and unblockable Yo Ho Ho! grab.',
    tactics:
      'One phase. Assist calls pirates in numbers that vary with party size; Rush orders the active pirates to attack. Soul Burst the adds for MP, avoid the red grab, and punish Bikke after an axe slam or Spin.',
  },
  {
    id: 'boss-black-knight',
    name: 'Black Knight',
    category: 'Main Story Boss',
    mission: 'Audience with the Dark Elf (Mission 3 — The Western Keep)',
    weaknesses: 'Earth and Strike while mounted; Wind against summoned phantoms',
    keyAttacks: 'Mounted: Rush, Squash, Hind Leg Kick and Trample. On foot: Windstorm, spear combos and Summon Phantoms.',
    tactics:
      'Fight the mount from its flank and use stolen Trample to exploit its Earth weakness. Once the knight dismounts, steal Windstorm and send it through the copies before their unblockable rush.',
  },
  {
    id: 'boss-elemental-core',
    name: 'Elemental Core',
    category: 'Main Story Boss',
    mission: 'Natural Distortion (Mission 4 — Refrin Wetlands)',
    weaknesses: 'Fire and Water spirits can be hurt by each other’s stolen attacks',
    keyAttacks: 'Scorching Flames, Bubble Nova, Dance of Death; then Splatter, Conflict, Crack and Eagle’s Talon.',
    tactics:
      'Steal Scorching Flames to hit Lahamu (Water) or Bubble Nova to hit Lahmu (Fire). Deplete one spirit to drop the Core. Once fused, avoid the puddles before Conflict detonates them; use stolen Crack to make space.',
  },
  {
    id: 'boss-chimera',
    name: 'Chimera',
    category: 'Main Story Boss',
    mission: 'A Familiar Place (Mission 5 — Crystal Mirage)',
    weaknesses: 'Breakable snake tail, wings and Phase 2 heads',
    keyAttacks: 'Dark Cannon, Thundara, Silencing Stare, Earthbreaker, Flame Breath, Dragon Bite and Deadly Chorus.',
    tactics:
      'Slash the tail to disable its attacks until Regenerate. Steal Dark Cannon at range, then punish the stagger. In Phase 2, stay out of the combined breaths or steal the goat’s Flame Breath; target the new heads to disable them.',
  },
  {
    id: 'boss-tiamat',
    name: 'Tiamat',
    category: 'Main Story Boss',
    mission: 'Memories of Wind (Mission 6 — The Flying Fortress)',
    weaknesses: 'Ice, Slash on heads, and a falling max Break cap as heads are severed',
    keyAttacks: 'Tempest, Macro Burst (beam volley), Tri-Disaster and Phase 2 Regenerate (HP and heads).',
    tactics:
      'Keep hitting the clustered heads and use stolen Tempest or Runic counters. Regenerate restores health and heads in Phase 2, so aim for a Break Gauge finish.',
  },
  {
    id: 'boss-great-malboro',
    name: 'Great Malboro',
    category: 'Main Story Boss',
    mission: 'Memories of Poison (Mission 7 — The Wicked Arbor)',
    weaknesses: 'Fire; breakable tentacle arms reduce max Break',
    keyAttacks: 'Ensnare, Bite, Sticky Goo, Innate Regeneration; then Tongue Tied, Roll, Regenerate and Really Bad Breath.',
    tactics:
      'Use Fire and break the arms during the opening after Bite or the last underground Ensnare strike. Sticky Goo buffs its defenses and Innate Regeneration heals. Phase 2 starts armless with tongue attacks and Roll; dodge Tongue Tied and be ready to break the arms again after they regrow. Soul Shield its purple Saliva attack to steal it as an Instant Ability.',
  },
  {
    id: 'boss-marilith',
    name: 'Marilith',
    category: 'Main Story Boss',
    mission: 'Memories of Fire (Mission 8 — Mount Gulg)',
    weaknesses: 'Water; breaking the tail causes a knockdown',
    keyAttacks: 'Raining Swords, Rakshasa Slash, Asura, Stone Gaze; then Flaming Fury and Inferno.',
    tactics:
      'Guard or dodge the multi-sword strings and Soul Shield the delayed last slash of Asura to steal it. Punish the tail after a slam to work toward a knockdown. Use Void Knight’s Runic for flame-phase magic instead of taking fire chip through normal guard.',
  },
  {
    id: 'boss-dragon-zombie',
    name: 'Dragon Zombie',
    category: 'Main Story Boss',
    mission: 'Phantoms of the Past (Mission 9 — Hallowed Massif)',
    weaknesses: 'Holy; breakable head and Phase 2 wing bones',
    keyAttacks: 'Poison Breath, Venomous Spin, Deadly Stomp, Spike Tail; then Lecherous Dive and Icefall.',
    tactics:
      'Use Holy from the flank and clear poison puddles with Dia spells. Keep moving when it burrows in Phase 2 and break the wing bones to cut off attacks such as Icefall.',
  },
  {
    id: 'boss-lich',
    name: 'Lich',
    category: 'Main Story Boss',
    mission: 'Memories of Earth (Mission 10 — Cavern of Earth)',
    weaknesses: 'Wind and Holy',
    keyAttacks: 'Curse, Call of the Underworld, Earthquake, Flare, Bindga; then Putrid Ground and Terrifying Embrace.',
    tactics:
      'Stay near Lich during long casts; Soul Shield Curse or Flare to steal it. In Phase 2, cast Aero from outside Putrid Ground and sidestep Terrifying Embrace rather than overcommitting to melee.',
  },
  {
    id: 'boss-cray-claw',
    name: 'Cray Claw',
    category: 'Main Story Boss',
    mission: 'To Remember (Mission 11 — Ruins of Machina)',
    weaknesses: 'Lightning; Strike damage to the claws can cause a knockdown',
    keyAttacks: 'Attraction Field, Wave Cannon, Missile Barrage, Rocket Scissors and Giga-Graviton.',
    tactics:
      'Strike the claws from the side or use Lightning. Steal Missile Barrage; get away from the Phase 1 Attraction Field before Wave Cannon follows. In Phase 2, run out of the Giga-Graviton field before the slam.',
  },
  {
    id: 'boss-kraken',
    name: 'Kraken',
    category: 'Main Story Boss',
    mission: 'Memories of Water (Mission 12 — Sunken Shrine)',
    weaknesses: 'Lightning and breakable face tentacles',
    keyAttacks: 'Resentful Embrace (buff-dispelling grab), Water Laser, Inky Envy; then Nova Splash and Tsunami.',
    tactics:
      'Attack the face tentacles with Lightning and dodge Phase 1’s red grab to keep your buffs. In the Sunken Shrine arena, save an electrical container to force Kraken to surface before Phase 2 Tsunami.',
  },
  {
    id: 'boss-iron-giant',
    name: 'Iron Giant',
    category: 'Main Story Boss',
    mission: "Schemes of the Past (Mission 13 — The Ancients' Tower)",
    weaknesses: 'Lightning; damage to the arms can stagger it',
    keyAttacks: 'Savage Blade, Great Wheel, elemental blade enchantments; then Spiral Rush, Electric Body and Thunderbolt.',
    tactics:
      'Soul Shield the slow sword hits, then punish Savage Blade’s recovery. Phase 2 is swordless; evade the spins, steal Thunderbolt and return it for Lightning damage.',
  },
  {
    id: 'boss-behemoth',
    name: 'Behemoth',
    category: 'Main Story Boss',
    mission: 'Remembering Home (Mission 14 — Vigilia Court)',
    weaknesses: 'Strike attacks can break the Ur-Dragon King’s crystal hide',
    keyAttacks: 'Comet, Meteor, Lightning and Rush; then Soulshot, Soulpillar and Megaflare.',
    tactics:
      'Fight from the flank and move through the Meteor sequence; steal Comet with Soul Shield. When the Ur-Dragon King stands to charge Megaflare, stagger it before the cast or leave the beam’s path.',
  },
  {
    id: 'boss-astos',
    name: 'Astos',
    spoilerAlias: 'The Dark Elf',
    category: 'Main Story Boss',
    mission: 'The Suffering of Fools (Mission 15 — Terra Tortūra)',
    weaknesses: 'Vulnerable after the dark cloak breaks until Dark Matter restores it',
    keyAttacks: 'Phase 1: Dark Thrust, Dark Flare and Dark Matter. Phase 2: Energy Emission, Antimatter, Flare Star and Ultima Origin.',
    tactics:
      'Use Soul Shield or Runic on Phase 1 spells and keep pressure on the cloak. In Phase 2, a purple ring warns of Flare Star at range or Ultima Origin around the boss; move out before resuming your attack.',
  },
  {
    id: 'boss-cornelia-interludes',
    name: 'Party Companions / The Possessed',
    spoilerAlias: 'Cornelia Interlude Bosses',
    category: 'Main Story Boss',
    mission: 'The False Warriors & Strangers of Paradise (Cornelia Interludes)',
    weaknesses: 'Single-target focus & Soul Shield parries against humanoid weapon combos',
    keyAttacks:
      'The False Warriors: dark-infused axe/pirate swings; Strangers of Paradise: coordinated melee, magic, and ranged pressure from [[SPOILER:Cornelia Interlude Bosses|Party Companions]].',
    tactics:
      'In The False Warriors, punish slow overhead slams and stay out of the axe’s dark pillar. There are no summoned pirates. In Strangers of Paradise, the final encounter is scripted; attack and Soul Burst each target to progress.',
  },
  {
    id: 'boss-darkness-manifest',
    name: 'Darkness Manifest',
    spoilerAlias: 'Final Story Boss',
    category: 'Main Story Boss',
    mission: 'Warriors of Calamity (Mission 16 — Chaos Shrine)',
    weaknesses: 'Short punish windows after committed melee and spell attacks',
    keyAttacks: 'Furious Flame, Malicious Water, Odious Wind and Dread Earth; then Condemn, Ruin, Anguished Shadows and unblockable Chaos.',
    tactics:
      'Read the glowing hand and Soul Shield its four elemental projectiles in Phase 1. Phase 2 replaces the elements with dark attacks; step away when Chaos cracks the floor. The story fight gives you unlimited Break and free abilities again in Phase 2, unlike The Guided refight.',
  },

  // =========================================================================
  // DLC 1 BOSSES (2)
  // =========================================================================
  {
    id: 'boss-bahamut',
    name: 'Bahamut',
    category: 'DLC 1 Boss',
    mission: 'Trials of the Dragon King (DLC 1 — Dragon’s Cave)',
    weaknesses: 'Recovery when replenishing blades or charging the next Flare tier',
    keyAttacks: 'Dragon Blade, Ultima Blade, Overdrive, Flare Breath; then Megaflare, Gigaflare and unblockable Exaflare.',
    tactics:
      'Steal Dragon Blade or Ultima Blade with Soul Shield. In Phase 1, rush him when the blades are spent; in Phase 2, stagger him while he gathers power to stop the Flare upgrades.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'boss-warrior-of-light',
    name: 'Warrior of Light',
    spoilerAlias: 'DLC 1 Final Boss',
    category: 'DLC 1 Boss',
    mission: "Light of Possibility & Cornelia's Hope (DLC 1 — Ancient Chaos Shrine)",
    weaknesses: 'Stolen Radiant Slash dispels Divine Protection; punish after a missed Shining Wave',
    keyAttacks: 'Buff-dispelling Radiant Slash, Shield of Light, Shining Saber and unblockable Shining Wave.',
    tactics:
      'In Cornelia’s Hope, use Soul Shield when he jumps back to cast Radiant Slash. In Phase 2, don’t trade into Shield of Light; dodge its Shining Saber follow-up or Soul Shield it, then punish.',
    editionOnly: 'complete-dlc',
  },

  // =========================================================================
  // DLC 2 RIFT BOSSES (2)
  // =========================================================================
  {
    id: 'boss-gilgamesh',
    name: 'Gilgamesh',
    category: 'DLC 2 Rift Boss',
    mission: 'Rift Labyrinth Null Voids (F3–F18) & Chaos Rift - Battle on the Big Bridge',
    weaknesses: 'Paladin 400% nullifies Big Bridge ailments; predictable recovery after Jump & Zantetsuken',
    keyAttacks: 'Zantetsuken, Jump, Missile, Excalibur/Masamune multi-weapon flurries, heavy status ailments on Big Bridge.',
    tactics:
      'Bring Paladin 400% (ailment immunity) on Battle on the Big Bridge; punish his landing after Jump and his sheath delay after Zantetsuken.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'boss-death-machine',
    name: 'Death Machine',
    spoilerAlias: 'DLC 2 Floor 21 Boss',
    category: 'DLC 2 Rift Boss',
    mission: 'Rift Labyrinth Floor 21 Null Void (DLC 2 Story Finale)',
    weaknesses: 'Strike between its legs for a knockdown when it stops to launch rockets',
    keyAttacks: 'Machine guns, rocket volleys and charges; melee and a dark projectile in Phase 2.',
    tactics:
      'Floor 21 still allows Extra Mode. Punish the stationary rocket volley; after the arms break, move off the line of the jaws as soon as it winds up its multi-hit projectile.',
    editionOnly: 'complete-dlc',
  },

  // =========================================================================
  // DLC 3 BOSSES (5)
  // =========================================================================
  {
    id: 'boss-omega',
    name: 'Omega',
    spoilerAlias: 'DLC 3 Mid-Boss',
    category: 'DLC 3 Boss',
    mission: 'A Hopeful Future (DLC 3 — Edge of Space-Time / Central)',
    weaknesses: 'Lightning magic; side flanks during Wave Cannon windup',
    keyAttacks: 'Wave Cannon, Atomic Ray, Mustard Bomb, Flamethrower, unblockable Rocket Punch / Rush.',
    tactics:
      'Circle to its flank the moment Wave Cannon charges, melt its mechanical frame with Thunder or Guns (Hunter Analyze), and watch out for Mustard Bomb burns.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'boss-the-transcendent',
    name: 'The Transcendent',
    spoilerAlias: 'DLC 3 Mission 1 Boss',
    category: 'DLC 3 Boss',
    mission: 'A Hopeful Future (DLC 3 — Edge of Space-Time / Central)',
    weaknesses: 'Ranged Guns / Magic during floating laser phases; punish teleport recoveries',
    keyAttacks: 'Dimensional laser webs, Manikin energy spears, wide arena sweeps, unblockable space-time rifts.',
    tactics:
      'Stay mobile to avoid overlapping laser grids; Marksman/Hunter Guns or Void Knight Runic lets you maintain constant Break pressure without chasing teleports.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'boss-from-hell-risen',
    name: 'From Hell Risen',
    spoilerAlias: 'DLC 3 Secret Boss',
    category: 'DLC 3 Boss',
    mission: 'Different Future (DLC 3 — Alternate Timeline Finale)',
    weaknesses: 'Relentless aggression to interrupt trap setups; Void Knight Runic devours Flare mines',
    keyAttacks: 'Starfall (giant meteor), homing Flare mines, Dreary Cell lightning traps, unblockable Hellish Gale.',
    tactics:
      'Do not play passively—letting [[SPOILER:DLC 3 Secret Boss|From Hell Risen]] layer Flare mines and Starfall floods the arena. Rush him with Runic, Breaker, or Guns (Extra Mode allowed) to unlock 800% Affinity!',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'boss-light-of-order',
    name: 'Light of Order',
    spoilerAlias: 'DLC 3 Mission 3 Boss',
    category: 'DLC 3 Boss',
    mission: 'Hope Advent (DLC 3 — Edge of Space-Time)',
    weaknesses: 'Punishable after Radiant Slash and aerial sword plunges',
    keyAttacks: 'Empowered buff-dispelling Radiant Slash, Shield of Light parries, holy shockwaves, unblockable Bitter End.',
    tactics:
      'Treat this as an accelerated rematch of [[SPOILER:DLC 1 Final Boss|Warrior of Light]]—dodge Radiant Slash cleanly if using active buffs and burst his Break Gauge right after his plunging sword strikes.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'boss-jack-garland',
    name: 'Jack Garland',
    spoilerAlias: 'DLC 3 Epilogue Boss',
    category: 'DLC 3 Boss',
    mission: 'Despair Advent & Distant Memories: Supreme Illusions (DLC 3 True Epilogue)',
    weaknesses: 'Recovery after greatsword slams & elemental Chaosbringer casts',
    keyAttacks: 'Buff-dispelling Dark Crystal, Soul of Chaos greatsword combos, four-element slams, unblockable Soul Burst rush.',
    tactics:
      'You fight using your own equipped Jobs and gear (Extra Mode allowed!). Respect Dark Crystal’s buff dispel, parry/dodge his heavy greatsword swings, and unload Dimension Bringer or Zantetsuken during post-combo pauses.',
    editionOnly: 'complete-dlc',
  },
];

export const ARCHIVE_COLLECTIONS: ArchiveCollectionSummary[] = [
  {
    id: 'archive-fools-missives',
    title: "Fool's Missives (Base I–XL + DLC 3 Bonus)",
    count: '40 Base + 8 DLC 3 (48 Total)',
    trophyRequired: 'No (0 trophies — optional lore, 0 permanently missable)',
    details:
      'Of the 40 Base Missives, 17 unlock on mission entry and 23 must be picked up as orange orbs in Main and Side Missions. DLC 3 adds 8 bonus entries: One Spirit’s Missives I–V (Concerning Myself, My Role, To Guide to the Seat of Divinity, The Lufenians, The Edge of Space Time) and [[SPOILER:DLC 3 Antagonist|Emperor Mateus]]’s redacted ████’s Missives I–III ([[SPOILER:Missive I Subject|Garland]], The Power of Chaos, Crystals).',
    notableLocations: [
      'Missive IV is on the short wooden ship bridge in The Believer; XXXII is in the small side room with two Flan Princesses off the long hall in The Avenger.',
      'Missives XIV, XVIII, XXI and XXIV are directly ahead at the starts of the Wind, Fire, Earth and Water Ebon Memories refights. XXXVII is at the start of The Soul Seeker.',
      'Warriors of Calamity: XXXIX is past the first Cube, XXVII and XXXI are in the Temple of the Dead, XXXVIII is in the Shrine of Bygone Light, XXVIII is on the fallen pillar, and XL is at the Tower of Fate stairs.',
      'DLC 3 — ████’s Missive III (Crystals) [Confirmed]: Inside Different Future, lose once to [[SPOILER:DLC 3 Secret Boss|From Hell Risen]] and retry; check beside the retry Cube (some players see it added directly to the battle tips log).',
      'DLC 3 — One Spirit’s Missive III [Reported, unconfirmed]: Behind the wall to the right of the second Cube in A Hopeful Future (Edge of Space-Time, Lufenia). The other 6 DLC 3 missives (One Spirit’s I, II, IV, V and ████’s I, II) have no confirmed room locations across English or Japanese guides.',
    ],
  },
  {
    id: 'archive-lufenian-reports',
    title: 'Lufenian Reports',
    count: '10 Base Reports (Separate Archive Category)',
    trophyRequired: 'No (0 trophies — optional lore, 0 permanently missable)',
    details:
      'All 10 Lufenian Reports are collected exclusively as orange orbs: 9 inside Main Missions and 1 inside the postgame side mission Ebon Memories: The Warrior. Fully replayable via Mission Select at any time.',
    notableLocations: [
      'Reports 5 & 6 sit behind the White Card Key and Black Card Key security doors inside Memories of Water (Sunken Shrine).',
      'Report 9 (Report from Central) is directly ahead before the waves start in Ebon Memories: The Warrior, at the postgame map node north of Chaos Shrine.',
      'Report 10 (Regarding Our Collaborator) is just past the final Dark Vent in The Conduit in A Familiar Place (Crystal Mirage).',
    ],
  },
  {
    id: 'archive-memory-mementos',
    title: 'Memory Mementos (Hidden Purple Orbs)',
    count: '7 Purple Orbs (Base Campaign)',
    trophyRequired: 'YES — Mandatory to unlock all 24 Base Side Missions for Strangers’ Memories (Gold)!',
    details:
      'Dark-purple orbs tucked along off-path detours inside 7 specific Main Missions. Touching a Purple Orb unlocks its hidden Side Mission permanently—you do not even need to finish the Main Mission afterward.',
    notableLocations: [
      'Natural Distortion → Bound by Crimson Memories; A Familiar Place → Scarlet Memories: The Savior.',
      'Memories of Poison → Indigo Memories: The Humiliated; Memories of Fire → Indigo Memories: The Deceived; Memories of Earth → Azure Memories: The Stymied.',
      'To Remember → Coral Memories: The Greedy (repeatable Trident chest objective); The Suffering of Fools → Indigo Memories: The Stabbed (Smith’s Hammer III).',
    ],
  },
];
