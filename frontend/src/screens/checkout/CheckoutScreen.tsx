import React, { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { CreditCard, Landmark, MapPin, ShieldCheck, ShoppingBag, Ticket, Wallet, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { CheckoutStepsBar } from '../../components/CheckoutStepsBar';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { COUPONS } from '../../data/catalog';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

export const CheckoutScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { contentMaxWidth } = useResponsive();
  const {
    addresses,
    selectedAddressId,
    cartItems,
    cartTotals,
    appliedPromoCode,
    applyPromoCode,
    paymentMethods,
    selectedPaymentId,
    deliverySpeed,
    placeOrder,
  } = useApp();
  const speedLabel =
    deliverySpeed === 'standard'
      ? 'Standard Delivery (3–5 Days • FREE)'
      : deliverySpeed === 'sameday'
      ? 'Same-Day Delivery (Today by 9 PM • ₹350)'
      : 'Express Delivery (1–2 Days • ₹199)';

  const [minimizeItems, setMinimizeItems] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState(appliedPromoCode || 'ELLORA500');
  const [promoMsg, setPromoMsg] = useState<string | null>(null);
  const [payMethod, setPayMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [upiVpa, setUpiVpa] = useState('aadhavan@oksbi');
  const [upiVerified, setUpiVerified] = useState(true);
  const [payError, setPayError] = useState<string | null>(null);

  useEffect(() => {
    if (appliedPromoCode) {
      setPasscodeInput(appliedPromoCode);
    }
  }, [appliedPromoCode]);

  const addr = addresses.find(a => a.id === selectedAddressId) || addresses[0];
  const savedCard = paymentMethods.find(p => p.id === selectedPaymentId && p.type === 'card')
    || paymentMethods.find(p => p.type === 'card');
  const activeCoupon = COUPONS.find(c => c.code === appliedPromoCode);

  const handleCompleteOrder = () => {
    if (cartItems.length === 0) {
      navigation.navigate('Cart');
      return;
    }
    if (payMethod === 'upi' && !upiVpa.trim()) {
      setPayError('Please enter your UPI Virtual Payment Address.');
      return;
    }
    setPayError(null);
    const labelMap = {
      upi: `UPI • ${upiVpa.trim()}`,
      card: savedCard ? `${savedCard.label} •••• ${savedCard.last4 || '8820'}` : 'Credit / Debit Card •••• 8820',
      netbanking: 'Net Banking • HDFC Premier',
      cod: 'Cash On Delivery (White-Glove)',
    };
    const order = placeOrder(labelMap[payMethod]);
    navigation.replace('OrderConfirmation', { orderId: order.id });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="back" title="Checkout" showSearch={false} showBell={false} showBag />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <CheckoutStepsBar currentStep={3} />
        <View style={styles.rowBetween}>
          <Text style={styles.heading}>Review &amp; Pay</Text>
          <Text style={styles.maisonEdit}>STEP 3 OF 3</Text>
        </View>
        <Text style={styles.subText}>Check your address, delivery speed, and payment method.</Text>

        {/* Address */}
        {addr ? (
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
                <MapPin size={14} color={Colors.gold} />
                <Text style={styles.cardLabel}>DELIVERY ADDRESS</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('SelectDeliveryAddress', { fromCheckout: true })}>
                <Text style={styles.changeLink}>CHANGE</Text>
              </TouchableOpacity>
            </View>
            <View style={[styles.rowBetweenWrap, { marginTop: 8 }]}>
              <Text style={[styles.addrName, { flexShrink: 1 }]}>{addr.name}</Text>
              <View style={styles.badgeSand}>
                <Text style={styles.badgeSandText}>
                  {addr.isDefault ? 'DEFAULT • CONCIERGE' : `${addr.tag} • CONCIERGE`}
                </Text>
              </View>
            </View>
            <Text style={styles.addrText}>
              {addr.house}, {addr.street}, {addr.city}, {addr.state} — {addr.postalCode}
            </Text>
            <Text style={styles.phoneText}>{addr.phone}</Text>
            <View style={styles.speedRow}>
              <Text style={styles.speedText} numberOfLines={1}>{speedLabel}</Text>
              <TouchableOpacity onPress={() => navigation.navigate('DeliveryMethodSelection')}>
                <Text style={styles.changeLink}>CHANGE</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}

        {/* Order Items */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <ShoppingBag size={14} color={Colors.textSecondary} />
              <Text style={styles.cardLabel}>ORDER ITEMS ({cartTotals.itemCount} PIECES)</Text>
            </View>
            <TouchableOpacity onPress={() => setMinimizeItems(m => !m)}>
              <Text style={styles.changeLink}>{minimizeItems ? 'EXPAND ⌄' : 'MINIMIZE ^'}</Text>
            </TouchableOpacity>
          </View>

          {!minimizeItems
            ? cartItems.map(item => (
                <View key={item.id} style={styles.orderItemRow}>
                  <Image source={item.product.image} style={styles.itemImg} resizeMode="cover" fadeDuration={0} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemBrand}>{item.product.brand}</Text>
                    <Text style={styles.itemTitle}>{item.product.title}</Text>
                    <Text style={styles.itemMeta}>
                      Size: {item.selectedSize} • Shade: {item.selectedColor.name} • Qty: {item.quantity}
                    </Text>
                    <View style={[styles.rowBetween, { marginTop: 6 }]}>
                      <Text style={styles.itemPrice}>₹{item.product.price.toLocaleString('en-IN')}</Text>
                      {item.product.discountPercent ? (
                        <Text style={styles.savedPct}>{item.product.discountPercent}% SAVED</Text>
                      ) : null}
                    </View>
                  </View>
                </View>
              ))
            : null}
        </View>

        {/* Privilege Passcode */}
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 }}>
            <Ticket size={14} color={Colors.gold} />
            <Text style={styles.cardLabel}>PRIVILEGE PASSCODE</Text>
          </View>
          <View style={styles.promoInputRow}>
            <TextInput
              value={passcodeInput}
              onChangeText={t => {
                setPasscodeInput(t);
                if (promoMsg) setPromoMsg(null);
              }}
              style={styles.promoInput}
              autoCapitalize="characters"
              returnKeyType="done"
            />
            <TouchableOpacity
              style={styles.applyPromoBtn}
              onPress={() => {
                const res = applyPromoCode(passcodeInput);
                setPromoMsg(res.ok ? null : res.message);
              }}>
              <Text style={styles.applyPromoText}>
                {appliedPromoCode === passcodeInput.trim().toUpperCase() ? 'APPLIED' : 'APPLY'}
              </Text>
            </TouchableOpacity>
          </View>
          {promoMsg ? <Text style={styles.promoErrorText}>{promoMsg}</Text> : null}
          {appliedPromoCode ? (
            <View style={styles.appliedBanner}>
              <Text style={styles.appliedText}>
                ★ {appliedPromoCode} • ₹{cartTotals.promoDiscount}{' '}
                {activeCoupon?.description || 'Private Client Courtesy Unlocked'}
              </Text>
              <TouchableOpacity onPress={() => applyPromoCode(null)}>
                <X size={14} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
          ) : null}
        </View>

        {/* Payment Method */}
        <View style={styles.card}>
          <View style={[styles.rowBetweenWrap, { marginBottom: 12 }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <CreditCard size={14} color={Colors.textSecondary} />
              <Text style={styles.cardLabel}>PAYMENT METHOD</Text>
            </View>
            <Text style={styles.instantText}>INSTANT SETTLEMENT</Text>
          </View>

          <TouchableOpacity
            style={[styles.payCard, payMethod === 'upi' && styles.payCardActive]}
            onPress={() => setPayMethod('upi')}>
            <View style={styles.rowBetween}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, paddingRight: 8 }}>
                <View style={[styles.radio, payMethod === 'upi' && styles.radioActive]}>
                  {payMethod === 'upi' ? <View style={styles.radioDot} /> : null}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.payTitle}>UPI • Fast Autopay</Text>
                  <Text style={styles.paySub}>Google Pay, PhonePe, Paytm, Cred</Text>
                </View>
              </View>
              <View style={styles.fastestPill}>
                <Text style={styles.fastestText}>⚡ FASTEST</Text>
              </View>
            </View>
            {payMethod === 'upi' ? (
              <SmoothTransitionView transitionKey="upiInput" animateOnMount duration={160} style={styles.vpaRow}>
                <TextInput
                  value={upiVpa}
                  onChangeText={t => {
                    setUpiVpa(t);
                    setUpiVerified(false);
                    if (payError) setPayError(null);
                  }}
                  placeholder="name@okhdfc"
                  style={styles.vpaInput}
                />
                <TouchableOpacity
                  style={styles.verifyBtn}
                  onPress={() => {
                    if (upiVpa.trim().includes('@')) {
                      setUpiVerified(true);
                      setPayError(null);
                    } else {
                      setPayError('Enter a valid UPI ID (e.g. name@bank).');
                    }
                  }}>
                  <Text style={styles.verifyText}>{upiVerified ? 'VERIFIED ✓' : 'VERIFY'}</Text>
                </TouchableOpacity>
              </SmoothTransitionView>
            ) : null}
            {payError ? <Text style={styles.promoErrorText}>{payError}</Text> : null}
          </TouchableOpacity>

          {[
            { id: 'card' as const, title: 'Credit • Debit Cards', sub: 'Visa, Mastercard, American Express, Diners', icon: CreditCard },
            { id: 'netbanking' as const, title: 'Net Banking', sub: 'HDFC, ICICI, Axis, SBI & 40+ Banks', icon: Landmark },
            { id: 'cod' as const, title: 'Cash On Delivery', sub: 'Exact currency or doorstep QR tap accepted', icon: Wallet },
          ].map(pm => (
            <TouchableOpacity
              key={pm.id}
              style={[styles.payCard, payMethod === pm.id && styles.payCardActive]}
              onPress={() => setPayMethod(pm.id)}>
              <View style={styles.rowBetween}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                  <View style={[styles.radio, payMethod === pm.id && styles.radioActive]}>
                    {payMethod === pm.id ? <View style={styles.radioDot} /> : null}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.payTitle}>{pm.title}</Text>
                    <Text style={styles.paySub}>{pm.sub}</Text>
                  </View>
                </View>
                <pm.icon size={17} color={Colors.textMuted} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Payment Breakdown */}
        <View style={styles.card}>
          <Text style={[styles.cardLabel, { marginBottom: 10 }]}>PAYMENT BREAKDOWN</Text>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Subtotal ({cartTotals.itemCount} Items)</Text>
            <Text style={styles.sumVal}>₹{cartTotals.bagSubtotal.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Promo Discount</Text>
            <Text style={styles.sumGold}>-₹{cartTotals.promoDiscount.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Delivery Fee</Text>
            <Text style={styles.sumGold}>
              {cartTotals.deliveryFee === 0 ? 'FREE' : `₹${cartTotals.deliveryFee}`}
            </Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Taxes (GST Included)</Text>
            <Text style={styles.sumVal}>Included</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.rowBetween}>
            <Text style={styles.totalPayLabel}>TOTAL TO PAY</Text>
            <Text style={styles.totalPayVal}>₹{cartTotals.totalPayable.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        <AtelierFooter marginHorizontal={0} />
      </MobileFormView>

      <View
        style={[
          styles.stickyFooter,
          { paddingBottom: Math.max(16, insets.bottom) },
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={[styles.rowBetweenWrap, { marginBottom: 10 }]}>
          <Text style={styles.grandTotal}>
            GRAND TOTAL: ₹{cartTotals.totalPayable.toLocaleString('en-IN')}
          </Text>
          <TouchableOpacity onPress={() => navigation.navigate('OrderSummary')}>
            <Text style={styles.viewBill}>VIEW DETAILED BILL</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.completeBtn} onPress={handleCompleteOrder}>
          <Text style={styles.completeText} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1}>
            COMPLETE ORDER • ₹{cartTotals.totalPayable.toLocaleString('en-IN')} →
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 24 },
  stepText: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, fontWeight: '700', color: Colors.gold },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  heading: { fontFamily: Fonts.serif, fontSize: 24, color: Colors.textPrimary, marginTop: 4 },
  subText: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, marginTop: 4, marginBottom: 14 },
  speedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.md,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 10,
  },
  speedText: { flex: 1, fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '600', color: Colors.textPrimary },
  maisonEdit: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, color: Colors.textMuted },
  progressBar: { flexDirection: 'row', gap: 6, marginVertical: 14 },
  progFill: { flex: 1, height: 2.5, backgroundColor: Colors.obsidian, borderRadius: 2 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  cardLabel: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 0.9, fontWeight: '700', color: Colors.textSecondary },
  changeLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary, textDecorationLine: 'underline' },
  addrName: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary },
  badgeSand: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill },
  badgeSandText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  addrText: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginTop: 6 },
  phoneText: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textPrimary, marginTop: 4 },
  noteBox: { marginTop: 10, backgroundColor: Colors.surfacePill, borderRadius: Radii.md, padding: 10 },
  noteText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  orderItemRow: { flexDirection: 'row', gap: 12, marginTop: 12, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: Colors.border },
  itemImg: { width: 64, height: 80, borderRadius: Radii.sm },
  itemBrand: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  itemTitle: { fontFamily: Fonts.serif, fontSize: 15, color: Colors.textPrimary, marginTop: 2 },
  itemMeta: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 3 },
  itemPrice: { fontFamily: Fonts.sans, fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  savedPct: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  promoInputRow: { flexDirection: 'row', gap: 10 },
  promoInput: { flex: 1, backgroundColor: Colors.surfacePill, borderRadius: Radii.pill, paddingHorizontal: 14, height: 42, fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  promoErrorText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.danger, marginTop: 8 },
  applyPromoBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 18, borderRadius: Radii.pill, justifyContent: 'center' },
  applyPromoText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.white },
  appliedBanner: { marginTop: 10, backgroundColor: Colors.surfaceSand, borderRadius: Radii.md, padding: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  appliedText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textPrimary, flex: 1 },
  instantText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  payCard: { backgroundColor: Colors.bg, borderRadius: Radii.lg, padding: 12, marginBottom: 8, borderWidth: 1, borderColor: 'transparent' },
  payCardActive: { borderColor: Colors.obsidian, backgroundColor: Colors.white },
  radio: { width: 16, height: 16, borderRadius: 8, backgroundColor: Colors.borderStrong, alignItems: 'center', justifyContent: 'center' },
  radioActive: { backgroundColor: Colors.obsidian },
  radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  payTitle: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  paySub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  fastestPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill },
  fastestText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  vpaRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  vpaInput: { flex: 1, backgroundColor: Colors.surfacePill, borderRadius: Radii.md, paddingHorizontal: 12, height: 40, fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textPrimary },
  verifyBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 14, borderRadius: Radii.md, justifyContent: 'center' },
  verifyText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.white },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 7 },
  sumLabel: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  sumVal: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  sumGold: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.gold },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: Colors.border, marginVertical: 10 },
  totalPayLabel: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.textPrimary },
  totalPayVal: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.textPrimary },
  careCard: { backgroundColor: Colors.surfaceSand, borderRadius: Radii.xl, padding: 16 },
  careCopy: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 18 },
  stickyFooter: { backgroundColor: Colors.white, padding: 16, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: Colors.border },
  grandTotal: { fontFamily: Fonts.sans, fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  viewBill: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary, textDecorationLine: 'underline' },
  completeBtn: { backgroundColor: Colors.obsidian, height: 50, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  completeText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
});
