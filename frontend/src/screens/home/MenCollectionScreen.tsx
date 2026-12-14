import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { ProductCard } from '../../components/ProductCard';
import { SegmentTabs } from '../../components/SegmentTabs';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { DepartmentTab, RootStackParamList } from '../../types';
import { navigateToDepartment } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

const MEN_HIGHLIGHTS = [
  { label: 'SHIRTS', sub: 'BESPOKE TAILORING', img: Images.menProdOxfordShirt },
  { label: 'INNERWEAR', sub: 'SECOND-SKIN COMFORT', img: Images.menProdModalBoxers },
  { label: 'NIGHTWEAR', sub: 'MULBERRY SILK', img: Images.prodMenSilkPajamaShirt },
  { label: 'TROUSERS', sub: 'MODERN CUT', img: Images.menProdSlimTrousers },
];

interface MenCollectionProps {
  isTabRoot?: boolean;
  onSegmentSelect?: (tab: DepartmentTab) => void;
  hideChrome?: boolean;
}

export const MenCollectionScreen: React.FC<MenCollectionProps> = ({
  isTabRoot,
  onSegmentSelect,
  hideChrome = false,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { products } = useApp();
  const { getHeroHeight, getScaledHeight, getSliderCardWidth, contentMaxWidth } = useResponsive();

  const menProducts = products.filter(p => p.department === 'men');
  const heroHeight = getHeroHeight(440);
  const wideHeight = getScaledHeight(245, 0.38);
  const wideShortHeight = getScaledHeight(175, 0.3);
  const halfHeight = getScaledHeight(215, 0.34);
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
        <TouchableOpacity
          activeOpacity={0.92}
          style={[styles.heroWrap, { height: heroHeight }]}
          onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: "Men's Atelier" })}>
          <Image source={Images.prodMenSilkPajamaShirt} style={styles.heroImg} resizeMode="cover" fadeDuration={0} />
          <View style={styles.heroScrim} />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroEyebrow} maxFontSizeMultiplier={1.15}>
              THE GENTLEMEN&apos;S ATELIER
            </Text>
            <Text style={styles.heroTitle} maxFontSizeMultiplier={1.15}>
              Redefining{'\n'}Modern Elegance.
            </Text>
            <Text style={styles.heroSub} numberOfLines={2} maxFontSizeMultiplier={1.15}>
              Where timeless craftsmanship meets contemporary masculine poise.
            </Text>
            <View style={styles.heroCtaPill}>
              <Text style={styles.heroCtaText} maxFontSizeMultiplier={1.1}>EXPLORE COLLECTION →</Text>
            </View>
          </View>
        </TouchableOpacity>

        <View style={styles.pad}>
          <Text style={styles.eyebrow}>CURATED HIGHLIGHTS</Text>
          <Text style={styles.secHeading}>Discover By Department</Text>
          <Text style={styles.secSub}>Explore curated Men&apos;s edits, intimates, and atelier collections.</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.circleRow}>
          {MEN_HIGHLIGHTS.map(item => (
            <TouchableOpacity
              key={item.label}
              style={styles.circleItem}
              onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: item.label })}>
              <View style={styles.circleBorder}>
                <Image source={item.img} style={styles.circleImg} resizeMode="cover" fadeDuration={0} />
              </View>
              <Text style={styles.circleLabel} numberOfLines={1} maxFontSizeMultiplier={1.1}>{item.label}</Text>
              <Text style={styles.circleSub} numberOfLines={1} maxFontSizeMultiplier={1.1}>{item.sub}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.pad}>
          <Text style={styles.eyebrow}>CURATED PORTFOLIO</Text>
          <Text style={styles.secHeading}>Explore Your World</Text>
          <Text style={styles.secSub}>A curated wardrobe for every occasion.</Text>

          <TouchableOpacity
            style={[styles.wideCat, { height: wideHeight }]}
            onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: 'Shirts' })}>
            <Image source={Images.prodMenSilkPajamaShirt} style={styles.wideImg} resizeMode="cover" fadeDuration={0} />
            <View style={styles.catScrim} />
            <View style={styles.catCountPill}><Text style={styles.catCountText}>32 STYLES</Text></View>
            <View style={styles.catOverlay}>
              <Text style={styles.catOverlayTitle}>Shirts</Text>
              <Text style={styles.catOverlaySub} numberOfLines={1}>Refined Everyday Dressing</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.twoCol}>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: 'T-Shirts' })}>
              <Image source={Images.prodOnyxBalconyBra} style={[styles.halfImg, { height: halfHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>T-Shirts</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Supima Cotton</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: 'Trousers' })}>
              <Image source={Images.prodMenSilkPajamaShirt} style={[styles.halfImg, { height: halfHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Trousers</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Modern Tailoring</Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.wideCatShort, { height: wideShortHeight }]}
            onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: 'Innerwear' })}>
            <Image source={Images.prodOnyxBalconyBra} style={styles.wideImg} resizeMode="cover" fadeDuration={0} />
            <View style={styles.catScrim} />
            <View style={styles.catCountPill}><Text style={styles.catCountText}>14 STYLES</Text></View>
            <View style={styles.catOverlay}>
              <Text style={styles.catOverlayTitle}>Innerwear</Text>
              <Text style={styles.catOverlaySub} numberOfLines={1}>Second-Skin Micro-Modal Essentials</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.twoCol}>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: 'Jeans' })}>
              <Image source={Images.prodMenSilkPajamaShirt} style={[styles.halfImg, { height: halfHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Denim</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Selvedge Cut</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: 'Nightwear' })}>
              <Image source={Images.prodMenSilkPajamaShirt} style={[styles.halfImg, { height: halfHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Nightwear</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Mulberry Silk</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.twoCol}>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: 'Loungewear' })}>
              <Image source={Images.prodAuraKimonoRobe} style={[styles.halfImg, { height: halfHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Loungewear</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Relaxed Drape</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: 'Activewear' })}>
              <Image source={Images.prodOnyxBalconyBra} style={[styles.halfImg, { height: halfHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Activewear</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Breathable Move</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[styles.pad, styles.rowBetween]}>
          <View style={styles.flexOnePad}>
            <Text style={styles.eyebrow}>ICONIC SELECTION</Text>
            <Text style={styles.secHeading}>What Everyone&apos;s Loving</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('CategoryListing', { category: 'men', title: "Men's Collection" })}>
            <Text style={styles.viewAll}>VIEW ALL</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slider}>
          {menProducts.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              width={sliderWidth}
              variant="quickAddButton"
              onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
            />
          ))}
        </ScrollView>
        <AtelierFooter />
      </ScrollView>
  );

  if (hideChrome) {
    return content;
  }

  return (
    <SafeAreaView style={styles.safe} edges={isTabRoot ? ['top', 'left', 'right'] : ['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="brand" />
      <SegmentTabs active="MEN" onSelect={handleSegment} />
      {content}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingBottom: 32 },
  heroWrap: { margin: 16, height: 440, borderRadius: Radii.xl, overflow: 'hidden' },
  heroImg: { width: '100%', height: '100%' },
  pad: { paddingHorizontal: 16, paddingTop: 12 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.2, fontWeight: '700', color: Colors.gold },
  secHeading: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.textPrimary, marginTop: 2 },
  secSub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, marginTop: 2, marginBottom: 12 },
  circleRow: { paddingHorizontal: 16, gap: 14, paddingBottom: 12 },
  circleItem: { alignItems: 'center', width: 78 },
  circleBorder: {
    width: 66,
    height: 66,
    borderRadius: 33,
    borderWidth: 1.4,
    borderColor: Colors.goldBright,
    padding: 3,
    marginBottom: 6,
  },
  circleImg: { width: '100%', height: '100%', borderRadius: 30 },
  circleLabel: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textPrimary, textAlign: 'center' },
  circleSub: { fontFamily: Fonts.sans, fontSize: 8.5, color: Colors.textMuted, textAlign: 'center' },
  wideCat: { height: 245, borderRadius: Radii.lg, overflow: 'hidden', marginBottom: 12 },
  wideCatShort: { height: 175, borderRadius: Radii.lg, overflow: 'hidden', marginBottom: 12 },
  wideImg: { width: '100%', height: '100%' },
  twoCol: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  halfCat: { flex: 1, borderRadius: Radii.lg, overflow: 'hidden' },
  halfImg: { width: '100%', height: 215 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  flexOnePad: { flex: 1, paddingRight: 10 },
  viewAll: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  slider: { paddingHorizontal: 16, gap: 12, paddingTop: 8 },
  heroScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 16, 14, 0.44)',
  },
  heroOverlay: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 18,
  },
  heroEyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.goldBright,
    marginBottom: 6,
  },
  heroTitle: {
    fontFamily: Fonts.serif,
    fontSize: 24,
    lineHeight: 29,
    color: Colors.white,
    marginBottom: 6,
  },
  heroSub: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    lineHeight: 17,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 12,
  },
  heroCtaPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: Radii.pill,
  },
  heroCtaText: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: Colors.obsidian,
  },
  catScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 16, 14, 0.42)',
  },
  catCountPill: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Colors.white,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  catCountText: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.obsidian,
  },
  catOverlay: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
  },
  catOverlayTitle: {
    fontFamily: Fonts.serif,
    fontSize: 20,
    color: Colors.white,
    marginBottom: 2,
  },
  catOverlayTitleSmall: {
    fontFamily: Fonts.serif,
    fontSize: 16,
    color: Colors.white,
    marginBottom: 2,
  },
  catOverlaySub: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.88)',
  },
});
