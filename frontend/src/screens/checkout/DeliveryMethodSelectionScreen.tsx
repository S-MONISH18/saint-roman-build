import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapPin, ShieldCheck, Truck } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { CheckoutStepsBar } from '../../components/CheckoutStepsBar';
import { DeliverySpeed, useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'DeliveryMethodSelection'>;

const OPTIONS: {
  id: DeliverySpeed;
  title: string;
  badge?: string;
  price: string;
  origPrice?: string;
  eta: string;
  desc: string;
}[] = [
  {
    id: 'standard',
    title: 'Standard Delivery',
    price: 'FREE',
    eta: 'Estimated Delivery: 3–5 Days',
    desc: 'Eco-friendly discreet packaging with tracked postal delivery.',
  },
  {
    id: 'express',
    title: 'Express Delivery',
    badge: 'RECOMMENDED',
    price: '₹199',
    origPrice: '₹299',
    eta: 'Estimated Delivery: 1–2 Days (Tomorrow by 6:00 PM)',
    desc: 'Priority dispatch with live SMS tracking and dedicated courier window.',
  },
  {
    id: 'sameday',
    title: 'Same-Day Delivery',
    badge: 'FASTEST',
    price: '₹350',
    eta: 'Delivered Today by 9:00 PM (Order before 4:00 PM)',
    desc: 'Hand-delivered today in signature gift box with satin ribbon.',
  },
];

export const DeliveryMethodSelectionScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { contentMaxWidth } = useResponsive();
  const { addresses, selectedAddressId, deliverySpeed, setDeliverySpeed, cartTotals, appliedPromoCode } = useApp();
  const addr = addresses.find(a => a.id === selectedAddressId) || addresses[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="back" title="Delivery Method" showSearch={false} showBell={false} showBag={false} />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}>
        <CheckoutStepsBar currentStep={2} />
        <Text style={styles.heading}>Delivery Speed</Text>
        <Text style={styles.sub}>Pick how fast you want your order delivered.</Text>

        {/* Delivering To */}
        {addr ? (
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
                <MapPin size={14} color={Colors.gold} />
                <Text style={styles.cardLabel}>DELIVERING TO</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('SelectDeliveryAddress', { fromCheckout: true })}>
                <Text style={styles.changeLink}>CHANGE</Text>
              </TouchableOpacity>
            </View>
            <View style={[styles.rowBetweenWrap, { marginTop: 8 }]}>
              <Text style={[styles.name, { flexShrink: 1 }]}>{addr.name}</Text>
              <View style={styles.defaultBadge}>
                <Text style={styles.defaultText}>
                  {addr.isDefault ? `${addr.tag} • DEFAULT` : addr.tag}
                </Text>
              </View>
            </View>
            <Text style={styles.addrBody}>
              {addr.house}, {addr.street}, {addr.city}, {addr.state} — {addr.postalCode}
            </Text>
            <View style={[styles.rowBetweenWrap, { marginTop: 8 }]}>
              <Text style={styles.phone}>{addr.phone}</Text>
              <Text style={styles.verified}>• VERIFIED NUMBER</Text>
            </View>
          </View>
        ) : null}

        {/* Options */}
        {OPTIONS.map(opt => {
          const active = deliverySpeed === opt.id;
          return (
            <TouchableOpacity
              key={opt.id}
              activeOpacity={0.9}
              style={[styles.optCard, active && styles.optCardActive]}
              onPress={() => setDeliverySpeed(opt.id)}>
              <View style={styles.rowBetween}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, paddingRight: 8 }}>
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active ? <View style={styles.radioDot} /> : null}
                  </View>
                  <Text style={[styles.optTitle, { flexShrink: 1 }]}>{opt.title}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
                    {opt.origPrice ? <Text style={styles.orig}>{opt.origPrice}</Text> : null}
                    <Text style={styles.optPrice}>{opt.price}</Text>
                  </View>
                  {opt.origPrice ? <Text style={styles.save100}>Save ₹100</Text> : null}
                </View>
              </View>

              {opt.badge ? (
                <View style={styles.optBadge}>
                  <Text style={styles.optBadgeText}>{opt.badge}</Text>
                </View>
              ) : null}

              <Text style={styles.etaText}>{opt.eta}</Text>
              <View style={styles.descRow}>
                <Truck size={14} color={Colors.textMuted} />
                <Text style={styles.descText}>{opt.desc}</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Assurance */}
        <View style={styles.assuranceCard}>
          <ShieldCheck size={18} color={Colors.gold} />
          <View style={{ flex: 1 }}>
            <Text style={styles.cardLabel}>DELIVERY ASSURANCE</Text>
            <Text style={styles.assuranceText}>
              Doorstep delivery with 14-day easy returns and free exchanges.
            </Text>
          </View>
        </View>

        {/* Summary */}
        <SmoothTransitionView transitionKey={deliverySpeed} duration={160} slideOffset={2} style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>ORDER SUMMARY</Text>
            <Text style={styles.itemsCount}>{cartTotals.itemCount} ITEMS</Text>
          </View>
          <View style={[styles.rowBetween, { marginTop: 10 }]}>
            <Text style={styles.sumLabel}>Subtotal</Text>
            <Text style={styles.sumVal}>₹{cartTotals.bagSubtotal.toLocaleString('en-IN')}</Text>
          </View>
          {cartTotals.promoDiscount > 0 ? (
            <View style={[styles.rowBetween, { marginTop: 6 }]}>
              <Text style={styles.sumLabel}>Coupon ({appliedPromoCode})</Text>
              <Text style={styles.sumGreen}>-₹{cartTotals.promoDiscount.toLocaleString('en-IN')}</Text>
            </View>
          ) : null}
          <View style={[styles.rowBetween, { marginTop: 6 }]}>
            <Text style={styles.sumLabel}>Delivery Fee</Text>
            <Text style={styles.sumVal}>
              {cartTotals.deliveryFee === 0 ? 'FREE' : `₹${cartTotals.deliveryFee}`}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.rowBetween}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={styles.totalHeading}>Total Amount</Text>
              <Text style={styles.taxNote}>ALL TAXES INCLUDED</Text>
            </View>
            <Text style={styles.totalAmount}>₹{cartTotals.totalPayable.toLocaleString('en-IN')}</Text>
          </View>
        </SmoothTransitionView>
        <AtelierFooter marginHorizontal={0} />
      </ScrollView>

      <View
        style={[
          styles.stickyFooter,
          { paddingBottom: Math.max(12, insets.bottom) },
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={styles.totalFooterLabel}>TOTAL AMOUNT</Text>
          <Text style={styles.totalFooterVal}>₹{cartTotals.totalPayable.toLocaleString('en-IN')}</Text>
        </View>
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => navigation.navigate('Checkout')}>
          <Text style={styles.continueText} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1}>
            CONTINUE TO PAYMENT →
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 24 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  stepText: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, fontWeight: '700', color: Colors.gold },
  progressBar: { flexDirection: 'row', gap: 6, marginTop: 10, marginBottom: 14 },
  progFill: { flex: 1, height: 3, borderRadius: 2, backgroundColor: Colors.obsidian },
  progTrack: { flex: 1, height: 3, borderRadius: 2, backgroundColor: Colors.borderStrong },
  fastPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  fastText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 25, color: Colors.textPrimary, marginTop: 4 },
  sub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, marginTop: 4, marginBottom: 16 },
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
  name: { fontFamily: Fonts.serif, fontSize: 16.5, color: Colors.textPrimary },
  defaultBadge: { backgroundColor: Colors.surfacePill, paddingHorizontal: 9, paddingVertical: 4, borderRadius: Radii.pill },
  defaultText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textSecondary },
  addrBody: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginTop: 6 },
  phone: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textPrimary },
  verified: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.success },
  optCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  optCardActive: { borderColor: Colors.obsidian, borderWidth: 1.5 },
  radio: { width: 18, height: 18, borderRadius: 9, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  radioActive: { backgroundColor: Colors.obsidian },
  radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  optTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  orig: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textMuted, textDecorationLine: 'line-through' },
  optPrice: { fontFamily: Fonts.sans, fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  save100: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  optBadge: { alignSelf: 'flex-start', backgroundColor: Colors.surfaceSand, paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill, marginTop: 8 },
  optBadgeText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  etaText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary, marginTop: 8 },
  descRow: { flexDirection: 'row', gap: 8, marginTop: 8, alignItems: 'flex-start' },
  descText: { flex: 1, fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, lineHeight: 16 },
  assuranceCard: { backgroundColor: Colors.surfaceSand, borderRadius: Radii.xl, padding: 14, flexDirection: 'row', gap: 12, marginBottom: 12 },
  assuranceText: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 3, lineHeight: 17 },
  itemsCount: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textMuted },
  sumLabel: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
  sumVal: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  sumGreen: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.success },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: Colors.border, marginVertical: 10 },
  totalHeading: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  taxNote: { fontFamily: Fonts.sans, fontSize: 9, color: Colors.textMuted, marginTop: 2 },
  totalAmount: { fontFamily: Fonts.sans, fontSize: 20, fontWeight: '700', color: Colors.textPrimary },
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
  totalFooterLabel: { fontFamily: Fonts.sans, fontSize: 9.5, color: Colors.textMuted },
  totalFooterVal: { fontFamily: Fonts.sans, fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  continueBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 22, height: 48, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  continueText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 0.9, color: Colors.white },
});
