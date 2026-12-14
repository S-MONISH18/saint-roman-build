import React, { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Clock, Copy, Headphones, Info, Landmark } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'RefundStatus'>;

export const RefundStatusScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orders } = useApp();
  const { contentMaxWidth } = useResponsive();
  const order = orders.find(o => o.id === route.params.orderId) || orders[0];
  const [copiedTxn, setCopiedTxn] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!order) {
    return (
      <MaisonCareStatusPage
        headerSubtitle="REFUND STATUS"
        eyebrow="SETTLEMENT ARCHIVE"
        headline="No refund dossier found."
        description="Once a return or cancellation is initiated, your settlement chronicle appears here."
        careLines={['Your Saint Roman concierge is always available to assist.']}
        primaryLabel="RETURN TO HOME"
        onPrimaryPress={() => navigateToTab(navigation, 'Home')}
      />
    );
  }

  const first = order.items[0];
  const stage = order.refundStage ?? 3;

  const handleCopyTxn = () => {
    setCopiedTxn(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiedTxn(false), 1500);
  };

  const ledger = [
    {
      title: 'Refund Requested',
      time: '11:15 AM',
      desc: 'Return & cancellation dossier submitted and verified by client concierge.',
      date: 'NOV 29, 2026',
      state: stage >= 1 ? ('done' as const) : ('active' as const),
    },
    {
      title: 'Request Approved',
      time: '11:45 AM',
      desc: 'Atelier inspection cleared. Full reimbursement authorization generated.',
      date: 'NOV 29, 2026',
      state: stage > 2 ? ('done' as const) : stage === 2 ? ('active' as const) : ('pending' as const),
    },
    {
      title: 'Refund Processing',
      time: stage > 3 ? 'Completed' : 'IN PROGRESS',
      desc: 'Transaction dispatched to banking settlement network. Processing via RBI IMPS/UPI gateway.',
      bankRef: 'BANK REF: RRN-920184719023',
      state: stage > 3 ? ('done' as const) : stage === 3 ? ('active' as const) : ('pending' as const),
    },
    {
      title: 'Refund Completed',
      time: stage >= 4 ? 'Settled' : 'TODAY BY 4 PM',
      desc: 'Funds settled and credited to your original account statement.',
      state: stage >= 4 ? ('done' as const) : ('pending' as const),
    },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="Refund Status" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.rowBetweenWrap}>
          <Text style={styles.eyebrow}>REFERENCE DOSSIER</Text>
          <Text style={styles.orderId}>{order.id}</Text>
        </View>
        <Text style={styles.reqTime}>Requested on {order.date}</Text>

        <View style={styles.card}>
          <View style={styles.rowBetweenWrap}>
            <Text style={styles.eyebrow}>TOTAL REIMBURSEMENT</Text>
            <View style={styles.grantedPill}>
              <Text style={styles.grantedText}>100% FULL REFUND GRANTED</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
            <Text style={styles.bigAmt}>₹{order.total.toLocaleString('en-IN')}</Text>
            <Text style={styles.settleLbl}>settlement value</Text>
          </View>
          <View style={styles.stageBox}>
            <Text style={styles.stageTitle}>• REFUND PROCESSING (STAGE {stage} OF 4)</Text>
            <Text style={styles.stageEta}>Expected in account by Today, 4:00 PM IST</Text>
            <Text style={styles.stageSub}>
              Amount will be credited directly to your original payment method.
            </Text>
          </View>
        </View>

        {first ? (
          <View style={styles.itemCard}>
            <Image source={first.image} style={styles.thumb} resizeMode="cover" fadeDuration={0} />
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>ATELIER RETURN</Text>
              <Text style={styles.itemTitle}>{first.title}</Text>
              <Text style={styles.itemMeta}>Size: {first.size} • {first.color} • Qty: {first.quantity}</Text>
              <Text style={styles.itemPrice}>₹{first.price.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        ) : null}

        <View style={[styles.rowBetweenWrap, { marginBottom: 10 }]}>
          <Text style={styles.secHeading}>Settlement Chronicle</Text>
          <Text style={styles.ledgerTag}>REAL-TIME LEDGER</Text>
        </View>

        <View style={styles.card}>
          {ledger.map((step, idx) => (
            <View key={step.title} style={styles.tlRow}>
              <View style={styles.tlRailCol}>
                <View
                  style={[
                    styles.tlDot,
                    step.state === 'done' && styles.tlDotDone,
                    step.state === 'active' && styles.tlDotActive,
                  ]}>
                  {step.state === 'done' ? <Check size={12} color={Colors.white} /> : null}
                  {step.state === 'active' ? <View style={styles.goldCore} /> : null}
                  {step.state === 'pending' ? <Clock size={12} color={Colors.textMuted} /> : null}
                </View>
                {idx < ledger.length - 1 ? <View style={styles.tlLine} /> : null}
              </View>
              <View style={styles.tlContent}>
                <View style={styles.rowBetweenWrap}>
                  <Text style={[styles.tlTitle, { flexShrink: 1 }]}>{step.title}</Text>
                  {step.state === 'active' ? (
                    <View style={styles.inProgPill}><Text style={styles.inProgText}>{step.time}</Text></View>
                  ) : (
                    <Text style={styles.tlTime}>{step.time}</Text>
                  )}
                </View>
                <Text style={styles.tlDesc}>{step.desc}</Text>
                {step.bankRef ? (
                  <View style={styles.bankRefPill}>
                    <Text style={styles.bankRefText}>✓ {step.bankRef}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>PAYMENT PROTOCOL</Text>
            <Landmark size={15} color={Colors.textMuted} />
          </View>
          <View style={styles.protoRow}>
            <Text style={styles.protoLbl}>Refund Destination</Text>
            <Text style={[styles.protoVal, styles.protoValFlex]} numberOfLines={1}>
              {order.paymentMethodLabel}
            </Text>
          </View>
          <View style={styles.protoRow}>
            <Text style={styles.protoLbl}>Expected Clearance</Text>
            <Text style={styles.protoVal}>Within 2–4 Hours (Instant)</Text>
          </View>
          <View style={styles.protoRow}>
            <Text style={styles.protoLbl}>Transaction ID</Text>
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}
              onPress={handleCopyTxn}>
              <Text style={styles.protoVal}>TXN-RF-8829104712</Text>
              {copiedTxn ? (
                <Check size={12} color={Colors.success} />
              ) : (
                <Copy size={12} color={Colors.textSecondary} />
              )}
            </TouchableOpacity>
          </View>
          <View style={styles.protoRow}>
            <Text style={styles.protoLbl}>Bank ARN / Ref</Text>
            <Text style={styles.protoVal}>920184719023</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Info size={16} color={Colors.textSecondary} />
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>MAISON REIMBURSEMENT PROTOCOL</Text>
            <Text style={styles.infoCopy}>
              UPI and Net Banking refunds are credited within 2 to 4 hours of gateway release. For
              Credit or Debit Cards, your issuing bank may take 3 to 5 business days to reflect on
              your statement.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.detailsBtn}
          onPress={() => navigation.navigate('OrderDetails', { orderId: order.id })}>
          <Text style={styles.detailsBtnText}>VIEW ORDER DETAILS →</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.conciergeRow} onPress={() => navigation.navigate('HelpSupport')}>
          <Headphones size={15} color={Colors.textSecondary} />
          <Text style={styles.conciergeText}>NEED HELP? CONTACT 24/7 ATELIER CONCIERGE</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.9, fontWeight: '700', color: Colors.textMuted },
  orderId: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  reqTime: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 3, marginBottom: 14 },
  card: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 16, marginBottom: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  grantedPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  grantedText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  bigAmt: { fontFamily: Fonts.serif, fontSize: 30, color: Colors.textPrimary },
  settleLbl: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textMuted },
  stageBox: { marginTop: 12, backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 12 },
  stageTitle: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold, marginBottom: 4 },
  stageEta: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  stageSub: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 3, lineHeight: 17 },
  itemCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 12, flexDirection: 'row', gap: 12, marginBottom: 18, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  thumb: { width: 62, height: 74, borderRadius: Radii.sm },
  itemTitle: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary, marginTop: 2 },
  itemMeta: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 3 },
  itemPrice: { fontFamily: Fonts.sans, fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginTop: 5 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary },
  ledgerTag: { fontFamily: Fonts.sans, fontSize: 9.5, color: Colors.textMuted },
  tlRow: { flexDirection: 'row', gap: 12 },
  tlRailCol: { alignItems: 'center', width: 24 },
  tlDot: { width: 22, height: 22, borderRadius: 11, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center' },
  tlDotDone: { backgroundColor: Colors.obsidian },
  tlDotActive: { backgroundColor: Colors.white, borderWidth: 2, borderColor: Colors.gold },
  goldCore: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.gold },
  tlLine: { width: 1.5, flex: 1, minHeight: 24, backgroundColor: Colors.borderStrong, marginVertical: 4 },
  tlContent: { flex: 1, paddingBottom: 14 },
  tlTitle: { fontFamily: Fonts.serif, fontSize: 15.5, color: Colors.textPrimary },
  inProgPill: { backgroundColor: Colors.obsidian, paddingHorizontal: 8, paddingVertical: 2, borderRadius: Radii.pill },
  inProgText: { fontFamily: Fonts.sans, fontSize: 8.5, fontWeight: '700', color: Colors.white },
  tlTime: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textMuted },
  tlDesc: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginTop: 4 },
  bankRefPill: { marginTop: 8, backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill, alignSelf: 'flex-start' },
  bankRefText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  protoRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginTop: 10 },
  protoLbl: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  protoVal: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  protoValFlex: { flexShrink: 1, textAlign: 'right' },
  infoCard: { backgroundColor: Colors.surfacePill, borderRadius: Radii.xl, padding: 14, flexDirection: 'row', gap: 10, marginBottom: 18 },
  infoCopy: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, lineHeight: 17, marginTop: 4 },
  detailsBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  detailsBtnText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  conciergeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 8 },
  conciergeText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.textSecondary },
});
