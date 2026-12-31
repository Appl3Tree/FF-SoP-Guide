import { describe, expect, it } from 'vitest';
import { computeProgressSnapshot, evaluateMasteryGates } from '../src/lib/progressAndGate';
import type { TrackableItem } from '../src/data/trackables';

const SAMPLE: TrackableItem[] = [
  { id: 'wt-01-chaos-shrine', label: 'Chaos Shrine', category: 'walkthrough', tab: 'walkthrough', arcId: 'act1' },
  { id: 'sm-01', label: 'Bound by Crimson Memories', category: 'side-mission', tab: 'side-missions', arcId: 'act1', purpleOrb: true },
  { id: 'job-summoner', label: 'Summoner', category: 'job', tab: 'jobs', arcId: 'dlc1', editionOnly: 'complete-dlc' },
];

describe('FF-SoP progressAndGate', () => {
  it('filters DLC items out when editionMode is base-only', () => {
    const full = computeProgressSnapshot(SAMPLE, { 'sm-01': true }, 'complete-dlc');
    expect(full.total).toBe(3);
    expect(full.orbsCompleted).toBe(1);
    expect(full.orbsRemaining).toBe(0);

    const base = computeProgressSnapshot(SAMPLE, { 'sm-01': true }, 'base-only');
    expect(base.total).toBe(2);
    expect(base.percent).toBe(50);
  });

  it('evaluates mastery gates accurately', () => {
    const res = evaluateMasteryGates({ 'sm-01': true }, [
      { id: 'g1', label: 'Orb 1', requiredIds: ['sm-01'] },
      { id: 'g2', label: 'Orb 2', requiredIds: ['sm-01', 'sm-02'] },
    ]);
    expect(res[0].satisfied).toBe(true);
    expect(res[1].satisfied).toBe(false);
  });
});
