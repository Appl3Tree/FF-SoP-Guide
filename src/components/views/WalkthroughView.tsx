import { useEffect, useMemo, useState } from 'react';
import { ARC_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { ArcId, BestiaryEntry, EditionMode, GuideMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  activeArcFilter: ArcId | 'all';
  showOnlyOrbsAndDlc: boolean;
  onSetArcFilter: (arc: ArcId | 'all') => void;
  onSetShowOnlyOrbsAndDlc: (v: boolean) => void;
  onVisitStop: (stopId: string) => void;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

const ENEMY_SPOILER_ALIASES: Record<string, string> = {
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

export function WalkthroughView({
  checked,
  onToggle,
  editionMode,
  guideMode,
  spoilerSafe,
  activeArcFilter,
  showOnlyOrbsAndDlc,
  onSetArcFilter,
  onSetShowOnlyOrbsAndDlc,
  onVisitStop,
  focusRequest,
  onClearFocus,
}: WalkthroughViewProps) {
  const [expandedEnemies, setExpandedEnemies] = useState<Record<string, boolean>>({});
  const [bestiaryMap, setBestiaryMap] = useState<Record<string, BestiaryEntry> | null>(null);
  const [loadingBestiary, setLoadingBestiary] = useState(false);

  const ensureBestiaryLoaded = async () => {
    if (bestiaryMap || loadingBestiary) return;
    setLoadingBestiary(true);
    try {
      const mod = await import('../../data/encyclopediaData');
      const map: Record<string, BestiaryEntry> = {};
      for (const entry of mod.BESTIARY_ENTRIES) {
        map[entry.name] = entry;
      }
      setBestiaryMap(map);
    } finally {
      setLoadingBestiary(false);
    }
  };

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    const matchingStop = WALKTHROUGH_STOPS.find(
      (s) => s.id === targetId || s.pickups.some((p) => p.id === targetId),
    );
    if (matchingStop) {
      if (activeArcFilter !== 'all' && activeArcFilter !== matchingStop.arcId) {
        onSetArcFilter('all');
      }
      if (showOnlyOrbsAndDlc) onSetShowOnlyOrbsAndDlc(false);
    }
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, activeArcFilter, showOnlyOrbsAndDlc, onSetArcFilter, onSetShowOnlyOrbsAndDlc, onClearFocus]);

  const focusedStopId = useMemo(() => {
    if (!focusRequest) return null;
    const match = WALKTHROUGH_STOPS.find(
      (s) => s.id === focusRequest.id || s.pickups.some((p) => p.id === focusRequest.id),
    );
    return match?.id ?? null;
  }, [focusRequest]);

  const visibleStops = useMemo(() => {
    return WALKTHROUGH_STOPS.filter((stop) => {
      if (stop.editionOnly && stop.editionOnly !== editionMode) return false;
      if (focusedStopId && stop.id === focusedStopId) return true;
      if (
        activeArcFilter !== 'all' &&
        stop.arcId !== activeArcFilter &&
        !(activeArcFilter === 'postgame' && stop.id === 'wt-16-warriors-of-calamity')
      ) {
        return false;
      }
      if (guideMode === 'story' && !stop.storyModeEssential) return false;
      if (
        showOnlyOrbsAndDlc &&
        !stop.orbWarning &&
        !stop.pickups.some((p) => p.purpleOrb) &&
        !stop.editionOnly
      ) {
        return false;
      }
      return true;
    });
  }, [editionMode, activeArcFilter, guideMode, showOnlyOrbsAndDlc, focusedStopId]);

  const visibleArcs = ARC_META.filter((a) => !a.editionOnly || a.editionOnly === editionMode);

  return (
    <div className="space-y-5">
      <div className="sop-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chaos)]">
              Side-by-Side Campaign &amp; Season Pass Walkthrough
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              16 Main Missions{editionMode === 'complete-dlc' ? ' + 3 Season Pass DLCs' : ''} ({visibleStops.length} Stops)
            </h1>
          </div>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)]">
            <input
              type="checkbox"
              checked={showOnlyOrbsAndDlc}
              onChange={(e) => onSetShowOnlyOrbsAndDlc(e.target.checked)}
              className="h-3.5 w-3.5 accent-[var(--accent-chaos)]"
            />
            {editionMode === 'complete-dlc'
              ? 'Only Purple Orbs & DLC Milestones'
              : 'Only Purple Orb Missions'}
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={activeArcFilter === 'all'}
            onClick={() => onSetArcFilter('all')}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
              activeArcFilter === 'all'
                ? 'tab-pill-active'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            All
          </button>
          {visibleArcs.map((arc) => (
            <button
              key={arc.id}
              type="button"
              aria-pressed={activeArcFilter === arc.id}
              onClick={() => onSetArcFilter(arc.id)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                activeArcFilter === arc.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {arc.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {visibleStops.length === 0 && (
        <div className="sop-card rounded-2xl p-8 text-center text-sm text-[var(--ink-muted)]">
          No stops match the active filter. Reset to All Arcs to view the full route.
        </div>
      )}

      <div className="space-y-4">
        {visibleStops.map((stop) => {
          const isDone = checked[stop.id] === true;
          const displayTitle =
            spoilerSafe && stop.spoilerTitle ? stop.spoilerTitle : stop.title;

          return (
            <article
              key={stop.id}
              id={stop.id}
              className={`sop-card rounded-2xl p-5 transition ${
                isDone ? 'border-[var(--accent-emerald)]' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id={`chk-${stop.id}`}
                  checked={isDone}
                  onChange={() => {
                    onVisitStop(stop.id);
                    onToggle(stop.id);
                  }}
                  aria-label={`Mark ${resolveSpoilerString(displayTitle, spoilerSafe)} complete`}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-chaos)]"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent-chaos)]">
                      STOP {stop.order} · {stop.arcLabel}
                    </span>
                    <span className="rounded-md bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]">
                      {stop.editionOnly ? 'Season Pass' : 'Base Game'}
                    </span>
                    <span className="rounded-md bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]">
                      {stop.location}
                    </span>
                    <span className="sop-badge-lufenia rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold">
                      {stop.ffHomage}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={displayTitle} spoilerSafe={spoilerSafe} />
                  </h2>
                </div>
              </div>

              {stop.orbWarning && (
                <div className="sop-callout-lufenia mt-3 rounded-xl px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
                  <strong className="font-mono uppercase tracking-wider text-[var(--accent-lufenia)]">
                    Hidden Purple Orb (Memory Memento):{' '}
                  </strong>
                  <SpoilerText text={stop.orbWarning} spoilerSafe={spoilerSafe} />
                </div>
              )}

              {stop.editionOnly && stop.extraModeNote && (
                <div className="sop-callout-amber mt-3 rounded-xl px-3.5 py-2 text-xs text-[var(--ink-primary)]">
                  <strong className="font-mono uppercase text-[var(--accent-amber)]">
                    Extra Mode / Difficulty Note:{' '}
                  </strong>
                  <SpoilerText text={stop.extraModeNote} spoilerSafe={spoilerSafe} />
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <SpoilerText text={stop.summary} spoilerSafe={spoilerSafe} />
              </p>

              <h3 className="mt-4 font-display text-sm font-bold text-[var(--ink-primary)]">
                {stop.editionOnly ? 'Mission-by-mission route' : 'Room-by-room route'}
              </h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-[var(--ink-primary)]">
                {stop.steps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                  </li>
                ))}
              </ol>

              {!stop.editionOnly && stop.extraModeNote && (
                <div className="sop-callout-amber mt-4 rounded-xl px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
                  <strong className="font-mono uppercase text-[var(--accent-amber)]">
                    After Clearing This Mission:{' '}
                  </strong>
                  <SpoilerText text={stop.extraModeNote} spoilerSafe={spoilerSafe} />
                </div>
              )}

              {stop.pickups.length > 0 && (
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-amber)]">
                    Check Off Here ({stop.pickups.filter((p) => checked[p.id]).length}/
                    {stop.pickups.length})
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {stop.pickups
                      .filter((p) => !p.editionOnly || p.editionOnly === editionMode)
                      .map((pickup) => (
                        <div
                          key={pickup.id}
                          id={`wt-pk-${pickup.id}`}
                          className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5 text-xs transition hover:border-[var(--accent-chaos)]"
                        >
                          <input
                            id={`chk-${stop.id}-${pickup.id}`}
                            type="checkbox"
                            checked={checked[pickup.id] === true}
                            onChange={() => {
                              onVisitStop(stop.id);
                              onToggle(pickup.id);
                            }}
                            aria-label={`Mark ${resolveSpoilerString(pickup.name, spoilerSafe)} complete`}
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 cursor-pointer accent-[var(--accent-chaos)]"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold text-[var(--ink-primary)]">
                                <SpoilerText text={pickup.name} spoilerSafe={spoilerSafe} />
                              </span>
                              {pickup.purpleOrb && (
                                <span className="sop-badge-lufenia rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                                  PURPLE ORB
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                              <SpoilerText text={pickup.location} spoilerSafe={spoilerSafe} />
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {stop.boss && (
                <div className="sop-callout-chaos mt-4 rounded-xl p-4">
                  <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    ⚔ Boss Guide:{' '}
                    {spoilerSafe && stop.boss.spoilerAlias ? (
                      <SpoilerText
                        text={`[[SPOILER:${stop.boss.spoilerAlias}|${stop.boss.name}]]`}
                        spoilerSafe={spoilerSafe}
                      />
                    ) : (
                      stop.boss.name
                    )}{' '}
                    <span className="font-mono text-[11px] font-normal text-[var(--accent-chaos)]">
                      (<SpoilerText text={stop.boss.phases} spoilerSafe={spoilerSafe} />)
                    </span>
                  </h3>
                  <div className="mt-2 grid gap-2 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
                    <p>
                      <strong className="text-[var(--ink-primary)]">Key Attacks:</strong>{' '}
                      <SpoilerText text={stop.boss.keyAttacks} spoilerSafe={spoilerSafe} />
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Recommended Jobs:</strong>{' '}
                      <SpoilerText text={stop.boss.recommendedJobs} spoilerSafe={spoilerSafe} />
                    </p>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink-primary)]">
                    {stop.boss.strategy.map((line, i) => (
                      <li key={i}>
                        <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-[11px] text-[var(--accent-emerald)]">
                    Reward: <SpoilerText text={stop.boss.rewards} spoilerSafe={spoilerSafe} />
                  </p>
                </div>
              )}

              {stop.inlineEnemies.length > 0 && (
                <div className="mt-4">
                  <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    Inline Boss Guides (Click to Inspect Weaknesses &amp; Soul Shield Tactics)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {stop.inlineEnemies.map((enemyName) => {
                      const key = `${stop.id}::${enemyName}`;
                      const isOpen = Boolean(expandedEnemies[key]);
                      const btnLabel =
                        spoilerSafe && ENEMY_SPOILER_ALIASES[enemyName]
                          ? ENEMY_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => {
                            void ensureBestiaryLoaded();
                            setExpandedEnemies((prev) => ({ ...prev, [key]: !prev[key] }));
                          }}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                            isOpen
                              ? 'sop-badge-chaos'
                              : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          {btnLabel} {isOpen ? '▲' : '▼'}
                        </button>
                      );
                    })}
                  </div>

                  {stop.inlineEnemies
                    .filter((enemyName) => expandedEnemies[`${stop.id}::${enemyName}`])
                    .map((enemyName) => {
                      const entry = bestiaryMap?.[enemyName];
                      const fallbackAlias =
                        spoilerSafe && ENEMY_SPOILER_ALIASES[enemyName]
                          ? ENEMY_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      const safeName =
                        entry && spoilerSafe && entry.spoilerAlias
                          ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                          : entry?.name ?? fallbackAlias;
                      return (
                        <div
                          key={`card-${stop.id}-${enemyName}`}
                          className="mt-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 text-xs"
                        >
                          {!entry ? (
                            <p className="text-[var(--ink-muted)]">
                              {loadingBestiary ? 'Loading Boss Codex…' : `No entry for ${fallbackAlias}.`}
                            </p>
                          ) : (
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold text-[var(--ink-primary)]">
                                  <SpoilerText text={safeName} spoilerSafe={spoilerSafe} />
                                </span>
                                <span className="font-mono text-[10px] text-[var(--accent-amber)]">
                                  Weakness: {entry.weaknesses}
                                </span>
                              </div>
                              <p className="text-[var(--ink-secondary)]">
                                <strong className="text-[var(--ink-primary)]">Key Attacks:</strong>{' '}
                                <SpoilerText text={entry.keyAttacks} spoilerSafe={spoilerSafe} />
                              </p>
                              <p className="text-[var(--ink-primary)]">
                                <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
