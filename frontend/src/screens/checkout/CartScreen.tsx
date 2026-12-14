import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Check,
  Gift,
  Heart,
  Minus,
  Plus,
  Sparkles,
  Tag,
  Truck,
  X,
} from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { COUPONS } from '../../data/catalog';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'>;

export const CartScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { contentMaxWidth, getScaledHeight } = useResponsive();
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const {
    cartItems,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    appliedPromoCode,
    applyPromoCode,
    giftWrap,
    setGiftWrap,
    giftMessage,
    setGiftMessage,
    cartTotals,
    addresses,
    selectedAddressId,
    products,
    addToCart,
  } = useApp();

  if (cartItems.length === 0) {
    return (
      <MaisonCareStatusPage
        headerSubtitle="MY BAG"
        eyebrow="YOUR NEXT DISCOVERY"
        headline="Your bag awaits."
        description="Make room for something exceptional. Discover silk, lace and pieces made for your everyday rituals."
        careLines={['Thoughtfully curated. Beautifully crafted.']}
        primaryLabel="EXPLORE THE ATELIER"
        onPrimaryPress={() => navigateToTab(navigation, 'Explore')}
        secondaryLabel="VIEW YOUR WISHLIST"
        onSecondaryPress={() => navigateToTab(navigation, 'Saved')}
      />
    );
  }

  const addr = addresses.find(a => a.id === selectedAddressId) || addresses[0];
  const activeCoupon = COUPONS.find(c => c.code === appliedPromoCode);
  const pairings = products.filter(p =>
    ['savannah-matching-thong', 'aura-silk-kimono'].includes(p.id),
  );
  const pairingImgHeight = getScaledHeight(150, 0.25);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="back" subtitle="SAINT ROMAN" showSearch={false} showBell showBag />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.titleRow}>
          <Text style={styles.bagTitle}>MY BAG</Text>
          <Text style={styles.bagCount} numberOfLines={1}>
            {cartTotals.itemCount} ITEMS • ₹{cartTotals.bagSubtotal.toLocaleString('en-IN')}
          </Text>
        </View>

        <View style={styles.complimentaryBanner}>
          <Sparkles size={15} color={Colors.gold} />
          <Text style={styles.complimentaryText}>
            Complimentary Maison Gift Box & Atelier Inspected Fitting Included
          </Text>
        </View>

        {/* Cart Items */}
        {cartItems.map(item => {
          const saved = isWishlisted(item.product.id);
          return (
            <View key={item.id} style={styles.itemCard}>
              <View style={styles.itemTop}>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('ProductDetails', { productId: item.product.id })
                  }>
                  <Image source={item.product.image} style={styles.itemImg} resizeMode="cover" fadeDuration={0} />
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.itemBrand}>{item.product.brand}</Text>
                    <TouchableOpacity
                      onPress={() => removeFromCart(item.id)}
                      hitSlop={8}>
                      <X size={16} color={Colors.textMuted} />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.itemTitle} numberOfLines={1}>
                    {item.product.title}
                  </Text>
                  <Text style={styles.itemSub} numberOfLines={1}>
                    {item.product.fabric}
                  </Text>

                  <View style={styles.variantRow}>
                    <View style={[styles.swatch, { backgroundColor: item.selectedColor.hex }]} />
                    <Text style={styles.variantText}>{item.selectedColor.name}</Text>
                    <Text style={styles.dot}>•</Text>
                    <View style={styles.sizePill}>
                      <Text style={styles.sizePillText}>{item.selectedSize}</Text>
                    </View>
                  </View>

                  <View style={styles.priceRow}>
                    <Text style={styles.itemPrice}>
                      ₹{item.product.price.toLocaleString('en-IN')}
                    </Text>
                    {item.product.originalPrice ? (
                      <Text style={styles.itemOrig}>
                        ₹{item.product.originalPrice.toLocaleString('en-IN')}
                      </Text>
                    ) : null}
                    {item.product.discountPercent ? (
                      <View style={styles.offBadge}>
                        <Text style={styles.offBadgeText}>{item.product.discountPercent}% OFF</Text>
                      </View>
                    ) : null}
                  </View>
                </View>
              </View>

              <View style={styles.itemBottom}>
                <Text style={styles.stockText}>• IN STOCK • READY TO DISPATCH</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <TouchableOpacity
                    style={styles.heartCircle}
                    onPress={() => toggleWishlist(item.product.id)}>
                    <Heart
                      size={14}
                      color={saved ? Colors.danger : Colors.textSecondary}
                      fill={saved ? Colors.danger : 'transparent'}
                    />
                  </TouchableOpacity>
                  <View style={styles.stepper}>
                    <TouchableOpacity
                      onPress={() => updateCartQty(item.id, -1)}
                      hitSlop={6}
                      style={styles.stepBtn}>
                      <Minus size={13} color={Colors.textPrimary} />
                    </TouchableOpacity>
                    <Text style={styles.qtyVal}>{item.quantity}</Text>
                    <TouchableOpacity
                      onPress={() => updateCartQty(item.id, 1)}
                      hitSlop={6}
                      style={styles.stepBtn}>
                      <Plus size={13} color={Colors.textPrimary} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          );
        })}

        <TouchableOpacity style={styles.clearBagBtn} onPress={clearCart}>
          <Text style={styles.clearBagText}>Clear bag</Text>
        </TouchableOpacity>

        {/* Delivery Card */}
        {addr ? (
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
                <Truck size={15} color={Colors.textSecondary} />
                <Text style={styles.cardLabel}>MAISON VALET DELIVERY</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('SelectDeliveryAddress', { fromCheckout: true })}>
                <Text style={styles.changeLink}>CHANGE</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.addrName}>
              {addr.name} • {addr.city}, {addr.postalCode}
            </Text>
            <Text style={styles.addrSub}>
              Expected arrival by {addr.estimatedDelivery} via White-Glove Courier
            </Text>
            <View style={styles.valetBadges}>
              <View style={styles.valetPill}>
                <Text style={styles.valetPillText}>COMPLIMENTARY VALET SHIPPING</Text>
              </View>
              <Text style={styles.insuredText}>🛡 Insured Transit</Text>
            </View>
          </View>
        ) : null}

        {/* Promo Card */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <Tag size={14} color={Colors.textSecondary} />
              <Text style={styles.cardLabel}>PRIVILEGE / PROMO CODE</Text>
            </View>
            <Text style={styles.activeCodeBadge}>
              {appliedPromoCode ? '1 ACTIVE' : 'AVAILABLE'}
            </Text>
          </View>

          {appliedPromoCode ? (
            <View style={styles.appliedBox}>
              <View style={{ flex: 1, paddingRight: 8 }}>
                <Text style={styles.appliedCode}>
                  {appliedPromoCode} Applied (-₹{cartTotals.promoDiscount.toLocaleString('en-IN')})
                </Text>
                <Text style={styles.appliedDesc}>
                  {activeCoupon?.description || 'Maison Client Courtesy'}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  applyPromoCode(null);
                  setPromoFeedback(null);
                }}>
                <Text style={styles.removePromo}>REMOVE</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          <TouchableOpacity
            style={styles.suggestPromo}
            onPress={() => {
              const res = applyPromoCode('LUXE10');
              setPromoFeedback(res.ok ? null : res.message);
            }}>
            <Text style={styles.suggestText}>
              ⓘ Use code <Text style={{ fontWeight: '700' }}>LUXE10</Text> for ₹500 off collections
              above ₹5,000
            </Text>
          </TouchableOpacity>
          {promoFeedback ? <Text style={styles.promoError}>{promoFeedback}</Text> : null}
        </View>

        {/* Gift Packaging */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>SIGNATURE MAISON PACKAGING</Text>
            <View style={styles.compBadge}>
              <Text style={styles.compBadgeText}>COMPLIMENTARY</Text>
            </View>
          </View>
          <View style={styles.giftDescRow}>
            <Gift size={16} color={Colors.textSecondary} />
            <Text style={styles.giftDesc}>
              Ivory box with embossed gold seal & scented silk tissue
            </Text>
          </View>
          <TouchableOpacity
            style={styles.giftCheckRow}
            onPress={() => setGiftWrap(!giftWrap)}>
            <View style={[styles.checkbox, giftWrap && styles.checkboxChecked]}>
              {giftWrap ? <Check size={12} color={Colors.white} strokeWidth={2.5} /> : null}
            </View>
            <Text style={styles.giftCheckLabel}>
              Enclose Saint Roman gift wrapping & calligraphy card
            </Text>
          </TouchableOpacity>
          {giftWrap ? (
            <SmoothTransitionView transitionKey="giftMsg" animateOnMount duration={160} style={styles.msgBox}>
              <TextInput
                value={giftMessage}
                onChangeText={t => setGiftMessage(t.slice(0, 150))}
                multiline
                style={styles.msgInput}
              />
              <Text style={styles.msgCount}>{giftMessage.length}/150</Text>
            </SmoothTransitionView>
          ) : null}
        </View>

        {/* Price Summary */}
        <View style={styles.card}>
          <Text style={[styles.cardLabel, { marginBottom: 12 }]}>PRICE SUMMARY</Text>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Bag Subtotal ({cartTotals.itemCount} items)</Text>
            <Text style={styles.sumVal}>₹{cartTotals.bagSubtotal.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Atelier Catalog Discount</Text>
            <Text style={styles.sumRed}>-₹{cartTotals.catalogDiscount.toLocaleString('en-IN')}</Text>
          </View>
          {cartTotals.promoDiscount > 0 ? (
            <View style={styles.sumRow}>
              <Text style={styles.sumLabel}>Maison Courtesy ({appliedPromoCode})</Text>
              <Text style={styles.sumGold}>-₹{cartTotals.promoDiscount.toLocaleString('en-IN')}</Text>
            </View>
          ) : null}
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Doorstep Valet Delivery</Text>
            <Text style={styles.sumGold}>
              {cartTotals.deliveryFee === 0 ? 'FREE' : `₹${cartTotals.deliveryFee}`}
            </Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Bespoke Gift Presentation</Text>
            <Text style={styles.sumGold}>FREE</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.sumRow}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={styles.estTotalLabel}>Estimated Total</Text>
              <Text style={styles.inclTax}>INCLUSIVE OF ALL LUXURY DUTIES & GST</Text>
            </View>
            <Text style={styles.estTotalVal}>
              ₹{cartTotals.totalPayable.toLocaleString('en-IN')}
            </Text>
          </View>
          <View style={styles.savingsBanner}>
            <Text style={styles.savingsText}>
              ✨ Total Savings on Atelier Order: ₹{cartTotals.totalSavings.toLocaleString('en-IN')}
            </Text>
          </View>
        </View>

        {/* Complete Your Edit */}
        <View style={styles.completeHeader}>
          <Text style={styles.completeTitle}>COMPLETE YOUR EDIT</Text>
          <Text style={styles.completeSub}>CURATED PAIRINGS</Text>
        </View>
        <View style={styles.pairingRow}>
          {pairings.map(p => (
            <View key={p.id} style={styles.pairingCard}>
              <Image source={p.image} style={[styles.pairingImg, { height: pairingImgHeight }]} resizeMode="cover" fadeDuration={0} />
              <View style={styles.pairingBody}>
                <Text style={styles.pairingBrand}>{p.brand}</Text>
                <Text style={styles.pairingName} numberOfLines={1}>
                  {p.title}
                </Text>
                <Text style={styles.pairingPrice}>₹{p.price.toLocaleString('en-IN')}</Text>
                <TouchableOpacity style={styles.addSmallBtn} onPress={() => addToCart(p)}>
                  <Text style={styles.addSmallText}>+ ADD</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
        <AtelierFooter marginHorizontal={0} />
      </MobileFormView>

      {/* Sticky Checkout Bar */}
      <View
        style={[
          styles.stickyFooter,
          { paddingBottom: Math.max(12, insets.bottom) },
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={styles.totalLabel}>TOTAL PAYABLE</Text>
          <Text style={styles.totalVal}>
            ₹{cartTotals.totalPayable.toLocaleString('en-IN')}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => navigation.navigate('SelectDeliveryAddress', { fromCheckout: true })}>
          <Text style={styles.checkoutText} maxFontSizeMultiplier={1.1}>CHECKOUT →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingHorizontal: 16, paddingBottom: 24 },
  titleRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, marginTop: 10, marginBottom: 12 },
  bagTitle: { fontFamily: Fonts.serif, fontSize: 24, color: Colors.textPrimary },
  bagCount: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textSecondary },
  complimentaryBanner: {
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.md,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  complimentaryText: { flex: 1, fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textPrimary, lineHeight: 16 },
  itemCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 14,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  itemTop: { flexDirection: 'row', gap: 12 },
  itemImg: { width: 82, height: 104, borderRadius: Radii.md, backgroundColor: Colors.surfaceSand },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemBrand: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.8, color: Colors.gold, fontWeight: '700' },
  itemTitle: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary, marginTop: 2 },
  itemSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  variantRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginTop: 8 },
  swatch: { width: 11, height: 11, borderRadius: 5.5, borderWidth: 0.5, borderColor: Colors.borderStrong },
  variantText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  dot: { color: Colors.textMuted },
  sizePill: { backgroundColor: Colors.surfacePill, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 5 },
  sizePillText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  priceRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 8 },
  itemPrice: { fontFamily: Fonts.sans, fontSize: 15.5, fontWeight: '700', color: Colors.textPrimary },
  itemOrig: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textMuted, textDecorationLine: 'line-through' },
  offBadge: { backgroundColor: Colors.dangerBg, paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radii.pill },
  offBadgeText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.danger },
  itemBottom: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  stockText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold, flexShrink: 1 },
  heartCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.surfacePill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.pill,
    paddingHorizontal: 6,
    height: 30,
    gap: 10,
  },
  stepBtn: { padding: 4 },
  qtyVal: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  clearBagBtn: { alignSelf: 'center', paddingVertical: 6, marginBottom: 12 },
  clearBagText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.gold },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  cardLabel: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 0.9, fontWeight: '700', color: Colors.textSecondary },
  changeLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.gold, textDecorationLine: 'underline' },
  addrName: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary, marginTop: 8 },
  addrSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 3, lineHeight: 16 },
  valetBadges: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 10 },
  valetPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  valetPillText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.textPrimary },
  insuredText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.gold, fontWeight: '600' },
  activeCodeBadge: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  appliedBox: {
    marginTop: 10,
    backgroundColor: Colors.bg,
    borderRadius: Radii.md,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  appliedCode: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  appliedDesc: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  removePromo: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.danger },
  suggestPromo: { marginTop: 10 },
  suggestText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, lineHeight: 16 },
  promoError: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.danger, marginTop: 6, fontWeight: '600' },
  compBadge: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 9, paddingVertical: 3, borderRadius: Radii.pill },
  compBadgeText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  giftDescRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 },
  giftDesc: { flex: 1, fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  giftCheckRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  giftCheckLabel: { flex: 1, fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '600', color: Colors.textPrimary },
  msgBox: { marginTop: 10, backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 12 },
  msgInput: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textPrimary, lineHeight: 18 },
  msgCount: { textAlign: 'right', fontFamily: Fonts.sans, fontSize: 10, color: Colors.textMuted, marginTop: 4 },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  sumLabel: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
  sumVal: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  sumRed: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.danger },
  sumGold: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.gold },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: Colors.border, marginVertical: 10 },
  estTotalLabel: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary },
  inclTax: { fontFamily: Fonts.sans, fontSize: 9, color: Colors.textMuted, marginTop: 2 },
  estTotalVal: { fontFamily: Fonts.sans, fontSize: 22, fontWeight: '700', color: Colors.textPrimary },
  savingsBanner: {
    marginTop: 12,
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.md,
    padding: 10,
    alignItems: 'center',
  },
  savingsText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '600', color: Colors.gold },
  completeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, marginBottom: 10 },
  completeTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  completeSub: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1, color: Colors.gold },
  pairingRow: { flexDirection: 'row', gap: 12 },
  pairingCard: { flex: 1, backgroundColor: Colors.white, borderRadius: Radii.lg, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  pairingImg: { width: '100%', height: 150 },
  pairingBody: { padding: 10 },
  pairingBrand: { fontFamily: Fonts.sans, fontSize: 9, color: Colors.textMuted },
  pairingName: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary, marginTop: 2 },
  pairingPrice: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginVertical: 6 },
  addSmallBtn: { borderWidth: 1, borderColor: Colors.borderStrong, borderRadius: Radii.pill, paddingVertical: 6, alignItems: 'center' },
  addSmallText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  stickyFooter: {
    backgroundColor: Colors.white,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.9, color: Colors.textMuted },
  totalVal: { fontFamily: Fonts.sans, fontSize: 20, fontWeight: '700', color: Colors.textPrimary },
  checkoutBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 28, height: 48, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  checkoutText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
});
