import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowUpLeft, Camera, ChevronRight, Clock, Mic, Sparkles, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { animateLayout } from '../../utils/motion';

type Props = NativeStackScreenProps<RootStackParamList, 'SearchSuggestions'>;

export const SearchSuggestionsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { products, recentSearches, removeRecentSearch } = useApp();
  const [query, setQuery] = useState(route.params.query || 'Silk');

  const directMatches = products.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.fabric.toLowerCase().includes(query.toLowerCase()),
  ).slice(0, 4);

  const keywords = [
    { label: `${query} slip dress`, dept: 'In Dresses' },
    { label: `${query} pajamas set`, dept: 'In Nightwear' },
    { label: `Mulberry ${query.toLowerCase()} robe`, dept: 'In Robes' },
    { label: `${query} lace balconette`, dept: 'In Intimates' },
    { label: `${query} georgette blouse`, dept: 'In Tops' },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ArrowLeft size={21} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.searchPill}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => navigation.navigate('SearchResults', { query })}
            style={styles.input}
            returnKeyType="search"
            autoFocus
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery('')}>
              <X size={15} color={Colors.textMuted} />
            </TouchableOpacity>
          ) : null}
          <Mic size={16} color={Colors.textSecondary} />
          <Camera size={16} color={Colors.textSecondary} />
        </View>
      </View>

      <MobileFormView contentContainerStyle={styles.scroll}>
        <View style={styles.matchBar}>
          <Text style={styles.matchText}>
            Matching fabrics & couture silhouettes for &ldquo;{query}&rdquo;
          </Text>
          <Text style={styles.resultNum}>28 RESULTS</Text>
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.sectionCaps}>KEYWORD SUGGESTIONS</Text>
          <Sparkles size={14} color={Colors.gold} />
        </View>

        {keywords.map(k => (
          <TouchableOpacity
            key={k.label}
            style={styles.kwRow}
            onPress={() => navigation.navigate('SearchResults', { query: k.label })}>
            <ArrowUpLeft size={15} color={Colors.textMuted} />
            <Text style={styles.kwText}>{k.label}</Text>
            <Text style={styles.kwDept}>{k.dept}</Text>
          </TouchableOpacity>
        ))}

        <View style={[styles.rowBetween, { marginTop: 18, marginBottom: 10 }]}>
          <Text style={styles.sectionCaps}>DIRECT GARMENT MATCHES ({directMatches.length})</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SearchResults', { query })}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {directMatches.map(p => (
          <TouchableOpacity
            key={p.id}
            style={styles.matchCard}
            onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}>
            <Image source={p.image} style={styles.matchImg} resizeMode="cover" />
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

        <Text style={[styles.sectionCaps, { marginTop: 20, marginBottom: 10 }]}>
          IN DEPARTMENTS & CATEGORIES
        </Text>
        {[
          'Silk Dresses & Gowns • Women’s Atelier • 14 Styles',
          'Pure Mulberry Silk Sleepwear • Nightwear • 19 Styles',
          'Silk & Calais Lace Sets • Innerwear • 8 Styles',
          "Tailored Silk Shirts • Men's Collection • 6 Styles",
        ].map(row => (
          <TouchableOpacity
            key={row}
            style={styles.deptRow}
            onPress={() => navigation.navigate('SearchResults', { query })}>
            <Text style={styles.deptTitle}>{row}</Text>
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
              onPress={() => navigation.navigate('SearchResults', { query: r.query })}>
              <Text style={styles.recentTxt}>{r.query}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                animateLayout('ease');
                removeRecentSearch(r.query);
              }}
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
  topRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 10 },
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
  scroll: { paddingHorizontal: 16, paddingBottom: 30 },
  matchBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Colors.border, marginBottom: 14 },
  matchText: { flex: 1, fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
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
  deptRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 11 },
  deptTitle: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textPrimary },
  recentRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9 },
  recentTxt: { fontFamily: Fonts.sans, fontSize: 13, color: Colors.textPrimary },
});
