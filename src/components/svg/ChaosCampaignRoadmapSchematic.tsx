import type { EditionMode } from '../../types/guide';

interface ChaosCampaignRoadmapSchematicProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  onSelectStop?: (stopId: string) => void;
}

export function ChaosCampaignRoadmapSchematic({
  editionMode,
  spoilerSafe,
  onSelectStop,
}: ChaosCampaignRoadmapSchematicProps) {
  const dlc1Boss = spoilerSafe ? 'DLC 1 Final Boss · Staff' : 'Bahamut & Warrior of Light · Staff';
  const dlc3Boss = spoilerSafe ? '800% Affinity · Epilogue' : 'Emperor & True Epilogue';

  const nodes: {
    id: string;
    stopId: string;
    title: string;
    sub: string;
    badge: string;
    x: number;
    y: number;
    w: number;
    accent: string;
  }[] = [
    { id: 's1', stopId: 'wt-01-chaos-shrine', title: 'Act I · Missions 1–6', sub: 'Chaos Shrine → Flying Fortress', badge: '2 Purple Orbs (M4 & M5)', x: 18, y: 48, w: 222, accent: 'var(--accent-chaos)' },
    { id: 's2', stopId: 'wt-07-wicked-arbor', title: 'Act II · Fire & Earth', sub: 'Missions 7–10 (Either Order)', badge: '3 Purple Orbs (M7/M8/M10)', x: 256, y: 48, w: 222, accent: 'var(--accent-amber)' },
    { id: 's3', stopId: 'wt-11-ruins-of-machina', title: 'Act III · Water & Tower', sub: 'Missions 11–13 · Kraken', badge: '1 Purple Orb (M11 Ruins)', x: 494, y: 48, w: 222, accent: 'var(--accent-lufenia)' },
    { id: 's4', stopId: 'wt-14-vigilia-court', title: 'Act IV · Paradise & Finale', sub: 'Missions 14–16 · CHAOS Lv. 200', badge: 'Orb #7 (M15) + Lv. 99 Cap', x: 732, y: 48, w: 210, accent: 'var(--accent-emerald)' },
    {
      id: 's5',
      stopId: editionMode === 'base-only' ? 'wt-16-warriors-of-calamity' : 'wt-17-dlc1-bahamut',
      title: 'DLC 1 · Dragon King',
      sub: dlc1Boss,
      badge: 'BAHAMUT Lv.400 · Extra Mode ON',
      x: 18,
      y: 174,
      w: 294,
      accent: 'var(--accent-chaos)',
    },
    {
      id: 's6',
      stopId: editionMode === 'base-only' ? 'wt-16-warriors-of-calamity' : 'wt-18-dlc2-rift',
      title: 'DLC 2 · Rift Labyrinth',
      sub: 'GILGAMESH · Blue Mage · Fuse',
      badge: 'F1–21 Extra ON | F22+ OFF!',
      x: 334,
      y: 174,
      w: 300,
      accent: 'var(--accent-lufenia)',
    },
    {
      id: 's7',
      stopId: editionMode === 'base-only' ? 'wt-16-warriors-of-calamity' : 'wt-19-dlc3-future',
      title: 'DLC 3 · Different Future',
      sub: 'LUFENIA · Guns · Replication',
      badge: dlc3Boss,
      x: 656,
      y: 174,
      w: 286,
      accent: 'var(--accent-amber)',
    },
  ];

  return (
    <div className="sop-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chaos)]">
            Base Campaign → 3 Season Pass DLCs &amp; Extra Mode Roadmap
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            16 Main Missions (0 Missables!) → 7 Purple Orbs → BAHAMUT → Rift F22+ Cutoff → LUFENIA
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          100% Mission Select Safe · 83 Trophies
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 278"
          className="h-auto min-w-[680px] w-full"
          role="group"
          aria-label="Interactive Stranger of Paradise roadmap covering Acts I to IV, all 7 Purple Orbs, CHAOS postgame, DLC 1 Bahamut, DLC 2 Rift Labyrinth with Floor 22+ Extra Mode cutoff, and DLC 3 Different Future"
        >
          <defs>
            <marker id="sop-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-chaos)" />
            </marker>
          </defs>

          <text x="18" y="28" className="svg-title" fontSize="11.5">
            BASE GAME (46 TROPHIES · 28 JOBS): 16 MAIN MISSIONS, 7 HIDDEN PURPLE ORBS &amp; CHAOS LV. 200
          </text>
          <text x="195" y="158" className="svg-title" fontSize="11.5">
            SEASON PASS DLCS (37 TROPHIES · +7 JOBS · STRICT SEQUENTIAL ORDER: DLC 1 → DLC 2 → DLC 3)
          </text>

          <path d="M 240 85 L 252 85" className="svg-chaos-stroke" strokeWidth="1.6" markerEnd="url(#sop-arr)" />
          <path d="M 478 85 L 490 85" className="svg-chaos-stroke" strokeWidth="1.6" markerEnd="url(#sop-arr)" />
          <path d="M 716 85 L 728 85" className="svg-chaos-stroke" strokeWidth="1.6" markerEnd="url(#sop-arr)" />
          <path d="M 837 122 L 837 138 L 165 138 L 165 170" fill="none" className="svg-lufenia-stroke" strokeWidth="1.6" strokeDasharray="5 3" markerEnd="url(#sop-arr)" />
          <path d="M 312 211 L 330 211" className="svg-chaos-stroke" strokeWidth="1.6" markerEnd="url(#sop-arr)" />
          <path d="M 634 211 L 652 211" className="svg-chaos-stroke" strokeWidth="1.6" markerEnd="url(#sop-arr)" />

          {nodes.map((n) => (
            <g
              key={n.id}
              onClick={() => onSelectStop?.(n.stopId)}
              onKeyDown={(e) => {
                if (onSelectStop && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectStop(n.stopId);
                }
              }}
              role={onSelectStop ? 'button' : undefined}
              tabIndex={onSelectStop ? 0 : undefined}
              aria-label={onSelectStop ? `Jump to campaign stop ${n.title}` : undefined}
              className={onSelectStop ? 'svg-interactive-node cursor-pointer' : undefined}
            >
              <rect x={n.x} y={n.y} width={n.w} height="74" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={n.x} y={n.y} width={n.w} height="5" rx="2.5" fill={n.accent} />
              <text x={n.x + 12} y={n.y + 26} className="svg-label" fontSize="11.5" fontWeight="700">
                {n.title}
              </text>
              <text x={n.x + 12} y={n.y + 44} className="svg-sub" fontSize="10.2">
                {n.sub}
              </text>
              <text x={n.x + 12} y={n.y + 62} fill={n.accent} fontSize="9.8" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {n.badge}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
