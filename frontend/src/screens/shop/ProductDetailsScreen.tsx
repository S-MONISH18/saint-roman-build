import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  Modal,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  Heart,
  Pencil,
  Ruler,
  Share2,
  ShoppingBag,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { BottomNavBar } from '../../components/BottomNavBar';
import { ProductCard } from '../../components/ProductCard';
import { useApp } from '../../context/AppContext';
import { CLIENT_REVIEWS } from '../../data/catalog';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

const STATIC_ACCORDIONS = [
  {
    key: 'care',
    title: 'Preservation & Care Rituals',
    body: 'Hand wash in cold water using silk-safe pH-neutral cleanser. Dry flat away from direct sunlight; never wring delicate lace or silk.',
  },
  {
    key: 'delivery',
    title: 'Complimentary Delivery & Doorstep Fitting',
    body: 'Arrives in an archival Saint Roman box with complimentary 14-day white-glove size exchange at your residence.',
  },
];

export const ProductDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const {
    products,
    reviewsByProduct,
    isWishlisted,
    toggleWishlist,
    addToCart,
    markProductViewed,
    recentlyViewedIds,
    clearRecentlyViewed,
  } = useApp();

  const product = products.find(p => p.id === route.params.productId) || products[0];
  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const accordions = [
    {
      key: 'desc',
      title: 'Atelier Description & Design Notes',
      body:
        product.highlights && product.highlights.length > 0
          ? `${product.description}\n\n• ${product.highlights.join('\n• ')}`
          : product.description,
    },
    {
      key: 'fabric',
      title: 'Fabric, Traceability & Craft',
      body: `${product.fabric}. Crafted under OEKO-TEX 100 standards for lasting comfort and finish.`,
    },
    ...STATIC_ACCORDIONS,
  ];
  const { width, getHeroHeight, getScaledHeight, getSliderCardWidth, contentMaxWidth, isTablet } = useResponsive();
  const insets = useSafeAreaInsets();
  const modalImgHeight = getScaledHeight(240, 0.36);

  const [activeThumb, setActiveThumb] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.popularSize || product.sizes[0]);
  const [openAcc, setOpenAcc] = useState<string | null>(null);
  const [studio360Open, setStudio360Open] = useState(false);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const reviewsYRef = useRef(0);

  const effectiveW = contentMaxWidth ? Math.min(width, contentMaxWidth) : width;
  const heroHeight = getHeroHeight(430, 0.54);
  const sizeCols = isTablet ? 6 : 4;
  const sizeBtnWidth = Math.floor((Math.max(240, effectiveW - 32) - 8 * (sizeCols - 1)) / sizeCols);
  const lookSliderWidth = getSliderCardWidth(168);
  const recentSliderWidth = getSliderCardWidth(158);

  useEffect(() => {
    setActiveThumb(0);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.popularSize || product.sizes[0]);
    setOpenAcc(null);
    markProductViewed(product.id);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [product, markProductViewed]);

  const saved = isWishlisted(product.id);
  const combinedReviews = [...(reviewsByProduct[product.id] || []), ...CLIENT_REVIEWS];

  const completeLook =
    product.department === 'men'
      ? products.filter(p => p.department === 'men' && p.id !== product.id).slice(0, 3)
      : products.filter(p =>
          ['savannah-matching-thong', 'aura-silk-kimono'].includes(p.id) && p.id !== product.id,
        );
  const recentlyViewed = products.filter(
    p => recentlyViewedIds.includes(p.id) && p.id !== product.id,
  );

  const handleAddToBag = () => {
    addToCart(product, selectedColor, selectedSize);
    navigation.navigate('Cart');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: `${product.brand} — ${product.title}`,
        message: `${product.brand} ${product.title} • ₹${product.price.toLocaleString('en-IN')}\n${product.description}`,
      });
    } catch {
      // Ignore user-cancelled share sheet
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="back" title="Products" showSearch showBell showBag />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        {/* Main Photo */}
        <View style={[styles.heroWrap, { height: heroHeight }]}>
          <SmoothTransitionView transitionKey={activeThumb} duration={150} slideOffset={0} style={styles.heroImg}>
            <Image
              source={gallery[activeThumb] || product.image}
              style={styles.heroImg}
              resizeMode="cover"
              fadeDuration={0}
            />
          </SmoothTransitionView>
          <View style={styles.heroBadges}>
            {product.badge ? (
              <View style={styles.badgeWhite}>
                <Text style={styles.badgeWhiteText}>{product.badge}</Text>
              </View>
            ) : null}
            {product.isNew ? (
              <View style={styles.badgeDark}>
                <Text style={styles.badgeDarkText}>NEW DROP</Text>
              </View>
            ) : null}
          </View>

          <View style={styles.heroRightActions}>
            <TouchableOpacity
              style={styles.heroCircle}
              onPress={() => toggleWishlist(product.id)}>
              <Heart
                size={17}
                color={saved ? Colors.danger : Colors.textPrimary}
                fill={saved ? Colors.danger : 'transparent'}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.heroCircle} onPress={() => setStudio360Open(true)}>
              <Eye size={17} color={Colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.heroCircle}
              onPress={handleShare}
              accessibilityRole="button"
              accessibilityLabel={`Share ${product.title}`}>
              <Share2 size={17} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Thumbnails */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.thumbRow}>
          {gallery.map((img, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.thumbBox, activeThumb === idx && styles.thumbBoxActive]}
              onPress={() => setActiveThumb(idx)}>
              <Image source={img} style={styles.thumbImg} resizeMode="cover" fadeDuration={0} />
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Spatial 3D & 360 Studio Banner */}
        <TouchableOpacity style={styles.studioBanner} onPress={() => setStudio360Open(true)}>
          <View style={styles.studioIcon}>
            <Eye size={17} color={Colors.textPrimary} />
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
              <Text style={styles.studioTitle}>Spatial 3D & 360° Studio</Text>
              <View style={styles.interactiveBadge}>
                <Text style={styles.interactiveText}>INTERACTIVE</Text>
              </View>
            </View>
            <Text style={styles.studioSub}>Drag to inspect {product.fabric} craft</Text>
          </View>
          <ChevronRight size={17} color={Colors.textSecondary} />
        </TouchableOpacity>

        {/* Core Product Info */}
        <View style={styles.pad}>
          <View style={styles.rowBetweenWrap}>
            <Text style={styles.brandEyebrow}>{product.brand}</Text>
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
              onPress={() => scrollRef.current?.scrollTo({ y: reviewsYRef.current, animated: true })}>
              <Star size={12} color={Colors.gold} fill={Colors.gold} />
              <Text style={styles.ratingVal}>{product.rating}</Text>
              <Text style={styles.reviewLink}>• {product.reviewCount} Reviews</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.prodTitle}>{product.title}</Text>

          <View style={styles.priceBlock}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', gap: 8 }}>
              <Text style={styles.price}>₹{product.price.toLocaleString('en-IN')}</Text>
              {product.originalPrice ? (
                <Text style={styles.origPrice}>₹{product.originalPrice.toLocaleString('en-IN')}</Text>
              ) : null}
              {product.discountPercent ? (
                <View style={styles.offPill}>
                  <Text style={styles.offText}>{product.discountPercent}% OFF</Text>
                </View>
              ) : null}
            </View>
            <Text style={styles.recommendText}>
              {product.recommendPercent || 96}% Recommend
            </Text>
          </View>

          {/* Highlights */}
          <View style={styles.highlightsWrap}>
            {product.highlights.map(h => (
              <View key={h} style={styles.highlightChip}>
                <Text style={styles.highlightText}>✓ {h}</Text>
              </View>
            ))}
          </View>

          {/* Colour */}
          <Text style={styles.sectionLabel}>SELECT COLOUR</Text>
          <View style={styles.colorRow}>
            {product.colors.map(c => {
              const active = selectedColor.name === c.name;
              const handleShare = async () => {
    try {
      await Share.share({
        title: `${product.brand} — ${product.title}`,
        message: `${product.brand} ${product.title} • ₹${product.price.toLocaleString('en-IN')}\n${product.description}`,
      });
    } catch {
      // Ignore user-cancelled share sheet
    }
  };

  return (
                <TouchableOpacity
                  key={c.name}
                  style={[styles.colorOuter, active && styles.colorOuterActive]}
                  onPress={() => setSelectedColor(c)}>
                  <View style={[styles.colorCircle, { backgroundColor: c.hex }]} />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Size Header */}
          <View style={[styles.rowBetweenWrap, { marginTop: 18, marginBottom: 10 }]}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <Text style={styles.sectionLabel}>SELECT SIZE</Text>
              <View style={styles.aiConciergePill}>
                <Text style={styles.aiConciergeText}>AI FIT CONCIERGE</Text>
              </View>
            </View>
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}
              onPress={() => navigation.navigate('FittingGuide')}>
              <Ruler size={13} color={Colors.textPrimary} />
              <Text style={styles.sizeGuideLink}>SIZE GUIDE</Text>
            </TouchableOpacity>
          </View>

          {/* Size Grid */}
          <View style={styles.sizeGrid}>
            {product.sizes.map(sz => {
              const active = selectedSize === sz;
              const isPopular = sz === product.popularSize;
              const isWaitlist = sz === '38D';
              const handleShare = async () => {
    try {
      await Share.share({
        title: `${product.brand} — ${product.title}`,
        message: `${product.brand} ${product.title} • ₹${product.price.toLocaleString('en-IN')}\n${product.description}`,
      });
    } catch {
      // Ignore user-cancelled share sheet
    }
  };

  return (
                <TouchableOpacity
                  key={sz}
                  style={[
                    styles.sizeBtn,
                    { width: sizeBtnWidth },
                    active && styles.sizeBtnActive,
                    isWaitlist && styles.sizeBtnDisabled,
                  ]}
                  disabled={isWaitlist}
                  onPress={() => setSelectedSize(sz)}>
                  <Text style={[styles.sizeBtnVal, active && { color: Colors.white }]}>{sz}</Text>
                  <Text style={[styles.sizeBtnSub, active && { color: Colors.goldBright }]}>
                    {isWaitlist ? 'WAITLIST' : isPopular ? 'POPULAR' : 'UK/US'}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Fit Intelligence Callout */}
          <SmoothTransitionView transitionKey={selectedSize} duration={150} slideOffset={0}>
            <View style={styles.fitIntelBox}>
              <Sparkles size={14} color={Colors.gold} />
              <Text style={styles.fitIntelText}>
                <Text style={{ fontWeight: '700' }}>Fit Intelligence:</Text> Most clients who wear{' '}
                {selectedSize} report a bespoke, gently lifted sensation. 94% kept their regular size.
              </Text>
            </View>
          </SmoothTransitionView>

          {/* Atelier Specifications Accordions */}
          <Text style={[styles.sectionLabel, { marginTop: 22, marginBottom: 8 }]}>
            ATELIER SPECIFICATIONS
          </Text>
          {accordions.map(acc => {
            const isOpen = openAcc === acc.key;
            const handleShare = async () => {
    try {
      await Share.share({
        title: `${product.brand} — ${product.title}`,
        message: `${product.brand} ${product.title} • ₹${product.price.toLocaleString('en-IN')}\n${product.description}`,
      });
    } catch {
      // Ignore user-cancelled share sheet
    }
  };

  return (
              <TouchableOpacity
                key={acc.key}
                style={styles.accCard}
                activeOpacity={0.85}
                onPress={() => setOpenAcc(isOpen ? null : acc.key)}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.accTitle, { flex: 1, paddingRight: 8 }]}>{acc.title}</Text>
                  {isOpen ? (
                    <ChevronUp size={17} color={Colors.textSecondary} />
                  ) : (
                    <ChevronDown size={17} color={Colors.textSecondary} />
                  )}
                </View>
                {isOpen ? (
                  <SmoothTransitionView transitionKey={acc.key} duration={160} slideOffset={3}>
                    <Text style={styles.accBody}>{acc.body}</Text>
                  </SmoothTransitionView>
                ) : null}
              </TouchableOpacity>
            );
          })}

          {/* Client Impressions */}
          <View
            onLayout={e => {
              reviewsYRef.current = e.nativeEvent.layout.y;
            }}
            style={[styles.rowBetweenWrap, { marginTop: 24, marginBottom: 12 }]}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={styles.impressionsHeading}>Client Impressions</Text>
              <Text style={styles.impressionsSub}>
                Based on {product.reviewCount} verified atelier purchases
              </Text>
            </View>
            <TouchableOpacity
              style={styles.writeReviewBtn}
              onPress={() => navigation.navigate('WriteReview', { productId: product.id })}>
              <Pencil size={12} color={Colors.textPrimary} />
              <Text style={styles.writeReviewText} maxFontSizeMultiplier={1.15}>Write a Review</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.ratingSummaryCard}>
            <View style={styles.ratingTopRow}>
              <View style={{ alignItems: 'center', width: 92 }}>
                <Text style={styles.bigScore}>4.9</Text>
                <View style={{ flexDirection: 'row', gap: 2, marginVertical: 3 }}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} size={11} color={Colors.gold} fill={Colors.gold} />
                  ))}
                </View>
                <Text style={styles.exceptionalText}>EXCEPTIONAL</Text>
              </View>
              <View style={{ flex: 1, gap: 6 }}>
                {[
                  { star: 5, pct: '92%', w: '92%' as const },
                  { star: 4, pct: '6%', w: '12%' as const },
                  { star: 3, pct: '2%', w: '5%' as const },
                ].map(b => (
                  <View key={b.star} style={styles.barRow}>
                    <Text style={styles.barStar}>{b.star}</Text>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, { width: b.w }]} />
                    </View>
                    <Text style={styles.barPct}>{b.pct}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View style={styles.metricRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>FIT ACCURACY</Text>
                <Text style={styles.metricVal}>True to Size (94%)</Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>LIFT & SUPPORT</Text>
                <Text style={styles.metricVal}>Uplifting Comfort (98%)</Text>
              </View>
            </View>
          </View>

          {combinedReviews.map(rev => (
            <View key={rev.id} style={styles.reviewCard}>
              <View style={styles.rowBetween}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <View style={styles.avatarCircle}>
                    <Text style={styles.avatarInitials}>{rev.initials}</Text>
                  </View>
                  <View>
                    <Text style={styles.revAuthor}>{rev.author}</Text>
                    <Text style={styles.revMeta}>
                      {rev.city} • {rev.timeAgo}
                    </Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', gap: 2 }}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} size={11} color={Colors.gold} fill={Colors.gold} />
                  ))}
                </View>
              </View>
              <View style={styles.revTagsRow}>
                <View style={styles.revTag}>
                  <Text style={styles.revTagText}>Size: {rev.size}</Text>
                </View>
                <View style={styles.revTag}>
                  <Text style={styles.revTagText}>{rev.shade}</Text>
                </View>
                {rev.verified ? (
                  <Text style={styles.verifiedText}>✓ Verified Order</Text>
                ) : null}
              </View>
              <Text style={styles.revText}>&ldquo;{rev.text}&rdquo;</Text>
            </View>
          ))}
        </View>

        {/* Complete The Look */}
        <View style={styles.pad}>
          <Text style={styles.brandEyebrow}>L&apos;ENSEMBLE</Text>
          <Text style={styles.impressionsHeading}>Complete The Look</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slider}>
          {completeLook.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              width={lookSliderWidth}
              onPress={() => navigation.push('ProductDetails', { productId: p.id })}
            />
          ))}
        </ScrollView>

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 ? (
          <>
            <View style={[styles.pad, styles.rowBetween]}>
              <Text style={styles.impressionsHeading}>Recently Viewed</Text>
              <TouchableOpacity onPress={clearRecentlyViewed}>
                <Text style={styles.clearHistory}>CLEAR HISTORY</Text>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slider}>
              {recentlyViewed.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  width={recentSliderWidth}
                  onPress={() => navigation.push('ProductDetails', { productId: p.id })}
                />
              ))}
            </ScrollView>
          </>
        ) : null}
        <AtelierFooter />
      </ScrollView>

      {/* Sticky Action Bar */}
      <View
        style={[
          styles.stickyFooter,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.configRow}>
          <Text style={styles.configText} numberOfLines={1} maxFontSizeMultiplier={1.15}>
            Config: <Text style={{ fontWeight: '700' }}>{selectedSize} • {selectedColor.name}</Text> ★{' '}
            {product.rating}
          </Text>
          <Text style={styles.stickyPrice}>₹{product.price.toLocaleString('en-IN')}</Text>
        </View>
        <View style={styles.ctaRow}>
          <TouchableOpacity style={styles.heartSquare} onPress={() => toggleWishlist(product.id)}>
            <Heart
              size={18}
              color={saved ? Colors.danger : Colors.textPrimary}
              fill={saved ? Colors.danger : 'transparent'}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.addToBagBtn} onPress={handleAddToBag}>
            <ShoppingBag size={15} color={Colors.white} />
            <Text style={styles.addToBagText} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1}>
              ADD TO BAG
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.buyNowBtn}
            onPress={() => {
              addToCart(product, selectedColor, selectedSize);
              navigation.navigate('SelectDeliveryAddress', { fromCheckout: true });
            }}>
            <Zap size={14} color={Colors.textPrimary} />
            <Text style={styles.buyNowText} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1}>
              BUY NOW
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <BottomNavBar />

      {/* 360 Studio Inspection Modal */}
      <Modal
        visible={studio360Open}
        transparent
        statusBarTranslucent
        animationType="fade"
        onRequestClose={() => setStudio360Open(false)}>
        <View style={styles.modalBackdrop}>
          <ScrollView
            contentContainerStyle={[
              styles.modalScroll,
              {
                paddingTop: Math.max(20, insets.top + 8),
                paddingBottom: Math.max(20, insets.bottom + 8),
                paddingLeft: Math.max(20, insets.left + 8),
                paddingRight: Math.max(20, insets.right + 8),
              },
            ]}
            showsVerticalScrollIndicator={false}>
            <View style={styles.modalCard}>
              <Text style={styles.brandEyebrow}>SPATIAL 3D & 360° STUDIO</Text>
              <Text style={styles.modalTitle}>{product.title}</Text>
              <Image
                source={gallery[activeThumb] || product.image}
                style={[styles.modalImg, { height: modalImgHeight }]}
                resizeMode="contain"
                fadeDuration={0}
              />
              <View style={styles.angleRow}>
                {['Front', '45° Side', 'Fabric Macro', 'Back Detail'].map((label, idx) => (
                  <TouchableOpacity
                    key={label}
                    style={[styles.angleChip, activeThumb === idx % gallery.length && styles.angleChipActive]}
                    onPress={() => setActiveThumb(idx % gallery.length)}>
                    <Text
                      style={[
                        styles.angleText,
                        activeThumb === idx % gallery.length && { color: Colors.white },
                      ]}>
                      {label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setStudio360Open(false)}>
                <Text style={styles.modalCloseText}>CLOSE STUDIO</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingBottom: 24 },
  heroWrap: { height: 430, position: 'relative', backgroundColor: Colors.surfaceSand },
  heroImg: { width: '100%', height: '100%' },
  heroBadges: { position: 'absolute', top: 14, left: 14, gap: 6 },
  badgeWhite: { backgroundColor: 'rgba(255,255,255,0.92)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  badgeWhiteText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textPrimary },
  badgeDark: { alignSelf: 'flex-start', backgroundColor: Colors.obsidian, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  badgeDarkText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.white },
  heroRightActions: { position: 'absolute', top: 14, right: 14, gap: 10 },
  heroCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbRow: { paddingHorizontal: 16, paddingVertical: 12, gap: 10 },
  thumbBox: { width: 58, height: 68, borderRadius: Radii.sm, overflow: 'hidden', borderWidth: 1.5, borderColor: 'transparent' },
  thumbBoxActive: { borderColor: Colors.obsidian },
  thumbImg: { width: '100%', height: '100%' },
  studioBanner: {
    marginHorizontal: 16,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.lg,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  studioIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  studioTitle: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  interactiveBadge: { backgroundColor: Colors.goldSoft, paddingHorizontal: 7, paddingVertical: 2, borderRadius: 4 },
  interactiveText: { fontFamily: Fonts.sans, fontSize: 8.5, fontWeight: '700', color: Colors.gold },
  studioSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  pad: { paddingHorizontal: 16, paddingTop: 18 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  brandEyebrow: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1.1, fontWeight: '700', color: Colors.gold },
  ratingVal: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.textPrimary },
  reviewLink: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, textDecorationLine: 'underline' },
  prodTitle: { fontFamily: Fonts.serif, fontSize: 26, color: Colors.textPrimary, marginTop: 6, lineHeight: 32 },
  priceBlock: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 10 },
  price: { fontFamily: Fonts.sans, fontSize: 21, fontWeight: '700', color: Colors.textPrimary },
  origPrice: { fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textMuted, textDecorationLine: 'line-through' },
  offPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill },
  offText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  recommendText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.gold },
  highlightsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12, marginBottom: 18 },
  highlightChip: { backgroundColor: Colors.white, paddingHorizontal: 10, paddingVertical: 6, borderRadius: Radii.pill, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  highlightText: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textSecondary },
  sectionLabel: { fontFamily: Fonts.sans, fontSize: 10.5, letterSpacing: 1, fontWeight: '700', color: Colors.textPrimary },
  colorRow: { flexDirection: 'row', gap: 12, marginTop: 10 },
  colorOuter: { width: 36, height: 36, borderRadius: 18, padding: 3, borderWidth: 1.5, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  colorOuterActive: { borderColor: Colors.obsidian },
  colorCircle: { width: 28, height: 28, borderRadius: 14, borderWidth: 0.7, borderColor: Colors.borderStrong },
  aiConciergePill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill },
  aiConciergeText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  sizeGuideLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary, textDecorationLine: 'underline' },
  sizeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sizeBtn: {
    width: '23%',
    paddingVertical: 10,
    borderRadius: Radii.sm,
    backgroundColor: Colors.white,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  sizeBtnActive: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  sizeBtnDisabled: { opacity: 0.45 },
  sizeBtnVal: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  sizeBtnSub: { fontFamily: Fonts.sans, fontSize: 8.5, color: Colors.textMuted, marginTop: 2 },
  fitIntelBox: {
    marginTop: 14,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.md,
    padding: 12,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  fitIntelText: { flex: 1, fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17 },
  accCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.md,
    padding: 15,
    marginBottom: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  accTitle: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '600', color: Colors.textPrimary },
  accBody: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 19, marginTop: 10 },
  impressionsHeading: { fontFamily: Fonts.serif, fontSize: 21, color: Colors.textPrimary },
  impressionsSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  writeReviewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.surfacePill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.pill,
  },
  writeReviewText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  ratingSummaryCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    marginBottom: 14,
  },
  ratingTopRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 14 },
  bigScore: { fontFamily: Fonts.serif, fontSize: 34, color: Colors.textPrimary },
  exceptionalText: { fontFamily: Fonts.sans, fontSize: 9, letterSpacing: 0.9, fontWeight: '700', color: Colors.textSecondary },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  barStar: { fontFamily: Fonts.sans, fontSize: 11, width: 12, color: Colors.textPrimary },
  barTrack: { flex: 1, height: 5, borderRadius: 3, backgroundColor: Colors.surfaceSand, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: Colors.gold },
  barPct: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textMuted, width: 28, textAlign: 'right' },
  metricRow: { flexDirection: 'row', gap: 10 },
  metricBox: { flex: 1, backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 10, alignItems: 'center' },
  metricLabel: { fontFamily: Fonts.sans, fontSize: 9, letterSpacing: 0.8, color: Colors.textMuted },
  metricVal: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textPrimary, marginTop: 3 },
  reviewCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  avatarCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  avatarInitials: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textPrimary },
  revAuthor: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary },
  revMeta: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  revTagsRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 10, marginBottom: 8 },
  revTag: { backgroundColor: Colors.surfacePill, paddingHorizontal: 9, paddingVertical: 4, borderRadius: Radii.pill },
  revTagText: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textSecondary },
  verifiedText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '600', color: Colors.gold },
  revText: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 19 },
  slider: { paddingHorizontal: 16, gap: 12, paddingTop: 10 },
  clearHistory: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textMuted },
  stickyFooter: {
    backgroundColor: Colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
  },
  configRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 8 },
  configText: { flex: 1, fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  stickyPrice: { fontFamily: Fonts.sans, fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  ctaRow: { flexDirection: 'row', gap: 8 },
  heartSquare: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addToBagBtn: {
    flex: 1,
    height: 46,
    borderRadius: Radii.pill,
    backgroundColor: Colors.obsidian,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  addToBagText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.white, letterSpacing: 0.8 },
  buyNowBtn: {
    flex: 1,
    height: 46,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sandBtn,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  buyNowText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textPrimary, letterSpacing: 0.8 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(15,15,15,0.72)' },
  modalScroll: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalCard: { width: '100%', maxWidth: 460, backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 20, alignItems: 'center' },
  modalTitle: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary, textAlign: 'center', marginVertical: 8 },
  modalImg: { width: '100%', height: 240, borderRadius: Radii.md, marginBottom: 14 },
  angleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 16 },
  angleChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radii.pill, backgroundColor: Colors.surfaceSand },
  angleChipActive: { backgroundColor: Colors.obsidian },
  angleText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.textPrimary },
  modalCloseBtn: { width: '100%', height: 44, borderRadius: Radii.pill, backgroundColor: Colors.obsidian, alignItems: 'center', justifyContent: 'center' },
  modalCloseText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.white },
});
