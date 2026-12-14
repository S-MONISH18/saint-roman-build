import React, { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Copy, Headphones, MapPin, Plane, Truck } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'TrackOrder'>;

export const TrackOrderScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orders } = useApp();
  const { contentMaxWidth } = useResponsive();
  const order = orders.find(o => o.id === route.params.orderId) || orders[0];
  const [copiedAwb, setCopiedAwb] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!order) {
    return (
      <MaisonCareStatusPage
        headerSubtitle="TRACK ORDER"
        eyebrow="ATELIER DISPATCH"
        headline="No order to track."
        description="Once you place an order, live courier milestones will appear here."
        careLines={['Your Saint Roman concierge is always available to assist.']}
        primaryLabel="EXPLORE ATELIER"
        onPrimaryPress={() => navigateToTab(navigation, 'Home')}
      />
    );
  }

  const first = order.items[0];
  const isDelivered = order.status === 'DELIVERED';
  const isEnRoute = order.status === 'VALET EN ROUTE';

  const handleCopyAwb = () => {
    setCopiedAwb(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiedAwb(false), 1600);
  };

  const steps = [
    {
      title: 'Order Confirmed',
      time: order.date,
      desc: 'Payment verified and order authenticated by Saint Roman Maison.',
      state: 'done' as const,
    },
    {
      title: 'Processing',
      time: isDelivered || isEnRoute ? 'Completed' : 'In Progress',
      desc: 'Bespoke atelier inspection, luxury gift boxing with wax seal, and archival packaging complete.',
      badge: '✓ Quality Inspected by Atelier Master',
      state: isDelivered || isEnRoute ? ('done' as const) : ('active' as const),
    },
    {
      title: 'Shipped',
      time: isDelivered ? 'Delivered' : isEnRoute ? 'Live Now' : 'Upcoming',
      desc: `Handed over to ${order.courierName} for climate-regulated direct transit.`,
      state: isDelivered ? ('done' as const) : isEnRoute ? ('active' as const) : ('pending' as const),
    },
    {
      title: 'Delivered',
      time: order.deliveredDate || order.estimatedArrival,
      desc: 'White-glove doorstep delivery and complimentary fit assistance at your destination.',
      state: isDelivered ? ('done' as const) : ('pending' as const),
    },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="Track Order" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.rowBetweenWrap}>
          <View style={{ flexShrink: 1 }}>
            <Text style={styles.eyebrow}>ORDER DOSSIER</Text>
            <Text style={styles.orderId}>{order.id}</Text>
          </View>
          <Text style={styles.dateMeta}>{order.date}</Text>
        </View>

        {/* Estimated Delivery Card */}
        <View style={styles.card}>
          <View style={styles.rowBetweenWrap}>
            <Text style={styles.eyebrow}>• ESTIMATED DELIVERY</Text>
            <View style={styles.onSchedulePill}>
              <Text style={styles.onScheduleText}>{isDelivered ? 'DELIVERED' : 'ON SCHEDULE'}</Text>
            </View>
          </View>
          <Text style={styles.etaDate}>{order.estimatedArrival}</Text>
          <Text style={styles.etaTime}>{order.courierName} • White-Glove Valet</Text>
        </View>

        {/* Item Card */}
        {first ? (
          <View style={styles.itemCard}>
            <Image source={first.image} style={styles.itemImg} resizeMode="cover" fadeDuration={0} />
            <View style={{ flex: 1 }}>
              <View style={styles.rowBetween}>
                <Text style={styles.brand}>{first.brand}</Text>
                <Text style={styles.price}>₹{first.price.toLocaleString('en-IN')}</Text>
              </View>
              <Text style={styles.itemTitle}>{first.title}</Text>
              <Text style={styles.itemMeta}>Size: {first.size} • {first.color} • Qty: {first.quantity}</Text>
            </View>
          </View>
        ) : null}

        {/* Tracking Status */}
        <View style={styles.rowBetween}>
          <Text style={styles.secHeading}>Tracking Status</Text>
          <Text style={styles.liveTag}>• LIVE DISPATCH</Text>
        </View>

        <View style={styles.timelineCard}>
          {steps.map((s, idx) => (
            <View key={s.title} style={styles.tlRow}>
              <View style={styles.tlRailCol}>
                <View
                  style={[
                    styles.tlDot,
                    s.state === 'done' && styles.tlDotDone,
                    s.state === 'active' && styles.tlDotActive,
                  ]}>
                  {s.state === 'done' ? <Check size={12} color={Colors.white} /> : null}
                  {s.state === 'active' ? <View style={styles.goldCore} /> : null}
                  {s.state === 'pending' ? <Truck size={12} color={Colors.textMuted} /> : null}
                </View>
                {idx < steps.length - 1 ? <View style={styles.tlLine} /> : null}
              </View>
              <View style={styles.tlContent}>
                <View style={styles.rowBetweenWrap}>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6, flex: 1 }}>
                    <Text style={styles.tlTitle}>{s.title}</Text>
                    {s.state === 'active' ? (
                      <View style={styles.inProgPill}>
                        <Text style={styles.inProgText}>IN PROGRESS</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.tlTime}>{s.time}</Text>
                </View>
                <Text style={styles.tlDesc}>{s.desc}</Text>
                {s.badge ? (
                  <View style={styles.inspectedPill}>
                    <Text style={styles.inspectedText}>{s.badge}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          ))}
        </View>

        {/* Logistics Partner */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={styles.eyebrow}>LOGISTICS PARTNER</Text>
              <Text style={styles.partnerName}>{order.courierName}</Text>
            </View>
            <View style={styles.planeCircle}>
              <Plane size={15} color={Colors.textPrimary} />
            </View>
          </View>
          <View style={styles.awbBox}>
            <View style={{ flex: 1, paddingRight: 8 }}>
              <Text style={styles.eyebrow}>AIR WAYBILL / AWB</Text>
              <Text style={styles.awbNum}>{order.awb}</Text>
            </View>
            <TouchableOpacity style={styles.copyBtn} onPress={handleCopyAwb}>
              {copiedAwb ? (
                <Check size={12} color={Colors.success} />
              ) : (
                <Copy size={12} color={Colors.textPrimary} />
              )}
              <Text style={styles.copyText}>{copiedAwb ? 'Copied' : 'Copy'}</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.manifestText}>• Manifest Dispatched • Secure Bag Sealed</Text>
        </View>

        {/* Delivery Destination */}
        <View style={styles.card}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <MapPin size={14} color={Colors.gold} />
            <Text style={styles.eyebrow}>Delivery Destination</Text>
          </View>
          <Text style={styles.destName}>{order.address.name}</Text>
          <Text style={styles.destAddr}>
            {order.address.house}, {order.address.street}, {order.address.city}, {order.address.state} — {order.address.postalCode}
          </Text>
          <View style={styles.valetNote}>
            <Text style={styles.valetNoteText}>Valet Note: {order.address.note}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.detailsBtn}
          onPress={() => navigation.navigate('OrderDetails', { orderId: order.id })}>
          <Text style={styles.detailsBtnText}>VIEW ORDER DETAILS →</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.conciergeCard}
          onPress={() => navigation.navigate('HelpSupport')}>
          <Headphones size={16} color={Colors.textPrimary} />
          <Text style={styles.conciergeText}>
            Need Help? Connect with 24/7 Atelier Concierge
          </Text>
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
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.9, fontWeight: '700', color: Colors.gold },
  orderId: { fontFamily: Fonts.serif, fontSize: 20, color: Colors.textPrimary, marginTop: 2 },
  dateMeta: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  card: { marginTop: 14, backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  onSchedulePill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  onScheduleText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  etaDate: { fontFamily: Fonts.serif, fontSize: 21, color: Colors.textPrimary, marginTop: 8 },
  etaTime: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 3 },
  itemCard: { marginTop: 12, marginBottom: 18, backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 12, flexDirection: 'row', gap: 12, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  itemImg: { width: 62, height: 74, borderRadius: Radii.sm },
  brand: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  price: { fontFamily: Fonts.sans, fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  itemTitle: { fontFamily: Fonts.serif, fontSize: 15.5, color: Colors.textPrimary, marginTop: 2 },
  itemMeta: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 3 },
  secHeading: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary },
  liveTag: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  timelineCard: { marginTop: 12, backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  tlRow: { flexDirection: 'row', gap: 12 },
  tlRailCol: { alignItems: 'center', width: 26 },
  tlDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center' },
  tlDotDone: { backgroundColor: Colors.obsidian },
  tlDotActive: { backgroundColor: Colors.obsidian, borderWidth: 3, borderColor: Colors.surfaceSand },
  goldCore: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.goldBright },
  tlLine: { width: 1.5, flex: 1, minHeight: 28, backgroundColor: Colors.borderStrong, marginVertical: 4 },
  tlContent: { flex: 1, paddingBottom: 16 },
  tlTitle: { fontFamily: Fonts.serif, fontSize: 15.5, color: Colors.textPrimary },
  inProgPill: { backgroundColor: Colors.obsidian, paddingHorizontal: 7, paddingVertical: 2, borderRadius: Radii.pill },
  inProgText: { fontFamily: Fonts.sans, fontSize: 8.5, fontWeight: '700', color: Colors.white },
  tlTime: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textMuted },
  tlDesc: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginTop: 4 },
  inspectedPill: { marginTop: 8, backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill, alignSelf: 'flex-start' },
  inspectedText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '600', color: Colors.gold },
  partnerName: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary, marginTop: 3 },
  planeCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center' },
  awbBox: { marginTop: 12, backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  awbNum: { fontFamily: Fonts.sans, fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginTop: 2 },
  copyBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: Colors.white, paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radii.pill },
  copyText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.textPrimary },
  manifestText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.gold, marginTop: 10, fontWeight: '600' },
  destName: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary },
  destAddr: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17, marginTop: 4 },
  valetNote: { marginTop: 10, backgroundColor: Colors.surfacePill, borderRadius: Radii.md, padding: 10 },
  valetNoteText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  detailsBtn: { marginTop: 18, backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  detailsBtnText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  conciergeCard: { marginTop: 12, backgroundColor: Colors.surfaceSand, borderRadius: Radii.pill, minHeight: 48, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  conciergeText: { flexShrink: 1, fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary, textAlign: 'center' },
});
