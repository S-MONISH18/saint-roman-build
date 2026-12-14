import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, RotateCcw, Ruler, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { FilterState, RootStackParamList } from '../../types';
import { applyProductFilters, EMPTY_FILTER } from '../../utils/filtering';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'RefineFilter'>;

const SILHOUETTES_BRA = ['Balconette', 'Plunge', 'Full Coverage', 'Wireless & Soft Cup', 'Bralette', 'Bridal Couture'];
const SILHOUETTES_PANTY = ['Briefs', 'Bikini', 'Thongs', 'Hipsters', 'High-Waisted', 'Boyshorts'];
const BAND_SIZES = ['28', '30', '32', '34', '36', '38', '40', '42', '44'];
const PANTY_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SHADES = [
  { name: 'Champagne', hex: '#F2E4CE' },
  { name: 'Obsidian', hex: '#141414' },
  { name: 'Bordeaux', hex: '#631D28' },
  { name: 'Alabaster', hex: '#F6F4EF' },
  { name: 'Raw Taupe', hex: '#9D8E7C' },
];
const PRICE_TIERS = ['Under ₹1,000', '₹1,000 – ₹2,000', 'Above ₹2,000'];
const FABRIC_DEFS = [
  { name: 'French Chantilly Lace', keyword: 'lace', sub: 'Hand-loomed scalloped border' },
  { name: '22-Momme Mulberry Silk', keyword: 'silk', sub: 'Grade 6A lustrous weave' },
  { name: 'Featherlight Micro-Modal', keyword: 'modal', sub: 'Second-skin breathability' },
];

export const RefineFilterScreen: React.FC<Props> = ({ navigation, route }) => {
  const { mode, currentFilter, filterScope = 'category' } = route.params;
  const { products, setScopeFilter } = useApp();
  const { width, contentMaxWidth, isTablet } = useResponsive();
  const [filter, setFilter] = useState<FilterState>(currentFilter);

  useEffect(() => {
    setFilter(currentFilter);
  }, [currentFilter]);

  const effectiveWidth = contentMaxWidth ? Math.min(width, contentMaxWidth) : width;
  const sizeCols = isTablet ? 7 : 5;
  const sizeBoxWidth = Math.floor((Math.max(240, effectiveWidth - 68) - 8 * (sizeCols - 1)) / sizeCols);

  const scopedSource = useMemo(() => {
    if (filterScope === 'offer') return products.filter(p => p.discountPercent || p.isOffer);
    return products;
  }, [products, filterScope]);

  const matchingCount = useMemo(
    () => applyProductFilters(scopedSource, filter).length,
    [scopedSource, filter],
  );

  const fabricsWithCounts = useMemo(
    () =>
      FABRIC_DEFS.map(f => ({
        ...f,
        count: scopedSource.filter(
          p =>
            p.fabric.toLowerCase().includes(f.keyword) ||
            p.title.toLowerCase().includes(f.keyword) ||
            p.description.toLowerCase().includes(f.keyword),
        ).length,
      })),
    [scopedSource],
  );

  const toggleItem = (key: 'silhouettes' | 'bandSizes' | 'sizes' | 'colors' | 'fabrics', val: string) => {
    setFilter(prev => {
      const list = prev[key];
      return {
        ...prev,
        [key]: list.includes(val) ? list.filter(x => x !== val) : [...list, val],
      };
    });
  };

  const resetAll = () => {
    setFilter(EMPTY_FILTER);
  };

  const handleApply = () => {
    setScopeFilter(filterScope, filter);
    navigation.goBack();
  };

  const silhouettes = mode === 'panties' ? SILHOUETTES_PANTY : SILHOUETTES_BRA;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <X size={21} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Refine & Filter</Text>
        <TouchableOpacity style={styles.resetRow} onPress={resetAll}>
          <Text style={styles.resetText}>RESET</Text>
          <View style={styles.resetCircle}>
            <RotateCcw size={14} color={Colors.textPrimary} />
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>Silhouette</Text>
          <Text style={styles.metaText}>{silhouettes.length} STYLES</Text>
        </View>
        <View style={styles.chipsWrap}>
          {silhouettes.map(s => {
            const active = filter.silhouettes.includes(s);
            return (
              <TouchableOpacity
                key={s}
                style={[styles.pillChip, active && styles.pillChipActive]}
                onPress={() => toggleItem('silhouettes', s)}>
                <Text style={[styles.pillChipText, active && styles.pillChipTextActive]}>
                  {active ? `✓ ${s}` : s}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Size Architecture */}
        <View style={styles.archCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Size Architecture</Text>
            <TouchableOpacity
              style={styles.fitLinkRow}
              onPress={() => navigation.navigate('FittingGuide')}>
              <Ruler size={14} color={Colors.gold} />
              <Text style={styles.fitLink}>Fit Concierge</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.archSub}>
            {mode === 'panties' ? 'SELECT SIZE (INCHES)' : 'STEP 1: SELECT BAND SIZE'}
          </Text>
          <View style={styles.sizeGrid}>
            {(mode === 'panties' ? PANTY_SIZES : BAND_SIZES).map(sz => {
              const key = mode === 'panties' ? 'sizes' : 'bandSizes';
              const active = filter[key].includes(sz);
              return (
                <TouchableOpacity
                  key={sz}
                  style={[styles.sizeBox, { width: sizeBoxWidth }, active && styles.sizeBoxActive]}
                  onPress={() => toggleItem(key, sz)}>
                  <Text style={[styles.sizeBoxText, active && styles.sizeBoxTextActive]}>{sz}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Shade & Colorway */}
        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>Shade & Colorway</Text>
          <Text style={styles.selectedShade}>
            {filter.colors[0] ? `${filter.colors[0]} Selected` : 'All Shades'}
          </Text>
        </View>
        <View style={styles.shadesRow}>
          {SHADES.map(sh => {
            const active = filter.colors.includes(sh.name);
            return (
              <TouchableOpacity
                key={sh.name}
                style={styles.shadeItem}
                onPress={() => toggleItem('colors', sh.name)}>
                <View style={[styles.shadeOuter, active && styles.shadeOuterActive]}>
                  <View style={[styles.shadeInner, { backgroundColor: sh.hex }]} />
                </View>
                <Text style={styles.shadeLabel}>{sh.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Price Calibration */}
        <View style={[styles.rowBetween, styles.priceHeadingRow]}>
          <Text style={styles.sectionTitle}>Price Calibration</Text>
          <Text style={styles.metaText}>INR (₹)</Text>
        </View>
        <View style={styles.priceRow}>
          {PRICE_TIERS.map(tier => {
            const active = filter.priceTier === tier;
            return (
              <TouchableOpacity
                key={tier}
                style={[styles.priceBtn, active && styles.priceBtnActive]}
                onPress={() => setFilter(p => ({ ...p, priceTier: active ? null : tier }))}>
                <Text
                  style={[styles.priceText, active && styles.priceTextActive]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  maxFontSizeMultiplier={1.1}>
                  {active ? `✓ ${tier}` : tier}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Materiality */}
        <View style={[styles.rowBetween, styles.materialRow]}>
          <Text style={styles.sectionTitle}>Materiality</Text>
          <Text style={styles.metaText}>TACTILE WEAVES</Text>
        </View>
        {fabricsWithCounts.map(f => {
          const active = filter.fabrics.includes(f.name);
          return (
            <TouchableOpacity
              key={f.name}
              style={styles.fabricCard}
              onPress={() => toggleItem('fabrics', f.name)}>
              <View style={styles.fabricIcon}>
                <Text style={styles.fabricGlyph}>≡</Text>
              </View>
              <View style={styles.flexOne}>
                <Text style={styles.fabricName}>{f.name}</Text>
                <Text style={styles.fabricSub}>{f.sub}</Text>
              </View>
              <Text style={styles.fabricCount}>{f.count}</Text>
              <View style={[styles.checkCircle, active && styles.checkCircleActive]}>
                {active ? <Check size={12} color={Colors.white} strokeWidth={2.5} /> : null}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View
        style={[
          styles.footer,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <TouchableOpacity style={styles.clearBtn} onPress={resetAll}>
          <Text style={styles.clearText} numberOfLines={1} maxFontSizeMultiplier={1.1}>
            CLEAR ALL
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
          <Text
            style={styles.applyText}
            numberOfLines={1}
            adjustsFontSizeToFit
            maxFontSizeMultiplier={1.1}>
            APPLY FILTERS ({matchingCount} PIECES)
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  flexOne: { flex: 1 },
  fitLinkRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  priceHeadingRow: { marginTop: 18 },
  materialRow: { marginTop: 22, marginBottom: 10 },
  fabricGlyph: { fontWeight: '700', color: Colors.gold },
  header: {
    height: 54,
    paddingHorizontal: 16,
    backgroundColor: Colors.bg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  resetRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  resetText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textSecondary },
  resetCircle: { width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  scroll: { padding: 18, paddingBottom: 28 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary },
  metaText: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, color: Colors.textMuted },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12, marginBottom: 20 },
  pillChip: {
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  pillChipActive: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  pillChipText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textPrimary, fontWeight: '500' },
  pillChipTextActive: { color: Colors.white, fontWeight: '600' },
  archCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    marginBottom: 22,
  },
  fitLink: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.gold },
  archSub: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 0.9, color: Colors.textSecondary, marginTop: 8, marginBottom: 12 },
  sizeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sizeBox: {
    height: 44,
    borderRadius: Radii.sm,
    backgroundColor: Colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sizeBoxActive: { backgroundColor: Colors.obsidian },
  sizeBoxText: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  sizeBoxTextActive: { color: Colors.white },
  selectedShade: { fontFamily: Fonts.sans, fontSize: 11.5, fontStyle: 'italic', color: Colors.textMuted },
  shadesRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginTop: 14 },
  shadeItem: { alignItems: 'center', minWidth: 56, flex: 1 },
  shadeOuter: { width: 42, height: 42, borderRadius: 21, padding: 3, borderWidth: 1.5, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  shadeOuterActive: { borderColor: Colors.obsidian },
  shadeInner: { width: 32, height: 32, borderRadius: 16, borderWidth: 0.5, borderColor: Colors.borderStrong },
  shadeLabel: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textSecondary, marginTop: 5, textAlign: 'center' },
  priceRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  priceBtn: {
    flex: 1,
    minWidth: 94,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: Radii.md,
    backgroundColor: Colors.white,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  priceBtnActive: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  priceText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.textPrimary, textAlign: 'center' },
  priceTextActive: { color: Colors.white },
  fabricCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  fabricIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  fabricName: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary },
  fabricSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  fabricCount: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textMuted, marginRight: 4 },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.2,
    borderColor: Colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleActive: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  footer: {
    flexDirection: 'row',
    gap: 10,
    padding: 16,
    backgroundColor: Colors.bg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  clearBtn: {
    paddingHorizontal: 16,
    minWidth: 96,
    height: 48,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  applyBtn: {
    flex: 1,
    height: 48,
    paddingHorizontal: 14,
    borderRadius: Radii.pill,
    backgroundColor: Colors.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', letterSpacing: 0.9, color: Colors.white },
});
