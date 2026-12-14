import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Check, Share2, ShoppingBag } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { ProductCard } from '../../components/ProductCard';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToDepartment } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

export const ExploreScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { products, addToCart } = useApp();
  const { getHeroHeight, getScaledHeight, getSliderCardWidth, contentMaxWidth } = useResponsive();
  const [notified, setNotified] = useState(false);

  const heroHeight = getHeroHeight(356, 0.5);
  const perspHeight = getScaledHeight(175, 0.3);
  const seasonalHeight = getScaledHeight(164, 0.3);
  const comingHeight = getScaledHeight(220, 0.36);
  const ensembleHeight = getScaledHeight(245, 0.38);
  const trendingWidth = getSliderCardWidth(198);
  const restockWidth = getSliderCardWidth(186);

  const handleShareCapsule = async () => {
    try {
      await Share.share({
        message:
          'Saint Roman — The Silk Essentials Couture Capsule: 22-momme liquid drape preview.',
      });
    } catch {
      // Ignore user cancellation
    }
  };

  const trending = products.filter(p =>
    ['champagne-mulberry-slip', 'emerald-slip-gown'].includes(p.id),
  );
  const backInStock = products.filter(p =>
    ['savannah-lace-bra', 'aura-silk-kimono'].includes(p.id),
  );

  const claimOnyx = products.find(p => p.id === 'onyx-longline-bra') || products[0];
  const claimIvory = products.find(p => p.id === 'ivory-bridal-robe') || products[1];

  const handleAddEnsemble = () => {
    addToCart(products.find(p => p.id === 'champagne-mulberry-slip') || products[0]);
    addToCart(products.find(p => p.id === 'emerald-slip-gown') || products[1]);
    navigation.navigate('Cart');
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
        {/* Editorial Hero */}
        <TouchableOpacity
          activeOpacity={0.92}
          style={[styles.heroWrap, { height: heroHeight }]}
          onPress={() => navigateToDepartment(navigation, 'NEW IN')}>
          <Image source={Images.prodMulberrySlip} style={styles.heroImg} resizeMode="cover" fadeDuration={0} />
          <View style={styles.heroScrim} />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroEyebrow} maxFontSizeMultiplier={1.15}>
              THE LATEST FROM SAINT ROMAN
            </Text>
            <Text style={styles.heroTitle} maxFontSizeMultiplier={1.15}>
              New Season.{'\n'}New Expressions.
            </Text>
            <Text style={styles.heroSub} numberOfLines={2} maxFontSizeMultiplier={1.15}>
              Discover newly released silhouettes, sculpted drapes &amp; atelier essentials.
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.ticker}>
          <Text style={styles.tickerText} maxFontSizeMultiplier={1.15}>
            ATELIER DROP 04 • MULBERRY SILKS • HAND-NUMBERED CUTS
          </Text>
        </View>

        {/* Discover the Latest */}
        <View style={styles.secPad}>
          <Text style={styles.eyebrow}>CURATED PERSPECTIVES</Text>
          <Text style={styles.secHeading}>Discover the Latest</Text>
          <Text style={styles.secSub}>Fresh arrivals. Timeless expressions.</Text>

          <View style={styles.twoCol}>
            <TouchableOpacity
              style={styles.perspCard}
              onPress={() => navigateToDepartment(navigation, 'NEW IN')}>
              <View style={styles.comingImgWrap}>
                <Image
                  source={Images.prodMulberrySlip}
                  style={[styles.perspImg, { height: perspHeight }]}
                  resizeMode="cover"
                  fadeDuration={0}
                />
                <View style={styles.comingDatePill}>
                  <Text style={styles.comingDateText} maxFontSizeMultiplier={1.1}>NEW ARRIVAL</Text>
                </View>
              </View>
              <View style={styles.perspBody}>
                <Text style={styles.perspTitle}>Just Dropped</Text>
                <Text style={styles.perspSub}>Fresh from the atelier: liquid silk</Text>
                <Text style={styles.exploreLink}>EXPLORE →</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.perspCard}
              onPress={() =>
                navigation.navigate('CategoryListing', { category: 'bras', title: 'Bestsellers' })
              }>
              <View style={styles.comingImgWrap}>
                <Image
                  source={Images.prodSavannahLaceBra}
                  style={[styles.perspImg, { height: perspHeight }]}
                  resizeMode="cover"
                  fadeDuration={0}
                />
                <View style={styles.comingDatePill}>
                  <Text style={styles.comingDateText} maxFontSizeMultiplier={1.1}>BESTSELLER</Text>
                </View>
              </View>
              <View style={styles.perspBody}>
                <Text style={styles.perspTitle}>Bestseller Edit</Text>
                <Text style={styles.perspSub}>Client favorites and iconic bias-cut drapery</Text>
                <Text style={styles.exploreLink}>EXPLORE →</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* The Seasonal Edit */}
          <View style={styles.seasonalCard}>
            <View style={styles.comingImgWrap}>
              <Image
                source={Images.prodAuraKimonoRobe}
                style={[styles.seasonalImg, { height: seasonalHeight }]}
                resizeMode="cover"
                fadeDuration={0}
              />
              <View style={styles.comingDatePill}>
                <Text style={styles.comingDateText} maxFontSizeMultiplier={1.1}>SEASONAL EDIT</Text>
              </View>
            </View>
            <View style={styles.seasonalBody}>
              <View style={styles.rowBetween}>
                <Text style={[styles.seasonalTitle, styles.flexShrinkOne]}>The Seasonal Edit</Text>
                <Text style={styles.seasonTag}>FALL / RESORT &apos;26</Text>
              </View>
              <Text style={styles.seasonalDesc}>
                Dressed for every occasion: featuring winter cashmere, summer linens & festive
                couture.
              </Text>
              <View style={styles.tagWrap}>
                {['WINTER EDIT', 'MONSOON COMFORT', 'FESTIVE COLLECTION'].map(t => (
                  <View key={t} style={styles.tagPill}>
                    <Text style={styles.tagPillText}>{t}</Text>
                  </View>
                ))}
              </View>
              <View style={[styles.rowBetween, { marginTop: 10 }]}>
                <Text style={[styles.silCount, styles.flexShrinkOne]}>18 Curated Silhouettes</Text>
                <TouchableOpacity onPress={() => navigateToDepartment(navigation, 'WOMEN')}>
                  <Text style={styles.exploreLink} maxFontSizeMultiplier={1.1}>EXPLORE COLLECTION →</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Dark Exclusive Drops Card */}
          <View style={styles.darkVault}>
            <View style={styles.rowBetween}>
              <View style={styles.limitedPill}>
                <Text style={styles.limitedPillText}>LIMITED EDITION</Text>
              </View>
              <Text style={styles.craftedText}>ONLY 50 CRAFTED</Text>
            </View>
            <Text style={styles.vaultHeading}>Exclusive Drops</Text>
            <Text style={styles.vaultDesc}>
              Rare finds. Limited moments. Hand-numbered atelier pieces crafted with rare Chantilly
              laces.
            </Text>
            <TouchableOpacity
              style={styles.vaultBtn}
              onPress={() => navigateToDepartment(navigation, 'OFFER')}>
              <Text style={styles.vaultBtnText}>VIEW ATELIER VAULT</Text>
              <ShoppingBag size={14} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Trending Now */}
        <View style={[styles.secPad, styles.rowBetween]}>
          <View style={styles.flexOnePad}>
            <Text style={styles.eyebrow}>IN HIGH DEMAND</Text>
            <Text style={styles.secHeading}>Trending Now</Text>
            <Text style={styles.secSub}>The styles everyone is currently discovering.</Text>
          </View>
          <View style={styles.numPill}>
            <Text style={styles.numPillText}>{String(trending.length).padStart(2, '0')}</Text>
          </View>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.slider}>
          {trending.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              width={trendingWidth}
              onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
            />
          ))}
        </ScrollView>

        {/* Coming Soon Preview Capsule */}
        <View style={styles.secPad}>
          <Text style={styles.eyebrow}>PREVIEW CAPSULE</Text>
          <Text style={styles.secHeading}>Coming Soon</Text>
          <Text style={styles.secSub}>Something exceptional is on its way.</Text>

          <View style={styles.comingCard}>
            <View style={styles.comingImgWrap}>
              <Image
                source={Images.prodAuraKimonoRobe}
                style={[styles.comingImg, { height: comingHeight }]}
                resizeMode="cover"
                fadeDuration={0}
              />
              <View style={styles.comingDatePill}>
                <Text style={styles.comingDateText} maxFontSizeMultiplier={1.1}>DECEMBER 2026</Text>
              </View>
            </View>
            <View style={styles.comingOverlay}>
              <Text style={styles.comingEyebrow}>COUTURE CAPSULE</Text>
              <Text style={styles.comingTitle}>The Silk Essentials</Text>
              <Text style={styles.comingDesc}>
                Featherlight 22-momme liquid drape, crafted for effortless evening poise. Reserve
                your private preview slot.
              </Text>
              <View style={styles.comingActions}>
                <TouchableOpacity
                  style={styles.notifyBtn}
                  onPress={() => setNotified(p => !p)}>
                  <SmoothTransitionView
                    transitionKey={String(notified)}
                    duration={160}
                    slideOffset={0}
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    {notified ? (
                      <Check size={14} color={Colors.obsidian} />
                    ) : (
                      <Bell size={14} color={Colors.obsidian} />
                    )}
                    <Text style={styles.notifyText} maxFontSizeMultiplier={1.1}>
                      {notified ? 'PREVIEW RESERVED' : 'NOTIFY ME'}
                    </Text>
                  </SmoothTransitionView>
                </TouchableOpacity>
                <TouchableOpacity style={styles.shareBtn} onPress={handleShareCapsule}>
                  <Share2 size={16} color={Colors.white} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Back in Stock */}
        <View style={[styles.secPad, styles.rowBetween]}>
          <View style={styles.flexOnePad}>
            <Text style={styles.eyebrow}>RESTOCKED ATELIER</Text>
            <Text style={styles.secHeading}>Back in Stock</Text>
            <Text style={styles.secSub}>Your favourites were worth the wait.</Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('CategoryListing', { category: 'all', title: 'Back in Stock' })}>
            <Text style={styles.exploreLink}>ALL {'>'}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.slider}>
          {backInStock.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              width={restockWidth}
              onPress={() => navigation.navigate('ProductDetails', { productId: p.id })}
            />
          ))}
        </ScrollView>

        {/* Almost Gone */}
        <View style={styles.secPad}>
          <View style={styles.rowBetween}>
            <View style={styles.flexOnePad}>
              <Text style={[styles.eyebrow, { color: Colors.danger }]}>URGENT ARCHIVE</Text>
              <Text style={styles.secHeading}>Almost Gone</Text>
              <Text style={styles.secSub}>Exceptional pieces with limited remaining units.</Text>
            </View>
            <View style={styles.finalCallPill}>
              <Text style={styles.finalCallText}>FINAL CALL</Text>
            </View>
          </View>

          {[
            {
              prod: claimOnyx,
              leftText: 'ONLY 3 PIECES LEFT IN ATELIER',
              sizesText: 'Sizes: 32B, 34C',
            },
            {
              prod: claimIvory,
              leftText: 'FINAL 2 AVAILABLE',
              sizesText: 'Size: S / M',
            },
          ].map(({ prod, leftText, sizesText }) => (
            <View key={prod.id} style={styles.urgentRow}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => navigation.navigate('ProductDetails', { productId: prod.id })}>
                <Image source={prod.image} style={styles.urgentImg} resizeMode="cover" fadeDuration={0} />
              </TouchableOpacity>
              <View style={{ flex: 1 }}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => navigation.navigate('ProductDetails', { productId: prod.id })}>
                  <Text style={styles.urgentRed}>• {leftText}</Text>
                  <Text style={styles.urgentTitle}>{prod.title}</Text>
                  <Text style={styles.urgentPrice}>₹{prod.price.toLocaleString('en-IN')}</Text>
                </TouchableOpacity>
                <View style={styles.urgentActionRow}>
                  <TouchableOpacity
                    style={styles.claimBtn}
                    onPress={() => {
                      addToCart(prod);
                      navigation.navigate('Cart');
                    }}>
                    <Text style={styles.claimBtnText} maxFontSizeMultiplier={1.1}>CLAIM NOW</Text>
                  </TouchableOpacity>
                  <Text style={styles.urgentSizes}>{sizesText}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Complete The Look */}
        <View style={styles.secPad}>
          <Text style={styles.eyebrow}>CURATED ENSEMBLES</Text>
          <Text style={styles.secHeading}>The Complete Look</Text>
          <Text style={styles.secSub}>Beautifully paired. Perfectly considered.</Text>

          <View style={styles.ensembleCard}>
            <View style={styles.ensembleImgWrap}>
              <Image
                source={Images.prodEmeraldSlipGown}
                style={[styles.ensembleImg, { height: ensembleHeight }]}
                resizeMode="cover"
                fadeDuration={0}
              />
              <View style={styles.heroScrim} />
              <View style={styles.ensembleOverlay}>
                <Text style={styles.heroEyebrow} maxFontSizeMultiplier={1.1}>ATELIER EDITORIAL</Text>
                <Text style={styles.ensembleTitle} maxFontSizeMultiplier={1.15}>
                  The Riviera Evening Ensemble
                </Text>
              </View>
            </View>
            <View style={styles.ensembleBody}>
              <View style={styles.pairItem}>
                <Text style={[styles.pairName, styles.flexOnePad]}>• Chantilly Silk Bias Camisole</Text>
                <Text style={styles.pairPrice}>₹2,199</Text>
              </View>
              <View style={styles.pairItem}>
                <Text style={[styles.pairName, styles.flexOnePad]}>• Liquid Silk High-Slit Maxi Skirt</Text>
                <Text style={styles.pairPrice}>₹3,799</Text>
              </View>
              <View style={styles.benefitBox}>
                <View style={styles.flexOnePad}>
                  <Text style={styles.benefitLabel}>PAIRING BENEFIT</Text>
                  <Text style={styles.benefitSub}>Save 10% on Atelier Set</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.strike}>₹5,998</Text>
                  <Text style={styles.bundleTotal}>₹5,398</Text>
                </View>
              </View>
              <TouchableOpacity style={styles.addEnsembleBtn} onPress={handleAddEnsemble}>
                <Text style={styles.addEnsembleText} maxFontSizeMultiplier={1.1}>ADD COMPLETE LOOK TO BAG</Text>
                <ShoppingBag size={15} color={Colors.white} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <AtelierFooter />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingBottom: 32 },
  heroWrap: { height: 356, width: '100%' },
  heroImg: { width: '100%', height: '100%' },
  ticker: {
    backgroundColor: Colors.surfaceSand,
    paddingVertical: 9,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  tickerText: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.1, color: Colors.textSecondary, textAlign: 'center' },
  flexOnePad: { flex: 1, paddingRight: 10 },
  flexShrinkOne: { flexShrink: 1, paddingRight: 8 },
  secPad: { paddingHorizontal: 16, paddingTop: 22 },
  eyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    letterSpacing: 1.3,
    fontWeight: '700',
    color: Colors.gold,
    marginBottom: 4,
  },
  secHeading: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.textPrimary },
  secSub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, marginTop: 2, marginBottom: 14 },
  twoCol: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  perspCard: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  perspImg: { width: '100%', height: 175 },
  perspBody: { padding: 12 },
  perspTitle: { fontFamily: Fonts.serif, fontSize: 15, color: Colors.textPrimary, marginBottom: 3 },
  perspSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, lineHeight: 15, marginBottom: 10 },
  exploreLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', letterSpacing: 0.8, color: Colors.textPrimary },
  seasonalCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    marginBottom: 16,
  },
  seasonalImg: { width: '100%', height: 164 },
  seasonalBody: { padding: 16 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  seasonalTitle: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary },
  seasonTag: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold, letterSpacing: 0.8 },
  seasonalDesc: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginVertical: 8 },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tagPill: { backgroundColor: Colors.surfacePill, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill },
  tagPillText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '600', color: Colors.textPrimary },
  silCount: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  darkVault: {
    backgroundColor: Colors.obsidian,
    borderRadius: Radii.xl,
    padding: 20,
  },
  limitedPill: { backgroundColor: Colors.gold, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  limitedPillText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.obsidian },
  craftedText: { fontFamily: Fonts.sans, fontSize: 9.5, color: Colors.textMuted, letterSpacing: 1 },
  vaultHeading: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.white, marginTop: 12, marginBottom: 6 },
  vaultDesc: { fontFamily: Fonts.sans, fontSize: 12.5, color: '#CFC8BC', lineHeight: 19, marginBottom: 16 },
  vaultBtn: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.white,
    borderRadius: Radii.pill,
    paddingHorizontal: 18,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  vaultBtnText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', letterSpacing: 0.9, color: Colors.textPrimary },
  numPill: {
    backgroundColor: Colors.surfaceSand,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  numPillText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  slider: { paddingHorizontal: 16, gap: 12, paddingTop: 4 },
  comingCard: { borderRadius: Radii.xl, overflow: 'hidden', backgroundColor: Colors.obsidian },
  comingImg: { width: '100%', height: 220 },
  comingOverlay: { padding: 18 },
  comingEyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.2, color: Colors.goldBright, fontWeight: '700' },
  comingTitle: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.white, marginVertical: 6 },
  comingDesc: { fontFamily: Fonts.sans, fontSize: 12.5, color: '#CFC8BC', lineHeight: 18, marginBottom: 16 },
  comingActions: { flexDirection: 'row', gap: 10 },
  notifyBtn: {
    flex: 1,
    height: 44,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  notifyText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', letterSpacing: 1, color: Colors.obsidian },
  shareBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#262422',
    alignItems: 'center',
    justifyContent: 'center',
  },
  finalCallPill: { backgroundColor: Colors.dangerBg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  finalCallText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.danger },
  urgentRow: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 12,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  urgentImg: { width: 78, height: 92, borderRadius: Radii.sm },
  urgentRed: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.danger, marginBottom: 3 },
  urgentTitle: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '600', color: Colors.textPrimary },
  urgentPrice: { fontFamily: Fonts.sans, fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginVertical: 5 },
  urgentActionRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  claimBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 14, paddingVertical: 7, borderRadius: Radii.pill },
  claimBtnText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.white, letterSpacing: 0.8 },
  urgentSizes: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  ensembleCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  ensembleImg: { width: '100%', height: 245 },
  ensembleBody: { padding: 16 },
  pairItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  pairName: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textPrimary },
  pairPrice: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  benefitBox: {
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.md,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 14,
  },
  benefitLabel: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold, letterSpacing: 0.9 },
  benefitSub: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textPrimary, marginTop: 2 },
  strike: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted, textDecorationLine: 'line-through' },
  bundleTotal: { fontFamily: Fonts.sans, fontSize: 17, fontWeight: '700', color: Colors.textPrimary },
  addEnsembleBtn: {
    backgroundColor: Colors.obsidian,
    height: 48,
    borderRadius: Radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addEnsembleText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  heroScrim: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 16, 14, 0.42)',
  },
  heroOverlay: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 20,
  },
  heroEyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.goldBright,
    marginBottom: 6,
  },
  heroTitle: {
    fontFamily: Fonts.serif,
    fontSize: 24,
    lineHeight: 29,
    color: Colors.white,
    marginBottom: 6,
  },
  heroSub: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    lineHeight: 17,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  comingImgWrap: { position: 'relative', overflow: 'hidden' },
  comingDatePill: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  comingDateText: {
    fontFamily: Fonts.sans,
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.9,
    color: Colors.obsidian,
  },
  ensembleImgWrap: { position: 'relative', overflow: 'hidden' },
  ensembleOverlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 14,
  },
  ensembleTitle: {
    fontFamily: Fonts.serif,
    fontSize: 20,
    lineHeight: 25,
    color: Colors.white,
  },
});
