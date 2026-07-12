import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Circle, Group, BlurMask } from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import { useAmbientClock, useIntensity, useSpeed, useReducedMotion } from '../../core/hooks';

export interface PremiumLoaderProps extends AmbientBaseProps {
  /** Loader size. Default: 48 */
  size?: number;
  color?: string;
}

/**
 * Elegant orbiting loader with glow.
 */
export function PremiumLoader({
  style,
  size = 48,
  color = '#7b2ff7',
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: PremiumLoaderProps) {
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed, isPaused, 1500);
  const center = size / 2;
  const orbitRadius = size * 0.35;

  const dotX = useDerivedValue(() => center + Math.cos(clock.value * Math.PI * 2) * orbitRadius);
  const dotY = useDerivedValue(() => center + Math.sin(clock.value * Math.PI * 2) * orbitRadius);

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Canvas style={{ width: size, height: size }}>
        <Group>
          <Circle cx={center} cy={center} r={size * 0.4} color={color} opacity={0.1 * intensity}>
            <BlurMask blur={8} style="normal" />
          </Circle>
          <Circle cx={dotX} cy={dotY} r={size * 0.08} color={color} opacity={intensity}>
            <BlurMask blur={4} style="normal" />
          </Circle>
        </Group>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
