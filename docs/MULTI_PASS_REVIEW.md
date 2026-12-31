# Multi-Pass Review & Remediation Log — Stranger of Paradise: Final Fantasy Origin (`FF-SoP-Guide`)

Independent 6-persona review conducted via `FfSopReviewer` (`reviewer` — Passes 1, 2, 3, 5, 6) and `FfSopSecurityReviewer` (`security-reviewer` — Pass 4). Every Critical, High, Medium, and actionable Low finding has been remediated and re-verified.

## Summary Verdict

| Pass | Role | Critical | High | Medium | Low | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Pass 1 | Senior Full-Stack Developer | 0 | 0 | 1 | 1 | All Fixed & Re-Verified |
| Pass 2 | Principal UI/UX Designer | 0 | 0 | 1 | 1 | All Fixed & Re-Verified |
| Pass 3 | Veteran FF 100% Completionist & Fact-Checker | 0 | 1 | 1 | 0 | All Fixed & Re-Verified |
| Pass 4 | Application Security Engineer (`security-reviewer`) | 0 | 0 | 1 | 3 | All Med + Low-2/3 + Info-5/6 Fixed |
| Pass 5 | Performance Engineer | 0 | 0 | 0 | 0 | Verified Clean |
| Pass 6 | QA & Accessibility Engineer | 0 | 0 | 0 | 0 | Verified Clean |

---

## Detailed Remediations

### Passes 1, 2, 3, 5 & 6 (`FfSopReviewer` + Visual Chromium Inspection)
1. **[P1 — Fixed]** `NotesView` textarea placeholder leaked `Cyclic Warrior` under `spoilerSafe=true`, and `scripts/audit-search.mjs` tested 5 of 8 spoiler strings.
   - **Fix:** Passed `spoilerSafe` into `NotesView` (swapping to `Evoker 400%` when `spoilerSafe=true`) and expanded `audit-search.mjs` to assert zero leaks across all 8 secret terms (`Jack Garland`, `Warrior of Light`, `Darkness Manifest`, `The Transcendent`, `From Hell Risen`, `Death Machine`, `Omega`, `Cyclic Warrior`).
2. **[P2 — Fixed]** Dashed vertical connector (`x=165`) overlapped `"SEASON PASS DLCS"` (`x=128`) in `ChaosCampaignRoadmapSchematic.tsx`.
   - **Fix:** Shifted Row-2 heading to `x="195"` (clears `x=165` cleanly inside the `960` viewBox).
3. **[P2 — Fixed]** `Astos`, `Party Companions / The Possessed`, and `Chaos Advent` appeared unredacted beside spoiler chips in `WalkthroughView` / `walkthroughData.ts` / `sideMissionsData.ts`.
   - **Fix:** Added `'Astos'` and `'Party Companions / The Possessed'` to `WalkthroughView` `ENEMY_SPOILER_ALIASES`, wrapped `stop.boss.phases` in `<SpoilerText>`, and tokenized `Astos` (`wt-15`) and `Chaos Advent` (`sm-24`).
4. **[P2 — Fixed]** `base-only` mode retained DLC filter pills/counts in `CodexView` and `AchievementsView`, and rendered DLC Fuse/Replication rules in `EndgameView` while hiding `rule-extra-mode-caveats` in `searchIndex`.
   - **Fix:** Added edition-aware filter pills/counts/resets in `CodexView` & `AchievementsView`, marked `rule-extra-mode-caveats` as `Base Patch` (available in both editions), and tagged the 7 DLC-exclusive rules with `editionOnly: 'complete-dlc'` in `endgameData.ts`, `EndgameView.tsx`, and `searchIndex.ts`.
5. **[P3 — Fixed]** Made `HubView` hero scope badge edition-aware (`28 Jobs · 46 Trophies` in `base-only`), and darkened Light-mode `--accent-emerald` to `#065f46` (`>= 6.1:1` across all surfaces).

### Pass 4 (`FfSopSecurityReviewer` — 0 Critical, 0 High)
1. **[MED-1 — Fixed]** Keyed `NotesView` unmount flush could race synchronous `userRef`/`stateRef` swap on auth transitions.
   - **Fix:** Added `ownerUid` to `NotesView`, bound `setNotes(rawNotes, expectedUid)` to verify `(userRef.current?.uid ?? null) === expectedUid` before committing, and short-circuited no-op `commitState` updates.
2. **[LOW-2 — Fixed]** Production CSP emitted `https://apis.google.com` and Firebase endpoints even on unconfigured local-only builds.
   - **Fix:** Scoped Google/Firebase CSP origins in `vite.config.ts` strictly to Firebase-configured builds; local-only builds now emit `script-src 'self'; connect-src 'self'; frame-src 'none'`.
3. **[LOW-3 — Fixed]** `firebase.ts` `ensureServices()` lacked `.catch()` reset on transient lazy-load errors and `subscribeAuth()` lacked `.catch()`.
   - **Fix:** Reset `servicesPromise = null` on load error and added `.catch(() => { if (!cancelled) callback(null); })`.
4. **[INFO-5 & INFO-6 — Fixed]** Hardened `scripts/postbuild.mjs` to parse the exact `<meta http-equiv="Content-Security-Policy">` attribute (`object-src 'none'`, `script-src 'self'`, zero `'unsafe-eval'`/`*.web.app`), and added `hasAll` to `validPreferences` in `firestore.rules`.
