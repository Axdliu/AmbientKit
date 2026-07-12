import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, RoundedRect, LinearGradient, vec } from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import { useAmbientClock, useIntensity, useSpeed, useReducedMotion } from '../../core/hooks';

export interface AnimatedBorderProps extends AmbientBaseProps {
  children?: React.ReactNode;
  borderRadius?: number;
  borderWidth?: number;
  colors?: readonly string[];
}

/**
 * Container with animated gradient border.
 */
export function AnimatedBorder({
  children,
  style,
  borderRadius = 16,
  borderWidth = 2,
  colors = ['#7b2ff7', '#00d2ff', '#7b2ff7'],
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: AnimatedBorderProps) {
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed, isPaused, 4000);
  const [layout, setLayout] = React.useState({ width: 0, height: 0 });

  const gradientStart = useDerivedValue(() => {
    const t = clock.value;
    return vec(layout.width * t, 0);
  });

  const gradientEnd = useDerivedValue(() => {
    const t = clock.value;
    return vec(layout.width * (1 - t), layout.height);
  });

  return (
    <View
      style={[styles.container, { borderRadius }, style]}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        setLayout({ width, height });
      }}
    >
      {layout.width > 0 && (
        <Canvas style={StyleSheet.absoluteFill}>
          <RoundedRect
            x={borderWidth / 2}
            y={borderWidth / 2}
            width={layout.width - borderWidth}
            height={layout.height - borderWidth}
            r={borderRadius}
            style="stroke"
            strokeWidth={borderWidth}
            opacity={intensity}
          >
            <LinearGradient start={gradientStart} end={gradientEnd} colors={[...colors]} />
          </RoundedRect>
        </Canvas>
      )}
      <View style={[styles.content, { borderRadius: borderRadius - borderWidth }]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  content: {
    margin: 2,
    overflow: 'hidden',
  },
});
