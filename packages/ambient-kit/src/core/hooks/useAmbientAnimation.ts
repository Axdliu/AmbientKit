import { useCallback, useEffect, useState } from 'react';
import { AccessibilityInfo, Platform, type LayoutChangeEvent } from 'react-native';
import {
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
  cancelAnimation,
} from 'react-native-reanimated';
import { getAmbientConfig } from '../theme';
import type { Normalized } from '../types';
import { clamp } from '../utils/math';

const MIN_ANIMATION_SPEED = 0.01;

/** Measure the component's own container instead of the full device window. */
export function useContainerSize(): {
  width: number;
  height: number;
  onLayout: (event: LayoutChangeEvent) => void;
} {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const onLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setSize((current) =>
      current.width === width && current.height === height ? current : { width, height }
    );
  }, []);

  return { ...size, onLayout };
}

/** Detect system reduced-motion preference. */
export function useReducedMotion(override?: boolean): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (override !== undefined) {
      setReduced(override);
      return;
    }

    const config = getAmbientConfig();
    if (!config.respectReducedMotion) {
      setReduced(false);
      return;
    }

    if (Platform.OS === 'web') {
      if (typeof window === 'undefined' || !window.matchMedia) {
        return;
      }

      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReduced(media.matches);

      const onChange = (event: MediaQueryListEvent) => {
        setReduced(event.matches);
      };

      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    }

    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduced(enabled);
    });

    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);

    return () => {
      mounted = false;
      subscription?.remove?.();
    };
  }, [override]);

  return reduced;
}

/** Continuous looping animation clock (0 → 1). */
export function useAmbientClock(
  speed = 1,
  paused = false,
  durationMs = 8000
): ReturnType<typeof useSharedValue<number>> {
  const clock = useSharedValue(0);

  useEffect(() => {
    const safeSpeed = Number.isFinite(speed) ? Math.max(speed, MIN_ANIMATION_SPEED) : 1;
    const safeDuration = Number.isFinite(durationMs) ? Math.max(durationMs, 1) : 8000;

    if (paused || speed <= 0) {
      cancelAnimation(clock);
      return;
    }

    clock.value = 0;
    clock.value = withRepeat(
      withTiming(1, { duration: safeDuration / safeSpeed, easing: Easing.linear }),
      -1,
      false
    );

    return () => cancelAnimation(clock);
  }, [clock, speed, paused, durationMs]);

  return clock;
}

/** Resolve intensity with global default fallback. */
export function useIntensity(intensity?: Normalized): number {
  const config = getAmbientConfig();
  const value = intensity ?? config.defaultIntensity;
  return Number.isFinite(value) ? clamp(value, 0, 1) : DEFAULT_INTENSITY;
}

/** Resolve speed with global default fallback. */
export function useSpeed(speed?: number): number {
  const config = getAmbientConfig();
  const value = speed ?? config.defaultSpeed;
  return Number.isFinite(value) ? Math.max(value, 0) : DEFAULT_SPEED;
}

const DEFAULT_INTENSITY = 0.7;
const DEFAULT_SPEED = 1;
