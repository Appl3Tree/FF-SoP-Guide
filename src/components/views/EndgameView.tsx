import { useEffect } from 'react';
import {
  AFFINITY_BREAKPOINTS,
  FUSE_AND_BLESSING_RULES,
  LIMIT_RELEASE_TIERS,
} from '../../data/endgameData';
import type { EditionMode } from '../../types/guide';
import { LimitReleaseAndFuseSchematic } from '../svg/LimitReleaseAndFuseSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface EndgameViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function EndgameView({
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: EndgameViewProps) {
  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const visibleAffinities = AFFINITY_BREAKPOINTS.filter(
    (a) => !a.editionOnly || a.editionOnly === editionMode,
  );
  const visibleTiers = LIMIT_RELEASE_TIERS.filter(
    (t) => !t.editionOnly || t.editionOnly === editionMode,
  );
  const visibleRules = FUSE_AND_BLESSING_RULES.filter(
    (r) => !r.editionOnly || r.editionOnly === editionMode,
  );

  return (
    <div className="space-y-5">
      <div className="sop-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lufenia)]">
          Endgame Buildcraft, Smithy Fuse, Summon Blessings &amp; Extra Mode Rules
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Essential Affinity Breakpoints, Limit Releases (30 → 300) &amp; Rift Labyrinth Systems
        </h1>
      </div>

      <LimitReleaseAndFuseSchematic />

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Essential Job Affinity Breakpoints (400% / 600% / 800%)
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {visibleAffinities.map((a) => (
            <article key={a.id} id={a.id} className="sop-card rounded-2xl p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  <SpoilerText text={a.jobAndTier} spoilerSafe={spoilerSafe} />{' '}
                  <span className="font-mono text-[11px] font-normal text-[var(--accent-amber)]">
                    ({a.bonusName})
                  </span>
                </h3>
                <span className="sop-badge-lufenia rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                  {a.pack}
                </span>
              </div>
              <p className="mt-1.5 text-[var(--ink-primary)]">
                <SpoilerText text={a.effect} spoilerSafe={spoilerSafe} />
              </p>
              <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                <strong>Synergy:</strong> <SpoilerText text={a.synergy} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="limit-releases" className="sop-card rounded-2xl p-5 text-xs">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Job Level Limit Release Progression &amp; Master Points
        </h2>
        <div className="mt-3 grid gap-2.5 md:grid-cols-2 lg:grid-cols-3">
          {visibleTiers.map((t) => (
            <div
              key={t.stage}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--ink-primary)]">{t.stage}</span>
                <span className="sop-badge-chaos rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  {t.maxJobLevel}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-amber)]">
                Mission / Gear Cap: {t.missionCap}
              </p>
              <p className="mt-1 text-[var(--ink-secondary)]">{t.source}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-2">
        {visibleRules.map((r) => (
          <article key={r.id} id={r.id} className="sop-card rounded-2xl p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-[var(--accent-chaos)]">{r.title}</h3>
              <span className="sop-badge-amber rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                {r.pack}
              </span>
            </div>
            <p className="mt-1.5 text-[var(--ink-secondary)]">
              <SpoilerText text={r.detail} spoilerSafe={spoilerSafe} />
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
