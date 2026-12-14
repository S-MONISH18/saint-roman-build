import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Fonts } from '../theme/tokens';
import { DepartmentTab } from '../types';

const TABS: DepartmentTab[] = ['OFFER', 'NEW IN', 'WOMEN', 'MEN', 'KIDS'];
const BASE_INDICATOR_WIDTH = 100;

interface SegmentTabsProps {
  active?: DepartmentTab;
  onSelect: (tab: DepartmentTab) => void;
}

export const SegmentTabs: React.FC<SegmentTabsProps> = ({ active, onSelect }) => {
  const activeIndex = active ? TABS.indexOf(active) : -1;
  const tabLayouts = useRef<Record<number, { x: number; width: number }>>({});
  const translateX = useRef(new Animated.Value(0)).current;
  const scaleX = useRef(new Animated.Value(0)).current;
  const hasMeasured = useRef(false);

  useEffect(() => {
    const layout = tabLayouts.current[activeIndex];
    if (activeIndex >= 0 && layout) {
      const targetW = Math.max(12, layout.width - 12);
      const center = layout.x + layout.width / 2;
      const targetX = center - BASE_INDICATOR_WIDTH / 2;
      const targetScale = targetW / BASE_INDICATOR_WIDTH;

      if (!hasMeasured.current) {
        translateX.setValue(targetX);
        scaleX.setValue(targetScale);
        hasMeasured.current = true;
      } else {
        Animated.parallel([
          Animated.spring(translateX, {
            toValue: targetX,
            useNativeDriver: true,
            damping: 22,
            stiffness: 260,
            mass: 0.7,
          }),
          Animated.spring(scaleX, {
            toValue: targetScale,
            useNativeDriver: true,
            damping: 22,
            stiffness: 260,
            mass: 0.7,
          }),
        ]).start();
      }
    }
  }, [activeIndex, translateX, scaleX]);

  return (
    <View style={styles.row}>
      {TABS.map((tab, idx) => {
        const isActive = active === tab;
        return (
          <TouchableOpacity
            key={tab}
            style={styles.tabBtn}
            onPress={() => onSelect(tab)}
            activeOpacity={0.75}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            onLayout={e => {
              const { x, width } = e.nativeEvent.layout;
              tabLayouts.current[idx] = { x, width };
              if (idx === activeIndex && !hasMeasured.current) {
                const targetW = Math.max(12, width - 12);
                const center = x + width / 2;
                translateX.setValue(center - BASE_INDICATOR_WIDTH / 2);
                scaleX.setValue(targetW / BASE_INDICATOR_WIDTH);
                hasMeasured.current = true;
              }
            }}>
            <Text
              maxFontSizeMultiplier={1.15}
              numberOfLines={1}
              style={[styles.tabText, isActive && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
      {activeIndex >= 0 ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.underline,
            {
              transform: [{ translateX }, { scaleX }],
            },
          ]}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
    backgroundColor: Colors.bg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
    height: 40,
    position: 'relative',
  },
  tabBtn: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  tabText: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    letterSpacing: 1.2,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  tabTextActive: {
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  underline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: BASE_INDICATOR_WIDTH,
    height: 1.8,
    backgroundColor: Colors.textPrimary,
  },
});
