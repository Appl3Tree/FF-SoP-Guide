export function JobAffinityBreakpointsSchematic() {
  const tiers = [
    { label: '20–160%', sub: 'Wisdom I–IV', detail: 'Flat Stats & Passives', x: 18, w: 174, col: 'var(--ink-secondary)' },
    { label: '250%', sub: 'Unique Trait', detail: 'Berserker Protect/Shell', x: 204, w: 174, col: 'var(--accent-emerald)' },
    { label: '400%', sub: 'Signature Bonus', detail: 'Knight Invincible / DK ND', x: 390, w: 178, col: 'var(--accent-chaos)' },
    { label: '600% (DLC 2)', sub: 'Rift Floor 13+', detail: '2× Wisdom + Cyclic Loop', x: 580, w: 178, col: 'var(--accent-lufenia)' },
    { label: '800% (DLC 3)', sub: 'Different Future', detail: 'Essence Stat Scaling', x: 770, w: 172, col: 'var(--accent-amber)' },
  ];

  return (
    <div className="sop-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chaos)]">
            Verified 35-Job Tree &amp; 10-Tier Job Affinity Scale
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            10 Basic · 12 Advanced · 13 Expert Jobs · 20% → 400% (Base) → 600% (DLC 2) → 800% (DLC 3)
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          28 Base + 7 DLC · 10 Weapon Types
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 184"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Job Affinity threshold diagram from 20% through 400% Base, 600% DLC 2 Rift Floor 13+, and 800% DLC 3 Different Future, plus Evocation vs Ultima class tree summary"
        >
          {tiers.map((t) => (
            <g key={t.label}>
              <rect x={t.x} y="16" width={t.w} height="86" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={t.x} y="16" width={t.w} height="5" rx="2.5" fill={t.col} />
              <text x={t.x + t.w / 2} y="44" textAnchor="middle" fill={t.col} fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {t.label}
              </text>
              <text x={t.x + t.w / 2} y="65" textAnchor="middle" className="svg-label" fontSize="11" fontWeight="700">
                {t.sub}
              </text>
              <text x={t.x + t.w / 2} y="85" textAnchor="middle" className="svg-sub" fontSize="9.8">
                {t.detail}
              </text>
            </g>
          ))}

          <rect x="18" y="116" width="924" height="54" rx="10" fill="var(--surface-elevated)" stroke="var(--accent-lufenia)" strokeWidth="1.3" />
          <text x="480" y="138" textAnchor="middle" className="svg-label" fontSize="11.2" fontWeight="700">
            DLC 1 CLASS TREES: EVOCATION (BLUE) vs. ULTIMA (PURPLE) — ALL 35 JOBS HAVE 2 SUBCLASSES
          </text>
          <text x="480" y="158" textAnchor="middle" className="svg-sub" fontSize="10.4" fontFamily="JetBrains Mono, monospace">
            Unlocked via Rat Tails (~60 to max 1 tree) · Grants +6 Master Points &amp; activates Ranked Chaos Effects (I–X)
          </text>
        </svg>
      </div>
    </div>
  );
}
