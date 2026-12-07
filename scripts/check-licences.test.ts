import { describe, expect, it } from 'vitest';
// @ts-expect-error: a plain JavaScript script without type declarations
import { isAllowedLicence } from './check-licences.mjs';

describe('isAllowedLicence', () => {
  it.each(['MIT', 'Apache-2.0', 'BSD-3-Clause', 'ISC', 'OFL-1.1', '(MIT)'])('allows %s', (l) => {
    expect(isAllowedLicence(l)).toBe(true);
  });

  it.each([
    'GPL-3.0',
    'GPL-2.0-or-later',
    'AGPL-3.0',
    'LGPL-2.1',
    'SSPL-1.0',
    'CC-BY-NC-SA-4.0',
    'MPL-2.0',
  ])('refuses %s', (l) => {
    expect(isAllowedLicence(l)).toBe(false);
  });

  it.each(['', undefined, 'UNKNOWN', 'UNLICENSED', 'SEE LICENSE IN LICENSE.txt'])(
    'refuses a missing or unreadable licence: %s',
    (l) => {
      expect(isAllowedLicence(l)).toBe(false);
    },
  );

  it('allows "A OR B" when either is allowed', () => {
    expect(isAllowedLicence('(MIT OR GPL-3.0)')).toBe(true);
    expect(isAllowedLicence('GPL-3.0 OR AGPL-3.0')).toBe(false);
  });

  it('allows "A AND B" only when both are allowed', () => {
    expect(isAllowedLicence('MIT AND ISC')).toBe(true);
    expect(isAllowedLicence('(MIT AND GPL-3.0)')).toBe(false);
  });
});
