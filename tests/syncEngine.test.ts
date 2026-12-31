import { describe, expect, it } from 'vitest';
import { createDefaultState, MAX_NOTES_LENGTH } from '../src/lib/storage';
import { buildSyncConflict, mergeStates, statesDiffer } from '../src/lib/syncEngine';

describe('FF-SoP syncEngine', () => {
  it('treats identical states as non-differing', () => {
    const a = createDefaultState();
    a.checked = { 'sm-01': true };
    const b = createDefaultState();
    b.checked = { 'sm-01': true };
    expect(statesDiffer(a, b)).toBe(false);
  });

  it('detects disjoint checked items accurately', () => {
    const local = createDefaultState();
    local.checked = { 'sm-01': true, 'job-summoner': true };
    const cloud = createDefaultState();
    cloud.checked = { 'job-summoner': true, 'tm-dlc2-01': true };
    expect(statesDiffer(local, cloud)).toBe(true);
    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.onlyLocalIds).toEqual(['sm-01']);
    expect(conflict.onlyCloudIds).toEqual(['tm-dlc2-01']);
  });

  it('merges multi-byte notes within 16384 UTF-8 bytes with no trailing unpaired high surrogate', () => {
    const local = createDefaultState();
    local.checked = { 'sm-01': true };
    local.notes = '⚔️'.repeat(5000);
    const cloud = createDefaultState();
    cloud.checked = { 'tm-dlc2-01': true };
    cloud.notes = '🔥'.repeat(5000);
    const merged = mergeStates(local, cloud);
    expect(merged.checked['sm-01']).toBe(true);
    expect(merged.checked['tm-dlc2-01']).toBe(true);
    expect(new TextEncoder().encode(merged.notes).length).toBeLessThanOrEqual(MAX_NOTES_LENGTH);
    const last = merged.notes.charCodeAt(merged.notes.length - 1);
    expect(last < 0xd800 || last > 0xdbff).toBe(true);
  });
});
