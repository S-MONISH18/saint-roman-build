import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowUpLeft, Camera, ChevronRight, Clock, Mic, Sparkles, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'SearchSuggestions'>;

export const SearchSuggestionsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { products, recentSearches, removeRecentSearch, addRecentSearch } = useApp();
  const { contentMaxWidth } = useResponsive();
  const [query, setQuery] = useState(route.params.query || 'Silk');

  useEffect(() => {
    setQuery(route.params.query || 'Silk');
  }, [route.params.query]);

  const lower = query.trim().toLowerCase();
  const allMatches = products.filter(
    p =>
      !lower ||
      p.title.toLowerCase().includes(lower) ||
      p.fabric.toLowerCase().includes(lower) ||
      p.subcategory.toLowerCase().includes(lower),
  );
  const directMatches = allMatches.slice(0, 4);

  const keywords = [
    { label: `${query} slip dress`, dept: 'In Dresses' },
    { label: `${query} pajamas set`, dept: 'In Nightwear' },
    { label: `Mulberry ${query.toLowerCase()} robe`, dept: 'In Robes' },
    { label: `${query} lace balconette`, dept: 'In Intimates' },
    { label: `${query} georgette blouse`, dept: 'In Tops' },
  ];

  const submitQuery = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    addRecentSearch(clean);
    navigation.navigate('SearchResults', { query: clean });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ArrowLeft size={21} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.searchPill}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => submitQuery(query)}
            style={styles.input}
            returnKeyType="search"
            autoFocus
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery('')}>
              <X size={15} color={Colors.textMuted} />
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity onPress={() => submitQuery(query)} hitSlop={8}>
            <Mic size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => submitQuery(query)} hitSlop={8}>
            <Camera size={16} color={Colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.matchBar}>
          <Text style={styles.matchText} numberOfLines={2}>
            Matching fabrics & couture silhouettes for &ldquo;{query}&rdquo;
          </Text>
          <Text style={styles.resultNum}>{allMatches.length} RESULTS</Text>
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.sectionCaps}>KEYWORD SUGGESTIONS</Text>
          <Sparkles size={14} color={Colors.gold} />
        </View>

        {keywords.map(k => (
          <TouchableOpacity
            key={k.label}
            style={styles.kwRow}
            onPress={() => submitQuery(k.label)}>
            <ArrowUpLeft size={15} color={Colors.textMuted} />
            <Text style={styles.kwText} numberOfLines={1}>{k.label}</Text>
            <Text style={styles.kwDept}>{k.dept}</Text>
          </TouchableOpacity>
        ))}

        <View style={[styles.rowBetween, { marginTop: 18, marginBottom: 10 }]}>
          <Text style={[styles.sectionCaps, { flex: 1, paddingRight: 8 }]}>
            DIRECT GARMENT MATCHES ({directMatches.length})
          </Text>
          <TouchableOpacity onPress={() => submitQuery(query)}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <SmoothTransitionView transitionKey={lower} duration={160} slideOffset={2}>
          {directMatches.map(p => (
            <TouchableOpacity
              key={p.id}
              style={styles.matchCard}
              onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}>
              <Image source={p.image} style={styles.matchImg} resizeMode="cover" fadeDuration={0} />
              <View style={{ flex: 1 }}>
                <Text style={styles.matchTitle} numberOfLines={1}>{p.title}</Text>
                <Text style={styles.matchSub}>
                  {p.department.toUpperCase()} • {p.colors[0].name}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.matchPrice}>₹{p.price.toLocaleString('en-IN')}</Text>
                <Text style={{ fontSize: 13, color: Colors.textSecondary }}>→</Text>
              </View>
            </TouchableOpacity>
          ))}
        </SmoothTransitionView>

        <Text style={[styles.sectionCaps, { marginTop: 20, marginBottom: 10 }]}>
          IN DEPARTMENTS & CATEGORIES
        </Text>
        {[
          { label: 'Silk Dresses & Gowns • Women’s Atelier • 14 Styles', cat: 'nightwear' as const, title: 'Silk Dresses & Gowns' },
          { label: 'Pure Mulberry Silk Sleepwear • Nightwear • 19 Styles', cat: 'nightwear' as const, title: 'Mulberry Sleepwear' },
          { label: 'Silk & Calais Lace Sets • Innerwear • 8 Styles', cat: 'bras' as const, title: 'Silk & Lace Sets' },
          { label: "Tailored Silk Shirts • Men's Collection • 6 Styles", cat: 'men' as const, title: "Men's Silk Shirts" },
        ].map(row => (
          <TouchableOpacity
            key={row.label}
            style={styles.deptRow}
            onPress={() => navigation.navigate('CategoryListing', { category: row.cat, title: row.title })}>
            <Text style={styles.deptTitle}>{row.label}</Text>
            <ChevronRight size={16} color={Colors.textMuted} />
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionCaps, { marginTop: 20, marginBottom: 10 }]}>
          RECENT MATCHING SEARCHES
        </Text>
        {recentSearches.slice(0, 2).map(r => (
          <View key={r.query} style={styles.recentRow}>
            <Clock size={14} color={Colors.textMuted} />
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => submitQuery(r.query)}>
              <Text style={styles.recentTxt}>{r.query}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => removeRecentSearch(r.query)}
              hitSlop={8}>
              <X size={14} color={Colors.textMuted} />
            </TouchableOpacity>
          </View>
        ))}
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  topRow: {
    height: 54,
    backgroundColor: Colors.bg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  searchPill: {
    flex: 1,
    height: 44,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surfacePill,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary },
  scroll: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 30 },
  matchBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Colors.border, marginBottom: 14 },
  matchText: { flex: 1, paddingRight: 8, fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  resultNum: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionCaps: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, fontWeight: '700', color: Colors.textMuted },
  kwRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11 },
  kwText: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary },
  kwDept: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '600', color: Colors.textSecondary },
  viewAll: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textPrimary, textDecorationLine: 'underline' },
  matchCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  matchImg: { width: 48, height: 48, borderRadius: Radii.sm },
  matchTitle: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  matchSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  matchPrice: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary },
  deptRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, paddingVertical: 11 },
  deptTitle: { flex: 1, fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textPrimary },
  recentRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9 },
  recentTxt: { fontFamily: Fonts.sans, fontSize: 13, color: Colors.textPrimary },
});
