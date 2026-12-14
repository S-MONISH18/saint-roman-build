import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { SegmentTabs } from '../../components/SegmentTabs';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { DepartmentTab, RootStackParamList } from '../../types';
import { navigateToDepartment } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

const HEIRLOOM_EDITS = [
  { num: '01', title: 'Heirloom cashmere', sub: 'Soft layers for little adventures' },
  { num: '02', title: 'Silk & cotton sleepwear', sub: 'Considered comfort, day to night' },
  { num: '03', title: 'Everyday essentials', sub: 'Beautifully simple foundations' },
  { num: '04', title: 'Gifting for little ones', sub: 'Thoughtful pieces to treasure' },
];

interface KidsCollectionProps {
  isTabRoot?: boolean;
  onSegmentSelect?: (tab: DepartmentTab) => void;
  hideChrome?: boolean;
}

export const KidsCollectionScreen: React.FC<KidsCollectionProps> = ({
  isTabRoot,
  onSegmentSelect,
  hideChrome = false,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { contentMaxWidth, isTablet, isCompact, horizontalPadding } = useResponsive();

  const handleSegment = (tab: DepartmentTab) => {
    if (onSegmentSelect) {
      onSegmentSelect(tab);
      return;
    }
    navigateToDepartment(navigation, tab);
  };

  const content = (
    <ScrollView
      contentContainerStyle={[
        styles.scroll,
        { paddingHorizontal: Math.max(horizontalPadding, 16) },
        contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
      ]}
      showsVerticalScrollIndicator={false}>
      <Text style={styles.eyebrow}>PETIT ATELIER</Text>
      <Text style={[styles.headline, isCompact && styles.headlineCompact]} maxFontSizeMultiplier={1.2}>
        Little moments.{'\n'}Lasting comfort.
      </Text>
      <Text style={styles.sub}>Discover the heirloom edit</Text>

      <View style={isTablet ? styles.tabletGrid : undefined}>
        {HEIRLOOM_EDITS.map(item => (
          <TouchableOpacity
            key={item.num}
            style={[styles.card, isTablet && styles.cardTablet]}
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('CategoryListing', {
                category: 'all',
                title: item.title,
              })
            }>
            <Text style={styles.num}>{item.num}</Text>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle} maxFontSizeMultiplier={1.2}>{item.title}</Text>
              <Text style={styles.cardSub} maxFontSizeMultiplier={1.2}>{item.sub}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.ctaBtn}
        onPress={() =>
          navigation.navigate('CategoryListing', {
            category: 'all',
            title: 'All Atelier Collections',
          })
        }>
        <Text style={styles.ctaText} maxFontSizeMultiplier={1.15}>EXPLORE ALL COLLECTIONS</Text>
      </TouchableOpacity>
      <AtelierFooter marginHorizontal={0} />
    </ScrollView>
  );

  if (hideChrome) {
    return content;
  }

  return (
    <SafeAreaView style={styles.safe} edges={isTabRoot ? ['top', 'left', 'right'] : ['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="brand" />
      <SegmentTabs active="KIDS" onSelect={handleSegment} />
      {content}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingTop: 24, paddingBottom: 34 },
  eyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    letterSpacing: 1.4,
    fontWeight: '700',
    color: Colors.gold,
    marginBottom: 8,
  },
  headline: {
    fontFamily: Fonts.serif,
    fontSize: 32,
    lineHeight: 38,
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  headlineCompact: {
    fontSize: 27,
    lineHeight: 33,
  },
  sub: {
    fontFamily: Fonts.sans,
    fontSize: 14.5,
    color: Colors.textSecondary,
    marginBottom: 22,
  },
  tabletGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 18,
    marginBottom: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  cardTablet: {
    width: '48.5%',
    marginBottom: 0,
  },
  cardBody: { flex: 1 },
  num: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.gold,
    marginTop: 5,
  },
  cardTitle: {
    fontFamily: Fonts.serif,
    fontSize: 20,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  cardSub: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textSecondary,
  },
  ctaBtn: {
    marginTop: 18,
    backgroundColor: Colors.obsidian,
    height: 52,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.white,
  },
});
