import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Group, Line } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import {
  useAmbientClock,
  useContainerSize,
  useIntensity,
  useReducedMotion,
  useSpeed,
} from '../../core/hooks';
import { createRng, randomBetween } from '../../core/utils';

export interface RainFieldProps extends AmbientBaseProps {
  /** Number of rain drops. Default: 70 */
  count?: number;
  /** Rain color. Default: rgba(180,220,255,0.65) */
  color?: string;
  /** Length of each drop in pixels. Default: 18 */
  dropLength?: number;
  /** Horizontal wind drift. Default: -0.08 */
  wind?: number;
}

interface Drop {
  x: number;
  y: number;
  phase: number;
  velocity: number;
  opacity: number;
}

function RainDrop({
  drop,
  clock,
  width,
  height,
  length,
  wind,
  color,
  intensity,
}: {
  drop: Drop;
  clock: SharedValue<number>;
  width: number;
  height: number;
  length: number;
  wind: number;
  color: string;
  intensity: number;
}) {
  const x = useDerivedValue(() => {
    const progress = (clock.value * drop.velocity + drop.phase) % 1;
    return (drop.x + progress * wind) * width;
  });
  const y = useDerivedValue(() => {
    const progress = (clock.value * drop.velocity + drop.phase) % 1;
    return (drop.y + progress * 1.4 - 0.2) * height;
  });
  const start = useDerivedValue(() => ({ x: x.value, y: y.value }));
  const end = useDerivedValue(() => ({ x: x.value + wind * length, y: y.value + length }));

  return (
    <Line p1={start} p2={end} color={color} opacity={drop.opacity * intensity} strokeWidth={1} />
  );
}

/** Layered falling rain for weather, focus, and atmospheric scenes. */
export function RainField({
  style,
  count = 70,
  color = 'rgba(180,220,255,0.65)',
  dropLength = 18,
  wind = -0.08,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: RainFieldProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const clock = useAmbientClock(speed, paused || reducedMotion, 2600);

  const drops = useMemo(() => {
    const rng = createRng(704);
    return Array.from({ length: Math.max(0, count) }, () => ({
      x: randomBetween(rng, 0.05, 1.05),
      y: randomBetween(rng, -0.2, 0.2),
      phase: randomBetween(rng, 0, 1),
      velocity: randomBetween(rng, 0.8, 1.3),
      opacity: randomBetween(rng, 0.25, 0.9),
    }));
  }, [count]);

  return (
    <View style={[styles.fill, style]} pointerEvents="none" onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group>
          {drops.map((drop, index) => (
            <RainDrop
              key={index}
              drop={drop}
              clock={clock}
              width={width}
              height={height}
              length={Math.max(1, dropLength)}
              wind={wind}
              color={color}
              intensity={intensity}
            />
          ))}
        </Group>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({ fill: { ...StyleSheet.absoluteFillObject } });
