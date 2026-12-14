import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUpDown, Award, CheckCircle2, Lock, SlidersHorizontal, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { BottomNavBar } from '../../components/BottomNavBar';
import { ProductCard } from '../../components/ProductCard';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { FilterState, RootStackParamList } from '../../types';
import { applyProductFilters, countActiveFilters, EMPTY_FILTER } from '../../utils/filtering';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'CategoryListing'>;

export const CategoryListingScreen: React.FC<Props> = ({ navigation, route }) => {
  const { category, title, initialFilter } = route.params;
  const { products, filterByScope, setScopeFilter } = useApp();
  const { getGridItemWidth, getScaledHeight, getSliderCardWidth, contentMaxWidth } = useResponsive();
  const [subChip, setSubChip] = useState('ALL');
  const [sortAsc, setSortAsc] = useState(false);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const initialFilterKey = JSON.stringify(initialFilter || {});

  useEffect(() => {
    setSubChip('ALL');
    setScopeFilter('category', {
      ...EMPTY_FILTER,
      ...(initialFilter || {}),
    });
    scrollRef.current?.scrollTo({ y: 0, animated: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, title, initialFilterKey, setScopeFilter]);

  const filter = filterByScope.category;
  const isPanties = category === 'panties';
  const isBras = category === 'bras';
  const isMen = category === 'men';

  const baseProducts = useMemo(() => {
    if (category === 'bras') return products.filter(p => p.category === 'bras');
    if (category === 'panties') return products.filter(p => p.category === 'panties');
    if (category === 'men') return products.filter(p => p.department === 'men');
    if (category === 'nightwear')
      return products.filter(p => ['silk-slips', 'nightwear', 'loungewear'].includes(p.category));
    if (category === 'offers') return products.filter(p => p.discountPercent || p.isOffer);
    return products;
  }, [category, products]);

  const filtered = useMemo(() => {
    let list = baseProducts;
    if (subChip !== 'ALL') {
      list = list.filter(
        p =>
          p.subcategory.toLowerCase().includes(subChip.toLowerCase()) ||
          p.title.toLowerCase().includes(subChip.toLowerCase()) ||
          p.fabric.toLowerCase().includes(subChip.toLowerCase()),
      );
    }
    return applyProductFilters(list, filter, sortAsc);
  }, [baseProducts, subChip, filter, sortAsc]);

  const activeFilterCount = countActiveFilters(filter);
  const gridCellWidth = getGridItemWidth(32, 12);
  const sliderCardWidth = getSliderCardWidth(158);
  const pantiesBannerHeight = getScaledHeight(158, 0.28);
  const filterSignature = `${category}-${subChip}-${sortAsc}-${JSON.stringify(filter)}`;

  const headerSub = isPanties ? 'ATELIER COUTURE INTIMATES' : 'SAINT ROMAN ATELIER';
  const pageTitle = title || (isPanties ? 'Panties & Silhouettes' : isBras ? 'Bras' : 'Atelier Collection');

  const chips = isPanties
    ? [
        { key: 'ALL', label: `ALL STYLES (${baseProducts.length})` },
        { key: 'Brief', label: 'BRIEFS' },
        { key: 'Bikini', label: 'BIKINI' },
        { key: 'Thong', label: 'THONGS' },
      ]
    : isBras
    ? [
        { key: 'ALL', label: `ALL (${baseProducts.length})` },
        { key: 'T-Shirt', label: 'T-SHIRT' },
        { key: 'Balconette', label: 'BALCONETTE' },
        { key: 'Full Coverage', label: 'FULL COVERAGE' },
      ]
    : isMen
    ? [
        { key: 'ALL', label: `ALL (${baseProducts.length})` },
        { key: 'Shirt', label: 'SHIRTS' },
        { key: 'Trouser', label: 'TROUSERS' },
        { key: 'Boxer', label: 'INNERWEAR' },
        { key: 'Silk', label: 'SILK' },
      ]
    : [
        { key: 'ALL', label: `ALL (${baseProducts.length})` },
        { key: 'Silk', label: 'MULBERRY SILK' },
        { key: 'Lace', label: 'CHANTILLY LACE' },
      ];

  const removeTag = (group: keyof FilterState, value: string) => {
    if (group === 'priceTier') {
      setScopeFilter('category', { ...filter, priceTier: null });
    } else if (Array.isArray(filter[group])) {
      setScopeFilter('category', {
        ...filter,
        [group]: (filter[group] as string[]).filter(x => x !== value),
      });
    }
  };

  const activeTags: { group: keyof FilterState; value: string }[] = [
    ...filter.silhouettes.map(value => ({ group: 'silhouettes' as const, value })),
    ...filter.bandSizes.map(value => ({ group: 'bandSizes' as const, value })),
    ...filter.sizes.map(value => ({ group: 'sizes' as const, value })),
    ...filter.colors.map(value => ({ group: 'colors' as const, value })),
    ...filter.fabrics.map(value => ({ group: 'fabrics' as const, value })),
    ...(filter.priceTier ? [{ group: 'priceTier' as const, value: filter.priceTier }] : []),
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader
        variant="back"
        title={isPanties ? 'Categories' : pageTitle}
        subtitle={isBras ? 'WOMENS' : 'SAINT ROMAN'}
      />
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.topPad}>
          <View style={styles.rowBetweenWrap}>
            <View style={styles.flexOne}>
              <Text style={styles.eyebrow}>{headerSub}</Text>
              <Text style={styles.heading}>{pageTitle}</Text>
            </View>
            {isBras ? (
              <View style={styles.piecesBadge}>
                <Text style={styles.piecesBadgeText} maxFontSizeMultiplier={1.1}>
                  • {baseProducts.length} PIECES AVAILABLE
                </Text>
              </View>
            ) : null}
          </View>
          <Text style={styles.desc}>
            {isPanties
              ? 'Sculpted second-skin silhouettes crafted in 22-momme liquid mulberry silk and French Chantilly lace.'
              : 'Discover your perfect fit and everyday elegance.'}
          </Text>
        </View>

        {isPanties ? (
          <View style={styles.pantiesBanner}>
            <Image
              source={Images.prodSavannahLaceThong}
              style={[styles.pantiesBannerImg, { height: pantiesBannerHeight }]}
              resizeMode="cover"
              fadeDuration={0}
            />
            <View style={styles.pantiesBannerBody}>
              <Text style={styles.eyebrow}>• SEASONAL CAPSULE</Text>
              <Text style={styles.bannerTitle}>The Silk & Lace Silhouette Edit</Text>
              <Text style={styles.bannerDesc}>
                Designed for effortless tactile luxury with zero-chafe raw hems and certified organic
                mulberry yarns.
              </Text>
              <TouchableOpacity
                onPress={() => navigateToTab(navigation, 'Explore')}>
                <Text style={styles.lookbookLink}>EXPLORE THE LOOKBOOK →</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}

        {/* Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
          {chips.map(c => {
            const active = subChip === c.key;
            return (
              <TouchableOpacity
                key={c.key}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => setSubChip(c.key)}>
                <Text style={[styles.chipText, active && styles.chipTextActive]} maxFontSizeMultiplier={1.15}>
                  {c.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Bra Sections (when viewing Bras unfiltered) */}
        {isBras && subChip === 'ALL' && activeFilterCount === 0 ? (
          <View>
            {[
              {
                title: 'T-Shirt Bras',
                sub: 'Smooth essentials for everyday confidence.',
                items: baseProducts.filter(p => p.subcategory === 'T-Shirt'),
              },
              {
                title: 'Balconette & Lace Couture',
                sub: 'Delicate details, beautifully designed.',
                items: baseProducts.filter(p => p.subcategory === 'Balconette'),
              },
            ].map(section => (
              <View key={section.title} style={styles.groupBlock}>
                <View style={[styles.topPad, styles.rowBetween]}>
                  <View style={styles.flexOne}>
                    <Text style={styles.groupTitle}>{section.title}</Text>
                    <Text style={styles.groupSub}>{section.sub}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() =>
                      setSubChip(section.title.includes('T-Shirt') ? 'T-Shirt' : 'Balconette')
                    }>
                    <Text style={styles.viewAll} maxFontSizeMultiplier={1.15}>VIEW ALL →</Text>
                  </TouchableOpacity>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hSlider}>
                  {section.items.map(p => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      width={sliderCardWidth}
                      onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
                    />
                  ))}
                </ScrollView>
              </View>
            ))}

            {/* Maison Fitting Promise */}
            <TouchableOpacity
              style={styles.promiseBanner}
              onPress={() => navigation.navigate('FittingGuide')}>
              <View style={styles.promiseIcon}>
                <Award size={18} color={Colors.gold} />
              </View>
              <View style={styles.flexOne}>
                <Text style={styles.promiseTitle}>Maison Fitting Promise</Text>
                <Text style={styles.promiseSub}>
                  Complimentary fit consultation & 30-day effortless returns
                </Text>
              </View>
              <Text style={styles.learnLink}>LEARN</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {/* Filter & Sort Toolbar */}
        <View style={styles.toolbarWrap}>
          <View style={styles.rowBetween}>
            <Text style={[styles.shopAllHeading, styles.flexOne]} numberOfLines={1}>
              {isPanties ? 'All Panties & Briefs' : isBras ? 'SHOP ALL BRAS' : pageTitle.toUpperCase()}
            </Text>
            <Text style={styles.countText}>{filtered.length} PIECES</Text>
          </View>

          <View style={styles.filterSortRow}>
            <TouchableOpacity
              style={styles.filterBtn}
              onPress={() =>
                navigation.navigate('RefineFilter', {
                  mode: isPanties ? 'panties' : 'bras',
                  currentFilter: filter,
                  filterScope: 'category',
                  totalCount: baseProducts.length,
                })
              }>
              <SlidersHorizontal size={14} color={Colors.textPrimary} />
              <Text
                style={styles.filterBtnText}
                numberOfLines={1}
                adjustsFontSizeToFit
                maxFontSizeMultiplier={1.1}>
                REFINE & FILTER
              </Text>
              {activeFilterCount > 0 ? (
                <View style={styles.badgeNum}>
                  <Text style={styles.badgeNumText}>{activeFilterCount}</Text>
                </View>
              ) : null}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.sortBtn}
              onPress={() => setSortAsc(s => !s)}>
              <ArrowUpDown size={13} color={Colors.textPrimary} />
              <Text
                style={styles.filterBtnText}
                numberOfLines={1}
                adjustsFontSizeToFit
                maxFontSizeMultiplier={1.1}>
                {sortAsc ? 'SORT: LOW → HIGH' : 'SORT: RECOMMENDED'}
              </Text>
            </TouchableOpacity>
          </View>

          {activeTags.length > 0 ? (
            <View style={styles.activeChips}>
              {activeTags.map(tag => (
                <TouchableOpacity
                  key={`${tag.group}-${tag.value}`}
                  style={styles.activeTag}
                  onPress={() => removeTag(tag.group, tag.value)}>
                  <Text style={styles.activeTagText}>{tag.value}</Text>
                  <X size={11} color={Colors.textPrimary} />
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                onPress={() => setScopeFilter('category', EMPTY_FILTER)}>
                <Text style={styles.clearAllLink}>CLEAR ALL</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>

        {/* Responsive Product Grid */}
        <SmoothTransitionView transitionKey={filterSignature} duration={180}>
          {filtered.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No matching silhouettes</Text>
              <Text style={styles.emptySub}>
                Adjust your filter criteria to explore more atelier pieces.
              </Text>
              <TouchableOpacity
                style={styles.resetFilterBtn}
                onPress={() => {
                  setSubChip('ALL');
                  setScopeFilter('category', EMPTY_FILTER);
                }}>
                <Text style={styles.resetFilterText}>RESET FILTERS</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.grid}>
              {filtered.map(prod => (
                <View key={prod.id} style={{ width: gridCellWidth }}>
                  <ProductCard
                    product={prod}
                    onPress={() => navigation.navigate('ProductDetails', { productId: prod.id })}
                  />
                </View>
              ))}
            </View>
          )}
        </SmoothTransitionView>

        {isPanties ? (
          <View style={styles.secondSkinCard}>
            <Text style={styles.secondSkinTitle}>The Atelier Second-Skin Promise</Text>
            {[
              {
                icon: CheckCircle2,
                t: 'PERFECT FIT GUARANTEE',
                s: 'Complimentary sizing exchange on your first order.',
              },
              {
                icon: Award,
                t: 'OEKO-TEX 100 CERTIFIED',
                s: 'Pure non-toxic dyes and hypoallergenic fibers.',
              },
              {
                icon: Lock,
                t: 'DISCREET PACKAGING',
                s: 'Wrapped in archival tissue and unmarked boxes.',
              },
            ].map(row => (
              <View key={row.t} style={styles.promiseItem}>
                <row.icon size={16} color={Colors.gold} />
                <View style={styles.flexOne}>
                  <Text style={styles.promiseItemTitle}>{row.t}</Text>
                  <Text style={styles.promiseItemSub}>{row.s}</Text>
                </View>
              </View>
            ))}
          </View>
        ) : null}
        <AtelierFooter />
      </ScrollView>
      <BottomNavBar />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  flexOne: { flex: 1, paddingRight: 8 },
  scroll: { paddingBottom: 34 },
  topPad: { paddingHorizontal: 16, paddingTop: 14 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.1, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 28, color: Colors.textPrimary, marginTop: 2 },
  piecesBadge: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill },
  piecesBadgeText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  desc: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginTop: 6 },
  pantiesBanner: {
    margin: 16,
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  pantiesBannerImg: { width: '100%', height: 158 },
  pantiesBannerBody: { padding: 14 },
  bannerTitle: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary, marginVertical: 4 },
  bannerDesc: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginBottom: 10 },
  lookbookLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  chipsRow: { paddingHorizontal: 16, gap: 8, paddingVertical: 12 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radii.pill, backgroundColor: Colors.white, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  chipActive: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  chipText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  chipTextActive: { color: Colors.white },
  groupBlock: { marginBottom: 12 },
  groupTitle: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary },
  groupSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  viewAll: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  hSlider: { paddingHorizontal: 16, gap: 12, paddingTop: 10 },
  promiseBanner: {
    margin: 16,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  promiseIcon: { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  promiseTitle: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  promiseSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  learnLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.gold },
  toolbarWrap: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12 },
  shopAllHeading: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  countText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.textSecondary },
  filterSortRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
  filterBtn: {
    flex: 1,
    height: 40,
    backgroundColor: Colors.white,
    borderRadius: Radii.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.borderStrong,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  sortBtn: {
    flex: 1,
    height: 40,
    backgroundColor: Colors.white,
    borderRadius: Radii.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.borderStrong,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  filterBtnText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  badgeNum: { width: 17, height: 17, borderRadius: 9, backgroundColor: Colors.obsidian, alignItems: 'center', justifyContent: 'center' },
  badgeNumText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.white },
  activeChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10, alignItems: 'center' },
  activeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.surfaceSand,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  activeTagText: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textPrimary },
  clearAllLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textSecondary, marginLeft: 4 },
  grid: { paddingHorizontal: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  emptyBox: {
    marginHorizontal: 16,
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 24,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  emptyTitle: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary, marginBottom: 4 },
  emptySub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, textAlign: 'center', marginBottom: 14 },
  resetFilterBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 18, paddingVertical: 10, borderRadius: Radii.pill },
  resetFilterText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.white, letterSpacing: 0.8 },
  secondSkinCard: {
    margin: 16,
    marginTop: 22,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.xl,
    padding: 18,
  },
  secondSkinTitle: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary, marginBottom: 14 },
  promiseItem: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', marginBottom: 12 },
  promiseItemTitle: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  promiseItemSub: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
});
