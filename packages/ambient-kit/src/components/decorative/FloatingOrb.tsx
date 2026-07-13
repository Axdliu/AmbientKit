import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Circle, BlurMask, Group } from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import { useAmbientClock, useIntensity, useSpeed, useReducedMotion } from '../../core/hooks';

export interface FloatingOrbProps extends AmbientBaseProps {
  /** Orb color. Default: #7b2ff7 */
  color?: string;
  /** Orb size as fraction of screen. Default: 0.15 */
  size?: number;
}

/**
 * Single floating luminous orb with gentle drift.
 */
export function FloatingOrb({
  style,
  color = '#7b2ff7',
  size = 0.15,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: FloatingOrbProps) {
  const [layout, setLayout] = React.useState({ width: 0, height: 0 });
  const { width, height } = layout;
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed, isPaused, 10000);
  const orbSize = Math.min(width, height) * size;

  const cx = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2;
    return width * (0.5 + Math.sin(t * 0.3) * 0.2);
  });

  const cy = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2;
    return height * (0.5 + Math.sin(t * 0.25) * 0.15);
  });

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
        <Group blendMode="screen">
          <Circle cx={cx} cy={cy} r={orbSize} color={color} opacity={0.15 * intensity}>
            <BlurMask blur={40} style="normal" />
          </Circle>
          <Circle cx={cx} cy={cy} r={orbSize * 0.4} color={color} opacity={0.5 * intensity}>
            <BlurMask blur={15} style="normal" />
          </Circle>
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
