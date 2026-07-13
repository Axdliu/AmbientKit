import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Canvas,
  Circle,
  BlurMask,
  Group,
  Rect,
  LinearGradient,
  vec,
} from '@shopify/react-native-skia';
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

export interface MeteorProps extends AmbientBaseProps {
  /** Meteors per cycle. Default: 3 */
  count?: number;
}

const TAIL_LENGTH = 40;
const TAIL_THICKNESS = 2;

function MeteorStreak({
  config,
  clock,
  intensity,
  width,
  height,
}: {
  config: { startX: number; delay: number; speed: number };
  clock: SharedValue<number>;
  intensity: number;
  width: number;
  height: number;
}) {
  const progress = useDerivedValue(() => {
    const t = (clock.value + config.delay) % 1;
    return t * config.speed;
  });

  const cx = useDerivedValue(() => config.startX * width + progress.value * width * 0.8);
  const cy = useDerivedValue(() => progress.value * height * 1.2 - height * 0.1);
  const opacity = useDerivedValue(() => {
    const t = progress.value;
    return t > 0 && t < 0.8 ? (1 - t) * intensity : 0;
  });

  const tailOpacity = useDerivedValue(() => opacity.value * 0.5);
  const origin = useDerivedValue(() => ({ x: cx.value, y: cy.value }));
  const moveAngle = Math.atan2(height * 1.2, width * 0.8);

  return (
    <Group>
      <Circle cx={cx} cy={cy} r={2} color="#ffffff" opacity={opacity} />
      <Group transform={[{ rotate: moveAngle }]} origin={origin}>
        <Rect
          x={-TAIL_LENGTH}
          y={-TAIL_THICKNESS / 2}
          width={TAIL_LENGTH}
          height={TAIL_THICKNESS}
          opacity={tailOpacity}
        >
          <LinearGradient
            start={vec(0, 0)}
            end={vec(TAIL_LENGTH, 0)}
            colors={['transparent', '#ffffff']}
          />
          <BlurMask blur={2} style="normal" />
        </Rect>
      </Group>
    </Group>
  );
}

/**
 * Shooting meteors across the night sky.
 */
export function Meteor({
  style,
  count = 3,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: MeteorProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed, isPaused, 8000);

  const meteors = useMemo(() => {
    const rng = createRng(88);
    return Array.from({ length: count }, () => ({
      startX: randomBetween(rng, 0.1, 0.7),
      delay: randomBetween(rng, 0, 0.8),
      speed: randomBetween(rng, 0.8, 1.2),
    }));
  }, [count]);

  return (
    <View style={[styles.container, style]} pointerEvents="none" onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group blendMode="screen">
          {meteors.map((m, i) => (
            <MeteorStreak
              key={i}
              config={m}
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
