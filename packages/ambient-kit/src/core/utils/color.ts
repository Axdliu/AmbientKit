/** Parse hex color to rgba components. */
export function hexToRgba(hex: string, alpha = 1): { r: number; g: number; b: number; a: number } {
  const normalized = hex.replace('#', '');
  const full =
    normalized.length === 3
      ? normalized
          .split('')
          .map((c) => c + c)
          .join('')
      : normalized;

  const num = parseInt(full, 16);
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
    a: alpha,
  };
}

/** Normalize a ColorPalette to an array of color strings. */
export function normalizePalette(colors: string | readonly string[]): string[] {
  return typeof colors === 'string' ? [colors] : [...colors];
}

/** Add alpha to a hex color string. */
export function withAlpha(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgba(hex);
  return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${alpha})`;
}
