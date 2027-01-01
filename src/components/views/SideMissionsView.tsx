import { useEffect, useMemo, useState } from 'react';
import { DLC_GAUNTLETS, SIDE_MISSIONS } from '../../data/sideMissionsData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface SideMissionsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function SideMissionsView({
  checked,
  onToggle,
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: SideMissionsViewProps) {
  const [onlyOrbs, setOnlyOrbs] = useState(false);
  const [query, setQuery] = useState('');
  const [expandedRoutes, setExpandedRoutes] = useState<Record<string, boolean>>({});

  const toggleRoute = (id: string) => {
    setExpandedRoutes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    setOnlyOrbs(false);
    setQuery('');
    setExpandedRoutes((prev) => ({ ...prev, [id]: true }));
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SIDE_MISSIONS.filter((m) => {
      if (onlyOrbs && !m.purpleOrb) return false;
      if (!q) return true;
      const safeName = resolveSpoilerString(m.name, spoilerSafe).toLowerCase();
      const safeUnlock = resolveSpoilerString(m.unlockMethod, spoilerSafe).toLowerCase();
      const safeRewards = resolveSpoilerString(m.rewards, spoilerSafe).toLowerCase();
      const safeTip = resolveSpoilerString(m.tip, spoilerSafe).toLowerCase();
      const safeObj = m.objective ? resolveSpoilerString(m.objective, spoilerSafe).toLowerCase() : '';
      const safeLore = m.lorePickup ? resolveSpoilerString(m.lorePickup, spoilerSafe).toLowerCase() : '';
      const safeOrb = m.orbExactGuide ? resolveSpoilerString(m.orbExactGuide, spoilerSafe).toLowerCase() : '';
      const safeSteps = m.routeSteps
        ? resolveSpoilerString(m.routeSteps.join(' '), spoilerSafe).toLowerCase()
        : '';
      return (
        safeName.includes(q) ||
        m.location.toLowerCase().includes(q) ||
        (m.missionLevel ?? '').toLowerCase().includes(q) ||
        safeUnlock.includes(q) ||
        safeRewards.includes(q) ||
        safeObj.includes(q) ||
        safeLore.includes(q) ||
        safeTip.includes(q) ||
        safeOrb.includes(q) ||
        safeSteps.includes(q)
      );
    });
  }, [onlyOrbs, query, spoilerSafe]);

  const allVisibleExpanded =
    filtered.length > 0 && filtered.every((m) => expandedRoutes[m.id] === true);

  const handleToggleAllVisible = () => {
    const nextVal = !allVisibleExpanded;
    setExpandedRoutes((prev) => {
      const next = { ...prev };
      for (const m of filtered) next[m.id] = nextVal;
      return next;
    });
  };

  const clearedBase = SIDE_MISSIONS.filter((m) => checked[m.id]).length;

  return (
    <div className="space-y-5">
      <div className="sop-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lufenia)]">
          Strangers’ Memories Trophy Checklist (24 Base Side Missions — 8 Weapon Tutorials Do NOT Count)
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          All 24 Base Side Missions ({clearedBase}/24) &amp; 7 Hidden Purple Orbs
        </h1>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          Touching a hidden Purple Memory Memento Orb unlocks its side mission immediately — you do
          NOT need to finish the Main Mission to keep the unlock. Note: <em>Azure Memories: The Rebel</em>{' '}
          unlocks via story progression after <em>Schemes of the Past</em> (not a Purple Orb).
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Purple Orb, Bound by Crimson, Greedy, Smith's Hammer, Tonberry…"
            aria-label="Filter side missions"
            className="sop-input flex-1 rounded-xl px-3 py-2 text-xs"
          />
          <button
            type="button"
            aria-pressed={onlyOrbs}
            onClick={() => setOnlyOrbs((v) => !v)}
            className={`rounded-xl px-3 py-2 text-xs font-semibold ${
              onlyOrbs
                ? 'sop-badge-lufenia'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
            }`}
          >
            Only 7 Hidden Purple Orbs
          </button>
          <button
            type="button"
            disabled={filtered.length === 0}
            onClick={handleToggleAllVisible}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-2 text-xs font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {allVisibleExpanded ? 'Collapse All Routes' : 'Expand All Routes'}
          </button>
        </div>
      </div>

      {filtered.length === 0 && (
        <div role="status" className="sop-card rounded-2xl p-5 text-center text-xs text-[var(--ink-secondary)]">
          No base side missions match your current filter. Clear the search box or disable the Purple Orb filter to view all 24 missions.
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((m) => {
          const isOpen = expandedRoutes[m.id] === true;
          const panelId = `route-${m.id}`;
          return (
            <div
              key={m.id}
              id={m.id}
              className={`sop-card flex items-start gap-3 rounded-2xl p-4 text-xs ${
                m.purpleOrb ? 'border-[var(--accent-lufenia)]' : ''
              }`}
            >
              <input
                id={`chk-${m.id}`}
                type="checkbox"
                checked={checked[m.id] === true}
                onChange={() => onToggle(m.id)}
                aria-label={`Mark Side Mission #${m.number}: ${resolveSpoilerString(m.name, spoilerSafe)} complete`}
                className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-chaos)]"
              />
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    #{m.number}. <SpoilerText text={m.name} spoilerSafe={spoilerSafe} />
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {m.missionLevel && (
                      <span className="rounded border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--ink-secondary)]">
                        {m.missionLevel}
                      </span>
                    )}
                    {m.purpleOrb && (
                      <span className="sop-badge-lufenia rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                        PURPLE ORB
                      </span>
                    )}
                    <span className="sop-badge-amber rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                      {m.location}
                    </span>
                  </div>
                </div>
                {m.objective && (
                  <p className="text-[11px] font-medium text-[var(--ink-primary)]">
                    <strong>Objective:</strong>{' '}
                    <SpoilerText text={m.objective} spoilerSafe={spoilerSafe} />
                  </p>
                )}
                <p className="font-mono text-[10.5px] text-[var(--accent-chaos)]">
                  Unlock: <SpoilerText text={m.unlockMethod} spoilerSafe={spoilerSafe} />
                </p>
                {m.orbExactGuide && (
                  <p className="sop-callout-lufenia rounded-lg px-2.5 py-1.5 text-[11px] text-[var(--ink-primary)]">
                    <strong>Exact Orb Route:</strong>{' '}
                    <SpoilerText text={m.orbExactGuide} spoilerSafe={spoilerSafe} />
                  </p>
                )}
                {m.lorePickup && (
                  <p className="rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-soft)] px-2.5 py-1.5 text-[11px] text-[var(--ink-primary)]">
                    <strong>Lore Orb Pickup:</strong>{' '}
                    <SpoilerText text={m.lorePickup} spoilerSafe={spoilerSafe} />
                  </p>
                )}
                <p className="text-[var(--ink-primary)]">
                  <strong>Rewards:</strong> <SpoilerText text={m.rewards} spoilerSafe={spoilerSafe} />
                </p>
                <p className="text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Quick tip:</strong>{' '}
                  <SpoilerText text={m.tip} spoilerSafe={spoilerSafe} />
                </p>
                {m.routeSteps && m.routeSteps.length > 0 && (
                  <div className="pt-1">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={isOpen ? panelId : undefined}
                      onClick={() => toggleRoute(m.id)}
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-left text-[11px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <span>Room-by-Room Route ({m.routeSteps.length} steps)</span>
                      <span aria-hidden="true" className="font-mono text-[10px] text-[var(--ink-muted)]">
                        {isOpen ? 'Hide ▲' : 'Show ▼'}
                      </span>
                    </button>
                    {isOpen && (
                      <ol
                        id={panelId}
                        className="mt-2 list-decimal space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] py-2.5 pl-6 pr-3 text-[11px] leading-relaxed text-[var(--ink-secondary)]"
                      >
                        {m.routeSteps.map((step, idx) => (
                          <li key={idx}>
                            <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {editionMode === 'complete-dlc' && (
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            3 Trophy-Bearing Season Pass Boss Gauntlets
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            {DLC_GAUNTLETS.map((g) => {
              const isOpen = expandedRoutes[g.id] === true;
              const panelId = `gauntlet-${g.id}`;
              return (
                <div key={g.id} id={g.id} className="sop-card flex items-start gap-3 rounded-2xl p-4 text-xs">
                  <input
                    id={`chk-${g.id}`}
                    type="checkbox"
                    checked={checked[g.id] === true}
                    onChange={() => onToggle(g.id)}
                    aria-label={`Mark ${g.pack} Gauntlet: ${g.name} complete`}
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-chaos)]"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <span className="sop-badge-chaos inline-block rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                      {g.pack}
                    </span>
                    <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                      {g.name}
                    </p>
                    <p className="font-mono text-[10.5px] text-[var(--accent-amber)]">
                      {g.location} · {g.extraModeAllowed}
                    </p>
                    {g.unlockGate && (
                      <p className="text-[11px] text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Unlock:</strong>{' '}
                        <SpoilerText text={g.unlockGate} spoilerSafe={spoilerSafe} />
                      </p>
                    )}
                    <p className="text-[var(--ink-primary)]">
                      <strong>Bosses:</strong>{' '}
                      <SpoilerText text={g.bosses} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[11px] text-[var(--ink-secondary)]">
                      <SpoilerText text={g.tip} spoilerSafe={spoilerSafe} />
                    </p>
                    {g.phasePlan && g.phasePlan.length > 0 && (
                      <div className="pt-1">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={isOpen ? panelId : undefined}
                          onClick={() => toggleRoute(g.id)}
                          className="flex w-full items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-left text-[11px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <span>Boss-by-Boss Plan ({g.phasePlan.length} steps)</span>
                          <span aria-hidden="true" className="font-mono text-[10px] text-[var(--ink-muted)]">
                            {isOpen ? 'Hide ▲' : 'Show ▼'}
                          </span>
                        </button>
                        {isOpen && (
                          <ol
                            id={panelId}
                            className="mt-2 list-decimal space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] py-2.5 pl-6 pr-3 text-[11px] leading-relaxed text-[var(--ink-secondary)]"
                          >
                            {g.phasePlan.map((step, idx) => (
                              <li key={idx}>
                                <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                              </li>
                            ))}
                          </ol>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
