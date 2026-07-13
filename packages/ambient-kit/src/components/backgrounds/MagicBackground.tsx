import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Canvas,
  Rect,
  LinearGradient,
  RadialGradient,
  vec,
  BlurMask,
  Circle,
  Group,
} from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { BackgroundProps } from '../../core/types';
import { palettes } from '../../core/theme';
import {
  useAmbientClock,
  useContainerSize,
  useIntensity,
  useSpeed,
  useReducedMotion,
} from '../../core/hooks';
import { normalizePalette } from '../../core/utils';
import { createRng, randomBetween } from '../../core/utils/math';

export interface MagicBackgroundProps extends BackgroundProps {
  /** Depth of the vignette effect. Default: 0.5 */
  vignette?: number;
}

/**
 * Layered mystical background with drifting light orbs and vignette.
 * A versatile base for AI, storytelling, and fantasy experiences.
 */
export function MagicBackground({
  style,
  colors = palettes.cosmic,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
  vignette = 0.5,
  children,
}: MagicBackgroundProps) {
  const { width, height, onLayout } = useContainerSize();
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed, isPaused, 16000);
  const palette = useMemo(() => normalizePalette(colors), [colors]);

  const stars = useMemo(() => {
    const rng = createRng(7);
    return Array.from({ length: 30 }, (_, i) => ({
      x: randomBetween(rng, 0, 1),
      y: randomBetween(rng, 0, 1),
      size: randomBetween(rng, 1, 2.5),
      twinkle: randomBetween(rng, 0, Math.PI * 2),
      index: i,
    }));
  }, []);

  const orb1 = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2;
    return {
      cx: (0.3 + Math.sin(t * 0.3) * 0.15) * width,
      cy: (0.4 + Math.cos(t * 0.25) * 0.1) * height,
    };
  });

  const orb2 = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2;
    return {
      cx: (0.7 + Math.cos(t * 0.2) * 0.12) * width,
      cy: (0.6 + Math.sin(t * 0.35) * 0.12) * height,
    };
  });

  const orb1Cx = useDerivedValue(() => orb1.value.cx);
  const orb1Cy = useDerivedValue(() => orb1.value.cy);
  const orb2Cx = useDerivedValue(() => orb2.value.cx);
  const orb2Cy = useDerivedValue(() => orb2.value.cy);

  return (
    <View style={[styles.container, style]} onLayout={onLayout}>
      <Canvas style={StyleSheet.absoluteFill}>
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(0, height)}
            colors={[palette[0] ?? '#0b0014', palette[1] ?? '#1a0033', palette[2] ?? '#0b0014']}
          />
        </Rect>

        <Group blendMode="screen">
          <Circle
            cx={orb1Cx}
            cy={orb1Cy}
            r={Math.min(width, height) * 0.35 * intensity}
            color={palette[3] ?? '#e040fb'}
            opacity={0.25 * intensity}
          >
            <BlurMask blur={60} style="normal" />
          </Circle>
          <Circle
            cx={orb2Cx}
            cy={orb2Cy}
            r={Math.min(width, height) * 0.3 * intensity}
            color={palette[4] ?? '#00e5ff'}
            opacity={0.2 * intensity}
          >
            <BlurMask blur={50} style="normal" />
          </Circle>
        </Group>

        {stars.map((star) => (
          <MagicStar
            key={star.index}
            star={star}
            clock={clock}
            intensity={intensity}
            width={width}
            height={height}
          />
        ))}

        <Rect x={0} y={0} width={width} height={height}>
          <RadialGradient
            c={vec(width / 2, height / 2)}
            r={Math.max(width, height) * 0.7}
            colors={['transparent', `rgba(0,0,0,${vignette * intensity})`]}
          />
        </Rect>
      </Canvas>
      {children}
    </View>
  );
}

function MagicStar({
  star,
  clock,
  intensity,
  width,
  height,
}: {
  star: { x: number; y: number; size: number; twinkle: number; index: number };
  clock: SharedValue<number>;
  intensity: number;
  width: number;
  height: number;
}) {
  const opacity = useDerivedValue(() => {
    const t = clock.value * Math.PI * 4 + star.twinkle;
    return (0.3 + Math.sin(t) * 0.5) * intensity;
  });

  return (
    <Circle
      cx={star.x * width}
      cy={star.y * height}
      r={star.size}
      color="#ffffff"
      opacity={opacity}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#0b0014',
  },
});
