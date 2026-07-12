import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Canvas, Circle, BlurMask, Group } from '@shopify/react-native-skia';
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
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.6 * intensity);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15 });
    glowOpacity.value = withTiming(1 * intensity, { duration: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 12 });
    glowOpacity.value = withTiming(0.6 * intensity, { duration: 300 });
  };

  return (
    <View style={[styles.wrapper, style]}>
      <Animated.View style={[styles.glowContainer, glowStyle]} pointerEvents="none">
        <Canvas style={styles.glowCanvas}>
          <Group blendMode="screen">
            <Circle cx={75} cy={28} r={40} color={glow} opacity={0.5}>
              <BlurMask blur={20} style="normal" />
            </Circle>
          </Group>
        </Canvas>
      </Animated.View>
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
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
    width: 150,
    height: 56,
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
