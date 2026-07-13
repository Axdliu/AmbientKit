import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurMask, Canvas, Circle, Group } from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import { useAmbientClock, useIntensity, useReducedMotion, useSpeed } from '../../core/hooks';

export interface BreathingOrbProps extends AmbientBaseProps {
  /** Orb diameter. Default: 180 */
  size?: number;
  /** Inner orb color. Default: #8b5cf6 */
  color?: string;
  /** Glow color. Defaults to color. */
  glowColor?: string;
  /** Seconds per breathing cycle. Default: 8 */
  cycleDuration?: number;
}

/** A centered, gently pulsing focus cue for breathing and meditation flows. */
export function BreathingOrb({
  style,
  size = 180,
  color = '#8b5cf6',
  glowColor = color,
  cycleDuration = 8,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: BreathingOrbProps) {
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const safeSize = Math.max(1, size);
  const center = safeSize / 2;
  const clock = useAmbientClock(
    speed,
    paused || reducedMotion,
    Math.max(0.1, cycleDuration) * 1000
  );
  const pulse = useDerivedValue(() => (1 - Math.cos(clock.value * Math.PI * 2)) / 2);
  const coreRadius = useDerivedValue(() => safeSize * (0.25 + pulse.value * 0.1 * intensity));
  const glowRadius = useDerivedValue(() => safeSize * (0.32 + pulse.value * 0.13 * intensity));
  const glowOpacity = useDerivedValue(() => (0.12 + pulse.value * 0.18) * intensity);

  return (
    <View
      style={[styles.container, { width: safeSize, height: safeSize }, style]}
      pointerEvents="none"
    >
      <Canvas style={StyleSheet.absoluteFill}>
        <Group blendMode="screen">
          <Circle cx={center} cy={center} r={glowRadius} color={glowColor} opacity={glowOpacity}>
            <BlurMask blur={safeSize * 0.12} style="normal" />
          </Circle>
          <Circle cx={center} cy={center} r={coreRadius} color={color} opacity={0.8 * intensity}>
            <BlurMask blur={safeSize * 0.025} style="normal" />
          </Circle>
        </Group>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({ container: { alignItems: 'center', justifyContent: 'center' } });
