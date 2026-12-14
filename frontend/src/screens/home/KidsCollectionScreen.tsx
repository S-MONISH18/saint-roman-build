import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { SegmentTabs } from '../../components/SegmentTabs';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { DepartmentTab, RootStackParamList } from '../../types';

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

  const content = (
    <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>PETIT ATELIER</Text>
        <Text style={styles.headline}>Little moments.{'\n'}Lasting comfort.</Text>
        <Text style={styles.sub}>Discover the heirloom edit</Text>

        {HEIRLOOM_EDITS.map(item => (
          <TouchableOpacity
            key={item.num}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate('CategoryListing', {
                category: 'all',
                title: item.title,
              })
            }>
            <Text style={styles.num}>{item.num}</Text>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSub}>{item.sub}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() =>
            navigation.navigate('CategoryListing', {
              category: 'all',
              title: 'All Atelier Collections',
            })
          }>
          <Text style={styles.ctaText}>EXPLORE ALL COLLECTIONS</Text>
        </TouchableOpacity>
      </ScrollView>
  );

  if (hideChrome) {
    return content;
  }

  return (
    <SafeAreaView style={styles.safe} edges={isTabRoot ? ['top'] : ['top', 'bottom']}>
      {onSegmentSelect ? (
        <>
          <AtelierHeader variant="brand" />
          <SegmentTabs active="KIDS" onSelect={onSegmentSelect} />
        </>
      ) : (
        <AtelierHeader variant="minimal" subtitle="PETIT ATELIER" />
      )}
      {content}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingHorizontal: 20, paddingTop: 24, paddingBottom: 34 },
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
  sub: {
    fontFamily: Fonts.sans,
    fontSize: 14.5,
    color: Colors.textSecondary,
    marginBottom: 22,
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
    marginTop: 14,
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
