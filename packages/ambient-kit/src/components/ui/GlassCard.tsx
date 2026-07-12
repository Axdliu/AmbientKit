import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Canvas, RoundedRect, LinearGradient, vec, BlurMask } from '@shopify/react-native-skia';
import type { AmbientBaseProps } from '../../core/types';
import { useIntensity } from '../../core/hooks';

export interface GlassCardProps extends AmbientBaseProps {
  children?: React.ReactNode;
  /** Border radius. Default: 20 */
  borderRadius?: number;
  /** Card padding. Default: 20 */
  padding?: number;
  /** Frost tint color. Default: rgba(255,255,255,0.08) */
  tint?: string;
  contentStyle?: StyleProp<ViewStyle>;
}

/**
 * Frosted glass card with subtle border shimmer.
 */
export function GlassCard({
  children,
  style,
  borderRadius = 20,
  padding = 20,
  tint = 'rgba(255,255,255,0.08)',
  intensity: intensityProp,
  contentStyle,
}: GlassCardProps) {
  const intensity = useIntensity(intensityProp);
  const [layout, setLayout] = React.useState({ width: 0, height: 0 });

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
            x={0}
            y={0}
            width={layout.width}
            height={layout.height}
            r={borderRadius}
            color={tint}
          />
          <RoundedRect
            x={0}
            y={0}
            width={layout.width}
            height={layout.height}
            r={borderRadius}
            style="stroke"
            strokeWidth={1}
            opacity={0.3 * intensity}
          >
            <LinearGradient
              start={vec(0, 0)}
              end={vec(layout.width, layout.height)}
              colors={['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.05)', 'rgba(255,255,255,0.2)']}
            />
          </RoundedRect>
          <BlurMask blur={0.5} style="solid" />
        </Canvas>
      )}
      <View style={[{ padding, borderRadius }, contentStyle]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.15)',
  },
});
