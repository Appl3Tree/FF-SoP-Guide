# Specification — Stranger of Paradise: Final Fantasy Origin (`FF-SoP-Guide`)

## 1. Visual Design Direction
- **Theme Identity:** *Chaos Shrine Shattered Crystal & Soul-Burst Ember* — dark obsidian metallic cards with molten Soul-Burst crimson, Lufenian fractured violet, and forged amber accents in Dark Mode (`Chaos Obsidian`), paired with crisp `Cornelian Stone Daylight` Light Mode.
- **WCAG AA Invariant:** Every foreground/background pair (including `.sop-skip-link`, `.btn-primary`, `.tab-pill-active`, and stacked `.spoiler-chip`) engineered `>= 5.3:1` in both themes.
- **Typography:** Self-hosted `@fontsource/cinzel` (display), `@fontsource/inter` (body), `@fontsource/jetbrains-mono` (Mission Levels, Affinity %, Rift Floors, Limit Releases).

## 2. Edition & Playstyle Lenses
- **Edition Lens:** `complete-dlc` (Base Game + All 3 Season Pass DLCs: *Trials of the Dragon King*, *Wanderer of the Rift*, *Different Future* — 83 Trophies, 35 Jobs, 10 Weapons, Rift Labyrinth) vs `base-only` (Base Game — 46 Trophies, 28 Jobs, 8 Weapons, CHAOS Lv. 200).
- **Playstyle Mode:** `completionist` (Full 100% Platinum/83 Achievements + Rift Floor 30+ & 35 Jobs) vs `story` (Main Story + Extra Mode Fast-Track).

## 3. Navigation & 3 Bespoke Inline SVGs
- **8 Views:** `Chaos Shrine Hub`, `Campaign & 3 DLCs`, `24 Side Missions & 7 Orbs`, `35 Jobs & 10 Weapons`, `Builds, Fuse & Rift`, `Bosses & Archives`, `83 Trophies & DLCs`, `Chaos Log`.
- **3 Verified Custom Inline SVGs:**
  1. `ChaosCampaignRoadmapSchematic` — Base 16 Main Missions → CHAOS → DLC 1 BAHAMUT → DLC 2 Rift F1–21 (Extra Mode ON) vs F22–30+ (Extra Mode OFF) → DLC 3 LUFENIA.
  2. `JobAffinityBreakpointsSchematic` — 35-Job tier breakdown (`10 Basic / 12 Advanced / 13 Expert`) + exact 10 Affinity thresholds (`20%..400% / 600% / 800%`) + Knight 400% / Dark Knight 400% / Cyclic Warrior 600% core loops.
  3. `LimitReleaseAndFuseSchematic` — Exact Job Level Cap progression (`30 → 99 → 150 → 200 → 250 → 300`) + Smithy Fuse (DLC 2) vs Replication (DLC 3) + critical Summon Blessing base-item rule.

## 4. Security, Performance & Cloud Sync
- Strict production CSP (`style-src 'self'`, `font-src 'self'`, `img-src 'self' data:`, fail-fast `VITE_FIREBASE_AUTH_DOMAIN`, zero `'unsafe-inline'`).
- 5 lazy chunks isolated from initial cold paint (`jobs-data`, `endgame-data`, `achievements-data`, `encyclopedia-reference`, `firebase`).
- Hardened `firestore.rules` scoped to `/users/{userId}/guides/ff-sop` (`checked.values().hasOnly([true])`, `notes.toUtf8().size() <= 16384`), race-safe `useGuideProgress` (preserves `syncBlockedRef = true` on failed initial fetch), UID-keyed `NotesView`, strict JSON backup schema validation, and password-manager-safe `AuthSyncModal`.
