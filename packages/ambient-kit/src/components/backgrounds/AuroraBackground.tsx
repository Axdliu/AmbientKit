import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Canvas,
  Rect,
  LinearGradient,
  vec,
  BlurMask,
  Circle,
  Group,
} from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { BackgroundProps } from '../../core/types';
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

export interface AuroraBackgroundProps extends BackgroundProps {
  /** Number of aurora bands. Default: 4 */
  bands?: number;
}

interface OrbConfig {
  cx: number;
  cy: number;
  radius: number;
  phase: number;
  color: string;
  index: number;
}

function AuroraOrb({
  orb,
  clock,
  intensity,
  width,
  height,
}: {
  orb: OrbConfig;
  clock: SharedValue<number>;
  intensity: number;
  width: number;
  height: number;
}) {
  const cx = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2 + orb.phase;
    const drift = 0.08 * intensity;
    return (orb.cx + Math.sin(t + orb.index) * drift) * width;
  });

  const cy = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2 + orb.phase;
    const drift = 0.08 * intensity;
    return (orb.cy + Math.cos(t * 0.7 + orb.index) * drift) * height;
  });

  const r = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2 + orb.phase;
    return (
      orb.radius * (0.85 + Math.sin(t * 0.5) * 0.15 * intensity) * Math.min(width, height) * 0.4
    );
  });

  return (
    <Circle cx={cx} cy={cy} r={r} color={orb.color} opacity={0.35 * intensity}>
      <BlurMask blur={80} style="normal" />
    </Circle>
  );
}

/**
 * Flowing aurora borealis gradient background.
 * Ideal for meditation, sleep, and cosmic-themed screens.
 */
export function AuroraBackground({
  style,
  colors = palettes.aurora,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
  bands = 4,
  children,
}: AuroraBackgroundProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed, isPaused, 12000);
  const palette = useMemo(() => normalizePalette(colors), [colors]);

  const orbs = useMemo(() => {
    const rng = createRng(42);
    return Array.from({ length: bands }, (_, i) => ({
      cx: randomBetween(rng, 0.1, 0.9),
      cy: randomBetween(rng, 0.1, 0.9),
      radius: randomBetween(rng, 0.3, 0.6),
      phase: randomBetween(rng, 0, Math.PI * 2),
      color: palette[i % palette.length] ?? '#7b2ff7',
      index: i,
    }));
  }, [bands, palette]);

  return (
    <View style={[styles.container, style]} onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(width, height)}
            colors={[palette[0] ?? '#0f0c29', palette[1] ?? '#302b63']}
          />
        </Rect>
        <Group blendMode="screen">
          {orbs.map((orb) => (
            <AuroraOrb
              key={orb.index}
              orb={orb}
              clock={clock}
              intensity={intensity}
              width={width}
              height={height}
            />
          ))}
        </Group>
      </Canvas>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#0a0a0f',
  },
});
