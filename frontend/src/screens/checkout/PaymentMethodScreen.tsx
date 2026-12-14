import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Award, CreditCard, Landmark, Truck, Wallet } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { CheckoutStepsBar } from '../../components/CheckoutStepsBar';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'PaymentMethod'>;

export const PaymentMethodScreen: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { contentMaxWidth, getScaledHeight } = useResponsive();
  const { cartItems, cartTotals, deliverySpeed, placeOrder, setActiveLegalModal } = useApp();
  const [method, setMethod] = useState<'upi' | 'card' | 'netbanking' | 'wallet' | 'arrival'>('upi');
  const [vpa, setVpa] = useState('aadhavan@oksbi');
  const [verified, setVerified] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const promiseImgHeight = getScaledHeight(115, 0.2);

  const handlePayNow = () => {
    if (cartItems.length === 0) {
      navigation.navigate('Cart');
      return;
    }
    if (method === 'upi' && !vpa.trim()) {
      setErrorMsg('Please enter a valid UPI Virtual Address.');
      return;
    }
    setErrorMsg(null);
    const order = placeOrder(method === 'upi' ? `UPI • ${vpa.trim()}` : method.toUpperCase());
    navigation.replace('OrderConfirmation', { orderId: order.id });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader
        variant="back"
        subtitle="SAINT ROMAN"
        showSearch={false}
        showBell={false}
        showBag={false}
        showAccount
      />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <CheckoutStepsBar currentStep={3} />
        <Text style={styles.heading}>Payment Method</Text>
        <Text style={styles.subCity}>Choose how you want to pay</Text>

        {/* Total Payable Card */}
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>TOTAL PAYABLE</Text>
          <Text style={styles.totalBig}>₹{cartTotals.totalPayable.toLocaleString('en-IN')}</Text>
          <View style={styles.creationsRow}>
            <Image source={Images.menProdSlimTrousers} style={styles.tinyImg} resizeMode="cover" fadeDuration={0} />
            <View style={{ flex: 1 }}>
              <Text style={styles.creationsTitle}>{cartTotals.itemCount} Atelier Creations</Text>
              <Text style={styles.creationsSub} numberOfLines={2}>
                {deliverySpeed === 'standard'
                  ? 'Standard Tracked'
                  : deliverySpeed === 'sameday'
                  ? 'Same-Day Valet'
                  : 'Express Valet Delivery'}
                {cartTotals.promoDiscount > 0
                  ? ` • ₹${cartTotals.promoDiscount.toLocaleString('en-IN')} Courtesy Included`
                  : ''}
              </Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('OrderSummary')}>
              <Text style={styles.detailsLink}>DETAILS</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* UPI */}
        <TouchableOpacity
          style={[styles.payCard, method === 'upi' && styles.payCardActive]}
          onPress={() => setMethod('upi')}>
          <View style={styles.rowBetween}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, paddingRight: 8 }}>
              <View style={[styles.radio, method === 'upi' && styles.radioActive]}>
                {method === 'upi' ? <View style={styles.radioDot} /> : null}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.payTitle}>UPI / Instant Transfer</Text>
                <Text style={styles.paySub}>Google Pay, PhonePe, Paytm, BHIM & any VPAs</Text>
              </View>
            </View>
            <View style={styles.instantBadge}>
              <Text style={styles.instantText}>Instant</Text>
            </View>
          </View>

          <View style={styles.appsRow}>
            {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(a => (
              <View key={a} style={styles.appChip}>
                <Text style={styles.appChipText}>{a}</Text>
              </View>
            ))}
          </View>

          {method === 'upi' ? (
            <SmoothTransitionView transitionKey="upiVpa" animateOnMount duration={160} style={styles.vpaBox}>
              <Text style={styles.vpaLabel}>REGISTERED VIRTUAL ADDRESS</Text>
              <View style={styles.vpaRow}>
                <TextInput
                  value={vpa}
                  onChangeText={t => {
                    setVpa(t);
                    setVerified(false);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  style={styles.vpaInput}
                />
                <TouchableOpacity
                  style={styles.verifyBtn}
                  onPress={() => {
                    if (vpa.trim().includes('@')) {
                      setVerified(true);
                      setErrorMsg(null);
                    } else {
                      setErrorMsg('Enter a valid UPI ID (e.g. name@bank).');
                    }
                  }}>
                  <Text style={styles.verifyText}>VERIFY</Text>
                </TouchableOpacity>
              </View>
              {verified ? (
                <Text style={styles.verifiedText}>
                  ✓ Verified: Aadhavan K. (State Bank of India)
                </Text>
              ) : null}
            </SmoothTransitionView>
          ) : null}
          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}
        </TouchableOpacity>

        {[
          { id: 'card' as const, title: 'Credit / Debit Card', sub: 'Visa, Mastercard, American Express, RuPay', icon: CreditCard },
          { id: 'netbanking' as const, title: 'Net Banking', sub: 'All Premier Indian institutions supported', icon: Landmark },
          { id: 'wallet' as const, title: 'Digital Wallets', sub: 'Paytm Wallet, Amazon Pay, PhonePe Wallet', icon: Wallet },
          { id: 'arrival' as const, title: 'Pay on White-Glove Arrival', sub: 'Cash or Contactless QR payment upon home inspection', icon: Truck },
        ].map(pm => (
          <TouchableOpacity
            key={pm.id}
            style={[styles.payCard, method === pm.id && styles.payCardActive]}
            onPress={() => {
              setMethod(pm.id);
              if (errorMsg) setErrorMsg(null);
            }}>
            <View style={styles.rowBetween}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                <View style={[styles.radio, method === pm.id && styles.radioActive]}>
                  {method === pm.id ? <View style={styles.radioDot} /> : null}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.payTitle}>{pm.title}</Text>
                  <Text style={styles.paySub}>{pm.sub}</Text>
                </View>
              </View>
              <pm.icon size={18} color={Colors.textMuted} />
            </View>
          </TouchableOpacity>
        ))}

        {/* Atelier Promise Card */}
        <View style={styles.promiseCard}>
          <Image source={Images.atelierWorkshop} style={[styles.promiseImg, { height: promiseImgHeight }]} resizeMode="cover" fadeDuration={0} />
          <View style={{ padding: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <Award size={14} color={Colors.gold} />
              <Text style={styles.promiseLabel}>CLIENT CONCIERGE PROMISE</Text>
            </View>
            <Text style={styles.promiseCopy}>
              Each parcel is hand-sealed with the Saint Roman wax signet and escorted under constant
              climate regulation.
            </Text>
          </View>
        </View>

        <Text style={styles.legalText}>
          By clicking Pay Now, you authorize Saint Roman to finalize your bespoke transaction under
          our{' '}
          <Text style={{ fontWeight: '700' }} onPress={() => setActiveLegalModal('terms')}>
            Client Charter
          </Text>
          .
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('PaymentUnsuccessful')}>
          <Text style={styles.troubleLink}>Payment not completing?</Text>
        </TouchableOpacity>
        <AtelierFooter marginHorizontal={0} />
      </MobileFormView>

      <View
        style={[
          styles.stickyFooter,
          { paddingBottom: Math.max(12, insets.bottom) },
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={styles.totalLabel}>TOTAL DUE</Text>
          <Text style={styles.footerVal}>₹{cartTotals.totalPayable.toLocaleString('en-IN')}</Text>
        </View>
        <TouchableOpacity style={styles.payBtn} onPress={handlePayNow}>
          <Text style={styles.payBtnText} maxFontSizeMultiplier={1.1}>PAY NOW →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 24 },
  step: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, fontWeight: '700', color: Colors.gold, textAlign: 'center' },
  heading: { fontFamily: Fonts.serif, fontSize: 27, color: Colors.textPrimary, textAlign: 'center', marginTop: 4 },
  subCity: { fontFamily: Fonts.sans, fontSize: 10.5, letterSpacing: 1.4, color: Colors.textMuted, textAlign: 'center', marginBottom: 16 },
  totalCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 16, marginBottom: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  totalLabel: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.9, color: Colors.textMuted },
  totalBig: { fontFamily: Fonts.serif, fontSize: 28, color: Colors.textPrimary, marginTop: 4, marginBottom: 12 },
  creationsRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 10 },
  tinyImg: { width: 38, height: 38, borderRadius: 6 },
  creationsTitle: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  creationsSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary },
  detailsLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary, textDecorationLine: 'underline' },
  payCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: Colors.border },
  payCardActive: { borderColor: Colors.obsidian },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  radio: { width: 18, height: 18, borderRadius: 9, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  radioActive: { backgroundColor: Colors.obsidian },
  radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  payTitle: { fontFamily: Fonts.serif, fontSize: 16.5, color: Colors.textPrimary },
  paySub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  instantBadge: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 9, paddingVertical: 4, borderRadius: Radii.pill },
  instantText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  appsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  appChip: { backgroundColor: Colors.surfacePill, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  appChipText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  vpaBox: { marginTop: 12, backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 12 },
  vpaLabel: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.9, color: Colors.textMuted, marginBottom: 8 },
  vpaRow: { flexDirection: 'row', gap: 8 },
  vpaInput: { flex: 1, backgroundColor: Colors.white, borderRadius: Radii.pill, paddingHorizontal: 14, height: 40, fontFamily: Fonts.sans, fontSize: 13, color: Colors.textPrimary },
  verifyBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 16, borderRadius: Radii.pill, justifyContent: 'center' },
  verifyText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.white },
  verifiedText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.gold, marginTop: 8 },
  promiseCard: { marginTop: 8, backgroundColor: Colors.white, borderRadius: Radii.xl, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  promiseImg: { width: '100%', height: 115 },
  promiseLabel: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', letterSpacing: 0.9, color: Colors.gold },
  promiseCopy: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17 },
  legalText: { textAlign: 'center', fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, lineHeight: 17, marginTop: 16, paddingHorizontal: 14 },
  troubleLink: { textAlign: 'center', fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.gold, marginTop: 8 },
  stickyFooter: { backgroundColor: Colors.white, paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: Colors.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerVal: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary },
  payBtn: { backgroundColor: Colors.obsidian, paddingHorizontal: 28, height: 48, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  payBtnText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  errorText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.danger, fontWeight: '600', marginTop: 8 },
});
