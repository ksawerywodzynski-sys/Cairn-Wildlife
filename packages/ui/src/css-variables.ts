import { type AppName, type ThemeName, themes } from './themes';

/**
 * Turns a theme and an app into CSS variables, such as `--cairn-panel: #1C1D20`.
 * `--cairn-accent` is the colour of the app being shown; the app colour is for the
 * app icon, the active workflow step marker and the focus ring only, never for status.
 */
export function themeCssVariables(themeName: ThemeName, app: AppName): Record<string, string> {
  const { tokens, colorScheme } = themes[themeName];
  return {
    'color-scheme': colorScheme,
    '--cairn-background': tokens.background,
    '--cairn-panel': tokens.panel,
    '--cairn-raised': tokens.raised,
    '--cairn-border': tokens.border,
    '--cairn-strong-border': tokens.strongBorder,
    '--cairn-text': tokens.text,
    '--cairn-secondary-text': tokens.secondaryText,
    '--cairn-accent': tokens.accent[app],
    '--cairn-text-on-accent': tokens.textOnAccent,
    '--cairn-warning': tokens.warning,
    '--cairn-error': tokens.error,
    '--cairn-info': tokens.info,
  };
}

/** The same variables as a CSS rule, for example for `:root`. */
export function themeCss(themeName: ThemeName, app: AppName, selector = ':root'): string {
  const lines = Object.entries(themeCssVariables(themeName, app)).map(
    ([name, value]) => `  ${name}: ${value};`,
  );
  return `${selector} {\n${lines.join('\n')}\n}`;
}
