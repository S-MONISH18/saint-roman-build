import React, { useMemo } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, ChevronRight, Sparkles, Star } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierHeader } from '../../components/AtelierHeader';
import { ProductCard } from '../../components/ProductCard';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { navigateToDepartment } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

const STORIES = [
  { id: 'offers', label: 'OFFERS', isIcon: true, img: null },
  { id: 'winter', label: "WINTER '26", isIcon: false, img: Images.storyWinter },
  { id: 'silk', label: 'SILK ATELIER', isIcon: false, img: Images.storySilk },
  { id: 'couture', label: 'COUTURE', isIcon: false, img: Images.storyCouture },
  { id: 'newin', label: 'NEW IN', isIcon: false, img: Images.storyNewin },
];

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { products } = useApp();
  const { getHeroHeight, getScaledHeight, getSliderCardWidth, contentMaxWidth } = useResponsive();

  const heroHeight = getHeroHeight(416);
  const bannerHeight = getScaledHeight(212, 0.34);
  const splitHeight = getScaledHeight(222, 0.36);
  const giftingHeight = getScaledHeight(306, 0.44);
  const sliderWidth = getSliderCardWidth(168);

  const intimatePicks = useMemo(
    () =>
      products.filter(p =>
        ['savannah-lace-bra', 'onyx-balcony-bra', 'aura-featherlight-bra'].includes(p.id),
      ),
    [products],
  );

  const handleStoryPress = (id: string) => {
    if (id === 'offers') {
      navigateToDepartment(navigation, 'OFFER');
    } else if (id === 'newin') {
      navigateToDepartment(navigation, 'NEW IN');
    } else if (id === 'winter') {
      navigation.navigate('CategoryListing', {
        category: 'nightwear',
        title: "Winter '26 Sleepwear",
      });
    } else if (id === 'silk') {
      navigation.navigate('CategoryListing', {
        category: 'all',
        title: 'Silk Atelier',
        initialFilter: { fabrics: ['22-Momme Mulberry Silk'] },
      });
    } else {
      navigation.navigate('CategoryListing', {
        category: 'bras',
        title: 'Couture Lace Intimates',
        initialFilter: { fabrics: ['French Chantilly Lace'] },
      });
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="brand" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        {/* Announcement Bar */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.tickerBar}
          onPress={() => navigateToDepartment(navigation, 'OFFER')}>
          <ChevronLeft size={14} color={Colors.textSecondary} />
          <Text style={styles.tickerText} numberOfLines={2} maxFontSizeMultiplier={1.15}>
            FESTIVE ATELIER • ENJOY UP TO 30% OFF •{'\n'}COMPLIMENTARY BESPOKE GIFT WRAPPING
          </Text>
          <ChevronRight size={14} color={Colors.textSecondary} />
        </TouchableOpacity>

        {/* Story Highlights */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesRow}>
          {STORIES.map(story => (
            <TouchableOpacity
              key={story.id}
              style={styles.storyItem}
              onPress={() => handleStoryPress(story.id)}
              activeOpacity={0.8}>
              <View style={[styles.storyRing, story.isIcon && styles.storyRingBlack]}>
                {story.isIcon ? (
                  <Sparkles size={22} color={Colors.goldBright} fill={Colors.goldBright} />
                ) : (
                  <Image source={story.img!} style={styles.storyImg} resizeMode="cover" fadeDuration={0} />
                )}
              </View>
              <Text style={styles.storyLabel} numberOfLines={1} maxFontSizeMultiplier={1.1}>
                {story.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Hero Card */}
        <TouchableOpacity
          activeOpacity={0.92}
          style={[styles.heroCard, { height: heroHeight }]}
          onPress={() => navigateToDepartment(navigation, 'OFFER')}>
          <Image source={Images.homeHeroMulberry} style={styles.heroImg} resizeMode="cover" fadeDuration={0} />
        </TouchableOpacity>

        {/* Autumn Sleepwear Lookbook */}
        <TouchableOpacity
          activeOpacity={0.92}
          style={[styles.bannerCard, { height: bannerHeight }]}
          onPress={() => navigation.navigate('CategoryListing', { category: 'nightwear', title: 'Sleepwear & Robes' })}>
          <Image source={Images.homeAutumnSleepwear} style={styles.bannerImg} resizeMode="cover" fadeDuration={0} />
        </TouchableOpacity>

        {/* Women Bridal & Men Loungewear 2-Column Split */}
        <View style={styles.splitRow}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[styles.splitCard, { height: splitHeight }]}
            onPress={() => navigateToDepartment(navigation, 'WOMEN')}>
            <Image source={Images.homeWomenBridal} style={styles.splitImg} resizeMode="cover" fadeDuration={0} />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[styles.splitCard, { height: splitHeight }]}
            onPress={() => navigateToDepartment(navigation, 'MEN')}>
            <Image source={Images.homeMenLounge} style={styles.splitImg} resizeMode="cover" fadeDuration={0} />
          </TouchableOpacity>
        </View>

        {/* Autumn Lace Detail Card */}
        <TouchableOpacity
          activeOpacity={0.92}
          style={[styles.bannerCard, { height: bannerHeight }]}
          onPress={() => navigateToDepartment(navigation, 'NEW IN')}>
          <Image source={Images.homeAutumnLace} style={styles.bannerImg} resizeMode="cover" fadeDuration={0} />
        </TouchableOpacity>

        {/* Pure Silk & Delicate Lace Inners Slider */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleWrap}>
            <Text style={styles.sectionEyebrow}>ATELIER INTIMATES</Text>
            <Text style={styles.sectionTitle}>Pure Silk & Delicate Lace Inners</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('CategoryListing', { category: 'bras', title: 'Bras' })}>
            <Text style={styles.viewAllText} maxFontSizeMultiplier={1.15}>VIEW ALL {'>>'}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.productSlider}>
          {intimatePicks.map(prod => (
            <ProductCard
              key={prod.id}
              product={prod}
              width={sliderWidth}
              onPress={() => navigation.navigate('ProductDetails', { productId: prod.id })}
            />
          ))}
        </ScrollView>

        {/* Luxury Gifting Edit */}
        <TouchableOpacity
          activeOpacity={0.92}
          style={[styles.giftingCard, { height: giftingHeight }]}
          onPress={() => navigateToDepartment(navigation, 'OFFER')}>
          <Image source={Images.homeGiftingEdit} style={styles.giftingImg} resizeMode="cover" fadeDuration={0} />
        </TouchableOpacity>

        {/* Trust Footer */}
        <View style={styles.trustFooter}>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map(i => (
              <Star key={i} size={13} color={Colors.gold} fill={Colors.gold} />
            ))}
          </View>
          <Text style={styles.trustHeadline} maxFontSizeMultiplier={1.15}>
            4.9/5 RATED BY 10,000+ PATRONS WORLDWIDE
          </Text>
          <Text style={styles.trustSub} maxFontSizeMultiplier={1.15}>
            FREE EXPRESS DELIVERY  •  100% INSPECTED ATELIER  •{'\n'}EASY 14-DAY RETURNS
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingBottom: 30 },
  tickerBar: {
    backgroundColor: Colors.surfaceSand,
    paddingVertical: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tickerText: {
    flex: 1,
    paddingHorizontal: 6,
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    letterSpacing: 1,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 14,
  },
  storiesRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
  },
  storyItem: { alignItems: 'center', width: 66 },
  storyRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    padding: 2,
    borderWidth: 1.8,
    borderColor: Colors.goldBright,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    backgroundColor: Colors.white,
  },
  storyRingBlack: {
    backgroundColor: Colors.obsidian,
    borderColor: Colors.gold,
  },
  storyImg: { width: 52, height: 52, borderRadius: 26 },
  storyLabel: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    letterSpacing: 0.5,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  heroCard: {
    marginHorizontal: 16,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    height: 416,
    marginBottom: 18,
  },
  heroImg: { width: '100%', height: '100%' },
  bannerCard: {
    marginHorizontal: 16,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    height: 212,
    marginBottom: 18,
  },
  bannerImg: { width: '100%', height: '100%' },
  splitRow: {
    flexDirection: 'row',
    gap: 12,
    marginHorizontal: 16,
    marginBottom: 18,
  },
  splitCard: {
    flex: 1,
    height: 222,
    borderRadius: Radii.lg,
    overflow: 'hidden',
  },
  splitImg: { width: '100%', height: '100%' },
  sectionHeader: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 4,
    marginBottom: 12,
    gap: 10,
  },
  sectionTitleWrap: { flex: 1 },
  sectionEyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    letterSpacing: 1.2,
    color: Colors.gold,
    fontWeight: '700',
    marginBottom: 2,
  },
  sectionTitle: {
    fontFamily: Fonts.serif,
    fontSize: 18,
    color: Colors.textPrimary,
  },
  viewAllText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.textSecondary,
  },
  productSlider: {
    paddingHorizontal: 16,
    gap: 12,
    paddingBottom: 6,
  },
  giftingCard: {
    marginHorizontal: 16,
    marginTop: 18,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    height: 306,
  },
  giftingImg: { width: '100%', height: '100%' },
  trustFooter: {
    marginTop: 22,
    marginHorizontal: 16,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.lg,
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  starsRow: { flexDirection: 'row', gap: 4, marginBottom: 8 },
  trustHeadline: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 6,
  },
  trustSub: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    letterSpacing: 0.7,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 14,
  },
});
