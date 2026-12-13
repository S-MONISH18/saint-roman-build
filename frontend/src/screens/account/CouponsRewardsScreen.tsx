import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { COUPONS } from '../../data/catalog';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { navigateToDepartment } from '../../utils/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'CouponsRewards'>;

export const CouponsRewardsScreen: React.FC<Props> = ({ navigation }) => {
  const { applyPromoCode } = useApp();

  const handleSelectCoupon = (code: string) => {
    applyPromoCode(code);
    navigation.navigate('Cart');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <AtelierHeader variant="minimal" subtitle="MAISON PRIVILEGE" />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>YOUR MAISON PRIVILEGES</Text>
        <Text style={styles.heading}>Coupons & rewards</Text>
        <Text style={styles.sub}>Your next atelier discovery, with a little extra.</Text>

        <View style={styles.balanceCard}>
          <Text style={styles.balLabel}>AVAILABLE BENEFITS</Text>
          <Text style={styles.balAmt}>₹1,500</Text>
          <Text style={styles.balSub}>Across your available courtesy vouchers</Text>
        </View>

        {COUPONS.slice(0, 2).map(c => (
          <TouchableOpacity
            key={c.code}
            style={styles.voucherCard}
            activeOpacity={0.88}
            onPress={() => handleSelectCoupon(c.code)}>
            <Text style={styles.voucherTitle}>{c.discountText}</Text>
            <Text style={styles.voucherCode}>{c.code}</Text>
            <Text style={styles.voucherDesc}>{c.description}</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.note}>
          Select a voucher to return to your bag. Eligibility is confirmed at checkout; offers
          cannot be combined.
        </Text>

        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() => navigateToDepartment(navigation, 'OFFER')}>
          <Text style={styles.ctaText}>EXPLORE OFFERS</Text>
        </TouchableOpacity>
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
  voucherCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 20, marginBottom: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  voucherTitle: { fontFamily: Fonts.serif, fontSize: 24, color: Colors.textPrimary },
  voucherCode: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1.1, color: Colors.gold, marginTop: 6, marginBottom: 8 },
  voucherDesc: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
  note: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 18, marginTop: 6, marginBottom: 22 },
  ctaBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  ctaText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1.2, color: Colors.white },
});
