import type { AmbientConfig } from './types';
import { DEFAULT_AMBIENT_CONFIG } from './types';

let globalConfig: AmbientConfig = { ...DEFAULT_AMBIENT_CONFIG };

/** Configure AmbientKit defaults for your app. */
export function configureAmbientKit(config: Partial<AmbientConfig>): void {
  globalConfig = { ...globalConfig, ...config };
}

/** Read the current global AmbientKit configuration. */
export function getAmbientConfig(): Readonly<AmbientConfig> {
  return globalConfig;
}

/** Built-in color palettes for common moods. */
export const palettes = {
  aurora: ['#0f0c29', '#302b63', '#24243e', '#00d2ff', '#7b2ff7'] as const,
  midnight: ['#0a0a0f', '#1a1a2e', '#16213e', '#4a00e0'] as const,
  sunset: ['#1a0a2e', '#ff6b6b', '#feca57', '#ff9ff3'] as const,
  forest: ['#0d1b0d', '#1b4332', '#2d6a4f', '#95d5b2'] as const,
  ocean: ['#0a1628', '#0d47a1', '#1565c0', '#4fc3f7'] as const,
  ember: ['#1a0a00', '#ff4500', '#ff6b35', '#ffd700'] as const,
  cosmic: ['#0b0014', '#1a0033', '#4a0080', '#e040fb', '#00e5ff'] as const,
  wellness: ['#f8f4ef', '#e8d5c4', '#c9b8a8', '#a8d8ea'] as const,
} as const;

export type PaletteName = keyof typeof palettes;
