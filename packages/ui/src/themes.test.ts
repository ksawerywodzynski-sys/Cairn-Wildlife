import { describe, expect, it } from 'vitest';
import { contrastRatio } from './contrast';
import { themeCss, themeCssVariables } from './css-variables';
import { appNames, defaultTheme, themeNames, themes } from './themes';

// Thresholds from "Contrast checks" in docs/plan.md, measured on every background,
// panel and raised surface.
const minimum = {
  text: 8.3,
  secondaryText: 5.3,
  accentAndStatus: 4.7,
  textOnAccent: 5.3,
  strongBorder: 3,
};

describe.each(themeNames)('theme %s', (themeName) => {
  const t = themes[themeName].tokens;
  const surfaces = { background: t.background, panel: t.panel, raised: t.raised };

  describe.each(Object.entries(surfaces))('on the %s surface', (_surface, surface) => {
    it(`body text is at least ${minimum.text}:1`, () => {
      expect(contrastRatio(t.text, surface)).toBeGreaterThanOrEqual(minimum.text);
    });

    it(`secondary text is at least ${minimum.secondaryText}:1`, () => {
      expect(contrastRatio(t.secondaryText, surface)).toBeGreaterThanOrEqual(minimum.secondaryText);
    });

    it.each(appNames)(`the %s accent is at least ${minimum.accentAndStatus}:1`, (app) => {
      expect(contrastRatio(t.accent[app], surface)).toBeGreaterThanOrEqual(minimum.accentAndStatus);
    });

    it.each(['warning', 'error', 'info'] as const)(
      `the %s colour is at least ${minimum.accentAndStatus}:1`,
      (status) => {
        expect(contrastRatio(t[status], surface)).toBeGreaterThanOrEqual(minimum.accentAndStatus);
      },
    );

    it(`the strong border is at least ${minimum.strongBorder}:1`, () => {
      expect(contrastRatio(t.strongBorder, surface)).toBeGreaterThanOrEqual(minimum.strongBorder);
    });
  });

  it.each(appNames)(`text on a %s accent button is at least ${minimum.textOnAccent}:1`, (app) => {
    expect(contrastRatio(t.textOnAccent, t.accent[app])).toBeGreaterThanOrEqual(
      minimum.textOnAccent,
    );
  });
});

describe('themeCssVariables', () => {
  it('uses the app being shown as the accent', () => {
    expect(themeCssVariables('bone', 'nightjar')['--cairn-accent']).toBe('#7235D0');
    expect(themeCssVariables('bone', 'fieldfare')['--cairn-accent']).toBe('#4F6800');
  });

  it('gives every theme the same set of variables', () => {
    const names = (theme: (typeof themeNames)[number]) =>
      Object.keys(themeCssVariables(theme, 'fieldfare')).sort();
    for (const theme of themeNames) {
      expect(names(theme)).toEqual(names('bone'));
    }
  });

  it('tells the window whether the theme is light or dark', () => {
    expect(themeCssVariables('bone', 'waxwing')['color-scheme']).toBe('light');
    expect(themeCssVariables('peat', 'waxwing')['color-scheme']).toBe('dark');
  });

  it('writes a CSS rule', () => {
    const css = themeCss('graphite', 'stonechat');
    expect(css.startsWith(':root {')).toBe(true);
    expect(css).toContain('  --cairn-accent: #53BDAB;');
  });
});

it('Graphite is the default theme', () => {
  expect(defaultTheme).toBe('graphite');
});
