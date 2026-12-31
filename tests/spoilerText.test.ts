import { describe, expect, it } from 'vitest';
import { parseSpoilerSegments, resolveSpoilerString } from '../src/lib/spoilerText';

describe('FF-SoP spoilerText', () => {
  it('fast-paths plain strings', () => {
    expect(parseSpoilerSegments('Equip Knight 400%')).toEqual([{ text: 'Equip Knight 400%' }]);
  });

  it('redacts [[SPOILER:Alias|Secret]] cleanly when spoilerSafe is true', () => {
    const raw = 'Defeat [[SPOILER:Final Story Boss|Darkness Manifest]] and [[SPOILER:DLC 3 Secret Boss|From Hell Risen]].';
    expect(resolveSpoilerString(raw, true)).toBe('Defeat Final Story Boss and DLC 3 Secret Boss.');
    expect(resolveSpoilerString(raw, false)).toBe('Defeat Darkness Manifest and From Hell Risen.');
  });
});
