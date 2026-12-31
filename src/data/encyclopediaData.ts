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
    weaknesses: 'Counter-elemental stolen projectiles (Phase 2); Break Gauge vulnerable after melee combos',
    keyAttacks: 'Blaze / Frost / Bolt imbued sword arcs, elemental orb projectiles, unblockable red-flash Soul of Chaos grab.',
    tactics:
      'Soul Shield its rhythmic greatsword sweeps to build Max MP, steal Phase 2 elemental projectiles and throw them back for instant Break chunks, and dodge backward on red-flash rushes.',
  },
  {
    id: 'boss-captain-bikke',
    name: 'Captain Bikke',
    category: 'Main Story Boss',
    mission: 'The Journey Begins (Mission 2 — Pravoka Seagrot)',
    weaknesses: 'Fire / Thunder magic; slow recovery after jumping slams',
    keyAttacks: 'Spinning axe cyclone, overhead leap slam, unblockable Brutal Tackle, Phase 2 pirate adds.',
    tactics:
      'Bait his heavy jumping slam to punish his back for guaranteed criticals; clear Phase 2 pirate reinforcements immediately with AoE spells to trigger Soul Burst MP refills.',
  },
  {
    id: 'boss-black-knight',
    name: 'Black Knight',
    category: 'Main Story Boss',
    mission: 'Audience with the Dark Elf (Mission 3 — The Western Keep)',
    weaknesses: 'Thunder / Water magic; exposed flank after mounted charges',
    keyAttacks: 'Halberd double sweep, dark shockwaves, Phase 2 Nightmare galloping charges and unblockable Stampede.',
    tactics:
      'Soul Shield his Phase 1 halberd finisher and dark waves; in Phase 2, strafe sideways against Nightmare’s galloping charges and smash his rear flank after each rear-up.',
  },
  {
    id: 'boss-elemental-core',
    name: 'Elemental Core',
    category: 'Main Story Boss',
    mission: 'Natural Distortion (Mission 4 — Refrin Wetlands)',
    weaknesses: 'Opposite element (Fire vs. Ice Core in Phase 1); high-break strikes on Fused Elemental',
    keyAttacks: 'Fireball & Blizzard streams, rotating tether beams, Phase 2 Fused Elemental Flare/Freeze bursts.',
    tactics:
      'Soul Shield Fire Core blasts and launch the stolen Instant Ability straight into the Ice Core (and vice versa); stay mobile around Fused Elemental’s sweeping lasers.',
  },
  {
    id: 'boss-chimera',
    name: 'Chimera',
    category: 'Main Story Boss',
    mission: 'A Familiar Place (Mission 5 — Crystal Mirage)',
    weaknesses: 'Stolen elemental counter-breaths; Void Knight Runic completely neutralizes Phase 2',
    keyAttacks: 'Lion’s Fire Breath, Dragon’s Ice Breath, Ram’s Lightning, poison tail whip, unblockable pounce.',
    tactics:
      'Absorb every elemental breath with Soul Shield or Void Knight Runic to fire back high-break waves while hugging its front diagonal to dodge tail whips.',
  },
  {
    id: 'boss-tiamat',
    name: 'Tiamat',
    category: 'Main Story Boss',
    mission: 'Memories of Wind (Mission 6 — The Flying Fortress)',
    weaknesses: 'Break Gauge destruction (mandatory in Phase 2!); severed heads slash Max Break',
    keyAttacks: 'Tri-Disaster, Tempest, Whirlwind, Gale Slash, Phase 2 Macro Burst (full HP heal unless Break hits 0).',
    tactics:
      'Ignore pure HP attrition in Phase 2—Tiamat’s Macro Burst heals her to 100% HP unless you deplete her Max Break Gauge! Sever heads with high-break skills and Soul Shield Whirlwind.',
  },
  {
    id: 'boss-great-malboro',
    name: 'Great Malboro',
    category: 'Main Story Boss',
    mission: 'Memories of Poison (Mission 7 — The Wicked Arbor)',
    weaknesses: 'Fire (heavy elemental weakness)',
    keyAttacks: 'Bad Breath (multi-ailment mist), Tentacle Whip, Bile Spit, unblockable Swallow charge.',
    tactics:
      'Burn it down rapidly with Firaga or Fire-enchanted Tyrant combos; sprint behind its back the moment it inhales for Bad Breath and toss stolen Bile Spit back.',
  },
  {
    id: 'boss-marilith',
    name: 'Marilith',
    category: 'Main Story Boss',
    mission: 'Memories of Fire (Mission 8 — Mount Gulg)',
    weaknesses: 'Water & Ice magic; severable tail',
    keyAttacks: 'Rapid 6-blade blitzes, Flame Gaze stare, Sword Rain, lava arena hazards, unblockable Constriction.',
    tactics:
      'Use Ninja Utsusemi shadows or rhythmic Soul Shields during her multi-hit sword flurries to spike Max MP, break her tail with Water/Ice spells, and stay out of Phase 2 magma.',
  },
  {
    id: 'boss-dragon-zombie',
    name: 'Dragon Zombie',
    category: 'Main Story Boss',
    mission: 'Phantoms of the Past (Mission 9 — Hallowed Massif)',
    weaknesses: 'Fire & Holy (Paladin Holy Fang / Firaga)',
    keyAttacks: 'Poison Breath cone, 360-degree Tail Sweep, dive slam, Phase 2 permanent poison puddles & Zombie Bite.',
    tactics:
      'Hammer its hind legs with Holy Fang or Firaga while dodging breath cones; pull it onto clean snow in Phase 2 so lingering toxic pools do not drain your Break.',
  },
  {
    id: 'boss-lich',
    name: 'Lich',
    category: 'Main Story Boss',
    mission: 'Memories of Earth (Mission 10 — Cavern of Earth)',
    weaknesses: 'Fire & Holy magic',
    keyAttacks: 'Curse (shrinks Max Break Gauge), Death, Quake, Blizzaga, Phase 2 Skeleton summons.',
    tactics:
      'Avoid Curse clouds at all costs or absorb spells with Void Knight Runic; cleave Phase 2 Skeletons for free Soul Burst MP recovery and rush Lich with Fire/Holy pressure.',
  },
  {
    id: 'boss-cray-claw',
    name: 'Cray Claw',
    category: 'Main Story Boss',
    mission: 'To Remember (Mission 11 — Ruins of Machina)',
    weaknesses: 'Lightning (severe mechanical weakness)',
    keyAttacks: 'Tail Laser, Clamp Crush, Magnet pull, spinning saw rush, unblockable Shockwave Slam.',
    tactics:
      'Coat weapons with Tyrant Enthunder or spam Thundaga to chain-stagger its mechanical limbs; dodge outward immediately whenever Phase 2 Magnet tries to reel you in.',
  },
  {
    id: 'boss-kraken',
    name: 'Kraken',
    category: 'Main Story Boss',
    mission: 'Memories of Water (Mission 12 — Sunken Shrine)',
    weaknesses: 'Lightning (severs tentacles & shreds Max Break)',
    keyAttacks: 'Buff-dispelling Phase 1 Tentacle Grab, Waterga, Ink Blind, Tidal Wave, unblockable Charge.',
    tactics:
      'Blast tentacles with Thunder magic to expose its head; ALWAYS dodge Kraken’s Phase 1 grab because it strips active buffs (including Mighty Guard and Runic Protection).',
  },
  {
    id: 'boss-iron-giant',
    name: 'Iron Giant',
    category: 'Main Story Boss',
    mission: "Schemes of the Past (Mission 13 — The Ancients' Tower)",
    weaknesses: 'Lightning & Strike weapons (Axes / Maces / Knuckles)',
    keyAttacks: 'Overhead Cleave, sweeping Grand Sword plasma arc, Gravity pull, unblockable Reaper slash.',
    tactics:
      'Exploit its slow, heavily telegraphed swings with crisp Soul Shields; roll through Phase 2 horizontal plasma sweeps rather than backpedaling into the extended tip.',
  },
  {
    id: 'boss-behemoth',
    name: 'Behemoth',
    category: 'Main Story Boss',
    mission: 'Remembering Home (Mission 14 — Vigilia Court)',
    weaknesses: 'Breakable horns (interrupts Meteor); Void Knight Runic shuts down Phase 2 beams',
    keyAttacks: 'Phase 1: Horn Charge & Meteor; Phase 2 (The Ur-Dragon King): elemental breath beams, aerial slams, unblockable Cataclysm.',
    tactics:
      'Break Behemoth’s horns early to deny Meteor, then swap to Void Knight Runic or Ninja Utsusemi against The Ur-Dragon King’s Phase 2 elemental barrages.',
  },
  {
    id: 'boss-astos',
    name: 'Astos',
    spoilerAlias: 'The Dark Elf',
    category: 'Main Story Boss',
    mission: 'The Suffering of Fools (Mission 15 — Terra Tortūra)',
    weaknesses: 'Low melee stagger resistance after teleports; Void Knight Runic absorbs Phase 1 spells',
    keyAttacks: 'Phase 1: Darkga, Flare, teleport beams; Phase 2 (Ultima Weapon Origin): sweeping Ultima lasers, Black Hole, unblockable Light of Judgment.',
    tactics:
      'Absorb Phase 1 Darkga/Flare spam with Runic to delete his Break Gauge; in Phase 2, hug Ultima Weapon Origin’s flank to outrun lasers and sprint away from Black Hole.',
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
      'In The False Warriors, punish slow overhead slams just like Bikke. In Strangers of Paradise, isolate one opponent at a time with Lightbringer and cleave aggressively for Soul Burst MP recovery.',
  },
  {
    id: 'boss-darkness-manifest',
    name: 'Darkness Manifest',
    spoilerAlias: 'Final Story Boss',
    category: 'Main Story Boss',
    mission: 'Warriors of Calamity (Mission 16 — Chaos Shrine / Dimensional Rift)',
    weaknesses: 'Clean Soul Shield windows on claw swings; Void Knight Runic against Phase 2 elemental waves',
    keyAttacks: 'Four-element Fiend sweeps (Blaze/Tsunami/Tornado/Earthquake), Soul-Shieldable dark orbs, unblockable Cataclysm dashes.',
    tactics:
      'Soul Shield its rhythmic claw slashes in Phase 1 to stockpile Max MP, then absorb Phase 2 elemental barrages with Runic before finishing its Break Gauge in Lightbringer.',
  },

  // =========================================================================
  // DLC 1 BOSSES (2)
  // =========================================================================
  {
    id: 'boss-bahamut',
    name: 'Bahamut',
    category: 'DLC 1 Boss',
    mission: 'Trials of the Dragon King (DLC 1 — Dragon’s Cave)',
    weaknesses: 'Recovery windows after dive slams; stolen Flare Breath streams',
    keyAttacks: 'Megaflare, Flare Breath, aerial claw dive, tail sweep, unblockable Crimson Dive.',
    tactics:
      'Soul Shield Flare Breath to build Max MP and counter immediately after his aerial landings; Knight 400% + Extra Mode or Breaker Zantetsuken bursts his Break Gauge cleanly.',
    editionOnly: 'complete-dlc',
  },
  {
    id: 'boss-warrior-of-light',
    name: 'Warrior of Light',
    spoilerAlias: 'DLC 1 Final Boss',
    category: 'DLC 1 Boss',
    mission: "Light of Possibility & Cornelia's Hope (DLC 1 — Ancient Chaos Shrine)",
    weaknesses: 'Punishable after Rune Saber & Bitter End; shatter Shield of Light stance with heavy Break skills',
    keyAttacks: 'Buff-dispelling Radiant Slash, Shield of Light counter stance, Rune Saber, Holy Buckler, unblockable Bitter End.',
    tactics:
      'NEVER rely blindly on Mighty Guard or Runic Protection—Radiant Slash strips active buffs! Use Knight 400% in Extra Mode or tight Soul Shield timing and break through his guard stance.',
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
    weaknesses: 'Lightning magic & high-break mechanical punishers',
    keyAttacks: 'Nuclear (massive arena blast), Hyperdrive, homing missile volleys, sweeping beams, unblockable spinning rush.',
    tactics:
      'Floor 21 is the final Rift floor allowing Extra Mode—Soul Shield missile volleys, dodge perpendicular to its unblockable spin, and punish heavily with Thunder or Breaker finishers.',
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
      'Of the 40 Base Missives, 16 unlock automatically on first-time mission loading screens and 24 are orange orbs inside Main and Side Missions. DLC 3 adds 8 bonus entries (One Spirit’s Missives I–V and [[SPOILER:DLC 3 Antagonist|Emperor Mateus]]’s redacted Missives I–III).',
    notableLocations: [
      'Missives XIV, XVIII, XXI, XXIV sit as orange orbs inside the 4 Fiend Ebon Memories side missions.',
      'Missive XXXVII (About the Author) is found inside Ebon Memories: The Soul Seeker (Terra Tortūra).',
      'Missives XXVII, XXVIII, XXXI, XXXVIII, XXXIX, and XL all appear inside Warriors of Calamity (Chaos Shrine).',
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
      'Report 9 (Report from Central) is the only non-Main-Mission report, located in postgame side mission Ebon Memories: The Warrior.',
      'Report 10 (Regarding Our Collaborator) is hidden inside A Familiar Place (Crystal Mirage).',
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
      'To Remember → Coral Memories: The Greedy (best postgame farm!); The Suffering of Fools → Indigo Memories: The Stabbed (Smith’s Hammer III!).',
    ],
  },
];
