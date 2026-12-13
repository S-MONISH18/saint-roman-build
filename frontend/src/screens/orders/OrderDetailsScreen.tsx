import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Award, Check, FileText, Headphones, MapPin, ShieldCheck } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderDetails'>;

export const OrderDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orders } = useApp();
  const order = orders.find(o => o.id === route.params.orderId) || orders[0];

  const isDelivered = order.status === 'DELIVERED';
  const isCancelled = order.status === 'CANCELLED';

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <AtelierHeader variant="back" title="Order Details" showSearch={false} showBell={false} showBag={false} showAccount />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.eyebrow}>ORDER DOSSIER</Text>
              <Text style={styles.orderId}>{order.id}</Text>
            </View>
            <TouchableOpacity style={styles.invoicePill}>
              <FileText size={12} color={Colors.textPrimary} />
              <Text style={styles.invoiceText}>Invoice</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.dateText}>Placed on {order.date}</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>• {order.status}</Text>
          </View>
          <Text style={styles.piecesMeta}>{order.items.length} Atelier Pieces</Text>
        </View>

        {/* Delivery Journey */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.secHeading}>Delivery Journey</Text>
            <Text style={styles.transitTag}>IN TRANSIT SOON</Text>
          </View>

          <View style={styles.timelineRow}>
            {[
              { label: 'Confirmed', sub: 'Nov 28, 4:25 PM', done: true },
              { label: 'Processing', sub: 'Nov 29, 10:00 AM', active: !isDelivered && !isCancelled, done: isDelivered },
              { label: 'Shipped', sub: 'Estimated', done: isDelivered },
              { label: 'Delivered', sub: 'Nov 29, 6 PM', done: isDelivered },
            ].map(step => (
              <View key={step.label} style={styles.stepCol}>
                <View style={[styles.stepCircle, step.done && styles.stepCircleDone, step.active && styles.stepCircleActive]}>
                  {step.done ? <Check size={12} color={Colors.white} /> : null}
                  {step.active ? <View style={styles.activeInnerDot} /> : null}
                </View>
                <Text style={styles.stepName}>{step.label}</Text>
                <Text style={styles.stepSub}>{step.sub}</Text>
              </View>
            ))}
          </View>

          <View style={styles.courierCard}>
            <Award size={17} color={Colors.gold} />
            <View style={{ flex: 1 }}>
              <Text style={styles.courierTitle}>Estimated Delivery: {order.estimatedArrival}</Text>
              <Text style={styles.courierSub}>
                Courier: {order.courierName} (#{order.awb})
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.secHeading}>Atelier Pieces ({order.items.length} Items)</Text>
          <Text style={styles.careGuarantee}>Care Guaranteed</Text>
        </View>

        {order.items.map((it, idx) => (
          <View key={idx} style={styles.pieceCard}>
            <Image source={it.image} style={styles.pieceImg} resizeMode="cover" />
            <View style={{ flex: 1 }}>
              <Text style={styles.brand}>{it.brand}</Text>
              <Text style={styles.pieceTitle}>{it.title}</Text>
              <Text style={styles.pieceMeta}>Color: {it.color} • Qty: {it.quantity}</Text>
              {it.badge ? (
                <View style={styles.badgeBox}><Text style={styles.badgeTxt}>{it.badge}</Text></View>
              ) : null}
              <Text style={styles.piecePrice}>₹{it.price.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        ))}

        {/* Delivery Coordinates */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.secHeading}>Delivery Coordinates</Text>
            <MapPin size={15} color={Colors.textMuted} />
          </View>
          <Text style={styles.addrName}>{order.address.name}  {order.address.phone}</Text>
          <Text style={styles.addrBody}>
            {order.address.house}, {order.address.street}, {order.address.city}, {order.address.state} — {order.address.postalCode}
          </Text>
          <View style={styles.noteStrip}>
            <ShieldCheck size={14} color={Colors.gold} />
            <Text style={styles.noteStripText}>White-glove lobby handoff preferred • Climate-regulated packaging</Text>
          </View>
        </View>

        {/* Payment Protocol */}
        <View style={styles.card}>
          <Text style={styles.secHeading}>Payment Protocol</Text>
          <View style={[styles.rowBetween, { marginTop: 10 }]}>
            <Text style={styles.payTitle}>{order.paymentMethodLabel}</Text>
            <Text style={styles.paidBadge}>✓ Paid</Text>
          </View>
          <Text style={styles.txnText}>Transaction ID: {order.transactionId}</Text>
        </View>

        {/* Transparent Calibration */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.secHeading}>Transparent Calibration</Text>
            <Text style={styles.inrTag}>INR BREAKDOWN</Text>
          </View>
          <View style={styles.sumRow}><Text style={styles.sumLbl}>Item Subtotal</Text><Text style={styles.sumVal}>₹{order.subtotal.toLocaleString('en-IN')}</Text></View>
          <View style={styles.sumRow}><Text style={styles.sumLbl}>Atelier Privilege</Text><Text style={styles.sumGold}>-₹{order.discount.toLocaleString('en-IN')}</Text></View>
          <View style={styles.sumRow}><Text style={styles.sumLbl}>Express Valet Delivery</Text><Text style={styles.sumVal}>₹{order.deliveryFee}</Text></View>
          <View style={styles.divider} />
          <View style={styles.rowBetween}>
            <Text style={styles.totalTitle}>Total Calibration</Text>
            <Text style={styles.totalVal}>₹{order.total.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.trackBtn}
          onPress={() => navigation.navigate('TrackOrder', { orderId: order.id })}>
          <Text style={styles.trackText}>TRACK LIVE CONCIERGE →</Text>
        </TouchableOpacity>

        {isDelivered ? (
          <TouchableOpacity
            style={styles.outlineBtn}
            onPress={() => navigation.navigate('ReturnExchange', { orderId: order.id })}>
            <Text style={styles.outlineText}>REQUEST RETURN OR EXCHANGE</Text>
          </TouchableOpacity>
        ) : !isCancelled ? (
          <View style={styles.cancelBox}>
            <Text style={styles.cancelNote}>
              Eligible for complimentary cancellation until Atelier Dispatch
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('CancelOrder', { orderId: order.id })}>
              <Text style={styles.cancelLink}>CANCEL ATELIER ORDER</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.outlineBtn}
            onPress={() => navigation.navigate('RefundStatus', { orderId: order.id })}>
            <Text style={styles.outlineText}>VIEW REFUND STATUS</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.conciergeRow} onPress={() => navigation.navigate('HelpSupport')}>
          <Headphones size={15} color={Colors.textSecondary} />
          <Text style={styles.conciergeText}>Inquire with Saint Roman</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  card: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 16, marginBottom: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.9, color: Colors.textMuted },
  orderId: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary, marginTop: 2 },
  invoicePill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: Colors.surfacePill, paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radii.pill },
  invoiceText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  dateText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 4 },
  statusBadge: { alignSelf: 'flex-start', backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill, marginTop: 10 },
  statusText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  piecesMeta: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 8 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary },
  transitTag: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  timelineRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 16 },
  stepCol: { alignItems: 'center', flex: 1 },
  stepCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  stepCircleDone: { backgroundColor: Colors.obsidian },
  stepCircleActive: { backgroundColor: Colors.obsidian, borderWidth: 3, borderColor: Colors.surfaceSand },
  activeInnerDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.white },
  stepName: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  stepSub: { fontFamily: Fonts.sans, fontSize: 9, color: Colors.textMuted, textAlign: 'center', marginTop: 2 },
  courierCard: { backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 12, flexDirection: 'row', gap: 10, alignItems: 'center' },
  courierTitle: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  courierSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  careGuarantee: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.gold },
  pieceCard: { marginTop: 10, marginBottom: 12, backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 12, flexDirection: 'row', gap: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  pieceImg: { width: 72, height: 88, borderRadius: Radii.md },
  brand: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  pieceTitle: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary, marginTop: 2 },
  pieceMeta: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 3 },
  badgeBox: { alignSelf: 'flex-start', backgroundColor: Colors.surfaceSand, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 5, marginTop: 6 },
  badgeTxt: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '600', color: Colors.textPrimary },
  piecePrice: { fontFamily: Fonts.sans, fontSize: 14.5, fontWeight: '700', color: Colors.textPrimary, marginTop: 6 },
  addrName: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary, marginTop: 8 },
  addrBody: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginTop: 4 },
  noteStrip: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  noteStripText: { flex: 1, fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary },
  payTitle: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary },
  paidBadge: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.gold },
  txnText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textMuted, marginTop: 6 },
  inrTag: { fontFamily: Fonts.sans, fontSize: 9.5, color: Colors.textMuted },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  sumLbl: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  sumVal: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  sumGold: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.gold },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: Colors.border, marginVertical: 10 },
  totalTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  totalVal: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.textPrimary },
  trackBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  trackText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  outlineBtn: { backgroundColor: Colors.surfaceSand, height: 48, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  outlineText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textPrimary },
  cancelBox: { backgroundColor: Colors.surfacePill, borderRadius: Radii.xl, padding: 16, alignItems: 'center', marginBottom: 14 },
  cancelNote: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, textAlign: 'center', marginBottom: 8 },
  cancelLink: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.danger, textDecorationLine: 'underline' },
  conciergeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 8 },
  conciergeText: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
});
