import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, ChevronLeft, Clock, Mic, Pencil, Search, User, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { animateLayout } from '../../utils/motion';
import { navigateToTab } from '../../utils/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'RecentSearches'>;

export const RecentSearchesScreen: React.FC<Props> = ({ navigation }) => {
  const { recentSearches, removeRecentSearch, clearRecentSearches } = useApp();
  const [emptyPreview, setEmptyPreview] = useState(false);
  const [query, setQuery] = useState('');

  const items = emptyPreview ? [] : recentSearches;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ChevronLeft size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recent Searches</Text>
        <TouchableOpacity
          style={styles.accountBadge}
          onPress={() => navigateToTab(navigation, 'Profile')}>
          <User size={15} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <MobileFormView contentContainerStyle={styles.scroll}>
        <View style={styles.toggleRow}>
          <View style={styles.indexPill}>
            <Text style={styles.indexText}>• ATELIER INDEX</Text>
          </View>
          <View style={styles.segWrap}>
            <TouchableOpacity
              style={[styles.segBtn, !emptyPreview && styles.segBtnActive]}
              onPress={() => {
                animateLayout('ease');
                setEmptyPreview(false);
              }}>
              <Text style={[styles.segText, !emptyPreview && styles.segTextActive]}>
                Active History
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.segBtn, emptyPreview && styles.segBtnActive]}
              onPress={() => {
                animateLayout('ease');
                setEmptyPreview(true);
              }}>
              <Text style={[styles.segText, emptyPreview && styles.segTextActive]}>
                Empty State
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Search size={17} color={Colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() =>
              query.trim() && navigation.navigate('SearchResults', { query: query.trim() })
            }
            placeholder="Search silk slips, lace, robe..."
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
          />
          <Camera size={17} color={Colors.textSecondary} />
          <Mic size={17} color={Colors.textSecondary} />
        </View>

        <View style={styles.rowBetween}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={styles.secHeading}>Search History</Text>
            <View style={styles.countPill}>
              <Text style={styles.countText}>{items.length} Entries</Text>
            </View>
          </View>
          <TouchableOpacity onPress={clearRecentSearches}>
            <Text style={styles.clearAll}>CLEAR ALL</Text>
          </TouchableOpacity>
        </View>

        {items.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No recent atelier searches</Text>
            <Text style={styles.emptySub}>
              Search for mulberry silk, French lace, or signature silhouettes to populate your
              index.
            </Text>
          </View>
        ) : (
          items.map(entry => (
            <TouchableOpacity
              key={entry.query}
              style={styles.historyRow}
              onPress={() => navigation.navigate('SearchResults', { query: entry.query })}>
              {entry.image ? (
                <Image source={entry.image} style={styles.thumb} resizeMode="cover" />
              ) : (
                <View style={styles.thumbFallback}>
                  <Clock size={17} color={Colors.textSecondary} />
                </View>
              )}
              <View style={{ flex: 1 }}>
                <Text style={styles.entryQuery}>{entry.query}</Text>
                <Text style={styles.entryMeta}>{entry.meta}</Text>
              </View>
              <TouchableOpacity onPress={() => removeRecentSearch(entry.query)} hitSlop={8}>
                <X size={16} color={Colors.textMuted} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        )}

        <View style={styles.focusCard}>
          <Text style={styles.eyebrow}>EDITORIAL FOCUS</Text>
          <Text style={styles.focusTitle}>The Chantilly Silk Edit</Text>
          <Text style={styles.focusDesc}>
            Discover hand-finished heirloom slip silhouettes and breathable nightwear crafted in
            Lyon.
          </Text>
          <TouchableOpacity
            style={styles.exploreBtn}
            onPress={() => navigation.navigate('SearchResults', { query: 'Silk' })}>
            <Text style={styles.exploreText}>EXPLORE EDIT</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.conciergeRow}
          onPress={() => navigation.navigate('HelpSupport')}>
          <View style={styles.conciergeIcon}>
            <Pencil size={15} color={Colors.gold} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.conciergeTitle}>Looking for a specific atelier piece?</Text>
            <Text style={styles.conciergeSub}>Ask our personal stylist concierge</Text>
          </View>
          <Text style={{ fontSize: 18, color: Colors.textSecondary }}>→</Text>
        </TouchableOpacity>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  headerTitle: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary },
  accountBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.obsidian, alignItems: 'center', justifyContent: 'center' },
  scroll: { paddingHorizontal: 16, paddingBottom: 30 },
  toggleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  indexPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 6, borderRadius: Radii.pill },
  indexText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  segWrap: { flexDirection: 'row', backgroundColor: Colors.surfaceSand, borderRadius: Radii.pill, padding: 3 },
  segBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill },
  segBtnActive: { backgroundColor: Colors.white },
  segText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary },
  segTextActive: { color: Colors.textPrimary, fontWeight: '700' },
  searchBar: {
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.pill,
    height: 48,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },
  input: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary },
  countPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 9, paddingVertical: 3, borderRadius: Radii.pill },
  countText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '600', color: Colors.textSecondary },
  clearAll: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textSecondary },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  thumb: { width: 42, height: 42, borderRadius: Radii.sm },
  thumbFallback: { width: 42, height: 42, borderRadius: Radii.sm, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  entryQuery: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '600', color: Colors.textPrimary },
  entryMeta: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textMuted, marginTop: 2 },
  emptyBox: { backgroundColor: Colors.white, borderRadius: Radii.lg, padding: 20, alignItems: 'center', marginVertical: 12 },
  emptyTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary, marginBottom: 6 },
  emptySub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, textAlign: 'center', lineHeight: 18 },
  focusCard: { marginTop: 22, backgroundColor: Colors.surfaceSand, borderRadius: Radii.xl, padding: 20 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.1, fontWeight: '700', color: Colors.gold },
  focusTitle: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.textPrimary, marginVertical: 6 },
  focusDesc: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 19, marginBottom: 16 },
  exploreBtn: { alignSelf: 'flex-start', backgroundColor: Colors.obsidian, paddingHorizontal: 18, paddingVertical: 11, borderRadius: Radii.pill },
  exploreText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  conciergeRow: {
    marginTop: 14,
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  conciergeIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  conciergeTitle: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  conciergeSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
});
