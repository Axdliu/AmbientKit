import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Circle, BlurMask, Group } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import {
  useAmbientClock,
  useContainerSize,
  useIntensity,
  useSpeed,
  useReducedMotion,
} from '../../core/hooks';
import { createRng, randomBetween } from '../../core/utils/math';

export interface SparkleTrailProps extends AmbientBaseProps {
  /** Trail origin X (0-1). Default: 0.5 */
  originX?: number;
  /** Trail origin Y (0-1). Default: 0.5 */
  originY?: number;
  color?: string;
}

function Sparkle({
  config,
  clock,
  intensity,
  width,
  height,
}: {
  config: { angle: number; dist: number; size: number; phase: number };
  clock: SharedValue<number>;
  intensity: number;
  width: number;
  height: number;
}) {
  const opacity = useDerivedValue(() => {
    const t = (clock.value + config.phase) % 1;
    return Math.sin(t * Math.PI) * intensity;
  });

  const cx = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2;
    return width * (0.5 + Math.cos(config.angle + t * 0.1) * config.dist * 0.3);
  });

  const cy = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2;
    return height * (0.5 + Math.sin(config.angle + t * 0.1) * config.dist * 0.3);
  });

  return (
    <Circle cx={cx} cy={cy} r={config.size} color="#ffffff" opacity={opacity}>
      <BlurMask blur={4} style="normal" />
    </Circle>
  );
}

/**
 * Orbiting sparkle trail around a focal point.
 */
export function SparkleTrail({
  style,
  originX = 0.5,
  originY = 0.5,
  color = '#ffffff',
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: SparkleTrailProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed, isPaused, 6000);

  const sparkles = useMemo(() => {
    const rng = createRng(33);
    return Array.from({ length: 12 }, () => ({
      angle: randomBetween(rng, 0, Math.PI * 2),
      dist: randomBetween(rng, 0.3, 1),
      size: randomBetween(rng, 1, 3),
      phase: randomBetween(rng, 0, 1),
    }));
  }, []);

  return (
    <View style={[styles.container, style]} pointerEvents="none" onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group blendMode="screen">
          {sparkles.map((s, i) => (
            <Sparkle
              key={i}
              config={s}
              clock={clock}
              intensity={intensity}
              width={width * originX * 2}
              height={height * originY * 2}
            />
          ))}
        </Group>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
});
