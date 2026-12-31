import { useEffect, useMemo, useState } from 'react';
import { JOBS, WEAPON_TYPES } from '../../data/jobsData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode, JobTier } from '../../types/guide';
import { JobAffinityBreakpointsSchematic } from '../svg/JobAffinityBreakpointsSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface JobsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function JobsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: JobsViewProps) {
  const [tier, setTier] = useState<'All' | JobTier>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    setTier('All');
    setQuery('');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const activeJobs = useMemo(
    () => JOBS.filter((j) => !j.editionOnly || j.editionOnly === editionMode),
    [editionMode],
  );

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeJobs.filter((j) => {
      if (tier !== 'All' && j.tier !== tier) return false;
      if (!q) return true;
      const safeName = spoilerSafe && j.spoilerAlias ? j.spoilerAlias : j.name;
      const safePrereq = resolveSpoilerString(j.prerequisite, spoilerSafe);
      return (
        safeName.toLowerCase().includes(q) ||
        safePrereq.toLowerCase().includes(q) ||
        j.weapons.toLowerCase().includes(q) ||
        j.jobAction.toLowerCase().includes(q) ||
        j.subclasses.toLowerCase().includes(q)
      );
    });
  }, [activeJobs, tier, query, spoilerSafe]);

  const activeWeapons = WEAPON_TYPES.filter((w) => !w.editionOnly || w.editionOnly === editionMode);
  const unlockedCount = activeJobs.filter((j) => checked[j.id]).length;

  return (
    <div className="space-y-5">
      <div className="sop-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chaos)]">
          Complete Job Tree Tracker ({activeJobs.length} Jobs · {activeWeapons.length} Weapon Types)
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          All {activeJobs.length} Jobs ({unlockedCount}/{activeJobs.length} Unlocked) &amp; Weapon Mechanics
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Dark Knight, Sage, Summoner, Blue Mage, Guns, Staff, Zantetsuken…"
            aria-label="Filter jobs"
            className="sop-input flex-1 rounded-xl px-3 py-2 text-xs"
          />
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Basic', 'Advanced', 'Expert'] as const).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tier === t}
                onClick={() => setTier(t)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                  tier === t
                    ? 'tab-pill-active'
                    : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <JobAffinityBreakpointsSchematic />

      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((j) => {
          const displayTitle =
            spoilerSafe && j.spoilerAlias
              ? `[[SPOILER:${j.spoilerAlias}|${j.name}]]`
              : j.name;
          return (
            <div key={j.id} id={j.id} className="sop-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <input
                id={`chk-${j.id}`}
                type="checkbox"
                checked={checked[j.id] === true}
                onChange={() => onToggle(j.id)}
                aria-label={`Mark Job ${spoilerSafe && j.spoilerAlias ? j.spoilerAlias : j.name} unlocked`}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-chaos)]"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={displayTitle} spoilerSafe={spoilerSafe} />
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                      j.pack === 'Base' ? 'sop-badge-amber' : 'sop-badge-lufenia'
                    }`}
                  >
                    {j.tier} · {j.pack}
                  </span>
                </div>
                <p className="font-mono text-[10.5px] text-[var(--accent-chaos)]">
                  Unlock: <SpoilerText text={j.prerequisite} spoilerSafe={spoilerSafe} />
                </p>
                <p className="text-[var(--ink-primary)]">
                  <strong>Weapons:</strong> {j.weapons}
                </p>
                <p className="text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Action / Cmd:</strong> {j.jobAction}{' '}
                  · {j.commandAbility}
                </p>
                {editionMode === 'complete-dlc' && (
                  <p className="font-mono text-[10px] text-[var(--accent-lufenia)]">
                    Evoc / Ultima: {j.subclasses}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <section className="sop-card rounded-2xl p-5 text-xs">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          All {activeWeapons.length} Weapon Types &amp; Signature Mechanics
        </h2>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {activeWeapons.map((w) => (
            <article
              key={w.id}
              id={w.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
            >
              <div className="flex items-center justify-between gap-1">
                <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {w.name}
                </h3>
                <span className="font-mono text-[9.5px] text-[var(--accent-amber)]">{w.pack}</span>
              </div>
              <p className="mt-0.5 font-mono text-[10px] text-[var(--accent-chaos)]">
                {w.handedness}
              </p>
              <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">{w.mechanic}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
