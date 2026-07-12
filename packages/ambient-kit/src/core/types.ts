import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

/** Normalized scalar in the range [0, 1]. */
export type Normalized = number;

/** A single color or a palette for gradient effects. */
export type ColorPalette = string | readonly string[];

/** Shared props across ambient experience components. */
export interface AmbientBaseProps {
  /** Container style applied to the root view. */
  style?: StyleProp<ViewStyle>;
  /** Animation intensity from 0 (subtle) to 1 (dramatic). Default: 0.7 */
  intensity?: Normalized;
  /** Animation speed multiplier. Default: 1 */
  speed?: number;
  /** Pause all animations. */
  paused?: boolean;
  /** Override reduced-motion behavior. When undefined, respects system setting. */
  reducedMotion?: boolean;
}

/** Props for full-screen or section backgrounds. */
export interface BackgroundProps extends AmbientBaseProps {
  /** Color palette for the effect. */
  colors?: ColorPalette;
  children?: ReactNode;
}

/** Props for interactive UI components. */
export interface InteractiveProps extends AmbientBaseProps {
  children?: ReactNode;
  /** Primary accent color. */
  color?: string;
  /** Called when the user activates the control. */
  onPress?: () => void;
  disabled?: boolean;
}

/** Props for particle and field effects. */
export interface ParticleProps extends AmbientBaseProps {
  /** Number of particles. */
  count?: number;
  colors?: ColorPalette;
}

/** AmbientKit global configuration. */
export interface AmbientConfig {
  /** Default intensity for all components. */
  defaultIntensity: Normalized;
  /** Default animation speed. */
  defaultSpeed: number;
  /** Respect system reduced-motion preference. */
  respectReducedMotion: boolean;
}

export const DEFAULT_AMBIENT_CONFIG: AmbientConfig = {
  defaultIntensity: 0.7,
  defaultSpeed: 1,
  respectReducedMotion: true,
};
