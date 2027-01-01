import { useEffect, useMemo, useState } from 'react';
import { ARCHIVE_COLLECTIONS, BESTIARY_ENTRIES } from '../../data/encyclopediaData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type CodexTab = 'bosses' | 'archives';

export function CodexView({
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CodexViewProps) {
  const [section, setSection] = useState<CodexTab>('bosses');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');

  const availableCategories = useMemo(
    () =>
      editionMode === 'base-only'
        ? ['all', 'Main Story Boss']
        : ['all', 'Main Story Boss', 'DLC 1 Boss', 'DLC 2 Rift Boss', 'DLC 3 Boss'],
    [editionMode],
  );

  useEffect(() => {
    if (!availableCategories.includes(category)) setCategory('all');
  }, [availableCategories, category]);

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (ARCHIVE_COLLECTIONS.some((a) => a.id === id)) {
      setSection('archives');
      setQuery('');
    } else if (BESTIARY_ENTRIES.some((b) => b.id === id)) {
      setSection('bosses');
      setCategory('all');
      setQuery('');
    }
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const editionBossCount = useMemo(
    () => BESTIARY_ENTRIES.filter((e) => !e.editionOnly || e.editionOnly === editionMode).length,
    [editionMode],
  );

  const filteredBosses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BESTIARY_ENTRIES.filter((entry) => {
      if (entry.editionOnly && entry.editionOnly !== editionMode) return false;
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      const safeName = spoilerSafe && entry.spoilerAlias ? entry.spoilerAlias : entry.name;
      const safeAttacks = resolveSpoilerString(entry.keyAttacks, spoilerSafe);
      const safeTactics = resolveSpoilerString(entry.tactics, spoilerSafe);
      return (
        safeName.toLowerCase().includes(q) ||
        entry.mission.toLowerCase().includes(q) ||
        entry.weaknesses.toLowerCase().includes(q) ||
        safeAttacks.toLowerCase().includes(q) ||
        safeTactics.toLowerCase().includes(q)
      );
    });
  }, [query, category, editionMode, spoilerSafe]);

  const filteredArchives = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARCHIVE_COLLECTIONS;
    return ARCHIVE_COLLECTIONS.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        resolveSpoilerString(a.details, spoilerSafe).toLowerCase().includes(q) ||
        resolveSpoilerString(a.notableLocations.join(' '), spoilerSafe).toLowerCase().includes(q),
    );
  }, [query, spoilerSafe]);

  return (
    <div className="space-y-5">
      <div className="sop-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chaos)]">
              On-Demand Boss Codex &amp; Optional Lore Archives
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Bosses ({editionBossCount}) &amp; Fool’s Missives / Lufenian Reports
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-pressed={section === 'bosses'}
              onClick={() => {
                setSection('bosses');
                setCategory('all');
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                section === 'bosses'
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              Boss Codex ({editionBossCount})
            </button>
            <button
              type="button"
              aria-pressed={section === 'archives'}
              onClick={() => setSection('archives')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                section === 'archives'
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              Lore Archives ({ARCHIVE_COLLECTIONS.length})
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              section === 'bosses'
                ? 'Search Tiamat, Marilith, Lich, Kraken, Bahamut, Gilgamesh, Soul Shield…'
                : 'Search Fool’s Missives, Lufenian Reports, Memory Mementos…'
            }
            aria-label="Filter Bosses or Archives"
            className="sop-input flex-1 rounded-xl px-3 py-2 text-xs"
          />
          {section === 'bosses' && (
            <div className="flex flex-wrap gap-1.5">
              {availableCategories.map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={category === cat}
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                      category === cat
                        ? 'tab-pill-active'
                        : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {cat === 'all' ? 'All' : cat}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      </div>

      {section === 'bosses' ? (
        filteredBosses.length === 0 ? (
          <p role="status" className="sop-card rounded-2xl p-8 text-center text-sm text-[var(--ink-muted)]">
            {query.trim()
              ? `No boss entries match “${query}”.`
              : 'No boss entries match the active filter.'}
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {filteredBosses.map((entry) => {
              const nameText =
                spoilerSafe && entry.spoilerAlias
                  ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                  : entry.name;
              return (
                <article key={entry.id} id={entry.id} className="sop-card rounded-2xl p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      <SpoilerText text={nameText} spoilerSafe={spoilerSafe} />
                    </h2>
                    <span className="sop-badge-chaos rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                      {entry.category}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[var(--accent-amber)]">
                    {entry.mission} · Weakness: {entry.weaknesses}
                  </p>
                  <p className="mt-1 text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">Key Attacks:</strong>{' '}
                    <SpoilerText text={entry.keyAttacks} spoilerSafe={spoilerSafe} />
                  </p>
                  <p className="mt-1 text-[var(--ink-primary)]">
                    <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                  </p>
                </article>
              );
            })}
          </div>
        )
      ) : filteredArchives.length === 0 ? (
        <p role="status" className="sop-card rounded-2xl p-8 text-center text-sm text-[var(--ink-muted)]">
          No archive collections match &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {filteredArchives.map((a) => (
            <article key={a.id} id={a.id} className="sop-card rounded-2xl p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {a.title}
                </h2>
                <span className="sop-badge-lufenia rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  {a.count}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-emerald)]">
                Trophy Impact: {a.trophyRequired}
              </p>
              <p className="mt-1.5 text-[var(--ink-secondary)]">
                <SpoilerText text={a.details} spoilerSafe={spoilerSafe} />
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] text-[var(--ink-primary)]">
                {a.notableLocations.map((loc, i) => (
                  <li key={i}>
                    <SpoilerText text={loc} spoilerSafe={spoilerSafe} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
