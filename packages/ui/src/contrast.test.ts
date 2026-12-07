import { describe, expect, it } from 'vitest';
import { contrastRatio, relativeLuminance } from './contrast';

describe('contrastRatio', () => {
  it('gives 21:1 for black on white, the WCAG maximum', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
  });

  it('gives 1:1 for a colour on itself', () => {
    expect(contrastRatio('#7235D0', '#7235D0')).toBe(1);
  });

  it('is the same whichever colour is in front', () => {
    expect(contrastRatio('#1B1D21', '#F4F1EA')).toBe(contrastRatio('#F4F1EA', '#1B1D21'));
  });

  it('matches a worked WCAG example: #767676 on white is 4.54:1', () => {
    expect(contrastRatio('#767676', '#FFFFFF')).toBeCloseTo(4.54, 2);
  });

  it('refuses a colour that is not written as #RRGGBB', () => {
    expect(() => relativeLuminance('red')).toThrow(/#RRGGBB/);
    expect(() => relativeLuminance('#FFF')).toThrow(/#RRGGBB/);
  });
});
