import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bell, Check, ChevronRight, Gift, Heart, ShoppingBag, Sparkles, Tag, Truck } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { NotificationItem, RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToDepartment, navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'Notifications'>;

const CATS = ['ALL', 'OFFERS', 'NEW IN', 'ORDERS', 'PERSONAL'] as const;

export const NotificationsScreen: React.FC<Props> = ({ navigation }) => {
  const { notifications, unreadCount, markAllNotificationsRead, markNotificationRead } = useApp();
  const { contentMaxWidth, horizontalPadding } = useResponsive();
  const [cat, setCat] = useState<(typeof CATS)[number]>('ALL');

  const filtered = useMemo(
    () => (cat === 'ALL' ? notifications : notifications.filter(n => n.category === cat)),
    [notifications, cat],
  );

  const today = filtered.filter(n => n.section === 'TODAY');
  const yesterday = filtered.filter(n => n.section === 'YESTERDAY');

  const getIcon = (n: NotificationItem) => {
    if (n.tag === 'OFFER') return Gift;
    if (n.tag === 'NEW') return Sparkles;
    if (n.tag === 'PRICE DROP') return Heart;
    if (n.tag === 'LIMITED TIME') return Tag;
    if (n.tag === 'ORDER UPDATE') return Truck;
    if (n.tag === 'RESTOCK') return ShoppingBag;
    return Bell;
  };

  const renderCard = (item: NotificationItem) => {
    const Icon = getIcon(item);
    return (
      <TouchableOpacity
        key={item.id}
        style={styles.card}
        onPress={() => {
          markNotificationRead(item.id);
          if (item.targetScreen === 'OfferScreen') navigateToDepartment(navigation, 'OFFER');
          else if (item.targetScreen === 'NewInScreen') navigateToDepartment(navigation, 'NEW IN');
          else if (item.targetScreen === 'MyOrders') navigation.navigate('MyOrders');
          else if (item.targetScreen === 'MainTabs') navigateToTab(navigation, 'Saved');
          else if (item.targetScreen === 'CategoryListing')
            navigation.navigate('CategoryListing', { category: 'all', title: 'Back in Stock' });
        }}>
        <View style={styles.iconWrap}>
          <Icon size={17} color={Colors.textPrimary} />
          {item.unread ? <View style={styles.unreadDot} /> : null}
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.tagRow}>
            <View
              style={[
                styles.tagPill,
                item.tagTone === 'dark' && { backgroundColor: Colors.obsidian },
                item.tagTone === 'blush' && { backgroundColor: Colors.dangerBg },
                item.tagTone === 'sand' && { backgroundColor: Colors.surfaceSand },
              ]}>
              <Text
                style={[
                  styles.tagText,
                  item.tagTone === 'dark' && { color: Colors.white },
                  item.tagTone === 'blush' && { color: Colors.danger },
                ]}>
                {item.tag}
              </Text>
            </View>
            <Text style={styles.timeText}>{item.time}</Text>
          </View>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardBody}>{item.body}</Text>
        </View>
        <ChevronRight size={16} color={Colors.textMuted} />
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title={`Notifications (${unreadCount})`} showSearch={false} showBell={false} showBag={false} />
      <View style={[styles.topActions, { paddingHorizontal: horizontalPadding }]}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsRow}>
          {CATS.map(c => {
            const active = cat === c;
            return (
              <TouchableOpacity
                key={c}
                style={styles.tabBtn}
                onPress={() => setCat(c)}>
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{c}</Text>
                {active ? <View style={styles.underline} /> : null}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        <TouchableOpacity style={styles.markReadPill} onPress={markAllNotificationsRead}>
          <Check size={12} color={Colors.textPrimary} />
          <Text style={styles.markReadText}>Mark As Read</Text>
        </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <SmoothTransitionView transitionKey={cat} duration={160} slideOffset={3}>
          {filtered.length === 0 ? (
            <View style={styles.emptyBox}>
              <Bell size={22} color={Colors.gold} />
              <Text style={styles.emptyTitle}>No alerts in {cat}</Text>
              <Text style={styles.emptySub}>New atelier invitations and order updates will appear here.</Text>
              {cat !== 'ALL' ? (
                <TouchableOpacity style={styles.showAllBtn} onPress={() => setCat('ALL')}>
                  <Text style={styles.showAllText}>VIEW ALL NOTIFICATIONS</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          ) : null}

          {today.length > 0 ? (
            <>
              <View style={styles.secRow}>
                <Text style={styles.secLabel}>TODAY</Text>
                <Text style={styles.secCount}>{today.length} {today.length === 1 ? 'update' : 'updates'}</Text>
              </View>
              {today.map(renderCard)}
            </>
          ) : null}

          {yesterday.length > 0 ? (
            <>
              <View style={[styles.secRow, { marginTop: 14 }]}>
                <Text style={styles.secLabel}>YESTERDAY</Text>
                <Text style={styles.secCount}>{yesterday.length} {yesterday.length === 1 ? 'update' : 'updates'}</Text>
              </View>
              {yesterday.map(renderCard)}
            </>
          ) : null}
        </SmoothTransitionView>
        <AtelierFooter marginHorizontal={0} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  topActions: { paddingHorizontal: 16, paddingTop: 6, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Colors.border },
  tabsRow: { flexGrow: 1, justifyContent: 'space-around', gap: 12, paddingBottom: 8 },
  tabBtn: { paddingVertical: 6, position: 'relative' },
  tabText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.textMuted },
  tabTextActive: { color: Colors.textPrimary, fontWeight: '700' },
  underline: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, backgroundColor: Colors.obsidian },
  markReadPill: { alignSelf: 'flex-end', flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: Colors.surfacePill, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radii.pill, marginBottom: 8 },
  markReadText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '600', color: Colors.textPrimary },
  scroll: { padding: 16, paddingBottom: 30 },
  secRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  secLabel: { fontFamily: Fonts.sans, fontSize: 10.5, letterSpacing: 1, fontWeight: '700', color: Colors.textSecondary },
  secCount: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  iconWrap: { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  unreadDot: { position: 'absolute', top: 0, right: 0, width: 9, height: 9, borderRadius: 4.5, backgroundColor: Colors.gold },
  tagRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  tagPill: { backgroundColor: Colors.surfacePill, paddingHorizontal: 8, paddingVertical: 2, borderRadius: Radii.pill },
  tagText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.textPrimary },
  timeText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  cardTitle: { fontFamily: Fonts.serif, fontSize: 15.5, color: Colors.textPrimary, marginBottom: 3 },
  cardBody: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17 },
  emptyBox: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 24, alignItems: 'center', borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border, marginTop: 8 },
  emptyTitle: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary, marginTop: 10 },
  emptySub: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, textAlign: 'center', marginTop: 4, lineHeight: 17 },
  showAllBtn: { marginTop: 14, backgroundColor: Colors.obsidian, paddingHorizontal: 16, paddingVertical: 10, borderRadius: Radii.pill },
  showAllText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.white, letterSpacing: 0.7 },
});
