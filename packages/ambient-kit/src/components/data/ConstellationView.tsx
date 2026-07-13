import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Circle, Line, Group } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import { useAmbientClock, useIntensity, useSpeed, useReducedMotion } from '../../core/hooks';
import { createRng, randomBetween } from '../../core/utils/math';

export interface ConstellationViewProps extends AmbientBaseProps {
  /** Number of stars. Default: 20 */
  starCount?: number;
  color?: string;
}

interface Star {
  x: number;
  y: number;
  size: number;
  phase: number;
}

function ConstellationStar({
  star,
  clock,
  intensity,
  width,
  height,
  color,
}: {
  star: Star;
  clock: SharedValue<number>;
  intensity: number;
  width: number;
  height: number;
  color: string;
}) {
  const opacity = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2 + star.phase;
    return (0.4 + Math.sin(t) * 0.4) * intensity;
  });

  return (
    <Circle
      cx={star.x * width}
      cy={star.y * height}
      r={star.size}
      color={color}
      opacity={opacity}
    />
  );
}

/**
 * Animated constellation of connected stars.
 * Perfect for astronomy, navigation, and cosmic themes.
 */
export function ConstellationView({
  style,
  starCount = 20,
  color = '#ffffff',
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: ConstellationViewProps) {
  const [layout, setLayout] = React.useState({ width: 0, height: 0 });
  const { width, height } = layout;
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed * 0.3, isPaused, 15000);

  const stars = useMemo(() => {
    const rng = createRng(17);
    return Array.from({ length: starCount }, () => ({
      x: randomBetween(rng, 0.1, 0.9),
      y: randomBetween(rng, 0.1, 0.9),
      size: randomBetween(rng, 1.5, 3.5),
      phase: randomBetween(rng, 0, Math.PI * 2),
    }));
  }, [starCount]);

  const connections = useMemo(() => {
    const lines: { x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 0; i < stars.length; i++) {
      const closest = stars
        .map((s, j) => ({ j, dist: Math.hypot(s.x - stars[i]!.x, s.y - stars[i]!.y) }))
        .filter((s) => s.j !== i)
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 2);
      for (const c of closest) {
        if (c.dist < 0.25) {
          lines.push({
            x1: stars[i]!.x,
            y1: stars[i]!.y,
            x2: stars[c.j]!.x,
            y2: stars[c.j]!.y,
          });
        }
      }
    }
    return lines;
  }, [stars]);

  return (
    <View
      style={[styles.container, style]}
      pointerEvents="none"
      onLayout={(event) => {
        const { width: nextWidth, height: nextHeight } = event.nativeEvent.layout;
        setLayout((current) =>
          current.width === nextWidth && current.height === nextHeight
            ? current
            : { width: nextWidth, height: nextHeight }
        );
      }}
    >
      <Canvas style={StyleSheet.absoluteFill}>
        <Group opacity={0.2 * intensity}>
          {connections.map((line, i) => (
            <Line
              key={i}
              p1={{ x: line.x1 * width, y: line.y1 * height }}
              p2={{ x: line.x2 * width, y: line.y2 * height }}
              color={color}
              strokeWidth={0.5}
            />
          ))}
        </Group>
        {stars.map((star, i) => (
          <ConstellationStar
            key={i}
            star={star}
            clock={clock}
            intensity={intensity}
            width={width}
            height={height}
            color={color}
          />
        ))}
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
});
