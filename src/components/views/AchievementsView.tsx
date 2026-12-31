import { useEffect, useMemo, useState } from 'react';
import { TROPHY_MILESTONES, TROPHY_PACK_SUMMARY } from '../../data/achievementsData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode, ReleasePack } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface AchievementsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

const PACKS: ('All' | ReleasePack)[] = ['All', 'Base', 'DLC 1', 'DLC 2', 'DLC 3'];

export function AchievementsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: AchievementsViewProps) {
  const [pack, setPack] = useState<'All' | ReleasePack>('All');

  const availablePacks = useMemo<('All' | ReleasePack)[]>(
    () => (editionMode === 'base-only' ? ['All', 'Base'] : PACKS),
    [editionMode],
  );

  useEffect(() => {
    if (!availablePacks.includes(pack)) setPack('All');
  }, [availablePacks, pack]);

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    setPack('All');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const active = useMemo(
    () =>
      TROPHY_MILESTONES.filter(
        (t) =>
          (!t.editionOnly || t.editionOnly === editionMode) &&
          (pack === 'All' || t.pack === pack),
      ),
    [editionMode, pack],
  );
  const doneCount = active.filter((t) => checked[t.id]).length;

  return (
    <div className="space-y-5">
      <div className="sop-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chaos)]">
          Complete Trophy &amp; Achievement Roadmap (0 Permanently Missable!)
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          {editionMode === 'base-only' ? '46 Base Trophies / 1,000G' : '83 Trophies / 1,585G'} —
          Key Mastery Milestones ({doneCount}/{active.length})
        </h1>

        <div id="trophy-platform-summary" className="sop-callout-lufenia mt-3 rounded-xl p-3.5 text-xs text-[var(--ink-primary)]">
          <p className="font-bold">
            PS5 / PS4 / Xbox ({TROPHY_PACK_SUMMARY.xboxGamerscoreTotal}G) / Steam:{' '}
            {TROPHY_PACK_SUMMARY.totalAllDlc} Total ({TROPHY_PACK_SUMMARY.totalBaseOnly} Base + 37
            DLC) · Epic Games Store: {TROPHY_PACK_SUMMARY.epicCount} Base Only
          </p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {TROPHY_PACK_SUMMARY.packs
              .filter((p) => !p.editionOnly || p.editionOnly === editionMode)
              .map((p) => (
                <div
                  key={p.pack}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 py-1.5"
                >
                  <p className="font-mono text-[10.5px] font-bold text-[var(--accent-chaos)]">
                    {p.pack} · {p.count} Trophies
                  </p>
                  <p className="truncate font-semibold text-[var(--ink-primary)]">{p.title}</p>
                  <p className="font-mono text-[10px] text-[var(--ink-muted)]">{p.grades}</p>
                </div>
              ))}
          </div>
          <ul className="mt-2 list-disc space-y-0.5 pl-4 text-[11px] text-[var(--ink-secondary)]">
            {TROPHY_PACK_SUMMARY.platformNotes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {availablePacks.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={pack === p}
              onClick={() => setPack(p)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                pack === p
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {active.map((t) => (
          <div key={t.id} id={t.id} className="sop-card flex items-start gap-3 rounded-2xl p-4 text-xs">
            <input
              id={`chk-${t.id}`}
              type="checkbox"
              checked={checked[t.id] === true}
              onChange={() => onToggle(t.id)}
              aria-label={`Mark Trophy ${resolveSpoilerString(t.title, spoilerSafe)} complete`}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-chaos)]"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  <SpoilerText text={t.title} spoilerSafe={spoilerSafe} />
                </span>
                <span className="sop-badge-amber rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  {t.pack} · {t.grade}
                </span>
              </div>
              <p className="text-[var(--ink-primary)]">
                <SpoilerText text={t.requirement} spoilerSafe={spoilerSafe} />
              </p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                <SpoilerText text={t.extraModeTip} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
