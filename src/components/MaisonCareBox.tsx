import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Fonts, Radii } from '../theme/tokens';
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
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <AtelierHeader variant="minimal" subtitle={headerSubtitle} onBackPress={onBackPress} />
      <View style={styles.body}>
        <View style={styles.content}>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.headline}>{headline}</Text>
          <Text style={styles.description}>{description}</Text>

          <View style={styles.careCard}>
            <Text style={styles.careLabel}>MAISON CARE</Text>
            {careLines.map((line, idx) => (
              <Text key={idx} style={styles.careBody}>
                {line}
              </Text>
            ))}
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={onPrimaryPress}
            activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>{primaryLabel}</Text>
          </TouchableOpacity>

          {secondaryLabel && onSecondaryPress ? (
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={onSecondaryPress}
              activeOpacity={0.85}>
              <Text style={styles.secondaryBtnText}>{secondaryLabel}</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        <Text style={styles.footerTag}>SAINT ROMAN • HAUTE ATELIER</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  body: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 34,
    paddingBottom: 26,
    justifyContent: 'space-between',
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
    fontSize: 32,
    color: Colors.textPrimary,
    lineHeight: 38,
    marginBottom: 12,
  },
  description: {
    fontFamily: Fonts.sans,
    fontSize: 14.5,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 28,
  },
  careCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    marginBottom: 28,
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
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
  },
  primaryBtn: {
    backgroundColor: Colors.obsidian,
    borderRadius: Radii.pill,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primaryBtnText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: Colors.white,
  },
  secondaryBtn: {
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.pill,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.3,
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
