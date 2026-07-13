import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Circle, Group } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { ParticleProps } from '../../core/types';
import { palettes } from '../../core/theme';
import {
  useAmbientClock,
  useContainerSize,
  useIntensity,
  useSpeed,
  useReducedMotion,
} from '../../core/hooks';
import { normalizePalette } from '../../core/utils';
import { createRng, randomBetween } from '../../core/utils/math';

export interface ParticleFieldProps extends ParticleProps {
  /** Particle size range [min, max]. Default: [1, 3] */
  sizeRange?: [number, number];
}

interface ParticleConfig {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  phase: number;
  index: number;
}

function FieldParticle({
  particle,
  clock,
  intensity,
  width,
  height,
}: {
  particle: ParticleConfig;
  clock: SharedValue<number>;
  intensity: number;
  width: number;
  height: number;
}) {
  const cx = useDerivedValue(() => {
    const t = clock.value;
    const x = (particle.x + particle.vx * t) % 1;
    return (x < 0 ? x + 1 : x) * width;
  });

  const cy = useDerivedValue(() => {
    const t = clock.value;
    const y = (particle.y + particle.vy * t) % 1;
    return (y < 0 ? y + 1 : y) * height;
  });

  const opacity = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2 + particle.phase;
    return (0.15 + Math.sin(t) * 0.35) * intensity;
  });

  return <Circle cx={cx} cy={cy} r={particle.size} color={particle.color} opacity={opacity} />;
}

/**
 * Drifting particle field for depth and atmosphere.
 * Works well as an overlay on any background.
 */
export function ParticleField({
  style,
  count = 60,
  colors = palettes.cosmic,
  sizeRange = [1, 3],
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: ParticleFieldProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed * 0.3, isPaused, 30000);
  const palette = useMemo(() => normalizePalette(colors), [colors]);

  const particles = useMemo(() => {
    const rng = createRng(123);
    return Array.from({ length: count }, (_, i) => ({
      x: randomBetween(rng, 0, 1),
      y: randomBetween(rng, 0, 1),
      vx: randomBetween(rng, -0.3, 0.3),
      vy: randomBetween(rng, -0.2, 0.2),
      size: randomBetween(rng, sizeRange[0], sizeRange[1]),
      color: palette[i % palette.length] ?? '#ffffff',
      phase: randomBetween(rng, 0, Math.PI * 2),
      index: i,
    }));
  }, [count, palette, sizeRange]);

  return (
    <View style={[styles.container, style]} pointerEvents="none" onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group>
          {particles.map((p) => (
            <FieldParticle
              key={p.index}
              particle={p}
              clock={clock}
              intensity={intensity}
              width={width}
              height={height}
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
