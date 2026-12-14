import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Clock, Wallet } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'CancelOrder'>;

const REASONS = [
  'Ordered by mistake',
  'Found a better price',
  'Delivery taking too long',
  'Want to change the product',
  'Payment-related issue',
  'Other',
];

export const CancelOrderScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orders, cancelOrder } = useApp();
  const { contentMaxWidth } = useResponsive();
  const order = orders.find(o => o.id === route.params.orderId) || orders[0];
  const [reason, setReason] = useState(REASONS[0]);
  const [notes, setNotes] = useState('');

  if (!order) {
    return (
      <MaisonCareStatusPage
        headerSubtitle="ORDER CARE"
        eyebrow="ATELIER ARCHIVE"
        headline="No order found."
        description="Return to your orders list to manage active requests."
        careLines={['Our atelier concierge is available 24/7 for assistance.']}
        primaryLabel="RETURN TO HOME"
        onPrimaryPress={() => navigateToTab(navigation, 'Home')}
      />
    );
  }

  if (order.status === 'CANCELLED' || order.status === 'DELIVERED') {
    return (
      <MaisonCareStatusPage
        headerSubtitle="ORDER CARE"
        eyebrow={order.status}
        headline={order.status === 'CANCELLED' ? 'Already cancelled.' : 'Already delivered.'}
        description={
          order.status === 'CANCELLED'
            ? `Order ${order.id} has already been cancelled.`
            : `Order ${order.id} has been delivered. You can request a complimentary return or exchange instead.`
        }
        careLines={['Saint Roman 14-day white-glove return & exchange concierge is available.']}
        primaryLabel={order.status === 'CANCELLED' ? 'VIEW REFUND STATUS' : 'RETURN OR EXCHANGE'}
        onPrimaryPress={() =>
          navigation.replace(
            order.status === 'CANCELLED' ? 'RefundStatus' : 'ReturnExchange',
            { orderId: order.id },
          )
        }
        secondaryLabel="GO BACK"
        onSecondaryPress={() => navigation.goBack()}
      />
    );
  }

  const first = order.items[0];
  const isCod = order.paymentMethodLabel.toLowerCase().includes('cash');

  const handleConfirm = () => {
    const fullReason = notes.trim() ? `${reason} — ${notes.trim()}` : reason;
    cancelOrder(order.id, fullReason);
    navigation.replace('OrderCancelled', { orderId: order.id, refundAmount: order.total });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="Cancel Order" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.rowBetweenWrap}>
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text style={styles.heading}>Cancel Order</Text>
            <Text style={styles.orderId}>{order.id} • {order.date}</Text>
          </View>
          <View style={styles.eligPill}>
            <Text style={styles.eligText}>• ELIGIBLE</Text>
          </View>
        </View>

        {first ? (
          <View style={styles.itemCard}>
            <Image source={first.image} style={styles.thumb} resizeMode="cover" fadeDuration={0} />
            <View style={{ flex: 1 }}>
              <Text style={styles.brand}>{first.brand}</Text>
              <Text style={styles.title}>{first.title}</Text>
              <Text style={styles.meta}>Size: {first.size} • {first.color} • Qty: {first.quantity}</Text>
              <View style={[styles.rowBetween, { marginTop: 6 }]}>
                <Text style={styles.price}>₹{first.price.toLocaleString('en-IN')}</Text>
                <Text style={styles.totalMeta}>Total: ₹{order.total.toLocaleString('en-IN')}</Text>
              </View>
            </View>
          </View>
        ) : null}

        <Text style={styles.qTitle}>Why do you want to cancel?</Text>
        <Text style={styles.qSub}>Select a reason to help us refine your atelier experience</Text>

        {REASONS.map(r => {
          const active = reason === r;
          return (
            <TouchableOpacity
              key={r}
              style={[styles.reasonRow, active && styles.reasonRowActive]}
              onPress={() => setReason(r)}>
              <View style={[styles.radio, active && styles.radioActive]}>
                {active ? <View style={styles.radioDot} /> : null}
              </View>
              <Text style={styles.reasonText}>{r}</Text>
            </TouchableOpacity>
          );
        })}

        <Text style={styles.notesLabel}>Additional comments (Optional)</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Tell us more about your experience or sizing needs..."
          placeholderTextColor={Colors.textMuted}
          multiline
          style={styles.notesBox}
        />

        {/* Refund Summary */}
        <View style={styles.refundCard}>
          <View style={styles.rowBetweenWrap}>
            <Text style={styles.secHeading}>Refund Summary</Text>
            <View style={styles.fullPill}>
              <Text style={styles.fullText}>100% FULL REFUND</Text>
            </View>
          </View>
          <View style={[styles.rowBetween, { marginVertical: 10 }]}>
            <Text style={styles.refundLbl}>Total Refund Amount</Text>
            <Text style={styles.refundVal}>₹{order.total.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.methodBox}>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
              <Wallet size={15} color={Colors.textSecondary} />
              <Text style={styles.methodTitle}>Original Payment Method ({order.paymentMethodLabel})</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 6 }}>
              <Clock size={14} color={Colors.gold} />
              <Text style={styles.methodSub}>
                {isCod
                  ? 'No prepayment was charged. Cancellation completes immediately.'
                  : 'Refund will be initiated instantly and credited within 2–4 hours by your bank'}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.policyBox}>
          <Text style={styles.policyLabel}>ATELIER CANCELLATION POLICY</Text>
          <Text style={styles.policyItem}>
            • Since your order is still in atelier inspection, no cancellation fee applies.
          </Text>
          <Text style={styles.policyItem}>
            • Complimentary doorstep exchanges or fitting consultations can also be arranged via
            our concierge.
          </Text>
        </View>

        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
          <Text style={styles.confirmText}>CONFIRM CANCELLATION</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.keepBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.keepText}>Keep My Order</Text>
        </TouchableOpacity>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  heading: { fontFamily: Fonts.serif, fontSize: 25, color: Colors.textPrimary },
  orderId: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  eligPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill },
  eligText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  itemCard: { marginTop: 14, backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 12, flexDirection: 'row', gap: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border, marginBottom: 18 },
  thumb: { width: 66, height: 80, borderRadius: Radii.md },
  brand: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  title: { fontFamily: Fonts.serif, fontSize: 15.5, color: Colors.textPrimary, marginTop: 2 },
  meta: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 3 },
  price: { fontFamily: Fonts.sans, fontSize: 14.5, fontWeight: '700', color: Colors.textPrimary },
  totalMeta: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  qTitle: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary },
  qSub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, marginTop: 3, marginBottom: 12 },
  reasonRow: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  reasonRowActive: { borderColor: Colors.obsidian },
  radio: { width: 18, height: 18, borderRadius: 9, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  radioActive: { backgroundColor: Colors.obsidian },
  radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  reasonText: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary },
  notesLabel: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textSecondary, marginTop: 14, marginBottom: 8 },
  notesBox: { backgroundColor: Colors.white, borderRadius: Radii.lg, padding: 14, minHeight: 88, fontFamily: Fonts.sans, fontSize: 13, color: Colors.textPrimary, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border, marginBottom: 16 },
  refundCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border, marginBottom: 14 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary },
  fullPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  fullText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  refundLbl: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
  refundVal: { fontFamily: Fonts.serif, fontSize: 21, color: Colors.textPrimary },
  methodBox: { backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 12 },
  methodTitle: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.textPrimary, flex: 1 },
  methodSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, flex: 1, lineHeight: 16 },
  policyBox: { backgroundColor: Colors.surfacePill, borderRadius: Radii.xl, padding: 16, marginBottom: 18 },
  policyLabel: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', letterSpacing: 0.9, color: Colors.textSecondary, marginBottom: 8 },
  policyItem: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 18, marginBottom: 6 },
  confirmBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  confirmText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  keepBtn: { backgroundColor: Colors.surfaceSand, height: 48, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  keepText: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '600', color: Colors.textPrimary },
});
