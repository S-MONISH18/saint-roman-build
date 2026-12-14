import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowUpDown, Camera, Mic, Search, ShoppingBag, SlidersHorizontal, User, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProductCard } from '../../components/ProductCard';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { applyProductFilters, countActiveFilters, EMPTY_FILTER } from '../../utils/filtering';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'SearchResults'>;

const FILTER_TABS = ['ALL', 'WOMEN', 'NIGHTWEAR', 'INNERWEAR'] as const;
const SORT_MODES = ['CURATED', 'PRICE LOW → HIGH', 'PRICE HIGH → LOW'] as const;

export const SearchResultsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { products, cartTotals, filterByScope, setScopeFilter, addRecentSearch } = useApp();
  const insets = useSafeAreaInsets();
  const { getGridItemWidth, contentMaxWidth } = useResponsive();
  const [query, setQuery] = useState(route.params.query || 'Silk');
  const [tab, setTab] = useState<(typeof FILTER_TABS)[number]>('ALL');
  const [sortIdx, setSortIdx] = useState(0);

  useEffect(() => {
    setQuery(route.params.query || 'Silk');
    setTab('ALL');
  }, [route.params.query]);

  const searchFilter = filterByScope.search;
  const activeFilterCount = countActiveFilters(searchFilter);
  const gridCellWidth = getGridItemWidth(32, 12);

  const queryMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q),
    );
  }, [products, query]);

  const tabCounts = useMemo(
    () => ({
      ALL: queryMatches.length,
      WOMEN: queryMatches.filter(p => p.department === 'women').length,
      NIGHTWEAR: queryMatches.filter(p =>
        ['silk-slips', 'nightwear', 'loungewear'].includes(p.category),
      ).length,
      INNERWEAR: queryMatches.filter(p =>
        ['bras', 'panties', 'men-innerwear'].includes(p.category),
      ).length,
    }),
    [queryMatches],
  );

  const results = useMemo(() => {
    let list = queryMatches;
    if (tab === 'WOMEN') {
      list = list.filter(p => p.department === 'women');
    } else if (tab === 'NIGHTWEAR') {
      list = list.filter(p => ['silk-slips', 'nightwear', 'loungewear'].includes(p.category));
    } else if (tab === 'INNERWEAR') {
      list = list.filter(p => ['bras', 'panties', 'men-innerwear'].includes(p.category));
    }

    const effectiveFilter = {
      ...searchFilter,
      sortBy:
        sortIdx === 1
          ? ('Price: Low to High' as const)
          : sortIdx === 2
          ? ('Price: High to Low' as const)
          : searchFilter.sortBy,
    };

    return applyProductFilters(list, effectiveFilter);
  }, [queryMatches, tab, searchFilter, sortIdx]);

  const filterSignature = `${query}-${tab}-${sortIdx}-${JSON.stringify(searchFilter)}`;

  return (
    <SafeAreaView
      style={styles.safe}
      edges={cartTotals.itemCount > 0 ? ['top', 'left', 'right'] : ['top', 'bottom', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ArrowLeft size={21} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.flexOne}>
          <Text style={styles.eyebrow}>SAINT ROMAN</Text>
          <Text style={styles.headerTitle} numberOfLines={1} maxFontSizeMultiplier={1.15}>Curated Search</Text>
        </View>
        <TouchableOpacity
          style={styles.accountBadge}
          onPress={() => navigateToTab(navigation, 'Profile')}>
          <User size={15} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag">
        <View style={styles.searchRow}>
          <View style={styles.searchPill}>
            <Search size={16} color={Colors.textMuted} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              returnKeyType="search"
              onSubmitEditing={() => {
                const clean = query.trim();
                if (clean) addRecentSearch(clean);
                if (clean.toLowerCase().includes('kids')) {
                  navigation.replace('NoSearchResults', { query: clean });
                }
              }}
              style={styles.input}
            />
            {query ? (
              <TouchableOpacity onPress={() => setQuery('')} hitSlop={8}>
                <X size={15} color={Colors.textMuted} />
              </TouchableOpacity>
            ) : null}
            <Mic size={16} color={Colors.textSecondary} />
            <Camera size={16} color={Colors.textSecondary} />
          </View>
          <TouchableOpacity style={styles.bagWrap} onPress={() => navigation.navigate('Cart')} hitSlop={8}>
            <ShoppingBag size={20} color={Colors.textPrimary} />
            {cartTotals.itemCount > 0 ? (
              <View style={styles.bagBadge}>
                <Text style={styles.bagBadgeText}>{cartTotals.itemCount}</Text>
              </View>
            ) : null}
          </TouchableOpacity>
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.resultsHeadline}>
            Search Results for <Text style={styles.italicQuery}>&ldquo;{query}&rdquo;</Text>
          </Text>
          <TouchableOpacity
            style={styles.previewEmptyPill}
            onPress={() => navigation.navigate('NoSearchResults', { query: 'silk kids' })}>
            <Text style={styles.previewEmptyText}>PREVIEW EMPTY</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
          {FILTER_TABS.map(t => {
            const active = tab === t;
            return (
              <TouchableOpacity
                key={t}
                style={[styles.tabPill, active && styles.tabPillActive]}
                onPress={() => setTab(t)}>
                <Text style={[styles.tabText, active && styles.tabTextActive]}>
                  {`${t} (${tabCounts[t]})`}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.toolRow}>
          <TouchableOpacity
            style={styles.toolBtn}
            onPress={() =>
              navigation.navigate('RefineFilter', {
                mode: 'bras',
                currentFilter: searchFilter,
                filterScope: 'search',
              })
            }>
            <SlidersHorizontal size={14} color={Colors.textPrimary} />
            <Text style={styles.toolText} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1}>
              {activeFilterCount > 0 ? `FILTER & REFINE (${activeFilterCount})` : 'FILTER & REFINE'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toolBtn}
            onPress={() => setSortIdx(i => (i + 1) % SORT_MODES.length)}>
            <ArrowUpDown size={14} color={Colors.textPrimary} />
            <Text style={styles.toolText} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1}>
              SORT: {SORT_MODES[sortIdx]}
            </Text>
          </TouchableOpacity>
        </View>

        <SmoothTransitionView transitionKey={filterSignature}>
          {results.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No designs match &ldquo;{query}&rdquo;</Text>
              <TouchableOpacity
                style={styles.resetPill}
                onPress={() => {
                  setQuery('');
                  setTab('ALL');
                  setScopeFilter('search', EMPTY_FILTER);
                }}>
                <Text style={styles.resetPillText}>SHOW ALL ATELIER DESIGNS</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.grid}>
              {results.slice(0, 6).map(p => (
                <View key={p.id} style={{ width: gridCellWidth }}>
                  <ProductCard
                    product={p}
                    onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
                  />
                </View>
              ))}
            </View>
          )}
        </SmoothTransitionView>

        <Text style={styles.showingCount}>
          SHOWING {Math.min(6, results.length)} OF {results.length} DESIGNS
        </Text>
        <TouchableOpacity
          style={styles.discoverNextBtn}
          onPress={() => navigation.navigate('CategoryListing', { category: 'all', title: 'Silk Atelier' })}>
          <Text style={styles.discoverNextText} maxFontSizeMultiplier={1.15}>DISCOVER NEXT 12 PIECES</Text>
        </TouchableOpacity>
      </ScrollView>

      {cartTotals.itemCount > 0 ? (
        <View
          style={[
            styles.bagBar,
            { marginBottom: Math.max(12, insets.bottom) },
            contentMaxWidth ? { maxWidth: contentMaxWidth - 24, width: '100%', alignSelf: 'center' } : null,
          ]}>
          <View style={styles.bagCircle}>
            <ShoppingBag size={15} color={Colors.obsidian} />
          </View>
          <View style={styles.flexOne}>
            <Text style={styles.bagBarTitle}>{cartTotals.itemCount} PIECES IN BAG</Text>
            <Text style={styles.bagBarSub}>
              Subtotal: ₹{cartTotals.bagSubtotal.toLocaleString('en-IN')}
            </Text>
          </View>
          <TouchableOpacity style={styles.viewBagBtn} onPress={() => navigation.navigate('Cart')}>
            <Text style={styles.viewBagText}>VIEW BAG →</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  flexOne: { flex: 1 },
  italicQuery: { fontStyle: 'italic' },
  header: {
    height: 54,
    backgroundColor: Colors.bg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9, letterSpacing: 1.1, color: Colors.gold, fontWeight: '700' },
  headerTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  accountBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.obsidian, alignItems: 'center', justifyContent: 'center' },
  scroll: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  searchPill: {
    flex: 1,
    height: 44,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surfacePill,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary },
  bagWrap: { position: 'relative', padding: 4 },
  bagBadge: { position: 'absolute', top: 0, right: 0, width: 16, height: 16, borderRadius: 8, backgroundColor: Colors.obsidian, alignItems: 'center', justifyContent: 'center' },
  bagBadgeText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.white },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 },
  resultsHeadline: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary, flex: 1 },
  previewEmptyPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill },
  previewEmptyText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  tabsRow: { gap: 8, marginBottom: 12 },
  tabPill: { backgroundColor: Colors.white, paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radii.pill, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  tabPillActive: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  tabText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  tabTextActive: { color: Colors.white },
  toolRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  toolBtn: {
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
  toolText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  emptyBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 20,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  emptyTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary, marginBottom: 10 },
  resetPill: { backgroundColor: Colors.obsidian, paddingHorizontal: 16, paddingVertical: 9, borderRadius: Radii.pill },
  resetPillText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.white },
  showingCount: { textAlign: 'center', fontFamily: Fonts.sans, fontSize: 10.5, letterSpacing: 1, color: Colors.textMuted, marginTop: 20, marginBottom: 10 },
  discoverNextBtn: { backgroundColor: Colors.surfacePill, height: 48, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  discoverNextText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', letterSpacing: 1, color: Colors.textPrimary },
  bagBar: {
    margin: 12,
    backgroundColor: Colors.obsidian,
    borderRadius: Radii.pill,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bagCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  bagBarTitle: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.white },
  bagBarSub: { fontFamily: Fonts.sans, fontSize: 11, color: '#CFC8BC' },
  viewBagBtn: { backgroundColor: Colors.white, paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radii.pill },
  viewBagText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.obsidian },
});
