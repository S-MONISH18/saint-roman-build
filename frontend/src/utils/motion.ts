import React, { useEffect, useRef } from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';

/**
 * Note: LayoutAnimation on Android Fabric (RN 0.88+) causes Drawee controller
 * detachment and frame drops on image-heavy scroll views. We keep animateLayout
 * as a non-blocking no-op and use GPU-accelerated native-driver Animated views
 * (SmoothTransitionView) for seamless 60fps transitions across both platforms.
 */
export function animateLayout(_preset: 'ease' | 'spring' = 'ease'): void {
  // Intentionally a no-op on Fabric to prevent UI-thread frame stalls.
}

interface SmoothTransitionViewProps {
  transitionKey: string | number;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  duration?: number;
  slideOffset?: number;
}

/**
 * Smooth GPU-composited fade + subtle vertical slide when a dynamic option
 * (gender, tab, filter chip, resolution mode) updates content in place.
 */
export const SmoothTransitionView: React.FC<SmoothTransitionViewProps> = ({
  transitionKey,
  children,
  style,
  duration = 170,
  slideOffset = 4,
}) => {
  const opacity = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    opacity.setValue(0.65);
    translateY.setValue(slideOffset);
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        useNativeDriver: true,
      }),
    ]).start();
  }, [transitionKey, duration, slideOffset, opacity, translateY]);

  return React.createElement(
    Animated.View,
    { style: [style, { opacity, transform: [{ translateY }] }] },
    children,
  );
};
