import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Circle, BlurMask, Group } from '@shopify/react-native-skia';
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

export interface FirefliesProps extends ParticleProps {}

interface FireflyConfig {
  x: number;
  y: number;
  phase: number;
  wander: number;
  size: number;
  color: string;
  index: number;
}

function Firefly({
  fly,
  clock,
  intensity,
  width,
  height,
}: {
  fly: FireflyConfig;
  clock: SharedValue<number>;
  intensity: number;
  width: number;
  height: number;
}) {
  const cx = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2 + fly.phase;
    return (fly.x + Math.sin(t * fly.wander) * 0.08) * width;
  });

  const cy = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2 + fly.phase;
    return (fly.y + Math.cos(t * fly.wander * 0.8) * 0.06) * height;
  });

  const opacity = useDerivedValue(() => {
    const t = clock.value * Math.PI * 4 + fly.phase;
    return (0.2 + Math.sin(t) * 0.6) * intensity;
  });

  const glowOpacity = useDerivedValue(() => opacity.value * 0.3);

  return (
    <Group>
      <Circle cx={cx} cy={cy} r={fly.size * 3} color={fly.color} opacity={glowOpacity}>
        <BlurMask blur={12} style="normal" />
      </Circle>
      <Circle cx={cx} cy={cy} r={fly.size} color={fly.color} opacity={opacity} />
    </Group>
  );
}

/**
 * Gentle floating fireflies with soft glow.
 * Perfect for evening, nature, and calm wellness screens.
 */
export function Fireflies({
  style,
  count = 20,
  colors = ['#fffde7', '#ffd54f', '#aeea00'],
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: FirefliesProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed * 0.5, isPaused, 20000);
  const palette = useMemo(() => normalizePalette(colors), [colors]);

  const flies = useMemo(() => {
    const rng = createRng(99);
    return Array.from({ length: count }, (_, i) => ({
      x: randomBetween(rng, 0.05, 0.95),
      y: randomBetween(rng, 0.05, 0.95),
      phase: randomBetween(rng, 0, Math.PI * 2),
      wander: randomBetween(rng, 0.5, 2),
      size: randomBetween(rng, 1.5, 3),
      color: palette[i % palette.length] ?? '#ffd54f',
      index: i,
    }));
  }, [count, palette]);

  return (
    <View style={[styles.container, style]} pointerEvents="none" onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group blendMode="screen">
          {flies.map((fly) => (
            <Firefly
              key={fly.index}
              fly={fly}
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
