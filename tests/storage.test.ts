import { describe, expect, it } from 'vitest';
import {
  createDefaultState,
  MAX_NOTES_LENGTH,
  parseBackupJson,
  sanitizeGuideState,
  serializeBackupJson,
} from '../src/lib/storage';

const ALLOWED = new Set(['wt-01-chaos-shrine', 'sm-01', 'job-summoner', 'tm-dlc2-01']);

describe('FF-SoP storage & backup hardening', () => {
  it('round-trips valid backup JSON cleanly', () => {
    const base = createDefaultState();
    base.checked = { 'wt-01-chaos-shrine': true, 'sm-01': true };
    base.notes = 'Breaker 600% + Dark Knight 400% + Leviathan Blessing!';
    const raw = serializeBackupJson(base);
    const parsed = parseBackupJson(raw, ALLOWED);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.state.checked['sm-01']).toBe(true);
      expect(parsed.state.notes).toContain('Leviathan');
    }
  });

  it('rejects prototype pollution keys and strips unknown IDs', () => {
    const raw = JSON.stringify({
      guideSlug: 'ff-sop',
      state: {
        schemaVersion: 2,
        checked: { __proto__: true, constructor: true, 'sm-01': true, 'bad-id': true },
        notes: 'safe',
      },
    });
    const parsed = parseBackupJson(raw, ALLOWED);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(Object.keys(parsed.state.checked)).toEqual(['sm-01']);
      expect(Object.prototype.hasOwnProperty.call(parsed.state.checked, '__proto__')).toBe(false);
    }
  });

  it('safely rejects malformed, wrong-slug, object-slug, and wrong-typed payloads without throwing', () => {
    expect(parseBackupJson('{bad', ALLOWED).ok).toBe(false);
    expect(parseBackupJson('[]', ALLOWED).ok).toBe(false);
    expect(
      parseBackupJson(
        JSON.stringify({ guideSlug: { toString: null }, state: { schemaVersion: 2, checked: {} } }),
        ALLOWED,
      ).ok,
    ).toBe(false);
    expect(
      parseBackupJson(
        JSON.stringify({ state: { guideSlug: 'ff12-rw', schemaVersion: 2, checked: {} } }),
        ALLOWED,
      ).ok,
    ).toBe(false);
    expect(
      parseBackupJson(
        JSON.stringify({ guideSlug: 'ff-sop', state: { schemaVersion: 2, checked: [] } }),
        ALLOWED,
      ).ok,
    ).toBe(false);
  });

  it('caps notes to 16384 bytes cleanly', () => {
    const s = sanitizeGuideState(
      { schemaVersion: 2, checked: { 'sm-01': true }, notes: 'x'.repeat(MAX_NOTES_LENGTH + 500) },
      ALLOWED,
    );
    expect(s?.notes.length).toBe(MAX_NOTES_LENGTH);
  });
});
