import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Circle, Group } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { ParticleProps } from '../../core/types';
import {
  useAmbientClock,
  useContainerSize,
  useIntensity,
  useSpeed,
  useReducedMotion,
} from '../../core/hooks';
import { createRng, randomBetween } from '../../core/utils/math';

export interface FloatingDustProps extends ParticleProps {}

function DustMote({
  mote,
  clock,
  intensity,
  width,
  height,
}: {
  mote: { x: number; y: number; size: number; phase: number };
  clock: SharedValue<number>;
  intensity: number;
  width: number;
  height: number;
}) {
  const cx = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2 + mote.phase;
    return (mote.x + Math.sin(t * 0.3) * 0.02) * width;
  });

  const cy = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2 + mote.phase;
    return (mote.y - t * 0.05) * height;
  });

  const opacity = useDerivedValue(() => 0.15 * intensity);

  return <Circle cx={cx} cy={cy} r={mote.size} color="#ffffff" opacity={opacity} />;
}

/**
 * Subtle floating dust motes caught in light.
 */
export function FloatingDust({
  style,
  count = 40,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: FloatingDustProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed * 0.2, isPaused, 40000);

  const motes = useMemo(() => {
    const rng = createRng(55);
    return Array.from({ length: count }, (_, i) => ({
      x: randomBetween(rng, 0, 1),
      y: randomBetween(rng, 0, 1),
      size: randomBetween(rng, 0.5, 1.5),
      phase: randomBetween(rng, 0, Math.PI * 2),
      index: i,
    }));
  }, [count]);

  return (
    <View style={[styles.container, style]} pointerEvents="none" onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group>
          {motes.map((mote) => (
            <DustMote
              key={mote.index}
              mote={mote}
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
