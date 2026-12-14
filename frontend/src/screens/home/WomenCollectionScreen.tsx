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

const DEPT_CIRCLES = [
  { label: 'SILK SLIPS', sub: 'ATELIER', img: Images.prodMulberrySlip, cat: 'all' as const },
  { label: 'BRAS', sub: '& INTIMATES', img: Images.prodSavannahLaceBra, cat: 'bras' as const },
  { label: 'NIGHTWEAR', sub: 'SILK SATIN', img: Images.womenProdIvoryPajama, cat: 'nightwear' as const },
  { label: 'KIMONO', sub: '& ROBES', img: Images.prodAuraKimonoRobe, cat: 'nightwear' as const },
];

interface WomenCollectionProps {
  isTabRoot?: boolean;
  onSegmentSelect?: (tab: DepartmentTab) => void;
  hideChrome?: boolean;
}

export const WomenCollectionScreen: React.FC<WomenCollectionProps> = ({
  isTabRoot,
  onSegmentSelect,
  hideChrome = false,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { products } = useApp();
  const { getHeroHeight, getScaledHeight, getGridItemWidth, getSliderCardWidth, contentMaxWidth } = useResponsive();

  const loved = products.filter(p =>
    ['bare-essentials-bra', 'savannah-plunge-bra', 'champagne-mulberry-slip'].includes(p.id),
  );

  const heroHeight = getHeroHeight(416);
  const wideHeight = getScaledHeight(196, 0.34);
  const halfHeight = getScaledHeight(165, 0.3);
  const halfTallHeight = getScaledHeight(210, 0.34);
  const seasonBoxWidth = getGridItemWidth(32, 10);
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
          onPress={() =>
            navigation.navigate('CategoryListing', { category: 'nightwear', title: 'Silk Dresses' })
          }>
          <Image source={Images.prodEmeraldSlipGown} style={styles.heroImg} resizeMode="cover" fadeDuration={0} />
          <View style={styles.heroScrim} />
          <View style={styles.heroOverlay}>
            <View style={styles.heroEyebrowPill}>
              <Text style={styles.heroEyebrowText} maxFontSizeMultiplier={1.1}>THE EVENING ATELIER</Text>
            </View>
            <Text style={styles.heroTitle} maxFontSizeMultiplier={1.15}>
              Grace in Motion.{'\n'}Silk Elegance.
            </Text>
            <Text style={styles.heroSub} numberOfLines={2} maxFontSizeMultiplier={1.15}>
              Exquisite silk slip gowns and evening drapes crafted for modern silhouettes.
            </Text>
            <View style={styles.heroCtaPill}>
              <Text style={styles.heroCtaText} maxFontSizeMultiplier={1.1}>EXPLORE SILK DRESSES →</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Discover By Department */}
        <View style={styles.pad}>
          <Text style={styles.eyebrow}>HIGHLIGHTS</Text>
          <Text style={styles.secHeading}>Discover By Department</Text>
          <Text style={styles.secSub}>Explore curated women&apos;s edits, intimates, and atelier collections.</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.circleRow}>
          {DEPT_CIRCLES.map(d => (
            <TouchableOpacity
              key={d.label}
              style={styles.circleItem}
              onPress={() => navigation.navigate('CategoryListing', { category: d.cat, title: d.label })}>
              <View style={styles.circleBorder}>
                <Image source={d.img} style={styles.circleImg} resizeMode="cover" fadeDuration={0} />
              </View>
              <Text style={styles.circleLabel} numberOfLines={1} maxFontSizeMultiplier={1.1}>{d.label}</Text>
              <Text style={styles.circleSub} numberOfLines={1} maxFontSizeMultiplier={1.1}>{d.sub}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Explore Your World Portfolio */}
        <View style={styles.pad}>
          <View style={styles.rowBetween}>
            <View style={styles.flexOnePad}>
              <Text style={styles.eyebrow}>CURATED PORTFOLIO</Text>
              <Text style={styles.secHeading}>Explore Your World</Text>
            </View>
            <Text style={styles.countLabel}>8 Collections</Text>
          </View>
          <Text style={styles.secSub}>Discover pieces designed around the contours of your everyday life.</Text>

          <TouchableOpacity
            style={[styles.wideCat, { height: wideHeight }]}
            onPress={() => navigation.navigate('CategoryListing', { category: 'bras', title: 'Bras' })}>
            <Image source={Images.prodSavannahLaceBra} style={styles.wideImg} resizeMode="cover" fadeDuration={0} />
            <View style={styles.catScrim} />
            <View style={styles.catCountPill}><Text style={styles.catCountText}>12 STYLES</Text></View>
            <View style={styles.catOverlay}>
              <Text style={styles.catOverlayTitle}>Bras</Text>
              <Text style={styles.catOverlaySub} numberOfLines={1}>Comfort meets confidence in sculpting silk &amp; lace</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.twoCol}>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() => navigation.navigate('CategoryListing', { category: 'panties', title: 'Panties' })}>
              <Image source={Images.prodSavannahLaceThong} style={[styles.halfImg, { height: halfHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Panties</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>French Lace &amp; Modal</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() => navigation.navigate('CategoryListing', { category: 'panties', title: 'Shapewear' })}>
              <Image source={Images.prodOnyxBalconyBra} style={[styles.halfImg, { height: halfHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Shapewear</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Sculpted Support</Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.wideCat, { height: wideHeight }]}
            onPress={() =>
              navigation.navigate('CategoryListing', { category: 'nightwear', title: 'Silk Slip Dresses' })
            }>
            <Image source={Images.prodEmeraldSlipGown} style={styles.wideImg} resizeMode="cover" fadeDuration={0} />
            <View style={styles.catScrim} />
            <View style={styles.catCountPill}><Text style={styles.catCountText}>8 STYLES</Text></View>
            <View style={styles.catOverlay}>
              <Text style={styles.catOverlayTitle}>Silk Slip Dresses</Text>
              <Text style={styles.catOverlaySub} numberOfLines={1}>Fluid 22-momme bias-cut evening silhouettes</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.twoCol}>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() =>
                navigation.navigate('CategoryListing', { category: 'nightwear', title: 'Nightwear' })
              }>
              <Image source={Images.prodMulberrySlip} style={[styles.halfImgTall, { height: halfTallHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Nightwear</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Mulberry Silk</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() =>
                navigation.navigate('CategoryListing', { category: 'nightwear', title: 'Loungewear' })
              }>
              <Image source={Images.prodAuraKimonoRobe} style={[styles.halfImgTall, { height: halfTallHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Loungewear</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Kimonos &amp; Robes</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.twoCol}>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() =>
                navigation.navigate('CategoryListing', { category: 'bras', title: 'Activewear' })
              }>
              <Image source={Images.prodModalLoungeBralette} style={[styles.halfImgTall, { height: halfTallHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Activewear</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Studio Modal</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.halfCat}
              onPress={() =>
                navigation.navigate('CategoryListing', { category: 'nightwear', title: 'Slips' })
              }>
              <Image source={Images.prodMulberrySlip} style={[styles.halfImgTall, { height: halfTallHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.catScrim} />
              <View style={styles.catOverlay}>
                <Text style={styles.catOverlayTitleSmall}>Slips</Text>
                <Text style={styles.catOverlaySub} numberOfLines={1}>Chantilly Trim</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Made For Every Season */}
          <Text style={[styles.eyebrow, styles.sensoryEyebrow]}>SENSORY CAPSULES</Text>
          <Text style={styles.secHeading}>Made For Every Season</Text>
          <View style={styles.seasonGrid}>
            {[
              { tag: 'SUMMER', name: 'Air-Touch Cotton', desc: 'Featherweight 60s count pure cotton', fabric: 'Featherlight Micro-Modal' },
              { tag: 'WINTER', name: 'Cashmere-Modal', desc: 'Ultra-soft ribbed insulating base layers', fabric: 'Featherlight Micro-Modal' },
              { tag: 'SOIRÉE', name: 'Silk & Chantilly', desc: 'French heritage lace and bias-cut satin', fabric: '22-Momme Mulberry Silk' },
              { tag: 'ALWAYS', name: 'Zero-Feel Micro', desc: 'Bonded seamless hems with zero chafing', fabric: 'French Chantilly Lace' },
            ].map(s => (
              <TouchableOpacity
                key={s.name}
                style={[styles.seasonBox, { width: seasonBoxWidth }]}
                onPress={() =>
                  navigation.navigate('CategoryListing', {
                    category: 'all',
                    title: s.name,
                    initialFilter: { fabrics: [s.fabric] },
                  })
                }>
                <Text style={styles.seasonBoxTag}>{s.tag}</Text>
                <Text style={styles.seasonBoxName}>{s.name}</Text>
                <Text style={styles.seasonBoxDesc}>{s.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* What Everyone's Loving */}
        <View style={[styles.pad, styles.rowBetween]}>
          <View style={styles.flexOnePad}>
            <Text style={styles.eyebrow}>MOST REQUESTED</Text>
            <Text style={styles.secHeading}>What Everyone&apos;s Loving</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('CategoryListing', { category: 'bras', title: 'Bras' })}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slider}>
          {loved.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              width={sliderWidth}
              onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
            />
          ))}
        </ScrollView>

        {/* Haute Concierge Footer */}
        <View style={styles.conciergeCard}>
          <Text style={styles.eyebrow}>HAUTE CONCIERGE</Text>
          <Text style={styles.conciergeHeading}>The Perfect Fit, Personally.</Text>
          <Text style={styles.conciergeDesc}>
            Our senior atelier tailors assist you in discovering silhouettes that complement your
            posture and lifestyle.
          </Text>
          <TouchableOpacity
            style={styles.bookBtn}
            onPress={() => navigation.navigate('FittingGuide')}>
            <Text style={styles.bookBtnText}>BOOK YOUR FIT →</Text>
          </TouchableOpacity>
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
      <SegmentTabs active="WOMEN" onSelect={handleSegment} />
      {content}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingBottom: 30 },
  heroWrap: { margin: 16, height: 416, borderRadius: Radii.xl, overflow: 'hidden' },
  heroImg: { width: '100%', height: '100%' },
  pad: { paddingHorizontal: 16, paddingTop: 12 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.2, fontWeight: '700', color: Colors.gold },
  sensoryEyebrow: { marginTop: 18 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.textPrimary, marginTop: 2 },
  secSub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, marginTop: 2, marginBottom: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  flexOnePad: { flex: 1, paddingRight: 10 },
  countLabel: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  circleRow: { paddingHorizontal: 16, gap: 14, paddingBottom: 12 },
  circleItem: { alignItems: 'center', width: 76 },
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
  wideCat: { height: 196, borderRadius: Radii.lg, overflow: 'hidden', marginBottom: 12 },
  wideImg: { width: '100%', height: '100%' },
  twoCol: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  halfCat: { flex: 1, borderRadius: Radii.lg, overflow: 'hidden' },
  halfImg: { width: '100%', height: 165 },
  halfImgTall: { width: '100%', height: 210 },
  seasonGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 },
  seasonBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  seasonBoxTag: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold, marginBottom: 4 },
  seasonBoxName: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary, marginBottom: 4 },
  seasonBoxDesc: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, lineHeight: 16 },
  viewAll: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textPrimary, textDecorationLine: 'underline' },
  slider: { paddingHorizontal: 16, gap: 12, paddingTop: 8 },
  conciergeCard: {
    margin: 16,
    marginTop: 24,
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 22,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  conciergeHeading: { fontFamily: Fonts.serif, fontSize: 21, color: Colors.textPrimary, marginTop: 4, textAlign: 'center' },
  conciergeDesc: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, textAlign: 'center', lineHeight: 18, marginVertical: 10 },
  bookBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 24, paddingVertical: 12, borderRadius: Radii.pill, marginTop: 4 },
  bookBtnText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', letterSpacing: 1, color: Colors.white },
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
  heroEyebrowPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.goldBright,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    marginBottom: 8,
  },
  heroEyebrowText: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.obsidian,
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
