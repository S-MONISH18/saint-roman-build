import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Fonts, Radii } from '../theme/tokens';
import { SmoothTransitionView } from '../utils/motion';
import { useResponsive } from '../utils/responsive';
import { AtelierHeader } from './AtelierHeader';

interface MaisonCareStatusPageProps {
  headerSubtitle: string;
  eyebrow: string;
  headline: string;
  description: string;
  careLines: string[];
  primaryLabel: string;
  onPrimaryPress: () => void;
  secondaryLabel?: string;
  onSecondaryPress?: () => void;
  onBackPress?: () => void;
}

export const MaisonCareStatusPage: React.FC<MaisonCareStatusPageProps> = ({
  headerSubtitle,
  eyebrow,
  headline,
  description,
  careLines,
  primaryLabel,
  onPrimaryPress,
  secondaryLabel,
  onSecondaryPress,
  onBackPress,
}) => {
  const { isCompact, formMaxWidth, horizontalPadding } = useResponsive();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="minimal" subtitle={headerSubtitle} onBackPress={onBackPress} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.body,
          { paddingHorizontal: Math.max(horizontalPadding, 18) },
        ]}>
        <SmoothTransitionView
          transitionKey={headline}
          animateOnMount
          duration={240}
          slideOffset={8}
          style={[styles.innerWrap, formMaxWidth ? { maxWidth: formMaxWidth, alignSelf: 'center', width: '100%' } : null]}>
          <View style={styles.content}>
            <Text style={styles.eyebrow} maxFontSizeMultiplier={1.2}>
              {eyebrow}
            </Text>
            <Text
              style={[styles.headline, isCompact && styles.headlineCompact]}
              maxFontSizeMultiplier={1.25}>
              {headline}
            </Text>
            <Text style={styles.description} maxFontSizeMultiplier={1.25}>
              {description}
            </Text>

            <View style={styles.careCard}>
              <Text style={styles.careLabel} maxFontSizeMultiplier={1.2}>
                MAISON CARE
              </Text>
              {careLines.map((line, idx) => (
                <Text key={idx} style={styles.careBody} maxFontSizeMultiplier={1.25}>
                  {line}
                </Text>
              ))}
            </View>

            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={onPrimaryPress}
              activeOpacity={0.85}>
              <Text
                style={styles.primaryBtnText}
                numberOfLines={1}
                adjustsFontSizeToFit
                maxFontSizeMultiplier={1.15}>
                {primaryLabel}
              </Text>
            </TouchableOpacity>

            {secondaryLabel && onSecondaryPress ? (
              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={onSecondaryPress}
                activeOpacity={0.85}>
                <Text
                  style={styles.secondaryBtnText}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  maxFontSizeMultiplier={1.15}>
                  {secondaryLabel}
                </Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <Text style={styles.footerTag} maxFontSizeMultiplier={1.15}>
            SAINT ROMAN • HAUTE ATELIER
          </Text>
        </SmoothTransitionView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  body: {
    flexGrow: 1,
    paddingTop: 28,
    paddingBottom: 24,
  },
  innerWrap: {
    flexGrow: 1,
    justifyContent: 'space-between',
    gap: 24,
  },
  content: {},
  eyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    letterSpacing: 1.5,
    color: Colors.gold,
    fontWeight: '600',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  headline: {
    fontFamily: Fonts.serif,
    fontSize: 30,
    color: Colors.textPrimary,
    lineHeight: 36,
    marginBottom: 12,
  },
  headlineCompact: {
    fontSize: 25,
    lineHeight: 31,
  },
  description: {
    fontFamily: Fonts.sans,
    fontSize: 14.5,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 24,
  },
  careCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 18,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    marginBottom: 24,
  },
  careLabel: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    letterSpacing: 1.4,
    color: Colors.gold,
    fontWeight: '700',
    marginBottom: 8,
  },
  careBody: {
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  primaryBtn: {
    backgroundColor: Colors.obsidian,
    borderRadius: Radii.pill,
    minHeight: 50,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primaryBtnText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.3,
    color: Colors.white,
  },
  secondaryBtn: {
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.pill,
    minHeight: 50,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.textPrimary,
  },
  footerTag: {
    textAlign: 'center',
    fontFamily: Fonts.sans,
    fontSize: 10,
    letterSpacing: 1.8,
    color: Colors.textMuted,
  },
});
