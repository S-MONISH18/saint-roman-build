import React, { useMemo, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SlidersHorizontal, Truck } from 'lucide-react-native';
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
import { applyProductFilters, countActiveFilters } from '../../utils/filtering';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToDepartment } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

const FILTER_CHIPS = ["TODAY'S OFFERS", 'WOMEN', 'INNERWEAR'] as const;

interface OfferScreenProps {
  isTabRoot?: boolean;
  onSegmentSelect?: (tab: DepartmentTab) => void;
  hideChrome?: boolean;
}

export const OfferScreen: React.FC<OfferScreenProps> = ({
  isTabRoot,
  onSegmentSelect,
  hideChrome = false,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { products, filterByScope } = useApp();
  const { getGridItemWidth, getScaledHeight, getSliderCardWidth, contentMaxWidth, isCompact } = useResponsive();
  const [chip, setChip] = useState<(typeof FILTER_CHIPS)[number]>("TODAY'S OFFERS");

  const offerFilter = filterByScope.offer;
  const activeFilterCount = countActiveFilters(offerFilter);
  const filterSignature = `${chip}-${activeFilterCount}-${offerFilter.sortBy}-${offerFilter.priceTier || ''}-${offerFilter.silhouettes.join(',')}-${offerFilter.fabrics.join(',')}-${offerFilter.colors.join(',')}-${offerFilter.sizes.join(',')}`;

  const baseOffers = useMemo(
    () => products.filter(p => p.discountPercent || p.isOffer),
    [products],
  );

  const womenOffersCount = useMemo(
    () => baseOffers.filter(p => p.department === 'women').length,
    [baseOffers],
  );

  const innerwearOffersCount = useMemo(
    () => baseOffers.filter(p => ['bras', 'panties', 'men-innerwear'].includes(p.category)).length,
    [baseOffers],
  );

  const offerProducts = useMemo(() => {
    let list = baseOffers;
    if (chip === 'WOMEN') {
      list = list.filter(p => p.department === 'women');
    } else if (chip === 'INNERWEAR') {
      list = list.filter(p => ['bras', 'panties', 'men-innerwear'].includes(p.category));
    }
    return applyProductFilters(list, offerFilter).slice(0, 6);
  }, [baseOffers, chip, offerFilter]);

  const curated = useMemo(() => products.slice(2, 5), [products]);
  const gridCellWidth = getGridItemWidth(32, 12);
  const spotlightHeight = getScaledHeight(190, 0.34);
  const sliderWidth = getSliderCardWidth(168);

  const handleSegment = (tab: DepartmentTab) => {
    if (onSegmentSelect) {
      onSegmentSelect(tab);
      return;
    }
    navigateToDepartment(navigation, tab);
  };

  const chipLabel = (c: (typeof FILTER_CHIPS)[number]) => {
    if (c === "TODAY'S OFFERS") return `TODAY'S OFFERS (${baseOffers.length})`;
    if (c === 'WOMEN') return `WOMEN (${womenOffersCount})`;
    return `INNERWEAR (${innerwearOffersCount})`;
  };

  const content = (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.scroll,
        contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
      ]}>
        {/* Spotlight */}
        <View style={styles.spotlightCard}>
          <View style={styles.spotlightImgWrap}>
            <Image
              source={Images.prodEmeraldSlipGown}
              style={[styles.spotlightImg, { height: spotlightHeight }]}
              resizeMode="cover"
              fadeDuration={0}
            />
            <View style={styles.spotlightScrim} />
            <View style={styles.spotlightBadges}>
              <View style={styles.spotBadgeDark}>
                <Text style={styles.spotBadgeText} maxFontSizeMultiplier={1.1}>CURATOR&apos;S SPOTLIGHT</Text>
              </View>
              <View style={styles.spotBadgeDark}>
                <Text style={styles.spotBadgeText} maxFontSizeMultiplier={1.1}>40% OFF</Text>
              </View>
            </View>
            <View style={styles.spotlightFooterOverlay}>
              <Text style={styles.spotFooterLabel} numberOfLines={1} maxFontSizeMultiplier={1.1}>
                MULBERRY SILK ATELIER ARCHIVE
              </Text>
              <Text style={styles.spotFooterRating} maxFontSizeMultiplier={1.1}>
                ★ 4.9 (128)
              </Text>
            </View>
          </View>
          <View style={styles.spotlightBody}>
            <View style={styles.rowBetween}>
              <View style={styles.flexOne}>
                <Text style={styles.eyebrow}>LIMITED 24H CONCESSION</Text>
                <Text style={styles.spotlightTitle}>Mulberry Liquid Silk Slip</Text>
              </View>
              <View style={styles.priceAlignEnd}>
                <View style={styles.spotPriceRow}>
                  <Text style={styles.spotPrice}>₹2,399</Text>
                  <Text style={styles.spotOrig}>₹3,999</Text>
                </View>
                <Text style={styles.saveText}>SAVE ₹1,600</Text>
              </View>
            </View>
            <View style={[styles.rowBetweenWrap, styles.spotBottomRow]}>
              <View style={styles.courierRow}>
                <Truck size={14} color={Colors.textSecondary} />
                <Text style={styles.courierText} numberOfLines={1} maxFontSizeMultiplier={1.15}>
                  Complimentary Courier
                </Text>
              </View>
              <TouchableOpacity
                style={styles.shopOfferBtn}
                onPress={() =>
                  navigation.navigate('ProductDetails', { productId: 'mulberry-silk-slip' })
                }>
                <Text style={styles.shopOfferText} maxFontSizeMultiplier={1.1}>SHOP THIS OFFER →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}>
          {FILTER_CHIPS.map(c => {
            const active = chip === c;
            return (
              <TouchableOpacity
                key={c}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setChip(c)}>
                <Text style={[styles.chipText, active && styles.chipTextActive]} maxFontSizeMultiplier={1.15}>
                  {chipLabel(c)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.countBar}>
          <Text style={[styles.showingText, styles.flexOne]} numberOfLines={1}>
            Showing {offerProducts.length} Privileged Edits
          </Text>
          <TouchableOpacity
            style={styles.refineBtn}
            onPress={() =>
              navigation.navigate('RefineFilter', {
                mode: 'bras',
                currentFilter: offerFilter,
                filterScope: 'offer',
                totalCount: baseOffers.length,
              })
            }>
            <SlidersHorizontal size={13} color={Colors.textPrimary} />
            <Text style={styles.refineText} maxFontSizeMultiplier={1.1}>
              {activeFilterCount > 0 ? `REFINE (${activeFilterCount})` : 'REFINE'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Responsive Product Grid */}
        <SmoothTransitionView transitionKey={filterSignature}>
          <View style={styles.grid}>
            {offerProducts.map(prod => (
              <View key={prod.id} style={{ width: gridCellWidth }}>
                <ProductCard
                  product={prod}
                  onPress={() => navigation.navigate('ProductDetails', { productId: prod.id })}
                />
              </View>
            ))}
          </View>
        </SmoothTransitionView>

        <TouchableOpacity
          style={styles.discoverMoreBtn}
          onPress={() =>
            navigation.navigate('CategoryListing', { category: 'offers', title: 'Atelier Offers' })
          }>
          <Text style={styles.discoverMoreText} maxFontSizeMultiplier={1.1}>
            DISCOVER ALL {baseOffers.length} OFFER PIECES ↓
          </Text>
        </TouchableOpacity>

        {/* Curated Offers */}
        <View style={[styles.sectionHeader, styles.rowBetween]}>
          <View style={styles.flexOne}>
            <Text style={styles.eyebrow}>MOST DESIRED</Text>
            <Text style={styles.secHeading}>Today&apos;s Curated Offers</Text>
          </View>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('CategoryListing', { category: 'offers', title: 'Curated Offers' })
            }>
            <Text style={styles.viewAll} maxFontSizeMultiplier={1.15}>VIEW ALL</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.slider}>
          {curated.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              width={sliderWidth}
              onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
            />
          ))}
        </ScrollView>

        {/* Currently Obsessed */}
        <View style={styles.obsessedWrap}>
          <Text style={styles.eyebrow}>CURATION FOCUS</Text>
          <Text style={styles.secHeading}>Currently Obsessed</Text>
          <View style={styles.hashRow}>
            {['#LIQUIDSILK', '#CHANTILLYLACE', '#BESPOKELOUNGE'].map(h => (
              <TouchableOpacity
                key={h}
                style={styles.hashPill}
                onPress={() => navigation.navigate('SearchResults', { query: 'Silk' })}>
                <Text style={styles.hashText} maxFontSizeMultiplier={1.15}>{h}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={[styles.silRow, isCompact && styles.silRowWrap]}>
            {[
              { idx: 'SILHOUETTE 01', name: 'Bi-Color Slips', from: 'From ₹2,199', cat: 'nightwear' as const },
              { idx: 'SILHOUETTE 02', name: 'Corsetry Bras', from: 'From ₹1,499', cat: 'bras' as const },
              { idx: 'SILHOUETTE 03', name: 'Lounge Robes', from: 'From ₹3,499', cat: 'nightwear' as const },
            ].map(s => (
              <TouchableOpacity
                key={s.idx}
                style={[styles.silCard, isCompact && styles.silCardCompact]}
                onPress={() =>
                  navigation.navigate('CategoryListing', { category: s.cat, title: s.name })
                }>
                <Text style={styles.silIdx} numberOfLines={1} maxFontSizeMultiplier={1.1}>{s.idx}</Text>
                <Text style={styles.silName} numberOfLines={2} maxFontSizeMultiplier={1.15}>{s.name}</Text>
                <Text style={styles.silFrom} numberOfLines={1} maxFontSizeMultiplier={1.1}>{s.from}</Text>
              </TouchableOpacity>
            ))}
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
      <SegmentTabs active="OFFER" onSelect={handleSegment} />
      {content}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingBottom: 32 },
  flexOne: { flex: 1, paddingRight: 8 },
  priceAlignEnd: { alignItems: 'flex-end' },
  spotPriceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  spotBottomRow: { marginTop: 12 },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  courierRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 },
  spotlightCard: {
    margin: 16,
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  spotlightImg: { width: '100%', height: 190 },
  spotlightBody: { padding: 14 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.1, fontWeight: '700', color: Colors.gold },
  spotlightTitle: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary, marginTop: 2 },
  spotPrice: { fontFamily: Fonts.sans, fontSize: 17, fontWeight: '700', color: Colors.textPrimary },
  spotOrig: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textMuted, textDecorationLine: 'line-through' },
  saveText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold, marginTop: 2 },
  courierText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  shopOfferBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 14, paddingVertical: 10, borderRadius: Radii.pill },
  shopOfferText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.white, letterSpacing: 0.7 },
  chipsRow: { paddingHorizontal: 16, gap: 8, marginBottom: 14 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radii.pill, backgroundColor: Colors.surfacePill },
  chipActive: { backgroundColor: Colors.obsidian },
  chipText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  chipTextActive: { color: Colors.white },
  countBar: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  showingText: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '600', color: Colors.textPrimary },
  refineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.borderStrong,
  },
  refineText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  grid: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  discoverMoreBtn: {
    marginHorizontal: 16,
    marginTop: 18,
    height: 46,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surfaceSand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discoverMoreText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', letterSpacing: 0.8, color: Colors.textPrimary },
  sectionHeader: { paddingHorizontal: 16, marginTop: 24, marginBottom: 12 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary, marginTop: 2 },
  viewAll: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textSecondary },
  slider: { paddingHorizontal: 16, gap: 12 },
  obsessedWrap: { paddingHorizontal: 16, marginTop: 24 },
  hashRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10, marginBottom: 14 },
  hashPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radii.pill },
  hashText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  silRow: { flexDirection: 'row', gap: 8 },
  silRowWrap: { flexWrap: 'wrap' },
  silCard: {
    flex: 1,
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.md,
    padding: 12,
  },
  silCardCompact: {
    flexBasis: '48%',
  },
  silIdx: { fontFamily: Fonts.sans, fontSize: 8.5, letterSpacing: 0.8, color: Colors.textMuted, marginBottom: 4 },
  silName: { fontFamily: Fonts.serif, fontSize: 13.5, color: Colors.textPrimary, marginBottom: 4 },
  silFrom: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.gold },
  spotlightImgWrap: { position: 'relative', overflow: 'hidden' },
  spotlightScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 16, 14, 0.25)',
  },
  spotlightBadges: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    gap: 6,
  },
  spotBadgeDark: {
    backgroundColor: Colors.obsidian,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  spotBadgeText: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.white,
  },
  spotlightFooterOverlay: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  spotFooterLabel: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: Colors.white,
  },
  spotFooterRating: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.goldBright,
  },
  offerFooter: {
    marginTop: 22,
    marginHorizontal: 16,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.lg,
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  footerStarsRow: { flexDirection: 'row', gap: 4, marginBottom: 8 },
  footerHeadline: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 6,
  },
  footerSub: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    letterSpacing: 0.7,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 14,
    marginBottom: 12,
  },
  footerLinkBtn: {
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
  },
  footerLinkText: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.obsidian,
  },
});
