import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Rect, LinearGradient, vec, BlurMask, Group } from '@shopify/react-native-skia';
import { useDerivedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import {
  useAmbientClock,
  useContainerSize,
  useIntensity,
  useSpeed,
  useReducedMotion,
} from '../../core/hooks';

export interface LightRayProps extends AmbientBaseProps {
  color?: string;
  /** Ray angle in degrees. Default: -30 */
  angle?: number;
}

/**
 * Volumetric light ray (god ray) effect.
 */
export function LightRay({
  style,
  color = 'rgba(255,255,255,0.15)',
  angle = -30,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: LightRayProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed * 0.2, isPaused, 10000);

  const rayOpacity = useDerivedValue(
    () => (0.1 + Math.sin(clock.value * Math.PI * 2) * 0.05) * intensity
  );

  return (
    <View style={[styles.container, style]} pointerEvents="none" onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Group
          transform={[{ rotate: (angle * Math.PI) / 180 }]}
          origin={{ x: width / 2, y: 0 }}
          opacity={rayOpacity}
        >
          <Rect x={width * 0.3} y={-height} width={width * 0.15} height={height * 2}>
            <LinearGradient
              start={vec(width * 0.375, 0)}
              end={vec(width * 0.375, height)}
              colors={['transparent', color, 'transparent']}
            />
            <BlurMask blur={30} style="normal" />
          </Rect>
          <Rect x={width * 0.45} y={-height} width={width * 0.08} height={height * 2}>
            <LinearGradient
              start={vec(width * 0.49, 0)}
              end={vec(width * 0.49, height)}
              colors={['transparent', color, 'transparent']}
            />
            <BlurMask blur={20} style="normal" />
          </Rect>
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
