export function LimitReleaseAndFuseSchematic() {
  const caps = [
    { lv: 'Lv. 30', stage: 'Base Story', sub: 'Full Job Tree', x: 18, col: 'var(--ink-secondary)' },
    { lv: 'Lv. 99', stage: 'CHAOS Mode', sub: '3 Releases (M280)', x: 175, col: 'var(--accent-chaos)' },
    { lv: 'Lv. 150', stage: 'DLC 1 BAHAMUT', sub: 'M370 + Shop', x: 332, col: 'var(--accent-amber)' },
    { lv: 'Lv. 200', stage: 'DLC 2 GILGAMESH', sub: 'Rift F1–100', x: 489, col: 'var(--accent-lufenia)' },
    { lv: 'Lv. 250', stage: 'DLC 3 Shop/Rift', sub: 'Exchange + F1–100', x: 646, col: 'var(--accent-emerald)' },
    { lv: 'Lv. 300', stage: 'Rift F101+ ONLY', sub: 'Arcanium Chests', x: 803, col: 'var(--accent-chaos)' },
  ];

  return (
    <div className="sop-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-lufenia)]">
            Verified Limit Releases (30 → 300) &amp; Smithy Fuse / Replication Rule
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Job Level Cap Ladder &amp; Critical Relic Summon Blessing Base-Item Invariant
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          Fuse = DLC 2 · Replication = DLC 3
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 184"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Job Limit Release progression from Level 30 through Level 300 on Rift Labyrinth Floor 101+, plus critical Smithy Fuse rule that Summon Blessings cannot be transferred to a different base item"
        >
          {caps.map((c) => (
            <g key={c.lv}>
              <rect x={c.x} y="16" width="142" height="84" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={c.x} y="16" width="142" height="5" rx="2.5" fill={c.col} />
              <text x={c.x + 71} y="43" textAnchor="middle" fill={c.col} fontSize="13.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {c.lv}
              </text>
              <text x={c.x + 71} y="64" textAnchor="middle" className="svg-label" fontSize="10.5" fontWeight="700">
                {c.stage}
              </text>
              <text x={c.x + 71} y="83" textAnchor="middle" className="svg-sub" fontSize="9.8">
                {c.sub}
              </text>
            </g>
          ))}

          <rect x="18" y="116" width="927" height="54" rx="10" fill="var(--surface-elevated)" stroke="var(--accent-chaos)" strokeWidth="1.4" />
          <text x="481" y="138" textAnchor="middle" className="svg-label" fontSize="11.2" fontWeight="700">
            CRITICAL FUSE RULE: SUMMON BLESSINGS CANNOT BE TRANSFERRED TO ANOTHER ITEM!
          </text>
          <text x="481" y="158" textAnchor="middle" className="svg-sub" fontSize="10.3" fontFamily="JetBrains Mono, monospace">
            Always use the Relic carrying your desired Summon Blessing as BASE → Fuse Affinities, Chaos Effects (I–X) &amp; higher same-blessing % onto it
          </text>
        </svg>
      </div>
    </div>
  );
}
