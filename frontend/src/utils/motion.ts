import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleProp, ViewStyle } from 'react-native';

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
  slideXOffset?: number;
  animateOnMount?: boolean;
}

/**
 * Smooth GPU-composited fade + subtle slide when a dynamic option
 * (gender, tab, filter chip, resolution mode, or page view) updates in place.
 */
export const SmoothTransitionView: React.FC<SmoothTransitionViewProps> = ({
  transitionKey,
  children,
  style,
  duration = 200,
  slideOffset = 4,
  slideXOffset = 0,
  animateOnMount = false,
}) => {
  const opacity = useRef(new Animated.Value(animateOnMount ? 0.01 : 1)).current;
  const translateY = useRef(new Animated.Value(animateOnMount ? slideOffset : 0)).current;
  const translateX = useRef(new Animated.Value(animateOnMount ? slideXOffset : 0)).current;
  const isFirst = useRef(true);
  const activeAnim = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      if (!animateOnMount) {
        return;
      }
    }

    activeAnim.current?.stop();
    opacity.setValue(animateOnMount && isFirst.current ? 0.01 : 0.6);
    translateY.setValue(slideOffset);
    translateX.setValue(slideXOffset);

    const anim = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateX, {
        toValue: 0,
        duration,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    activeAnim.current = anim;
    anim.start(() => {
      if (activeAnim.current === anim) {
        activeAnim.current = null;
      }
    });

    return () => {
      anim.stop();
    };
  }, [transitionKey, duration, slideOffset, slideXOffset, animateOnMount, opacity, translateY, translateX]);

  return React.createElement(
    Animated.View,
    { style: [style, { opacity, transform: [{ translateY }, { translateX }] }] },
    children,
  );
};
