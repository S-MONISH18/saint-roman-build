import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Colors, Fonts } from '../theme/tokens';

interface CheckoutStepsBarProps {
  currentStep: 1 | 2 | 3;
}

const STEPS = [
  { num: 1, label: '1. Address' },
  { num: 2, label: '2. Delivery' },
  { num: 3, label: '3. Payment' },
] as const;

const CheckoutStepsBarComponent: React.FC<CheckoutStepsBarProps> = ({ currentStep }) => {
  return (
    <View style={styles.wrap}>
      <View style={styles.labelsRow}>
        {STEPS.map(s => {
          const active = s.num === currentStep;
          const done = s.num < currentStep;
          return (
            <Text
              key={s.num}
              style={[
                styles.stepLabel,
                (active || done) && styles.stepLabelActive,
                active && styles.stepLabelCurrent,
              ]}
              numberOfLines={1}
              maxFontSizeMultiplier={1.1}>
              {s.label}
            </Text>
          );
        })}
      </View>
      <View style={styles.barsRow}>
        {STEPS.map(s => {
          const filled = s.num <= currentStep;
          return (
            <View
              key={s.num}
              style={[styles.bar, filled ? styles.barFill : styles.barTrack]}
            />
          );
        })}
      </View>
    </View>
  );
};

export const CheckoutStepsBar = memo(CheckoutStepsBarComponent);

const styles = StyleSheet.create({
  wrap: {
    marginBottom: 16,
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  stepLabel: {
    flex: 1,
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    fontWeight: '600',
    color: Colors.textMuted,
    textAlign: 'center',
  },
  stepLabelActive: {
    color: Colors.textPrimary,
  },
  stepLabelCurrent: {
    color: Colors.gold,
    fontWeight: '700',
  },
  barsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  bar: {
    flex: 1,
    height: 3.5,
    borderRadius: 2,
  },
  barFill: {
    backgroundColor: Colors.obsidian,
  },
  barTrack: {
    backgroundColor: Colors.borderStrong,
  },
});
