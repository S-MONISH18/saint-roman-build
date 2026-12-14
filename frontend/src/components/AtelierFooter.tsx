import React, { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Star } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Fonts, Radii } from '../theme/tokens';
import { RootStackParamList } from '../types';

interface AtelierFooterProps {
  headline?: string;
  subtext?: string;
  showActions?: boolean;
  marginHorizontal?: number;
}

const AtelierFooterComponent: React.FC<AtelierFooterProps> = ({
  headline = 'ATELIER PRIVILEGE • CONCIERGE GUARANTEED',
  subtext = 'COMPLIMENTARY BESPOKE PACKAGING • 14-DAY WHITE-GLOVE EXCHANGES •\nAUTHENTIC MULBERRY SILK',
  showActions = true,
  marginHorizontal = 16,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={[styles.footer, { marginHorizontal }]}>
      <View style={styles.starsRow}>
        {[1, 2, 3, 4, 5].map(i => (
          <Star key={i} size={13} color={Colors.gold} fill={Colors.gold} />
        ))}
      </View>
      <Text style={styles.headline} maxFontSizeMultiplier={1.15}>
        {headline}
      </Text>
      <Text style={styles.sub} maxFontSizeMultiplier={1.15}>
        {subtext}
      </Text>
      {showActions ? (
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionPill}
            onPress={() => navigation.navigate('CouponsRewards')}>
            <Text style={styles.actionText} maxFontSizeMultiplier={1.1}>
              PRIVILEGE REWARDS →
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionPill}
            onPress={() => navigation.navigate('HelpSupport')}>
            <Text style={styles.actionText} maxFontSizeMultiplier={1.1}>
              CONCIERGE HELP →
            </Text>
          </TouchableOpacity>
        </View>
      ) : null}
      <Text style={styles.brandMark} maxFontSizeMultiplier={1.1}>
        SAINT ROMAN • PARIS
      </Text>
    </View>
  );
};

export const AtelierFooter = memo(AtelierFooterComponent);

const styles = StyleSheet.create({
  footer: {
    marginTop: 22,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.lg,
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  starsRow: { flexDirection: 'row', gap: 4, marginBottom: 8 },
  headline: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 6,
  },
  sub: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    letterSpacing: 0.7,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 14,
    marginBottom: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  actionPill: {
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.pill,
  },
  actionText: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.obsidian,
  },
  brandMark: {
    fontFamily: Fonts.serif,
    fontSize: 10.5,
    letterSpacing: 1.8,
    color: Colors.textMuted,
  },
});
