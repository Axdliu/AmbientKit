import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { BlurMask, Canvas, Group, RoundedRect } from '@shopify/react-native-skia';
import type { InteractiveProps } from '../../core/types';
import { useIntensity } from '../../core/hooks';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface GlowButtonProps extends InteractiveProps {
  label?: string;
  /** Glow color. Default: #7b2ff7 */
  glowColor?: string;
  /** Button container style. */
  buttonStyle?: StyleProp<ViewStyle>;
}

/**
 * Pressable button with animated glow aura.
 */
export function GlowButton({
  children,
  label,
  onPress,
  disabled = false,
  color = '#7b2ff7',
  glowColor,
  intensity: intensityProp,
  style,
  buttonStyle,
}: GlowButtonProps) {
  const intensity = useIntensity(intensityProp);
  const glow = glowColor ?? color;
  const [layout, setLayout] = React.useState({ width: 150, height: 52 });
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.4 * intensity);

  React.useEffect(() => {
    glowOpacity.value = withTiming(0.4 * intensity, { duration: 200 });
  }, [glowOpacity, intensity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15 });
    glowOpacity.value = withTiming(0.7 * intensity, { duration: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12 });
    glowOpacity.value = withTiming(0.4 * intensity, { duration: 300 });
  };

  return (
    <View style={[styles.wrapper, style]}>
      <Animated.View
        style={[
          styles.glowContainer,
          { width: layout.width + 24, height: layout.height + 24 },
          glowStyle,
        ]}
        pointerEvents="none"
      >
        <Canvas style={styles.glowCanvas}>
          <Group blendMode="screen">
            <RoundedRect
              x={12}
              y={12}
              width={layout.width}
              height={layout.height}
              r={layout.height / 2}
              color={glow}
              opacity={0.55}
            >
              <BlurMask blur={9} style="normal" />
            </RoundedRect>
          </Group>
        </Canvas>
      </Animated.View>
      <AnimatedPressable
        accessibilityRole="button"
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setLayout((current) =>
            current.width === width && current.height === height ? current : { width, height }
          );
        }}
        style={[styles.button, { borderColor: color }, animatedStyle, buttonStyle]}
      >
        {children ?? <Text style={[styles.label, { color }]}>{label ?? 'Continue'}</Text>}
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowContainer: {
    position: 'absolute',
    overflow: 'hidden',
  },
  glowCanvas: {
    flex: 1,
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 28,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 150,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
