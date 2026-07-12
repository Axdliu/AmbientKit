import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Circle, Group } from '@shopify/react-native-skia';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useSharedValue, withTiming, runOnJS } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import { useIntensity, useReducedMotion, useSpeed } from '../../core/hooks';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export interface WaterRippleProps extends AmbientBaseProps {
  /** Ripple color. Default: rgba(255,255,255,0.3) */
  color?: string;
  /** Max ripple radius. Default: 120 */
  maxRadius?: number;
}

/**
 * Interactive water ripple effect on touch.
 * Great for calm, reflective, or nature-themed interfaces.
 */
export function WaterRipple({
  style,
  color = 'rgba(100,200,255,0.4)',
  maxRadius = 120,
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: WaterRippleProps) {
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const disabled = paused || reducedMotion || speed <= 0;
  const [ripples, setRipples] = React.useState<Ripple[]>([]);
  const nextId = React.useRef(0);
  const timers = React.useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  React.useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      timers.current.clear();
    },
    []
  );

  const addRipple = useCallback(
    (x: number, y: number) => {
      const id = nextId.current++;
      setRipples((prev) => [...prev.slice(-8), { id, x, y }]);
      const timer = setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
        timers.current.delete(timer);
      }, 1500 / speed);
      timers.current.add(timer);
    },
    [speed]
  );

  const tap = Gesture.Tap()
    .enabled(!disabled)
    .onEnd((e) => {
      runOnJS(addRipple)(e.x, e.y);
    });

  return (
    <GestureDetector gesture={tap}>
      <View style={[styles.container, style]}>
        <Canvas style={StyleSheet.absoluteFill}>
          <Group>
            {ripples.map((ripple) => (
              <RippleCircle
                key={ripple.id}
                x={ripple.x}
                y={ripple.y}
                color={color}
                maxRadius={maxRadius * intensity}
                duration={1200 / speed}
              />
            ))}
          </Group>
        </Canvas>
      </View>
    </GestureDetector>
  );
}

function RippleCircle({
  x,
  y,
  color,
  maxRadius,
  duration,
}: {
  x: number;
  y: number;
  color: string;
  maxRadius: number;
  duration: number;
}) {
  const radius = useSharedValue(0);
  const opacity = useSharedValue(0.6);

  React.useEffect(() => {
    radius.value = withTiming(maxRadius, { duration });
    opacity.value = withTiming(0, { duration });
  }, [duration, maxRadius, opacity, radius]);

  return (
    <Circle
      cx={x}
      cy={y}
      r={radius}
      color={color}
      opacity={opacity}
      style="stroke"
      strokeWidth={2}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
});
