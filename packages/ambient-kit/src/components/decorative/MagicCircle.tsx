import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas, Circle, Path, Skia, Group } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { AmbientBaseProps } from '../../core/types';
import { useAmbientClock, useIntensity, useSpeed, useReducedMotion } from '../../core/hooks';

export interface MagicCircleProps extends AmbientBaseProps {
  /** Number of rune dots on the circle. Default: 12 */
  runes?: number;
  color?: string;
}

function RuneDot({
  angle,
  radius,
  cx,
  cy,
  clock,
  intensity,
  color,
  index,
}: {
  angle: number;
  radius: number;
  cx: number;
  cy: number;
  clock: SharedValue<number>;
  intensity: number;
  color: string;
  index: number;
}) {
  const opacity = useDerivedValue(() => {
    const t = clock.value * Math.PI * 2;
    const phase = angle + t + index * 0.2;
    return (0.3 + Math.sin(phase * 3) * 0.5) * intensity;
  });

  const x = cx + Math.cos(angle) * radius;
  const y = cy + Math.sin(angle) * radius;

  return <Circle cx={x} cy={y} r={3} color={color} opacity={opacity} />;
}

/**
 * Mystical rotating circle with glowing rune markers.
 */
export function MagicCircle({
  style,
  runes = 12,
  color = '#7b2ff7',
  intensity: intensityProp,
  speed: speedProp,
  paused = false,
  reducedMotion: reducedMotionProp,
}: MagicCircleProps) {
  const [layout, setLayout] = React.useState({ width: 0, height: 0 });
  const { width, height } = layout;
  const intensity = useIntensity(intensityProp);
  const speed = useSpeed(speedProp);
  const reducedMotion = useReducedMotion(reducedMotionProp);
  const isPaused = paused || reducedMotion;
  const clock = useAmbientClock(speed * 0.5, isPaused, 8000);

  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * 0.35;

  const circlePath = useMemo(() => {
    const path = Skia.Path.Make();
    path.addCircle(cx, cy, radius);
    return path;
  }, [cx, cy, radius]);

  const rotation = useDerivedValue(() => clock.value * Math.PI * 2);
  const groupTransform = useDerivedValue(() => [{ rotate: rotation.value }]);

  const angles = useMemo(
    () => Array.from({ length: runes }, (_, i) => (i / runes) * Math.PI * 2),
    [runes]
  );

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
        <Group transform={groupTransform} origin={{ x: cx, y: cy }}>
          <Path
            path={circlePath}
            style="stroke"
            strokeWidth={1.5}
            color={color}
            opacity={0.4 * intensity}
          />
          {angles.map((angle, i) => (
            <RuneDot
              key={i}
              angle={angle}
              radius={radius}
              cx={cx}
              cy={cy}
              clock={clock}
              intensity={intensity}
              color={color}
              index={i}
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
