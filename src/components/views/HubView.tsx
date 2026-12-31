import { ARC_META, EDITION_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import type { MasteryGateStatus, ProgressSnapshot } from '../../lib/progressAndGate';
import type { ArcId, EditionMode, GuideMode, NavTabId } from '../../types/guide';
import { ChaosCampaignRoadmapSchematic } from '../svg/ChaosCampaignRoadmapSchematic';

interface HubViewProps {
  progress: ProgressSnapshot;
  gates: MasteryGateStatus[];
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  lastVisitedStopId?: string;
  onSetEdition: (mode: EditionMode) => void;
  onSetGuideMode: (mode: GuideMode) => void;
  onNavigate: (tab: NavTabId, targetId?: string) => void;
  onJumpToArc: (arc: ArcId) => void;
}

export function HubView({
  progress,
  gates,
  editionMode,
  guideMode,
  spoilerSafe,
  lastVisitedStopId,
  onSetEdition,
  onSetGuideMode,
  onNavigate,
  onJumpToArc,
}: HubViewProps) {
  const activeEdition = EDITION_META[editionMode];
  const resumeStop = WALKTHROUGH_STOPS.find(
    (s) =>
      s.id === lastVisitedStopId &&
      (!s.editionOnly || s.editionOnly === editionMode) &&
      (guideMode !== 'story' || s.storyModeEssential),
  );
  const gatesDone = gates.filter((g) => g.satisfied).length;
  const visibleArcs = ARC_META.filter((a) => !a.editionOnly || a.editionOnly === editionMode);

  return (
    <div className="space-y-6">
      <section className="sop-hero rounded-3xl p-6 shadow-xl md:p-8">
        <div className="grid gap-6 lg:grid-cols-3 lg:items-center">
          <div className="min-w-0 space-y-3 lg:col-span-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="sop-badge-chaos rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                Chaos Shrine 100% Codex · Zero Missables
              </span>
              <span className="sop-badge-lufenia rounded-full px-3 py-1 font-mono text-[11px] font-semibold">
                {activeEdition.shortLabel} ·{' '}
                {editionMode === 'base-only' ? '28 Jobs · 46 Trophies' : '35 Jobs · 83 Trophies'}
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] md:text-4xl">
              Stranger of Paradise: Final Fantasy Origin
            </h1>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
              {editionMode === 'base-only' ? (
                <>
                  Complete 100% guide across all <strong>16 Main Missions</strong> (FF1–FF15
                  homages), <strong>24 Base Side Missions</strong> (including all{' '}
                  <strong>7 Hidden Purple Orbs</strong>), <strong>28 Jobs</strong> &amp;{' '}
                  <strong>8 Weapons</strong>, <strong>400% Job Affinity Builds</strong>,{' '}
                  <strong>CHAOS Difficulty</strong>, and <strong>Extra Mode trophy rules</strong>.
                </>
              ) : (
                <>
                  Complete 100% guide across all <strong>16 Main Missions</strong> (FF1–FF15
                  homages), <strong>24 Base Side Missions</strong> (including all{' '}
                  <strong>7 Hidden Purple Orbs</strong>), <strong>35 Jobs</strong> &amp;{' '}
                  <strong>10 Weapons</strong>, <strong>400%–800% Affinity Builds</strong>,{' '}
                  <strong>Rift Labyrinth</strong>, <strong>Smithy Fuse &amp; Replication</strong>,
                  and <strong>Extra Mode trophy rules</strong>.
                </>
              )}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  resumeStop
                    ? onNavigate('walkthrough', resumeStop.id)
                    : onNavigate('walkthrough')
                }
                className="btn-primary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                {resumeStop ? `Resume: ${resumeStop.arcLabel}` : 'Start Mission 1: Chaos Shrine'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('side-missions')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                7 Purple Orbs &amp; 24 Side Missions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('endgame')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                {editionMode === 'base-only'
                  ? '400% Builds & CHAOS Cap'
                  : '400% Builds & Rift Fuse'}
              </button>
            </div>
          </div>

          <div className="sop-card min-w-0 rounded-2xl p-5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Overall 100% Progress
              </span>
              <span className="font-mono text-2xl font-bold text-[var(--accent-chaos)]">
                {progress.percent}%
              </span>
            </div>
            <progress
              value={progress.completed}
              max={Math.max(1, progress.total)}
              aria-label={`Overall 100% completion: ${progress.percent}%`}
              className="sop-progress mt-2.5 h-2.5 w-full"
            />
            <p className="mt-2 font-mono text-xs text-[var(--ink-secondary)]">
              {progress.completed} / {progress.total} tracked milestones
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <div>
                <p className="text-[var(--ink-muted)]">Purple Orbs</p>
                <p className="font-mono font-bold text-[var(--accent-lufenia)]">
                  {progress.orbsCompleted}/{progress.orbsTotal}
                </p>
              </div>
              <div>
                <p className="text-[var(--ink-muted)]">Mastery Gates</p>
                <p className="font-mono font-bold text-[var(--accent-emerald)]">
                  {gatesDone}/{gates.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="sop-card min-w-0 rounded-2xl p-5 lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chaos)]">
            Active Edition Lens
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Complete Season Pass (3 DLCs) vs. Base Game Platinum
          </h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {(['complete-dlc', 'base-only'] as EditionMode[]).map((mode) => {
              const info = EDITION_META[mode];
              const active = editionMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSetEdition(mode)}
                  className={`min-w-0 rounded-xl border p-3.5 text-left transition ${
                    active
                      ? 'sop-callout-chaos border-[var(--accent-chaos)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--accent-amber)]'
                  }`}
                >
                  <p className="text-xs font-bold text-[var(--ink-primary)]">{info.label}</p>
                  <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">{info.platforms}</p>
                  <p className="mt-1.5 font-mono text-[10.5px] text-[var(--accent-chaos)]">
                    {info.contentScope}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="mt-3 grid gap-2 rounded-xl bg-[var(--surface-elevated)] p-3 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
            <p>
              <strong className="text-[var(--ink-primary)]">Endgame Caps:</strong>{' '}
              {activeEdition.jobCapSummary}
            </p>
            <p>
              <strong className="text-[var(--ink-primary)]">Extra Mode:</strong>{' '}
              {activeEdition.extraModeNote}
            </p>
          </div>
        </div>

        <div className="sop-card flex min-w-0 flex-col justify-between rounded-2xl p-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lufenia)]">
              Playstyle &amp; Mastery Gates
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Guide Focus
            </h2>
            <div className="mt-3 flex gap-2">
              {(['completionist', 'story'] as GuideMode[]).map((gm) => (
                <button
                  key={gm}
                  type="button"
                  aria-pressed={guideMode === gm}
                  onClick={() => onSetGuideMode(gm)}
                  className={`flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    guideMode === gm
                      ? 'sop-callout-lufenia border-[var(--accent-lufenia)] text-[var(--ink-primary)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {gm === 'completionist'
                    ? editionMode === 'base-only'
                      ? '100% Base Platinum'
                      : '100% + Rift F30+'
                    : 'Story + Extra Mode'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Key Completion Milestones
            </p>
            {gates.map((g) => (
              <div key={g.id} className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate text-[var(--ink-secondary)]">{g.label}</span>
                <span
                  className={`shrink-0 font-mono text-[10px] font-bold ${
                    g.satisfied ? 'text-[var(--accent-emerald)]' : 'text-[var(--accent-amber)]'
                  }`}
                >
                  {g.satisfied ? '✓ CLEARED' : 'PENDING'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sop-card rounded-2xl p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chaos)]">
              Act &amp; DLC Progress (Zero Permanent Missables — Full Mission Select)
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Acts I–IV, CHAOS Mode{editionMode === 'complete-dlc' ? ' & 3 Season Pass DLCs' : ''}
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            Click any Arc to jump straight into its walkthrough
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleArcs.map((arc) => {
            const stat = progress.byArc[arc.id];
            return (
              <button
                key={arc.id}
                type="button"
                onClick={() => onJumpToArc(arc.id)}
                className="group min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-left transition hover:border-[var(--accent-chaos)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-chaos)]">
                    {arc.shortLabel}
                  </span>
                  <span className="font-mono text-xs font-bold text-[var(--ink-primary)]">
                    {stat.percent}%
                  </span>
                </div>
                <p className="mt-0.5 truncate font-display text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-chaos)]">
                  {arc.scope}
                </p>
                {arc.highlight && (
                  <p className="mt-0.5 truncate font-mono text-[9.5px] font-bold text-[var(--accent-amber)]">
                    {arc.highlight}
                  </p>
                )}
                <progress
                  value={stat.completed}
                  max={Math.max(1, stat.total)}
                  aria-label={`${arc.label} progress: ${stat.percent}%`}
                  className="sop-progress mt-2 h-1.5 w-full"
                />
                <p className="mt-1 font-mono text-[10px] text-[var(--ink-muted)]">
                  {stat.completed}/{stat.total} milestones
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <ChaosCampaignRoadmapSchematic
        editionMode={editionMode}
        spoilerSafe={spoilerSafe}
        onSelectStop={(stopId) => onNavigate('walkthrough', stopId)}
      />
    </div>
  );
}
