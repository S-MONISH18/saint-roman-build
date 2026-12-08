import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Copy, Headphones, MapPin, Plane, Truck } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'TrackOrder'>;

export const TrackOrderScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orders } = useApp();
  const order = orders.find(o => o.id === route.params.orderId) || orders[0];
  const first = order.items[0];
  const [copiedAwb, setCopiedAwb] = useState(false);

  const handleCopyAwb = () => {
    setCopiedAwb(true);
    setTimeout(() => setCopiedAwb(false), 1600);
  };

  const steps = [
    {
      title: 'Order Confirmed',
      time: 'Nov 28 • 4:25 PM',
      desc: 'Payment verified and order authenticated by Saint Roman Maison.',
      state: 'done' as const,
    },
    {
      title: 'Processing',
      time: 'Nov 29 • 10:30 AM',
      desc: 'Bespoke atelier inspection, luxury gift boxing with wax seal, and archival packaging complete.',
      badge: '✓ Quality Inspected by Atelier Master',
      state: 'active' as const,
    },
    {
      title: 'Shipped',
      time: 'Est. Nov 29 • 1:30 PM',
      desc: `Handed over to ${order.courierName} for climate-regulated direct transit.`,
      state: 'pending' as const,
    },
    {
      title: 'Delivered',
      time: 'Est. Nov 29 • by 6:00 PM',
      desc: 'White-glove doorstep delivery and complimentary fit assistance at your destination.',
      state: 'pending' as const,
    },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <AtelierHeader variant="back" title="Track Order" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.rowBetween}>
          <View>
            <Text style={styles.eyebrow}>ORDER DOSSIER</Text>
            <Text style={styles.orderId}>{order.id}</Text>
          </View>
          <Text style={styles.dateMeta}>{order.date}</Text>
        </View>

        {/* Estimated Delivery Card */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>• ESTIMATED DELIVERY</Text>
            <View style={styles.onSchedulePill}>
              <Text style={styles.onScheduleText}>ON SCHEDULE</Text>
            </View>
          </View>
          <Text style={styles.etaDate}>Tomorrow, Nov 29, 2026</Text>
          <Text style={styles.etaTime}>Between 2:00 PM – 6:00 PM • White-Glove Valet</Text>
        </View>

        {/* Item Card */}
        <View style={styles.itemCard}>
          <Image source={first.image} style={styles.itemImg} resizeMode="cover" />
          <View style={{ flex: 1 }}>
            <View style={styles.rowBetween}>
              <Text style={styles.brand}>{first.brand}</Text>
              <Text style={styles.price}>₹{first.price.toLocaleString('en-IN')}</Text>
            </View>
            <Text style={styles.itemTitle}>{first.title}</Text>
            <Text style={styles.itemMeta}>Size: {first.size} • {first.color} • Qty: {first.quantity}</Text>
          </View>
        </View>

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
                <View style={styles.rowBetween}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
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
            <View>
              <Text style={styles.eyebrow}>LOGISTICS PARTNER</Text>
              <Text style={styles.partnerName}>{order.courierName}</Text>
            </View>
            <View style={styles.planeCircle}>
              <Plane size={15} color={Colors.textPrimary} />
            </View>
          </View>
          <View style={styles.awbBox}>
            <View>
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
  conciergeCard: { marginTop: 12, backgroundColor: Colors.surfaceSand, borderRadius: Radii.pill, height: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  conciergeText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
});
