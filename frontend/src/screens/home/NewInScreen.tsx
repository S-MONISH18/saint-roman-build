import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Headphones } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { ProductCard } from '../../components/ProductCard';
import { SegmentTabs } from '../../components/SegmentTabs';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { DepartmentTab, Product, RootStackParamList } from '../../types';
import { navigateToDepartment } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

interface NewInScreenProps {
  isTabRoot?: boolean;
  onSegmentSelect?: (tab: DepartmentTab) => void;
  hideChrome?: boolean;
}

export const NewInScreen: React.FC<NewInScreenProps> = ({
  isTabRoot,
  onSegmentSelect,
  hideChrome = false,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { products } = useApp();
  const { getGridItemWidth, getScaledHeight, getSliderCardWidth, contentMaxWidth } = useResponsive();

  const trending = products.slice(0, 3);
  const newNoteworthy = products.filter(p => p.isNew).slice(0, 4);
  const discoverIds = [
    'savannah-lace-bra',
    'men-modal-boxers',
    'champagne-mulberry-slip',
    'men-supima-tee',
    'zero-feel-bralette',
    'men-charcoal-lounge',
  ];
  const discoverMore = discoverIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const gridCellWidth = getGridItemWidth(32, 12);
  const storyHeight = getScaledHeight(260, 0.4);
  const sliderWidth = getSliderCardWidth(182);

  const handleSegment = (tab: DepartmentTab) => {
    if (onSegmentSelect) {
      onSegmentSelect(tab);
      return;
    }
    navigateToDepartment(navigation, tab);
  };

  const content = (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.scroll,
        contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
      ]}>
        <View style={styles.pad}>
          <Text style={styles.discoverTitle}>Discover</Text>
          <Text style={styles.discoverSub}>A world of style, waiting to be explored.</Text>

          <View style={styles.storyBar}>
            <Text style={styles.eyebrow}>ATELIER STORIES</Text>
            <View style={styles.storyDots}>
              <View style={[styles.dotBar, styles.dotBarActive]} />
              <View style={styles.dotBar} />
              <View style={styles.dotBar} />
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.92}
            style={styles.storyCard}
            onPress={() => navigation.navigate('ProductDetails', { productId: 'champagne-mulberry-slip' })}>
            <View style={styles.storyMediaWrap}>
              <Image
                source={Images.prodAuraKimonoRobe}
                style={[styles.storyImg, { height: storyHeight }]}
                resizeMode="cover"
                fadeDuration={0}
              />
              <View style={styles.storyScrim} />
              <View style={styles.storyOverlay}>
                <Text style={styles.storyEyebrow} maxFontSizeMultiplier={1.15}>
                  THE LATEST FROM SAINT ROMAN
                </Text>
                <Text style={styles.storyOverlayTitle} maxFontSizeMultiplier={1.15}>
                  New Season. New Expressions.
                </Text>
              </View>
            </View>
            <View style={styles.storyBody}>
              <Text style={styles.storyCopy}>
                Where delicate French Chantilly lace meets fluid 22-momme Mulberry silk. Unrivalled
                second-skin draping crafted for moments of quiet repose.
              </Text>
              <View style={styles.rowBetween}>
                <Text style={styles.discoverMoreLink}>DISCOVER MORE →</Text>
                <Text style={styles.silkTag}>Silk Intimates</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={[styles.pad, styles.rowBetween]}>
          <View style={styles.flexOnePad}>
            <Text style={styles.eyebrow}>CURATED DEMAND</Text>
            <Text style={styles.secTitle}>Trending Right Now</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('CategoryListing', { category: 'all', title: 'New In' })}>
            <Text style={styles.viewAll} maxFontSizeMultiplier={1.15}>VIEW ALL</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slider}>
          {trending.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              width={sliderWidth}
              variant="quickAddButton"
              onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
            />
          ))}
        </ScrollView>

        <View style={[styles.pad, styles.rowBetween]}>
          <View style={styles.flexOnePad}>
            <Text style={styles.eyebrow}>FRESH FROM THE ATELIER</Text>
            <Text style={styles.secTitle}>New & Noteworthy</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('CategoryListing', { category: 'all', title: 'All New' })}>
            <Text style={styles.viewAll} maxFontSizeMultiplier={1.15}>ALL NEW</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slider}>
          {newNoteworthy.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              width={sliderWidth}
              variant="quickAddButton"
              onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
            />
          ))}
        </ScrollView>

        <View style={styles.pad}>
          <View style={styles.rowBetween}>
            <View style={styles.flexOnePad}>
              <Text style={styles.eyebrow}>INFINITE ATELIER</Text>
              <Text style={styles.secTitle}>Discover More</Text>
            </View>
            <Text style={styles.piecesCount}>{discoverMore.length} Curated Pieces</Text>
          </View>
          <View style={styles.grid}>
            {discoverMore.map(p => (
              <View key={p.id} style={{ width: gridCellWidth }}>
                <ProductCard
                  product={p}
                  variant="quickAddButton"
                  onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
                />
              </View>
            ))}
          </View>

          <View style={styles.conciergeBox}>
            <View style={styles.conciergeCircle}>
              <Headphones size={19} color={Colors.textPrimary} />
            </View>
            <Text style={styles.eyebrow}>ATELIER CONCIERGE</Text>
            <Text style={styles.conciergeTitle}>Unsure of silhouette or pairing?</Text>
            <Text style={styles.conciergeSub}>
              Connect directly with our personal Parisian corsetières and sartorial stylists for
              complimentary fitting consultations.
            </Text>
            <TouchableOpacity
              style={styles.stylistBtn}
              onPress={() => navigation.navigate('HelpSupport')}>
              <Text style={styles.stylistBtnText}>SPEAK TO A STYLIST</Text>
            </TouchableOpacity>
          </View>
        </View>
        <AtelierFooter />
      </ScrollView>
  );

  if (hideChrome) {
    return content;
  }

  return (
    <SafeAreaView style={styles.safe} edges={isTabRoot ? ['top', 'left', 'right'] : ['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="brand" />
      <SegmentTabs active="NEW IN" onSelect={handleSegment} />
      {content}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingBottom: 32 },
  pad: { paddingHorizontal: 16, paddingTop: 18 },
  discoverTitle: { fontFamily: Fonts.serifItalic, fontSize: 28, color: Colors.textPrimary },
  discoverSub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, marginTop: 2 },
  storyBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, marginBottom: 10 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.2, fontWeight: '700', color: Colors.gold },
  storyDots: { flexDirection: 'row', gap: 4 },
  dotBar: { width: 12, height: 2.5, borderRadius: 2, backgroundColor: Colors.borderStrong },
  dotBarActive: { width: 22, backgroundColor: Colors.obsidian },
  storyCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  storyImg: { width: '100%', height: 260 },
  storyBody: { padding: 14 },
  storyCopy: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginBottom: 10 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  flexOnePad: { flex: 1, paddingRight: 10 },
  discoverMoreLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  silkTag: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  secTitle: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary, marginTop: 2 },
  viewAll: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textSecondary },
  slider: { paddingHorizontal: 16, gap: 12, paddingTop: 10 },
  piecesCount: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.textSecondary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 12 },
  conciergeBox: {
    marginTop: 24,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.xl,
    padding: 22,
    alignItems: 'center',
  },
  conciergeCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  conciergeTitle: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary, textAlign: 'center', marginTop: 4 },
  conciergeSub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, textAlign: 'center', lineHeight: 18, marginVertical: 10 },
  stylistBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 24, paddingVertical: 13, borderRadius: Radii.pill, marginTop: 4 },
  stylistBtnText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', letterSpacing: 1.1, color: Colors.white },
  storyMediaWrap: { position: 'relative', overflow: 'hidden' },
  storyScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 16, 14, 0.42)',
  },
  storyOverlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
  },
  storyEyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.goldBright,
    marginBottom: 4,
  },
  storyOverlayTitle: {
    fontFamily: Fonts.serif,
    fontSize: 22,
    lineHeight: 27,
    color: Colors.white,
  },
});
