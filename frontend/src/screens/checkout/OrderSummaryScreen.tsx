import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Award, CreditCard, MapPin, QrCode, RotateCcw, Shirt, Tag, Truck } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { CheckoutStepsBar } from '../../components/CheckoutStepsBar';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderSummary'>;

export const OrderSummaryScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { contentMaxWidth } = useResponsive();
  const {
    cartItems,
    cartTotals,
    addresses,
    selectedAddressId,
    paymentMethods,
    selectedPaymentId,
    deliverySpeed,
    appliedPromoCode,
    applyPromoCode,
    placeOrder,
  } = useApp();
  const addr = addresses.find(a => a.id === selectedAddressId) || addresses[0];
  const pm = paymentMethods.find(p => p.id === selectedPaymentId) || paymentMethods[0];
  const speedTitle =
    deliverySpeed === 'standard'
      ? 'Standard Delivery'
      : deliverySpeed === 'sameday'
      ? 'Same-Day Valet Delivery'
      : 'Express Valet Delivery';

  const handleConfirm = () => {
    if (cartItems.length === 0) {
      navigation.navigate('Cart');
      return;
    }
    const order = placeOrder(pm ? `${pm.label} (${pm.sublabel})` : undefined);
    navigation.replace('OrderConfirmation', { orderId: order.id });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="back" title="Order Summary" subtitle="SAINT ROMAN" showSearch={false} showBell={false} showBag={false} />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}>
        <CheckoutStepsBar currentStep={3} />
        <Text style={styles.heading}>Review Your Order</Text>
        <Text style={styles.sub}>
          Please verify your atelier pieces, delivery coordinates, and payment details before
          finalizing.
        </Text>

        <View style={styles.rowBetween}>
          <Text style={styles.secLabel}>ATELIER PIECES ({cartItems.length} Items)</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
            <Text style={styles.editBag}>EDIT BAG →</Text>
          </TouchableOpacity>
        </View>

        {cartItems.map(item => (
          <View key={item.id} style={styles.pieceCard}>
            <Image source={item.product.image} style={styles.pieceImg} resizeMode="cover" fadeDuration={0} />
            <View style={{ flex: 1 }}>
              <Text style={styles.brand}>{item.product.brand}</Text>
              <Text style={styles.title}>{item.product.title}</Text>
              <View style={styles.pillsRow}>
                <View style={styles.pill}><Text style={styles.pillText}>{item.selectedSize}</Text></View>
                <View style={styles.pill}><Text style={styles.pillText}>{item.selectedColor.name}</Text></View>
                <View style={styles.pill}><Text style={styles.pillText}>Qty: {item.quantity}</Text></View>
              </View>
              <Text style={styles.price}>₹{item.product.price.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        ))}

        {/* Delivery Coordinates */}
        {addr ? (
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
                <MapPin size={14} color={Colors.gold} />
                <Text style={styles.secLabel}>DELIVERY COORDINATES</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('SelectDeliveryAddress', { fromCheckout: true })}>
                <Text style={styles.changeLink}>CHANGE</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.addrName}>{addr.name}</Text>
            <Text style={styles.addrSub}>{addr.phone} • Primary Contact</Text>
            <Text style={styles.addrBody}>
              {addr.house}, {addr.street}, {addr.city}, {addr.state} — {addr.postalCode}
            </Text>
          </View>
        ) : null}

        {/* Dispatch Method */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <Truck size={14} color={Colors.gold} />
              <Text style={styles.secLabel}>DISPATCH METHOD</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('DeliveryMethodSelection')}>
              <Text style={styles.changeLink}>CHANGE</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.addrName}>{speedTitle}</Text>
          <Text style={styles.addrBody}>
            Hand-delivered in Saint Roman archival keepsake box with wax signet & cedar wood hanger.
          </Text>
        </View>

        {/* Payment Method */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <CreditCard size={14} color={Colors.gold} />
              <Text style={styles.secLabel}>PAYMENT METHOD</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('PaymentMethod', { fromCheckout: true })}>
              <Text style={styles.changeLink}>CHANGE</Text>
            </TouchableOpacity>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 }}>
            <View style={styles.qrCircle}>
              <QrCode size={18} color={Colors.textPrimary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.addrName}>{pm?.label || 'UPI Instant Transfer'}</Text>
              <Text style={styles.addrBody}>{pm?.sublabel || 'aadhavan@oksbi • State Bank of India'}</Text>
            </View>
          </View>
        </View>

        {appliedPromoCode ? (
          <View style={styles.promoBox}>
            <Tag size={14} color={Colors.gold} />
            <View style={{ flex: 1 }}>
              <Text style={styles.promoTitle}>{appliedPromoCode} APPLIED</Text>
              <Text style={styles.promoSub}>₹{cartTotals.promoDiscount} Atelier Courtesy Discount unlocked</Text>
            </View>
            <TouchableOpacity onPress={() => applyPromoCode(null)}>
              <Text style={styles.removeLink}>REMOVE</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {/* Transparent Calibration */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.calibTitle}>Transparent Calibration</Text>
            <Text style={styles.invoicing}>ATELIER INVOICING</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Subtotal ({cartTotals.itemCount} Items)</Text>
            <Text style={styles.sumVal}>₹{cartTotals.bagSubtotal.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>Courtesy Voucher ({appliedPromoCode || 'NONE'})</Text>
            <Text style={styles.sumGold}>-₹{cartTotals.promoDiscount.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.sumRow}>
            <Text style={styles.sumLabel}>{speedTitle}</Text>
            <Text style={styles.sumVal}>
              {cartTotals.deliveryFee === 0 ? 'FREE' : `₹${cartTotals.deliveryFee}`}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.rowBetween}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={styles.totalLabel}>TOTAL PAYABLE</Text>
              <Text style={styles.taxIncluded}>ALL TAXES INCLUDED</Text>
            </View>
            <Text style={styles.totalBig}>₹{cartTotals.totalPayable.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        <View style={styles.trustGrid}>
          {[
            { icon: RotateCcw, label: '14-Day Doorstep Exchange' },
            { icon: Shirt, label: 'White-Glove Home Try-On' },
            { icon: Award, label: '100% Authentic Maison Craft' },
          ].map(t => (
            <View key={t.label} style={styles.trustItem}>
              <t.icon size={16} color={Colors.gold} />
              <Text style={styles.trustText}>{t.label}</Text>
            </View>
          ))}
        </View>
        <AtelierFooter marginHorizontal={0} />
      </ScrollView>

      <View
        style={[
          styles.stickyFooter,
          { paddingBottom: Math.max(12, insets.bottom) },
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={styles.totalLabel}>TOTAL AMOUNT</Text>
          <Text style={styles.footerVal}>₹{cartTotals.totalPayable.toLocaleString('en-IN')}</Text>
        </View>
        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
          <Text style={styles.confirmText} maxFontSizeMultiplier={1.1}>CONFIRM ORDER →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 24 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 27, color: Colors.textPrimary, marginTop: 4 },
  sub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginTop: 4, marginBottom: 18 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  secLabel: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 0.9, fontWeight: '700', color: Colors.textSecondary },
  editBag: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.gold },
  pieceCard: {
    marginTop: 10,
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  pieceImg: { width: 72, height: 90, borderRadius: Radii.md },
  brand: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  title: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary, marginTop: 2 },
  pillsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 6 },
  pill: { backgroundColor: Colors.surfacePill, paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill },
  pillText: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textPrimary },
  price: { fontFamily: Fonts.sans, fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  card: {
    marginTop: 12,
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  changeLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.gold },
  addrName: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary, marginTop: 8 },
  addrSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.gold, marginTop: 2 },
  addrBody: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginTop: 4 },
  qrCircle: { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center' },
  promoBox: {
    marginTop: 12,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.xl,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  promoTitle: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textPrimary },
  promoSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  removeLink: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textSecondary },
  calibTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary, marginBottom: 10 },
  invoicing: { fontFamily: Fonts.sans, fontSize: 9.5, color: Colors.textMuted },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 7 },
  sumLabel: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  sumVal: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  sumGold: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.gold },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: Colors.border, marginVertical: 10 },
  totalLabel: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  taxIncluded: { fontFamily: Fonts.sans, fontSize: 9, color: Colors.textMuted },
  totalBig: { fontFamily: Fonts.serif, fontSize: 24, color: Colors.textPrimary },
  trustGrid: {
    marginTop: 14,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.xl,
    padding: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  trustItem: { flex: 1, minWidth: 86, alignItems: 'center', gap: 6 },
  trustText: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textPrimary, textAlign: 'center', lineHeight: 14 },
  stickyFooter: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerVal: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary },
  confirmBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 26, height: 48, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  confirmText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 1, color: Colors.white },
});
