import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { COUPONS } from '../../data/catalog';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToDepartment } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'CouponsRewards'>;

export const CouponsRewardsScreen: React.FC<Props> = ({ navigation }) => {
  const { applyPromoCode, appliedPromoCode, cartItems } = useApp();
  const { contentMaxWidth, horizontalPadding } = useResponsive();
  const [feedback, setFeedback] = useState<{ text: string; isError: boolean } | null>(null);

  const handleSelectCoupon = (code: string) => {
    if (appliedPromoCode === code) {
      applyPromoCode(null);
      setFeedback({ text: `${code} removed from your bag.`, isError: false });
      return;
    }
    const res = applyPromoCode(code);
    if (!res.ok) {
      setFeedback({ text: res.message, isError: true });
      return;
    }
    if (cartItems.length > 0) {
      setFeedback(null);
      navigation.navigate('Cart');
    } else {
      setFeedback({
        text: `${res.message} Add an atelier piece to your bag to redeem at checkout.`,
        isError: false,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="minimal" subtitle="MAISON PRIVILEGE" />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <Text style={styles.eyebrow}>YOUR MAISON PRIVILEGES</Text>
        <Text style={styles.heading}>Coupons & rewards</Text>
        <Text style={styles.sub}>Your next atelier discovery, with a little extra.</Text>

        <View style={styles.balanceCard}>
          <Text style={styles.balLabel}>AVAILABLE BENEFITS</Text>
          <Text style={styles.balAmt}>₹1,500</Text>
          <Text style={styles.balSub}>Across {COUPONS.length} available courtesy vouchers</Text>
        </View>

        <SmoothTransitionView transitionKey={feedback?.text || 'none'}>
          {feedback ? (
            <View style={[styles.feedbackBox, feedback.isError && styles.feedbackBoxErr]}>
              <Text style={[styles.feedbackText, feedback.isError && styles.feedbackTextErr]}>
                {feedback.text}
              </Text>
            </View>
          ) : null}
        </SmoothTransitionView>

        {COUPONS.map(c => {
          const active = appliedPromoCode === c.code;
          return (
            <TouchableOpacity
              key={c.code}
              style={[styles.voucherCard, active && styles.voucherCardActive]}
              activeOpacity={0.88}
              onPress={() => handleSelectCoupon(c.code)}>
              <View style={styles.voucherHeader}>
                <Text style={styles.voucherTitle}>{c.discountText}</Text>
                {active ? (
                  <View style={styles.activePill}>
                    <Text style={styles.activePillText}>ACTIVE</Text>
                  </View>
                ) : null}
              </View>
              <Text style={styles.voucherCode}>{c.code}</Text>
              <Text style={styles.voucherDesc}>{c.description}</Text>
            </TouchableOpacity>
          );
        })}

        <Text style={styles.note}>
          Select a voucher to apply it to your bag. Eligibility is confirmed at checkout; offers
          cannot be combined.
        </Text>

        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() => navigateToDepartment(navigation, 'OFFER')}>
          <Text style={styles.ctaText}>EXPLORE OFFERS</Text>
        </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 20, paddingBottom: 34 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1.3, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 30, color: Colors.textPrimary, marginTop: 6 },
  sub: { fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textSecondary, marginTop: 4, marginBottom: 20 },
  balanceCard: { backgroundColor: Colors.surfaceSand, borderRadius: Radii.xl, padding: 20, marginBottom: 16 },
  balLabel: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1.1, fontWeight: '700', color: Colors.gold },
  balAmt: { fontFamily: Fonts.serif, fontSize: 36, color: Colors.textPrimary, marginVertical: 6 },
  balSub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
  feedbackBox: { backgroundColor: Colors.surfaceSand, borderRadius: Radii.lg, padding: 12, marginBottom: 14 },
  feedbackBoxErr: { backgroundColor: Colors.dangerBg },
  feedbackText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary, lineHeight: 17 },
  feedbackTextErr: { color: Colors.danger },
  voucherCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 20, marginBottom: 14, borderWidth: 1, borderColor: Colors.border },
  voucherCardActive: { borderColor: Colors.obsidian, borderWidth: 1.5 },
  voucherHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  voucherTitle: { fontFamily: Fonts.serif, fontSize: 24, color: Colors.textPrimary, flexShrink: 1 },
  activePill: { backgroundColor: Colors.obsidian, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  activePillText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', letterSpacing: 0.7, color: Colors.white },
  voucherCode: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1.1, color: Colors.gold, marginTop: 6, marginBottom: 8 },
  voucherDesc: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
  note: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 18, marginTop: 6, marginBottom: 22 },
  ctaBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  ctaText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1.2, color: Colors.white },
});
