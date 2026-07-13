import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Rect, LinearGradient, vec } from '@shopify/react-native-skia';
import {
  cancelAnimation,
  useDerivedValue,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';
import type { BackgroundProps } from '../../core/types';
import { useContainerSize, useIntensity, useReducedMotion, useSpeed } from '../../core/hooks';

export type WeatherCondition = 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'snowy';

const WEATHER_PALETTES: Record<WeatherCondition, readonly string[]> = {
  sunny: ['#87CEEB', '#FFD700', '#FFA500'],
  cloudy: ['#6b7b8c', '#4a5568', '#2d3748'],
  rainy: ['#2c3e50', '#3498db', '#1a252f'],
  stormy: ['#1a1a2e', '#4a00e0', '#0f0c29'],
  snowy: ['#e8f4f8', '#b8d4e3', '#8bb8d0'],
};

export interface WeatherTransitionProps extends BackgroundProps {
  /** Current weather condition. */
  condition: WeatherCondition;
}

/**
 * Smooth weather mood transition background.
 */
export function WeatherTransition({
  style,
  condition,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
  children,
}: WeatherTransitionProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const previousCondition = React.useRef(condition);
  const [fromCondition, setFromCondition] = React.useState(condition);
  const blend = useSharedValue(1);

  React.useEffect(() => {
    setFromCondition(previousCondition.current);
    previousCondition.current = condition;
    cancelAnimation(blend);

    if (paused || reducedMotion || speed <= 0) {
      blend.value = 1;
      return;
    }

    blend.value = 0;
    blend.value = withTiming(1, { duration: 2000 / speed });

    return () => cancelAnimation(blend);
  }, [condition, paused, reducedMotion, speed, blend]);

  const colors = WEATHER_PALETTES[condition];
  const fromColors = WEATHER_PALETTES[fromCondition];
  const previousOpacity = useDerivedValue(() => (1 - blend.value) * intensity);
  const currentOpacity = useDerivedValue(() => blend.value * intensity);

  return (
    <View style={[styles.container, style]} onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Rect x={0} y={0} width={width} height={height} opacity={previousOpacity}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, height)}
            colors={[fromColors[0]!, fromColors[1]!, fromColors[2]!]}
          />
        </Rect>
        <Rect x={0} y={0} width={width} height={height} opacity={currentOpacity}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, height)}
            colors={[colors[0]!, colors[1]!, colors[2]!]}
          />
        </Rect>
      </Canvas>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
});
