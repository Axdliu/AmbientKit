import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurMask, Canvas, Circle, Group } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import { useAmbientClock, useIntensity, useReducedMotion, useSpeed } from '../../core/hooks';

export interface OrbitLoaderProps extends AmbientBaseProps {
  /** Loader diameter. Default: 56 */
  size?: number;
  /** Number of orbiting dots. Default: 3 */
  count?: number;
  /** Dot color. Default: #00d2ff */
  color?: string;
}

function OrbitDot({
  index,
  count,
  clock,
  center,
  radius,
  color,
  intensity,
}: {
  index: number;
  count: number;
  clock: SharedValue<number>;
  center: number;
  radius: number;
  color: string;
  intensity: number;
}) {
  const angle = useDerivedValue(() => clock.value * Math.PI * 2 + (index / count) * Math.PI * 2);
  const x = useDerivedValue(() => center + Math.cos(angle.value) * radius);
  const y = useDerivedValue(() => center + Math.sin(angle.value) * radius);
  const opacity = useDerivedValue(
    () => (0.35 + ((Math.sin(angle.value) + 1) / 2) * 0.65) * intensity
  );

  return (
    <Circle cx={x} cy={y} r={Math.max(2, center * 0.1)} color={color} opacity={opacity}>
      <BlurMask blur={2} style="normal" />
    </Circle>
  );
}

/** Multi-dot orbital activity indicator. */
export function OrbitLoader({
  style,
  size = 56,
  count = 3,
  color = '#00d2ff',
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: OrbitLoaderProps) {
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const safeSize = Math.max(1, size);
  const safeCount = Math.max(1, Math.floor(count));
  const center = safeSize / 2;
  const clock = useAmbientClock(speed, paused || reducedMotion, 1800);

  return (
    <View style={[styles.container, { width: safeSize, height: safeSize }, style]}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group>
          {Array.from({ length: safeCount }, (_, index) => (
            <OrbitDot
              key={index}
              index={index}
              count={safeCount}
              clock={clock}
              center={center}
              radius={safeSize * 0.32}
              color={color}
              intensity={intensity}
            />
          ))}
        </Group>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({ container: { alignItems: 'center', justifyContent: 'center' } });
