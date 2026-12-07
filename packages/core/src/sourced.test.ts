import { describe, expect, it } from 'vitest';
import { sourced } from './sourced';

describe('sourced', () => {
  it('keeps the value and where it came from', () => {
    const count = sourced(42, 'Station A12, photos 1–42');
    expect(count.value).toBe(42);
    expect(count.source).toBe('Station A12, photos 1–42');
  });

  it('keeps a caveat when there is one', () => {
    const time = sourced(
      '2026-05-01T04:12:00Z',
      'IMG_0001.JPG, EXIF DateTimeOriginal',
      'Camera clock corrected by +1 h',
    );
    expect(time.caveat).toBe('Camera clock corrected by +1 h');
  });

  it('leaves the caveat out when there is nothing to say', () => {
    expect('caveat' in sourced(1, 'Setting: grid spacing')).toBe(false);
    expect('caveat' in sourced(1, 'Setting: grid spacing', '   ')).toBe(false);
  });

  it('refuses a value with no source', () => {
    expect(() => sourced(1, '')).toThrow(/needs a source/);
    expect(() => sourced(1, '   ')).toThrow(/needs a source/);
  });

  it('cannot be changed after it is made', () => {
    const count = sourced(3, 'Field sheet 7, row 2');
    expect(Object.isFrozen(count)).toBe(true);
  });
});
