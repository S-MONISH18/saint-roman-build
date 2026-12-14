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
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { ProductCard } from '../../components/ProductCard';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { navigateToDepartment } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

const STORIES = [
  { id: 'offers', label: 'OFFERS', isIcon: true, img: null },
  { id: 'winter', label: "WINTER '26", isIcon: false, img: Images.exploreSeasonalEdit },
  { id: 'silk', label: 'SILK ATELIER', isIcon: false, img: Images.prodMulberrySlip },
  { id: 'couture', label: 'COUTURE', isIcon: false, img: Images.braSavannahChantilly },
  { id: 'newin', label: 'NEW IN', isIcon: false, img: Images.exploreJustDropped },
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
          <Image source={Images.prodEmeraldSlipGown} style={styles.heroImg} resizeMode="cover" fadeDuration={0} />
          <View style={styles.heroScrim} />
          <View style={styles.heroOverlay}>
            <Text style={styles.overlayEyebrow} maxFontSizeMultiplier={1.15}>
              THE SILK SEASON • FLAT 25% OFF
            </Text>
            <Text style={styles.heroTitle} maxFontSizeMultiplier={1.15}>
              Pure Mulberry Silk &amp; Satin
            </Text>
            <Text style={styles.heroSub} numberOfLines={2} maxFontSizeMultiplier={1.15}>
              Limited seasonal atelier release handcrafted in numbered runs.
            </Text>
            <View style={styles.ctaPill}>
              <Text style={styles.ctaPillText} maxFontSizeMultiplier={1.15}>
                EXPLORE THE CAMPAIGN
              </Text>
              <ArrowRight size={14} color={Colors.obsidian} strokeWidth={2} />
            </View>
          </View>
        </TouchableOpacity>

        {/* Autumn Sleepwear Lookbook */}
        <TouchableOpacity
          activeOpacity={0.92}
          style={[styles.bannerCard, { height: bannerHeight }]}
          onPress={() => navigation.navigate('CategoryListing', { category: 'nightwear', title: 'Sleepwear & Robes' })}>
          <Image source={Images.prodAuraKimonoRobe} style={styles.bannerImg} resizeMode="cover" fadeDuration={0} />
          <View style={styles.bannerScrim} />
          <View style={styles.bannerOverlay}>
            <Text style={styles.overlayEyebrow} maxFontSizeMultiplier={1.15}>
              LOUNGE IN OPULENCE • UP TO 30% OFF
            </Text>
            <Text style={styles.bannerTitle} maxFontSizeMultiplier={1.15}>
              The Autumn Sleepwear &amp; Kimono Edit
            </Text>
            <View style={styles.ctaPill}>
              <Text style={styles.ctaPillText} maxFontSizeMultiplier={1.15}>
                SHOP THE LOOKBOOK
              </Text>
              <ArrowRight size={14} color={Colors.obsidian} strokeWidth={2} />
            </View>
          </View>
        </TouchableOpacity>

        {/* Women Bridal & Men Loungewear 2-Column Split */}
        <View style={styles.splitRow}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[styles.splitCard, { height: splitHeight }]}
            onPress={() => navigateToDepartment(navigation, 'WOMEN')}>
            <Image source={Images.prodMulberrySlip} style={styles.splitImg} resizeMode="cover" fadeDuration={0} />
            <View style={styles.splitScrim} />
            <View style={styles.splitOverlay}>
              <Text style={styles.overlayEyebrow} maxFontSizeMultiplier={1.15}>
                WOMEN
              </Text>
              <Text style={styles.splitTitle} maxFontSizeMultiplier={1.15}>
                The Bridal &amp; Atelier Edit
              </Text>
              <View style={styles.splitCtaRow}>
                <Text style={styles.splitCtaText} maxFontSizeMultiplier={1.1}>
                  VIEW COLLECTION
                </Text>
                <ArrowRight size={13} color={Colors.white} strokeWidth={2} />
              </View>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[styles.splitCard, { height: splitHeight }]}
            onPress={() => navigateToDepartment(navigation, 'MEN')}>
            <Image source={Images.prodMenSilkPajamaShirt} style={styles.splitImg} resizeMode="cover" fadeDuration={0} />
            <View style={styles.splitScrim} />
            <View style={styles.splitOverlay}>
              <Text style={styles.overlayEyebrow} maxFontSizeMultiplier={1.15}>
                MEN
              </Text>
              <Text style={styles.splitTitle} maxFontSizeMultiplier={1.15}>
                Men&apos;s Luxury Loungewear
              </Text>
              <View style={styles.splitCtaRow}>
                <Text style={styles.splitCtaText} maxFontSizeMultiplier={1.1}>
                  EXPLORE NOW
                </Text>
                <ArrowRight size={13} color={Colors.white} strokeWidth={2} />
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Autumn Lace Detail Card */}
        <TouchableOpacity
          activeOpacity={0.92}
          style={[styles.bannerCard, { height: bannerHeight }]}
          onPress={() => navigateToDepartment(navigation, 'NEW IN')}>
          <Image source={Images.prodSavannahLaceBra} style={styles.bannerImg} resizeMode="cover" fadeDuration={0} />
          <View style={styles.bannerScrim} />
          <View style={styles.bannerOverlay}>
            <Text style={styles.overlayEyebrow} maxFontSizeMultiplier={1.15}>
              ATELIER INTIMATES • NEW IN
            </Text>
            <Text style={styles.bannerTitle} maxFontSizeMultiplier={1.15}>
              French Chantilly &amp; Cloud Modal
            </Text>
            <View style={styles.ctaPill}>
              <Text style={styles.ctaPillText} maxFontSizeMultiplier={1.15}>
                SHOP NEW ARRIVALS
              </Text>
              <ArrowRight size={14} color={Colors.obsidian} strokeWidth={2} />
            </View>
          </View>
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
          <Image source={Images.prodOnyxBalconyBra} style={styles.giftingImg} resizeMode="cover" fadeDuration={0} />
          <View style={styles.heroScrim} />
          <View style={styles.giftingOverlay}>
            <Text style={styles.overlayEyebrow} maxFontSizeMultiplier={1.15}>
              EXCLUSIVE BOXES
            </Text>
            <Text style={styles.heroTitle} maxFontSizeMultiplier={1.15}>
              The Luxury Gifting Edit
            </Text>
            <Text style={styles.heroSub} numberOfLines={2} maxFontSizeMultiplier={1.15}>
              Curated sets &amp; handcrafted silk accessories from ₹1,499
            </Text>
            <View style={styles.ctaPill}>
              <Text style={styles.ctaPillText} maxFontSizeMultiplier={1.15}>
                EXPLORE GIFTS
              </Text>
              <ArrowRight size={14} color={Colors.obsidian} strokeWidth={2} />
            </View>
          </View>
        </TouchableOpacity>

        <AtelierFooter
          headline="4.9/5 RATED BY 10,000+ PATRONS WORLDWIDE"
          subtext={'FREE EXPRESS DELIVERY  •  100% INSPECTED ATELIER  •\nEASY 14-DAY RETURNS'}
        />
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
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },
  storyItem: { alignItems: 'center', width: 62 },
  storyRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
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
  storyImg: { width: 48, height: 48, borderRadius: 24 },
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
    marginTop: 0,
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
    marginTop: 12,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    height: 306,
  },
  giftingImg: { width: '100%', height: '100%' },
  heroScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 16, 14, 0.42)',
  },
  bannerScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 16, 14, 0.48)',
  },
  splitScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 16, 14, 0.44)',
  },
  heroOverlay: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 22,
  },
  bannerOverlay: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 18,
  },
  splitOverlay: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
  },
  giftingOverlay: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 22,
  },
  overlayEyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.3,
    color: Colors.goldBright,
    marginBottom: 6,
  },
  heroTitle: {
    fontFamily: Fonts.serif,
    fontSize: 25,
    lineHeight: 30,
    color: Colors.white,
    marginBottom: 6,
  },
  heroSub: {
    fontFamily: Fonts.sans,
    fontSize: 12.5,
    lineHeight: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 14,
  },
  bannerTitle: {
    fontFamily: Fonts.serif,
    fontSize: 20,
    lineHeight: 25,
    color: Colors.white,
    marginBottom: 12,
  },
  splitTitle: {
    fontFamily: Fonts.serif,
    fontSize: 16,
    lineHeight: 21,
    color: Colors.white,
    marginBottom: 10,
  },
  ctaPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
  },
  ctaPillText: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: Colors.obsidian,
  },
  splitCtaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  splitCtaText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: Colors.white,
  },
  trustFooter: {
    marginTop: 18,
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
