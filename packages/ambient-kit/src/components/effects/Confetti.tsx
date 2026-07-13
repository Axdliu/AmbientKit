import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Rect, Group } from '@shopify/react-native-skia';
import {
  cancelAnimation,
  useDerivedValue,
  useSharedValue,
  withTiming,
  Easing,
  type SharedValue,
} from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import { useContainerSize, useIntensity, useReducedMotion, useSpeed } from '../../core/hooks';
import { createRng, randomBetween } from '../../core/utils/math';

export interface ConfettiProps extends AmbientBaseProps {
  /** Trigger confetti burst. Increment to fire. */
  trigger?: number;
  /** Number of confetti pieces. Default: 50 */
  count?: number;
  colors?: readonly string[];
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  vr: number;
  width: number;
  height: number;
  color: string;
}

/**
 * Celebratory confetti burst animation.
 */
export function Confetti({
  style,
  trigger = 0,
  count = 50,
  colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#1dd1a1'],
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: ConfettiProps) {
  const { width, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const progress = useSharedValue(0);
  const [active, setActive] = React.useState(false);

  const pieces = useMemo(() => {
    const rng = createRng(trigger * 1000 + 1);
    return Array.from({ length: count }, () => ({
      x: randomBetween(rng, width * 0.2, width * 0.8),
      y: -20,
      vx: randomBetween(rng, -3, 3),
      vy: randomBetween(rng, 2, 8),
      rotation: randomBetween(rng, 0, 360),
      vr: randomBetween(rng, -10, 10),
      width: randomBetween(rng, 6, 12),
      height: randomBetween(rng, 8, 16),
      color: colors[Math.floor(rng() * colors.length)] ?? '#ff6b6b',
    }));
  }, [trigger, count, colors, width]);

  useEffect(() => {
    if (trigger > 0 && !paused && !reducedMotion && speed > 0) {
      setActive(true);
      progress.value = 0;
      progress.value = withTiming(1, {
        duration: 3000 / speed,
        easing: Easing.out(Easing.quad),
      });
      const timer = setTimeout(() => setActive(false), 3200 / speed);
      return () => {
        clearTimeout(timer);
        cancelAnimation(progress);
      };
    }

    setActive(false);
    cancelAnimation(progress);
  }, [trigger, paused, progress, reducedMotion, speed]);

  if (!active) return null;

  return (
    <View style={[styles.container, style]} pointerEvents="none" onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group>
          {pieces.map((piece, i) => (
            <ConfettiRect key={i} piece={piece} progress={progress} intensity={intensity} />
          ))}
        </Group>
      </Canvas>
    </View>
  );
}

function ConfettiRect({
  piece,
  progress,
  intensity,
}: {
  piece: ConfettiPiece;
  progress: SharedValue<number>;
  intensity: number;
}) {
  const x = useDerivedValue(() => piece.x + piece.vx * progress.value * 100);
  const y = useDerivedValue(
    () => piece.y + piece.vy * progress.value * 100 + 0.5 * 200 * progress.value * progress.value
  );
  const opacity = useDerivedValue(() => Math.max(0, 1 - progress.value) * intensity);
  const transform = useDerivedValue(() => [
    { rotate: (piece.rotation + piece.vr * progress.value * 100) * (Math.PI / 180) },
  ]);
  const origin = useDerivedValue(() => ({
    x: x.value + piece.width / 2,
    y: y.value + piece.height / 2,
  }));

  return (
    <Rect
      x={x}
      y={y}
      width={piece.width}
      height={piece.height}
      color={piece.color}
      opacity={opacity}
      transform={transform}
      origin={origin}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
  },
});
