/**
 * The four Cairn themes. Values come from the "Colour tokens" table in docs/plan.md.
 * Components never use a colour code directly: they use these tokens through CSS variables.
 */

export const themeNames = ['bone', 'graphite', 'moss', 'peat'] as const;
export type ThemeName = (typeof themeNames)[number];

export const appNames = ['fieldfare', 'nightjar', 'waxwing', 'stonechat'] as const;
export type AppName = (typeof appNames)[number];

/** Graphite is the default, matching the dark workstation look of BioTopo Lab. */
export const defaultTheme: ThemeName = 'graphite';

export interface ThemeTokens {
  background: string;
  panel: string;
  raised: string;
  border: string;
  strongBorder: string;
  text: string;
  secondaryText: string;
  accent: Record<AppName, string>;
  textOnAccent: string;
  warning: string;
  error: string;
  info: string;
}

export interface Theme {
  name: ThemeName;
  label: string;
  /** When to use it, shown under the name in Settings. Describes use, never eye health. */
  bestFor: string;
  /** Tells Electron whether to draw light or dark title bars and scrollbars. */
  colorScheme: 'light' | 'dark';
  tokens: ThemeTokens;
}

export const themes: Record<ThemeName, Theme> = {
  bone: {
    name: 'bone',
    label: 'Bone',
    bestFor: 'For bright rooms and daytime; maps, reports and fine detail',
    colorScheme: 'light',
    tokens: {
      background: '#F4F1EA',
      panel: '#FBFAF7',
      raised: '#FFFFFF',
      border: '#D8D4CB',
      strongBorder: '#8A877F',
      text: '#1B1D21',
      secondaryText: '#55585D',
      accent: {
        fieldfare: '#4F6800',
        nightjar: '#7235D0',
        waxwing: '#C3184C',
        stonechat: '#00796A',
      },
      textOnAccent: '#FFFFFF',
      warning: '#7A4A00',
      error: '#7C2526',
      info: '#1F5A96',
    },
  },
  graphite: {
    name: 'graphite',
    label: 'Graphite',
    bestFor: 'For long image review and dim rooms',
    colorScheme: 'dark',
    tokens: {
      background: '#141517',
      panel: '#1C1D20',
      raised: '#25272B',
      border: '#34363B',
      strongBorder: '#777A80',
      text: '#E6E6E4',
      secondaryText: '#A5A8AD',
      accent: {
        fieldfare: '#A1C160',
        nightjar: '#9B83DC',
        waxwing: '#D97180',
        stonechat: '#53BDAB',
      },
      textOnAccent: '#141517',
      warning: '#E0A64A',
      error: '#FD5B0B',
      info: '#7DB0E8',
    },
  },
  moss: {
    name: 'moss',
    label: 'Moss',
    bestFor: 'For lower glare in long sessions',
    colorScheme: 'dark',
    tokens: {
      background: '#2F3520',
      panel: '#373E26',
      raised: '#40482C',
      border: '#545C3E',
      strongBorder: '#8C9473',
      text: '#EEF0E2',
      secondaryText: '#BFC4AA',
      accent: {
        fieldfare: '#C8E886',
        nightjar: '#BFA9FF',
        waxwing: '#FF98A5',
        stonechat: '#86EEDB',
      },
      textOnAccent: '#2F3520',
      warning: '#F0C060',
      error: '#FEA57A',
      info: '#A6CCF2',
    },
  },
  peat: {
    name: 'peat',
    label: 'Peat',
    bestFor: 'For evening work',
    colorScheme: 'dark',
    tokens: {
      background: '#1C1712',
      panel: '#241E17',
      raised: '#2E261D',
      border: '#463B2E',
      strongBorder: '#85765F',
      text: '#EBDFC9',
      secondaryText: '#B9A88C',
      accent: {
        fieldfare: '#A2C15F',
        nightjar: '#9B83DC',
        waxwing: '#DA7281',
        stonechat: '#53BEAC',
      },
      textOnAccent: '#1C1712',
      warning: '#E3AA55',
      error: '#FD5B0B',
      info: '#8DB8E0',
    },
  },
};
