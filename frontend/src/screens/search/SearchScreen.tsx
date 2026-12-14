import React, { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, ArrowUpRight, Camera, Clock, Headphones, Search, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierFooter } from '../../components/AtelierFooter';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToDepartment } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';
import { matchesProductQuery } from '../../utils/filtering';

type Props = NativeStackScreenProps<RootStackParamList, 'SearchScreen'>;

const DEPTS = ['Women', 'Men', 'Innerwear', 'Nightwear'] as const;
const TRENDING = [
  '#SilkPajamas',
  '#BespokeSuits',
  '#ChantillyLace',
  '#AirTouchCotton',
  '#BridalAtelier',
  '#MinimalistSlip',
];

const CURATIONS = [
  {
    title: 'Haute Silk & Calais Lace',
    sub: 'LINGERIE EDITION',
    count: '142 Items',
    img: Images.prodSavannahLaceBra,
    cat: 'bras' as const,
    depts: ['Women', 'Innerwear'],
  },
  {
    title: 'Mulberry Nightwear',
    sub: 'SLEEP & LOUNGE',
    count: '48 Items',
    img: Images.prodAuraKimonoRobe,
    cat: 'nightwear' as const,
    depts: ['Women', 'Nightwear'],
  },
  {
    title: 'Sartorial Linen',
    sub: 'TAILORED RELAXED',
    count: '36 Items',
    img: Images.prodMenSilkPajamaShirt,
    cat: 'men' as const,
    depts: ['Men'],
  },
  {
    title: 'Heirloom Cashmere',
    sub: 'CHILDREN & BABY',
    count: '24 Items',
    img: Images.prodMulberrySlip,
    cat: 'all' as const,
    depts: ['Women', 'Men', 'Nightwear'],
  },
];

export const SearchScreen: React.FC<Props> = ({ navigation }) => {
  const { products, recentSearches, removeRecentSearch, clearRecentSearches, addRecentSearch } = useApp();
  const { getGridItemWidth, contentMaxWidth } = useResponsive();
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState<(typeof DEPTS)[number]>('Women');

  const curCardWidth = getGridItemWidth(32, 12);

  const orderedCurations = useMemo(() => {
    return [...CURATIONS].sort((a, b) => {
      const aMatch = a.depts.includes(dept) ? 0 : 1;
      const bMatch = b.depts.includes(dept) ? 0 : 1;
      return aMatch - bMatch;
    });
  }, [dept]);

  const liveMatches = useMemo(() => {
    const clean = query.trim();
    if (clean.length < 2) return [];
    return products.filter(p => matchesProductQuery(p, clean));
  }, [products, query]);

  const submitSearch = (q: string) => {
    const clean = q.trim();
    if (!clean) return;
    addRecentSearch(clean);
    const hasMatch = products.some(p => matchesProductQuery(p, clean));
    if (!hasMatch) {
      navigation.navigate('NoSearchResults', { query: clean });
    } else {
      navigation.navigate('SearchResults', { query: clean });
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ArrowLeft size={21} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1} maxFontSizeMultiplier={1.15}>Curated Search</Text>
      </View>

      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        {/* Search Input */}
        <View style={styles.searchBar}>
          <TouchableOpacity onPress={() => submitSearch(query)} hitSlop={8}>
            <Search size={17} color={Colors.textMuted} />
          </TouchableOpacity>
          <TextInput
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => submitSearch(query)}
            placeholder="Search your style, fabric, or piece..."
            placeholderTextColor={Colors.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
          />
          {query.length > 0 ? (
            <TouchableOpacity
              onPress={() => setQuery('')}
              hitSlop={8}>
              <X size={16} color={Colors.textMuted} />
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity
            style={styles.camCircle}
            onPress={() =>
              query.trim().length >= 2
                ? navigation.navigate('SearchSuggestions', { query: query.trim() })
                : navigation.navigate('RecentSearches')
            }>
            <Camera size={16} color={Colors.gold} />
          </TouchableOpacity>
        </View>

        {query.trim().length >= 2 ? (
          <View style={styles.liveBox}>
            <TouchableOpacity
              style={styles.suggestBanner}
              onPress={() =>
                liveMatches.length > 0
                  ? submitSearch(query)
                  : navigation.navigate('SearchSuggestions', { query: query.trim() })
              }>
              <Text style={styles.suggestBannerText} numberOfLines={1}>
                {liveMatches.length > 0
                  ? `${liveMatches.length} matches for “${query.trim()}”`
                  : `View suggestions for “${query.trim()}”`}
              </Text>
              <Text style={styles.suggestBannerAction}>
                {liveMatches.length > 0 ? 'VIEW ALL →' : 'EXPLORE →'}
              </Text>
            </TouchableOpacity>

            {liveMatches.slice(0, 3).map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.liveRow}
                onPress={() => {
                  addRecentSearch(query.trim());
                  navigation.navigate('ProductDetails', { productId: item.id });
                }}>
                <Image source={item.image} style={styles.liveThumb} resizeMode="cover" fadeDuration={0} />
                <View style={styles.flexOne}>
                  <Text style={styles.liveTitle} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.liveSub} numberOfLines={1}>
                    {item.subcategory} • ₹{item.price.toLocaleString('en-IN')}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}

        {/* Curated Departments */}
        <View style={styles.rowBetween}>
          <Text style={styles.eyebrow}>CURATED DEPARTMENTS</Text>
          <Text style={styles.atelierMeta}>{DEPTS.length} Ateliers</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.deptRow}>
          {DEPTS.map(d => {
            const active = dept === d;
            return (
              <TouchableOpacity
                key={d}
                style={[styles.deptChip, active && styles.deptChipActive]}
                onPress={() => setDept(d)}>
                <Text style={[styles.deptText, active && styles.deptTextActive]}>{d}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Recent Searches */}
        <View style={[styles.rowBetween, styles.recentHeaderRow]}>
          <Text style={[styles.secHeading, { flex: 1, paddingRight: 8 }]}>Recent Searches</Text>
          <View style={styles.recentActions}>
            <TouchableOpacity onPress={() => navigation.navigate('RecentSearches')}>
              <Text style={styles.clearLink}>View All</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={clearRecentSearches}>
              <Text style={styles.clearLink}>Clear All</Text>
            </TouchableOpacity>
          </View>
        </View>

        {recentSearches.slice(0, 4).map(item => (
          <TouchableOpacity
            key={item.query}
            style={styles.recentRow}
            onPress={() => submitSearch(item.query)}>
            <Clock size={16} color={Colors.textMuted} />
            <Text style={styles.recentText}>{item.query}</Text>
            <TouchableOpacity
              onPress={() => removeRecentSearch(item.query)}
              hitSlop={8}>
              <X size={16} color={Colors.textMuted} />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}

        {/* Trending Now */}
        <Text style={[styles.secHeading, styles.trendingHeading]}>
          ✦ Trending Now
        </Text>
        <View style={styles.hashWrap}>
          {TRENDING.map(t => (
            <TouchableOpacity
              key={t}
              style={styles.hashPill}
              onPress={() => submitSearch(t.replace('#', ''))}>
              <Text style={styles.hashText}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Atelier Curations */}
        <View style={[styles.rowBetween, styles.curationsHeaderRow]}>
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text style={styles.eyebrow}>SEASONAL LOOKBOOK</Text>
            <Text style={styles.secHeading}>Atelier Curations</Text>
          </View>
          <TouchableOpacity onPress={() => navigateToDepartment(navigation, 'OFFER')}>
            <Text style={styles.viewAll}>View All →</Text>
          </TouchableOpacity>
        </View>

        <SmoothTransitionView transitionKey={dept} duration={160} slideOffset={3}>
          <View style={styles.curGrid}>
            {orderedCurations.map(c => (
              <TouchableOpacity
                key={c.title}
                style={[styles.curCard, { width: curCardWidth }]}
                onPress={() => navigation.navigate('CategoryListing', { category: c.cat, title: c.title })}>
                <View style={styles.curImgWrap}>
                  <Image source={c.img} style={styles.curImg} resizeMode="cover" fadeDuration={0} />
                  <View style={styles.curCountPill}>
                    <Text style={styles.curCountText}>{c.count}</Text>
                  </View>
                </View>
                <View style={styles.curFooter}>
                  <View style={styles.flexOne}>
                    <Text style={styles.curTitle}>{c.title}</Text>
                    <Text style={styles.curSub}>{c.sub}</Text>
                  </View>
                  <ArrowUpRight size={15} color={Colors.textSecondary} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </SmoothTransitionView>

        {/* Concierge Box */}
        <TouchableOpacity
          style={styles.conciergeCard}
          onPress={() => navigation.navigate('HelpSupport')}>
          <View style={styles.conciergeIcon}>
            <Headphones size={18} color={Colors.gold} />
          </View>
          <View style={styles.flexOne}>
            <Text style={styles.conciergeTitle}>Looking for bespoke sizing?</Text>
            <Text style={styles.conciergeSub}>
              Consult with our Parisian concierge advisors in live chat.
            </Text>
          </View>
        </TouchableOpacity>
        <AtelierFooter marginHorizontal={0} />
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  flexOne: { flex: 1 },
  header: {
    height: 54,
    paddingHorizontal: 16,
    backgroundColor: Colors.bg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary, flex: 1 },
  scroll: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 32 },
  searchBar: {
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.pill,
    height: 50,
    paddingLeft: 16,
    paddingRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  searchInput: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary },
  camCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  suggestBanner: {
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.pill,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  suggestBannerText: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textPrimary, flex: 1, paddingRight: 8 },
  suggestBannerAction: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.gold },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.1, fontWeight: '700', color: Colors.gold },
  atelierMeta: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  deptRow: { gap: 8, paddingVertical: 10 },
  deptChip: { backgroundColor: Colors.white, paddingHorizontal: 16, paddingVertical: 8, borderRadius: Radii.pill, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  deptChipActive: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  deptText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
  deptTextActive: { color: Colors.white },
  recentHeaderRow: { marginTop: 18, marginBottom: 10 },
  recentActions: { flexDirection: 'row', gap: 14 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary },
  clearLink: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, textDecorationLine: 'underline' },
  recentRow: {
    backgroundColor: Colors.white,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  recentText: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary },
  trendingHeading: { marginTop: 20, marginBottom: 10 },
  hashWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  hashPill: { backgroundColor: Colors.surfacePill, paddingHorizontal: 13, paddingVertical: 8, borderRadius: Radii.pill },
  hashText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
  curationsHeaderRow: { marginTop: 22, marginBottom: 12 },
  viewAll: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
  curGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  curCard: { backgroundColor: Colors.white, borderRadius: Radii.lg, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  curImgWrap: { height: 170, position: 'relative' },
  curImg: { width: '100%', height: '100%' },
  curCountPill: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(255,255,255,0.92)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill },
  curCountText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textPrimary },
  curFooter: { padding: 10, flexDirection: 'row', alignItems: 'center', gap: 6 },
  curTitle: { fontFamily: Fonts.serif, fontSize: 13.5, color: Colors.textPrimary },
  curSub: { fontFamily: Fonts.sans, fontSize: 9, color: Colors.textMuted, marginTop: 2 },
  conciergeCard: {
    marginTop: 20,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.xl,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  conciergeIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  conciergeTitle: { fontFamily: Fonts.serif, fontSize: 15, color: Colors.textPrimary },
  conciergeSub: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  liveBox: { marginBottom: 12 },
  liveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.white,
    borderRadius: Radii.md,
    padding: 8,
    marginBottom: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  liveThumb: { width: 42, height: 50, borderRadius: Radii.sm },
  liveTitle: { fontFamily: Fonts.serif, fontSize: 13.5, color: Colors.textPrimary },
  liveSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
});
