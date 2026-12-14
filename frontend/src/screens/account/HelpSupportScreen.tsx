import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CreditCard,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
  Ruler,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UserCog,
  X,
  XCircle,
} from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { HELP_FAQS } from '../../data/catalog';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'HelpSupport'>;

export const HelpSupportScreen: React.FC<Props> = ({ navigation }) => {
  const { orders } = useApp();
  const { contentMaxWidth, horizontalPadding } = useResponsive();
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [contactFeedback, setContactFeedback] = useState('');
  const contactTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (contactTimerRef.current) clearTimeout(contactTimerRef.current);
    };
  }, []);

  const showContactNotice = (msg: string) => {
    setContactFeedback(msg);
    if (contactTimerRef.current) clearTimeout(contactTimerRef.current);
    contactTimerRef.current = setTimeout(() => setContactFeedback(''), 3000);
  };

  const latestOrder = orders[0];

  const topics = [
    { icon: ShoppingBag, label: 'My Orders', onPress: () => navigation.navigate('MyOrders') },
    {
      icon: Truck,
      label: 'Track My Order',
      onPress: () =>
        latestOrder
          ? navigation.navigate('TrackOrder', { orderId: latestOrder.id })
          : navigation.navigate('MyOrders'),
    },
    {
      icon: XCircle,
      label: 'Cancellation',
      onPress: () =>
        latestOrder
          ? navigation.navigate('CancelOrder', { orderId: latestOrder.id })
          : navigation.navigate('MyOrders'),
    },
    {
      icon: ArrowLeftRight,
      label: 'Returns & Refunds',
      onPress: () =>
        latestOrder
          ? navigation.navigate('RefundStatus', { orderId: latestOrder.id })
          : navigation.navigate('MyOrders'),
    },
    { icon: CreditCard, label: 'Payment Issues', onPress: () => navigation.navigate('SavedPaymentMethods') },
    { icon: MapPin, label: 'Delivery Issues', onPress: () => navigation.navigate('SavedAddresses') },
    { icon: Ruler, label: 'Products & Size Guide', onPress: () => navigation.navigate('FittingGuide') },
    { icon: UserCog, label: 'Account Related Issues', onPress: () => navigation.navigate('EditProfile') },
  ];

  const filteredFaqs = HELP_FAQS.filter(f =>
    f.q.toLowerCase().includes(query.toLowerCase()) ||
    f.a.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="Help & Support" showSearch={false} showBell={false} showBag={false} showAccount />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <View style={styles.searchPill}>
          <Search size={16} color={Colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search for help..."
            placeholderTextColor={Colors.textMuted}
            style={styles.searchInput}
          />
          {query.length > 0 ? (
            <TouchableOpacity onPress={() => setQuery('')} accessibilityLabel="Clear help search">
              <X size={15} color={Colors.textMuted} />
            </TouchableOpacity>
          ) : null}
        </View>

        {latestOrder ? (
          <View style={styles.recentOrderBar}>
            <View style={styles.truckCircle}>
              <Truck size={16} color={Colors.gold} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.recentOrderTitle}>Recent Order {latestOrder.id}</Text>
              <Text style={styles.recentOrderSub}>Estimated delivery: {latestOrder.estimatedArrival}</Text>
            </View>
            <TouchableOpacity
              style={styles.trackPill}
              onPress={() => navigation.navigate('TrackOrder', { orderId: latestOrder.id })}>
              <Text style={styles.trackText}>Track</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.recentOrderBar}>
            <View style={styles.truckCircle}>
              <ShoppingBag size={16} color={Colors.gold} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.recentOrderTitle}>No active orders yet</Text>
              <Text style={styles.recentOrderSub}>Need sizing or bespoke order advice before purchasing?</Text>
            </View>
          </View>
        )}

        <Text style={styles.secHeading}>Help Topics</Text>
        <View style={styles.card}>
          {topics.map((t, idx) => (
            <TouchableOpacity
              key={t.label}
              style={[styles.topicRow, idx < topics.length - 1 && styles.rowBorder]}
              onPress={t.onPress}>
              <View style={styles.topicIcon}>
                <t.icon size={16} color={Colors.textPrimary} />
              </View>
              <Text style={styles.topicLabel}>{t.label}</Text>
              <ChevronRight size={16} color={Colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.secHeading}>Frequently Asked Questions</Text>
        <View style={styles.card}>
          {filteredFaqs.length === 0 ? (
            <View style={styles.emptyFaqBox}>
              <Text style={styles.emptyFaqTitle}>No matching help articles for "{query}"</Text>
              <TouchableOpacity style={styles.clearFaqBtn} onPress={() => setQuery('')}>
                <Text style={styles.clearFaqText}>CLEAR SEARCH</Text>
              </TouchableOpacity>
            </View>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <TouchableOpacity
                  key={faq.q}
                  style={[styles.faqItem, idx < filteredFaqs.length - 1 && styles.rowBorder]}
                  onPress={() => setOpenFaq(isOpen ? -1 : idx)}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.faqQ}>{faq.q}</Text>
                    {isOpen ? (
                      <ChevronUp size={16} color={Colors.textSecondary} />
                    ) : (
                      <ChevronDown size={16} color={Colors.textSecondary} />
                    )}
                  </View>
                  <SmoothTransitionView transitionKey={isOpen ? 'open' : 'closed'} duration={160} slideOffset={2}>
                    {isOpen ? <Text style={styles.faqA}>{faq.a}</Text> : null}
                  </SmoothTransitionView>
                </TouchableOpacity>
              );
            })
          )}
        </View>

        <Text style={styles.secHeading}>Contact Us</Text>
        <SmoothTransitionView transitionKey={contactFeedback || 'none'}>
          {contactFeedback ? (
            <View style={styles.contactNotice}>
              <Text style={styles.contactNoticeText}>{contactFeedback}</Text>
            </View>
          ) : null}
        </SmoothTransitionView>
        <View style={styles.card}>
          {[
            {
              icon: MessageSquare,
              title: 'Chat with Us',
              sub: 'Instant assistance from our support team',
              notice: 'Live client advisor desk is online — average wait under 1 minute.',
            },
            {
              icon: Mail,
              title: 'Email Us',
              sub: 'Write to us at support@saintroman.com',
              notice: 'Concierge inbox ready at support@saintroman.com.',
            },
            {
              icon: Phone,
              title: 'Call Us',
              sub: 'Toll-free 1800-425-7662 • 9 AM - 9 PM',
              notice: 'Toll-free VIP line: 1800-425-7662 (9 AM - 9 PM IST).',
            },
          ].map((c, idx) => (
            <TouchableOpacity
              key={c.title}
              style={[styles.contactRow, idx < 2 && styles.rowBorder]}
              onPress={() => showContactNotice(c.notice)}>
              <View style={styles.contactIcon}>
                <c.icon size={16} color={Colors.gold} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.contactTitle}>{c.title}</Text>
                <Text style={styles.contactSub}>{c.sub}</Text>
              </View>
              <ChevronRight size={16} color={Colors.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.trustGrid}>
          {[
            { icon: ShieldCheck, label: '100% Genuine' },
            { icon: RotateCcw, label: 'Easy 15D Returns' },
            { icon: Lock, label: 'Secure Payments' },
          ].map(t => (
            <View key={t.label} style={styles.trustItem}>
              <t.icon size={16} color={Colors.gold} />
              <Text style={styles.trustText}>{t.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.footerTag}>SAINT ROMAN Help Center • Available 24/7</Text>
        </View>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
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
  searchInput: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary, paddingVertical: 0 },
  recentOrderBar: {
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.xl,
    padding: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  truckCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  recentOrderTitle: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '700', color: Colors.textPrimary },
  recentOrderSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 1 },
  trackPill: { backgroundColor: Colors.white, paddingHorizontal: 14, paddingVertical: 6, borderRadius: Radii.pill },
  trackText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  secHeading: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary, marginBottom: 10 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    paddingHorizontal: 14,
    marginBottom: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  topicRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13 },
  rowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Colors.border },
  topicIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center' },
  topicLabel: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '600', color: Colors.textPrimary },
  faqItem: { paddingVertical: 14 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  faqQ: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '600', color: Colors.textPrimary },
  faqA: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 19, marginTop: 10 },
  emptyFaqBox: { paddingVertical: 18, alignItems: 'center', gap: 10 },
  emptyFaqTitle: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, textAlign: 'center' },
  clearFaqBtn: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 14, paddingVertical: 7, borderRadius: Radii.pill },
  clearFaqText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  contactNotice: { backgroundColor: Colors.surfaceSand, borderRadius: Radii.lg, padding: 12, marginBottom: 10 },
  contactNoticeText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
  contactIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  contactTitle: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary },
  contactSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  trustGrid: { backgroundColor: Colors.surfacePill, borderRadius: Radii.xl, padding: 14, flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  trustItem: { flex: 1, minWidth: 86, alignItems: 'center', gap: 5 },
  trustText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '600', color: Colors.textPrimary, textAlign: 'center' },
  footerTag: { textAlign: 'center', fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
});
