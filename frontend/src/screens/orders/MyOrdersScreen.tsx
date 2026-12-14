import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, CheckCircle2, Clock, Copy, Navigation, Search, Truck, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'MyOrders'>;

export const MyOrdersScreen: React.FC<Props> = ({ navigation }) => {
  const { orders, addToCart, products } = useApp();
  const { contentMaxWidth } = useResponsive();
  const [query, setQuery] = useState('');
  const [filterTab, setFilterTab] = useState<'ALL' | 'PROCESSING' | 'SHIPPED'>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyId = (id: string) => {
    setCopiedId(id);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopiedId(null), 1500);
  };

  const processingCount = useMemo(
    () => orders.filter(o => o.status === 'ATELIER DISPATCH PREP').length,
    [orders],
  );
  const shippedCount = useMemo(
    () => orders.filter(o => o.status === 'VALET EN ROUTE').length,
    [orders],
  );

  const filtered = useMemo(() => {
    return orders.filter(o => {
      if (filterTab === 'PROCESSING' && o.status !== 'ATELIER DISPATCH PREP') return false;
      if (filterTab === 'SHIPPED' && o.status !== 'VALET EN ROUTE') return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.items.some(it => it.title.toLowerCase().includes(q))
      );
    });
  }, [orders, filterTab, query]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader
        variant="back"
        subtitle="MY ORDERS"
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
        <View style={styles.searchPill}>
          <Search size={16} color={Colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by item, order ID (#SR-) or date"
            placeholderTextColor={Colors.textMuted}
            style={styles.searchInput}
            returnKeyType="search"
          />
          {query ? (
            <TouchableOpacity onPress={() => setQuery('')} hitSlop={8}>
              <X size={15} color={Colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
          {[
            { key: 'ALL' as const, label: `ALL ORDERS (${orders.length})` },
            { key: 'PROCESSING' as const, label: `PROCESSING (${processingCount})` },
            { key: 'SHIPPED' as const, label: `SHIPPED (${shippedCount})` },
          ].map(t => {
            const active = filterTab === t.key;
            return (
              <TouchableOpacity
                key={t.key}
                style={[styles.tabPill, active && styles.tabPillActive]}
                onPress={() => setFilterTab(t.key)}>
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{t.label}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <SmoothTransitionView transitionKey={filterTab} duration={160} slideOffset={3}>
          {filtered.map(order => {
          const first = order.items[0];
          const isDelivered = order.status === 'DELIVERED';
          const isCancelled = order.status === 'CANCELLED';
          const isEnRoute = order.status === 'VALET EN ROUTE';

          return (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.rowBetweenWrap}>
                <View style={{ flexShrink: 1 }}>
                  <TouchableOpacity
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
                    onPress={() => handleCopyId(order.id)}>
                    <Text style={styles.orderId}>{order.id}</Text>
                    {copiedId === order.id ? (
                      <Check size={12} color={Colors.success} />
                    ) : (
                      <Copy size={12} color={Colors.textMuted} />
                    )}
                  </TouchableOpacity>
                  <Text style={styles.orderDate}>{order.date}</Text>
                </View>
                <View
                  style={[
                    styles.statusPill,
                    order.status === 'ATELIER DISPATCH PREP' && { backgroundColor: Colors.surfaceSand },
                    isCancelled && { backgroundColor: Colors.dangerBg },
                  ]}>
                  {isDelivered ? <CheckCircle2 size={12} color={Colors.textPrimary} /> : null}
                  {isEnRoute ? <Truck size={12} color={Colors.textPrimary} /> : null}
                  <Text
                    style={[
                      styles.statusText,
                      isCancelled && { color: Colors.danger },
                    ]}
                    numberOfLines={1}>
                    {order.status}
                  </Text>
                </View>
              </View>

              {first ? (
                <View style={styles.itemRow}>
                  <Image source={first.image} style={styles.thumb} resizeMode="cover" fadeDuration={0} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemTitle}>{first.title}</Text>
                    <Text style={styles.itemMeta}>
                      Size: {first.size} • {first.color} • Qty: {first.quantity}
                    </Text>
                    {order.items.length > 1 ? (
                      <Text style={styles.extraText}>
                        + {order.items.length - 1} more item ({order.items[1].title})
                      </Text>
                    ) : null}
                  </View>
                </View>
              ) : null}

              <View style={styles.etaBar}>
                {isDelivered ? (
                  <CheckCircle2 size={14} color={Colors.textSecondary} />
                ) : isEnRoute ? (
                  <Navigation size={14} color={Colors.gold} />
                ) : (
                  <Clock size={14} color={Colors.gold} />
                )}
                <Text style={styles.etaText}>
                  {isCancelled
                    ? `Order Cancelled • Refund: ₹${order.total.toLocaleString('en-IN')}`
                    : isDelivered
                    ? order.estimatedArrival
                    : isEnRoute
                    ? `Arriving ${order.estimatedArrival}`
                    : `Est. Arrival: ${order.estimatedArrival} (White Glove)`}
                </Text>
              </View>

              <View style={[styles.rowBetween, { marginVertical: 10, gap: 8 }]}>
                <Text style={[styles.paySummary, { flex: 1 }]} numberOfLines={1}>
                  {order.items.length} {order.items.length > 1 ? 'pieces' : 'piece'} • {order.paymentMethodLabel}
                </Text>
                <Text style={styles.totalVal}>₹{order.total.toLocaleString('en-IN')}</Text>
              </View>

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.secondaryBtn}
                  onPress={() => navigation.navigate('OrderDetails', { orderId: order.id })}>
                  <Text
                    style={styles.secondaryText}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    maxFontSizeMultiplier={1.1}>
                    {isDelivered ? 'INVOICE & DETAILS' : 'VIEW DETAILS'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={() => {
                    if (isCancelled) {
                      navigation.navigate('RefundStatus', { orderId: order.id });
                    } else if (isDelivered) {
                      order.items.forEach(item => {
                        const prod = products.find(p => p.id === item.productId) || products[0];
                        const colorObj = prod.colors.find(c => c.name === item.color) || prod.colors[0];
                        addToCart(prod, colorObj, item.size);
                      });
                      navigation.navigate('Cart');
                    } else {
                      navigation.navigate('TrackOrder', { orderId: order.id });
                    }
                  }}>
                  <Text
                    style={styles.primaryText}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    maxFontSizeMultiplier={1.1}>
                    {isCancelled
                      ? 'VIEW REFUND STATUS'
                      : isDelivered
                      ? 'REORDER PIECE ↺'
                      : isEnRoute
                      ? 'LIVE TRACKING →'
                      : 'TRACK VALET →'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
        {filtered.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No matching orders</Text>
            <Text style={styles.emptySub}>Try another order number or clear your filter.</Text>
          </View>
        ) : null}
        </SmoothTransitionView>
        <AtelierFooter marginHorizontal={0} />
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 32 },
  searchPill: {
    backgroundColor: Colors.white,
    borderRadius: Radii.pill,
    height: 46,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    marginBottom: 14,
  },
  searchInput: { flex: 1, fontFamily: Fonts.sans, fontSize: 13, color: Colors.textPrimary },
  tabsRow: { gap: 8, marginBottom: 16 },
  tabPill: { backgroundColor: Colors.white, paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radii.pill, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  tabPillActive: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  tabText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  tabTextActive: { color: Colors.white },
  orderCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  orderId: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary },
  orderDate: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted, marginTop: 2 },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.surfacePill,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
  },
  statusText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textPrimary },
  itemRow: { flexDirection: 'row', gap: 12, marginTop: 14 },
  thumb: { width: 72, height: 88, borderRadius: Radii.md },
  itemTitle: { fontFamily: Fonts.serif, fontSize: 16.5, color: Colors.textPrimary },
  itemMeta: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 4 },
  extraText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.gold, marginTop: 4 },
  etaBar: {
    marginTop: 12,
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.md,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  etaText: { flex: 1, fontFamily: Fonts.sans, fontSize: 12, color: Colors.textPrimary },
  paySummary: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textMuted },
  totalVal: { fontFamily: Fonts.sans, fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  actionsRow: { flexDirection: 'row', gap: 10 },
  secondaryBtn: { flex: 1, height: 42, paddingHorizontal: 10, borderRadius: Radii.pill, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  primaryBtn: { flex: 1, height: 42, paddingHorizontal: 10, borderRadius: Radii.pill, backgroundColor: Colors.obsidian, alignItems: 'center', justifyContent: 'center' },
  primaryText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.white },
  emptyBox: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 24, alignItems: 'center', borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  emptyTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary, marginBottom: 4 },
  emptySub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
});
