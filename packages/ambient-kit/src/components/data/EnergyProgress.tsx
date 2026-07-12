import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, RoundedRect, LinearGradient, vec } from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';
import type { AmbientBaseProps, Normalized } from '../../core/types';
import { useAmbientClock, useIntensity, useSpeed, useReducedMotion } from '../../core/hooks';

export interface EnergyProgressProps extends AmbientBaseProps {
  /** Progress value from 0 to 1. */
  progress: Normalized;
  /** Bar height. Default: 8 */
  height?: number;
  colors?: readonly string[];
}

/**
 * Glowing energy progress bar with animated shimmer.
 */
export function EnergyProgress({
  style,
  progress,
  height = 8,
  colors = ['#7b2ff7', '#00d2ff'],
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: EnergyProgressProps) {
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed, isPaused, 2000);
  const [layout, setLayout] = React.useState({ width: 0 });

  const shimmerStart = useDerivedValue(() => vec(layout.width * clock.value, 0));
  const shimmerEnd = useDerivedValue(() => vec(layout.width * (clock.value + 0.5), 0));
  const fillWidth = Math.max(0, Math.min(1, progress)) * layout.width;

  return (
    <View
      style={[styles.container, { height }, style]}
      onLayout={(e) => setLayout({ width: e.nativeEvent.layout.width })}
    >
      {layout.width > 0 && (
        <Canvas style={StyleSheet.absoluteFill}>
          <RoundedRect
            x={0}
            y={0}
            width={layout.width}
            height={height}
            r={height / 2}
            color="rgba(255,255,255,0.1)"
          />
          <RoundedRect
            x={0}
            y={0}
            width={fillWidth}
            height={height}
            r={height / 2}
            opacity={intensity}
          >
            <LinearGradient start={vec(0, 0)} end={vec(fillWidth, 0)} colors={[...colors]} />
          </RoundedRect>
          {fillWidth > 0 && (
            <RoundedRect
              x={0}
              y={0}
              width={fillWidth}
              height={height}
              r={height / 2}
              opacity={0.4 * intensity}
            >
              <LinearGradient
                start={shimmerStart}
                end={shimmerEnd}
                colors={['transparent', 'rgba(255,255,255,0.6)', 'transparent']}
              />
            </RoundedRect>
          )}
        </Canvas>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 4,
    overflow: 'hidden',
  },
});
