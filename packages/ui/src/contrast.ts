/**
 * Colour contrast as defined by WCAG 2.2: a ratio from 1:1 (no contrast) to 21:1
 * (black on white). https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio
 */

function channelToLinear(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance of a colour written as #RRGGBB. */
export function relativeLuminance(hex: string): number {
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!match) {
    throw new Error(`Not a colour in #RRGGBB form: "${hex}"`);
  }
  const [r, g, b] = match.slice(1).map((part) => channelToLinear(Number.parseInt(part, 16)));
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
}

/** Contrast ratio between two colours, for example 4.5 for 4.5:1. */
export function contrastRatio(foreground: string, background: string): number {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
