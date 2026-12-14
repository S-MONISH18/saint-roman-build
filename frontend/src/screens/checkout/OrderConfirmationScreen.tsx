import React, { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, CheckCircle2, Copy, Headphones, MapPin, ShieldCheck, Wallet } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderConfirmation'>;

export const OrderConfirmationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orders } = useApp();
  const { contentMaxWidth } = useResponsive();
  const order = orders.find(o => o.id === route.params.orderId) || orders[0];
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!order) {
    return (
      <MaisonCareStatusPage
        headerSubtitle="ORDER STATUS"
        eyebrow="ATELIER ARCHIVE"
        headline="No order found."
        description="Return to your home atelier to continue exploring our seasonal collections."
        careLines={['Your Saint Roman concierge is always available to assist.']}
        primaryLabel="RETURN TO HOME"
        onPrimaryPress={() => navigateToTab(navigation, 'Home')}
      />
    );
  }

  const handleCopy = () => {
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader
        variant="close"
        subtitle="SAINT ROMAN"
        showSearch={false}
        showBell={false}
        showBag={false}
        onBackPress={() => navigateToTab(navigation, 'Home')}
      />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.center}>
          <View style={styles.checkRing}>
            <View style={styles.checkInner}>
              <Check size={20} color={Colors.gold} strokeWidth={2.5} />
            </View>
          </View>
          <Text style={styles.eyebrow}>COUTURE ACQUISITION</Text>
          <Text style={styles.heading}>Order Confirmed!</Text>
          <Text style={styles.sub}>
            Thank you for shopping with Saint Roman. Your bespoke atelier order has been placed
            successfully.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.cardLabel}>ORDER IDENTIFICATION</Text>
              <Text style={styles.orderId}>{order.id}</Text>
            </View>
            <TouchableOpacity style={styles.copyPill} onPress={handleCopy}>
              {copied ? (
                <Check size={12} color={Colors.success} />
              ) : (
                <Copy size={12} color={Colors.textPrimary} />
              )}
              <Text style={styles.copyText}>{copied ? 'COPIED' : 'COPY'}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.dossierNote}>
            • Placed today • Digital dispatch dossier sent via SMS & Email
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>ESTIMATED ARRIVAL</Text>
            <View style={styles.whiteGlovePill}>
              <Text style={styles.whiteGloveText}>WHITE GLOVE</Text>
            </View>
          </View>
          <Text style={styles.arrivalDate}>{order.estimatedArrival}</Text>
          <Text style={styles.arrivalTime}>Courier: {order.courierName}</Text>
          <View style={styles.stageRow}>
            <Text style={styles.stageActive} numberOfLines={1}>1. CONFIRMED</Text>
            <Text style={styles.stageText} numberOfLines={1}>2. ATELIER PREP</Text>
            <Text style={styles.stageMuted} numberOfLines={1}>3. VALET EN ROUTE</Text>
          </View>
          <View style={styles.progTrack}>
            <View style={styles.progBar} />
          </View>
          <Text style={styles.transitNote}>
            Climate-regulated archival transit with signature seal
          </Text>
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.cardLabel}>ORDERED PIECES ({order.items.length} ITEMS)</Text>
          <Text style={styles.authTag}>GUARANTEED AUTHENTIC</Text>
        </View>
        {order.items.map((it, idx) => (
          <View key={idx} style={styles.itemCard}>
            <Image source={it.image} style={styles.itemImg} resizeMode="cover" fadeDuration={0} />
            <View style={{ flex: 1 }}>
              <Text style={styles.itemBrand}>{it.brand}</Text>
              <Text style={styles.itemTitle}>{it.title}</Text>
              <Text style={styles.itemMeta}>
                Size {it.size} • {it.color} • Qty {it.quantity}
              </Text>
              <Text style={styles.itemPrice}>₹{it.price.toLocaleString('en-IN')}</Text>
            </View>
          </View>
        ))}

        <View style={[styles.card, styles.rowBetween]}>
          <View>
            <Text style={styles.cardLabel}>TOTAL SETTLEMENT</Text>
            <Text style={styles.taxNote}>Taxes & Valet Courier Included</Text>
          </View>
          <Text style={styles.totalAmt}>₹{order.total.toLocaleString('en-IN')}</Text>
        </View>

        <View style={styles.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <MapPin size={14} color={Colors.gold} />
            <Text style={styles.cardLabel}>DELIVERY DESTINATION</Text>
          </View>
          <Text style={styles.destName}>{order.address.name}</Text>
          <Text style={styles.destPhone}>{order.address.phone}</Text>
          <Text style={styles.destBody}>
            {order.address.house}, {order.address.street}, {order.address.city},{' '}
            {order.address.state} — {order.address.postalCode}
          </Text>
          <View style={styles.sealRow}>
            <ShieldCheck size={13} color={Colors.gold} />
            <Text style={styles.sealText}>WAX SEAL SIGNET & PRIVATE PACKAGING</Text>
          </View>
        </View>

        <View style={[styles.card, styles.rowBetween]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, paddingRight: 10 }}>
            <Wallet size={17} color={Colors.textSecondary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.cardLabel}>PAYMENT MODE</Text>
              <Text style={styles.payMode} numberOfLines={1}>{order.paymentMethodLabel}</Text>
              <Text style={styles.taxNote}>RBI Authorized • Instant Clearance</Text>
            </View>
          </View>
          <CheckCircle2 size={18} color={Colors.gold} />
        </View>

        <TouchableOpacity
          style={styles.advisorBox}
          onPress={() => navigation.navigate('HelpSupport')}>
          <View style={styles.advisorCircle}>
            <Headphones size={16} color={Colors.textPrimary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardLabel}>PERSONAL ATELIER ADVISOR</Text>
            <Text style={styles.advisorCopy}>
              Need size alterations or timed private handoff?
            </Text>
            <Text style={styles.contactLink}>CONTACT CONCIERGE {'>'}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.trackBtn}
          onPress={() => navigation.navigate('TrackOrder', { orderId: order.id })}>
          <Text style={styles.trackBtnText}>TRACK MY ORDER →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.contBtn}
          onPress={() => navigateToTab(navigation, 'Home')}>
          <Text style={styles.contText}>CONTINUE SHOPPING</Text>
        </TouchableOpacity>
        <AtelierFooter marginHorizontal={0} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  brand: { fontFamily: Fonts.serif, fontSize: 16, letterSpacing: 2, color: Colors.textPrimary },
  scroll: { paddingHorizontal: 16, paddingBottom: 34 },
  center: { alignItems: 'center', marginBottom: 18 },
  checkRing: { width: 64, height: 64, borderRadius: 32, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  checkInner: { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1.2, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 28, color: Colors.textPrimary, marginTop: 4 },
  sub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, textAlign: 'center', lineHeight: 18, marginTop: 6, paddingHorizontal: 16 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardLabel: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.9, fontWeight: '700', color: Colors.textMuted },
  orderId: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary, marginTop: 2 },
  copyPill: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: Colors.surfacePill, paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radii.pill },
  copyText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  dossierNote: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 8 },
  whiteGlovePill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 9, paddingVertical: 3, borderRadius: Radii.pill },
  whiteGloveText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  arrivalDate: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary, marginTop: 6 },
  arrivalTime: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginBottom: 10 },
  stageRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6, marginBottom: 6 },
  stageActive: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.textPrimary },
  stageText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '600', color: Colors.textSecondary },
  stageMuted: { fontFamily: Fonts.sans, fontSize: 9, color: Colors.textMuted },
  progTrack: { height: 4, borderRadius: 2, backgroundColor: Colors.surfaceSand, overflow: 'hidden', marginBottom: 10 },
  progBar: { width: '55%', height: '100%', backgroundColor: Colors.obsidian },
  transitNote: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  authTag: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textPrimary },
  itemCard: {
    marginTop: 8,
    marginBottom: 10,
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 12,
    flexDirection: 'row',
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  itemImg: { width: 64, height: 76, borderRadius: Radii.sm },
  itemBrand: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  itemTitle: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary, marginTop: 2 },
  itemMeta: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 3 },
  itemPrice: { fontFamily: Fonts.sans, fontSize: 14.5, fontWeight: '700', color: Colors.textPrimary, marginTop: 5 },
  taxNote: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  totalAmt: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.textPrimary },
  destName: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary },
  destPhone: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  destBody: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginTop: 4 },
  sealRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 },
  sealText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  payMode: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginTop: 2 },
  advisorBox: {
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.xl,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 18,
  },
  advisorCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  advisorCopy: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 3 },
  contactLink: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary, marginTop: 4 },
  trackBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  trackBtnText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1.2, color: Colors.white },
  contBtn: { alignItems: 'center', paddingVertical: 12 },
  contText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 1, color: Colors.textPrimary },
});
