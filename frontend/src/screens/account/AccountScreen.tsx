import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowLeftRight,
  Bell,
  ChevronRight,
  CreditCard,
  Gift,
  Headphones,
  Heart,
  IdCard,
  IndianRupee,
  Lock,
  LogOut,
  MapPin,
  Ruler,
  Settings,
  Shield,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { COUPONS } from '../../data/catalog';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

export const AccountScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user, wishlistIds, orders, fitProfile, paymentMethods, addresses, signOut, setActiveLegalModal } = useApp();
  const { contentMaxWidth, horizontalPadding } = useResponsive();

  const handleSignOut = () => {
    signOut();
    navigation.reset({ index: 0, routes: [{ name: 'SignIn' }] });
  };

  const inTransitCount = orders.filter(
    o => o.status === 'VALET EN ROUTE' || o.status === 'ATELIER DISPATCH PREP',
  ).length;

  const renderGroup = (
    title: string,
    rightTag: string,
    items: {
      icon: any;
      label: string;
      sub: string;
      badge?: string;
      dot?: boolean;
      onPress: () => void;
    }[],
  ) => (
    <View style={styles.groupWrap}>
      <View style={styles.groupHeader}>
        <Text style={styles.groupTitle}>{title}</Text>
        <Text style={styles.groupTag}>{rightTag}</Text>
      </View>
      <View style={styles.groupCard}>
        {items.map((it, idx) => (
          <TouchableOpacity
            key={it.label}
            style={[styles.menuRow, idx < items.length - 1 && styles.menuRowBorder]}
            onPress={it.onPress}>
            <View style={styles.iconCircle}>
              <it.icon size={16} color={Colors.textPrimary} strokeWidth={1.7} />
            </View>
            <View style={{ flex: 1, paddingRight: 4 }}>
              <Text style={styles.menuLabel} numberOfLines={1}>
                {it.label}
              </Text>
              <Text style={styles.menuSub} numberOfLines={1}>
                {it.sub}
              </Text>
            </View>
            {it.badge ? (
              <View style={styles.badgePill}>
                <Text style={styles.badgeText} numberOfLines={1}>
                  {it.badge}
                </Text>
              </View>
            ) : null}
            {it.dot ? <View style={styles.greenDot} /> : null}
            <ChevronRight size={16} color={Colors.textMuted} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="back" showBack={false} title="Account" subtitle="SAINT ROMAN" showSearch={false} showBell showBag showConcierge />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text style={styles.eyebrow}>MAISON PRIVÉE</Text>
            <Text style={styles.dossierTitle}>Client Dossier</Text>
          </View>
          <View style={styles.vipBadge}>
            <Text style={styles.vipText}>★ VIP ATELIER</Text>
          </View>
        </View>

        {/* User Card */}
        <View style={styles.profileCard}>
          <Image source={Images.avatarAadhavan} style={styles.avatar} resizeMode="cover" fadeDuration={0} />
          <View style={{ flex: 1 }}>
            <Text style={styles.userName} numberOfLines={1}>
              {user.name}
            </Text>
            <Text style={styles.userEmail} numberOfLines={1}>
              {user.email}
            </Text>
            <Text style={styles.userTier} numberOfLines={1}>
              {user.tier}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => navigation.navigate('EditProfile')}>
            <SlidersHorizontal size={13} color={Colors.textPrimary} />
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {renderGroup('My Profile', 'PERSONALIZED', [
          {
            icon: IdCard,
            label: 'Personal Information',
            sub: 'Contact details, birthday, VIP ledger',
            onPress: () => navigation.navigate('EditProfile'),
          },
          {
            icon: Ruler,
            label: 'Sizing & Atelier Fit Profile',
            sub: `${fitProfile.gender === 'MEN' ? 'Menswear' : 'Womenswear'} • ${fitProfile.unit} Bespoke Drape Matrix`,
            badge: 'Active',
            onPress: () => navigation.navigate('FitProfile'),
          },
        ])}

        {renderGroup('My Shopping', 'WARDROBE', [
          {
            icon: ShoppingBag,
            label: 'My Orders',
            sub: `${orders.length} ${orders.length === 1 ? 'Order' : 'Orders'} • White-glove dispatch`,
            badge: inTransitCount > 0 ? `• ${inTransitCount} In Transit` : undefined,
            onPress: () => navigation.navigate('MyOrders'),
          },
          {
            icon: Heart,
            label: 'Saved & Curated Wishlist',
            sub: 'Private lookbooks & saved silhouettes',
            badge: `${wishlistIds.length} Pieces`,
            onPress: () => navigateToTab(navigation, 'Saved'),
          },
          {
            icon: MapPin,
            label: 'Saved Addresses',
            sub: `${addresses.length} Saved ${addresses.length === 1 ? 'Location' : 'Locations'} • Concierge`,
            onPress: () => navigation.navigate('SavedAddresses'),
          },
        ])}

        {renderGroup('Payments & Rewards', 'PRIVILEGE', [
          {
            icon: CreditCard,
            label: 'Payment Methods',
            sub: paymentMethods[0]
              ? `${paymentMethods[0].label}${paymentMethods.length > 1 ? ` + ${paymentMethods.length - 1} more` : ''}`
              : 'Add a sovereign payment method',
            onPress: () => navigation.navigate('SavedPaymentMethods'),
          },
          {
            icon: Gift,
            label: 'Coupons & Rewards',
            sub: 'Privilege vouchers & seasonal credits',
            badge: `${COUPONS.length} Vouchers`,
            onPress: () => navigation.navigate('CouponsRewards'),
          },
        ])}

        {renderGroup('Customer Care', 'CONCIERGE', [
          {
            icon: ArrowLeftRight,
            label: 'Return & Exchange',
            sub: '14-day doorstep exchange active',
            onPress: () =>
              orders[0]
                ? navigation.navigate('ReturnExchange', { orderId: orders[0].id })
                : navigation.navigate('MyOrders'),
          },
          {
            icon: IndianRupee,
            label: 'Refund Status',
            sub: 'Instant settlement ledger • All cleared',
            onPress: () =>
              orders[0]
                ? navigation.navigate('RefundStatus', { orderId: orders[0].id })
                : navigation.navigate('MyOrders'),
          },
          {
            icon: Headphones,
            label: 'Atelier Concierge 24/7',
            sub: 'Direct call & private client live chat',
            dot: true,
            onPress: () => navigation.navigate('HelpSupport'),
          },
        ])}

        {renderGroup('Preferences', 'SYSTEM', [
          {
            icon: Bell,
            label: 'Notifications',
            sub: 'Secret drops, delivery alerts, previews',
            onPress: () => navigation.navigate('Notifications'),
          },
          {
            icon: Settings,
            label: 'App Settings',
            sub: 'INR (₹) • FaceID / Touch Authentication',
            onPress: () => navigation.navigate('AppSettings'),
          },
          {
            icon: Shield,
            label: 'Atelier Charter & Privacy',
            sub: 'Encrypted data vault & legal clauses',
            onPress: () => setActiveLegalModal('charterGate'),
          },
        ])}

        <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
          <LogOut size={16} color={Colors.textPrimary} />
          <Text style={styles.signOutText}>SIGN OUT FROM DEVICE</Text>
        </TouchableOpacity>

        <View style={styles.footerSeal}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Lock size={12} color={Colors.textMuted} />
            <Text style={styles.versionText}>SAINT ROMAN ATELIER • V2.8.4</Text>
          </View>
          <Text style={styles.encText}>256-Bit TLS Sovereign Banking Grade Encryption</Text>
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 32 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1.1, fontWeight: '700', color: Colors.gold },
  dossierTitle: { fontFamily: Fonts.serif, fontSize: 23, color: Colors.textPrimary, marginTop: 2 },
  vipBadge: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 11, paddingVertical: 5, borderRadius: Radii.pill },
  vipText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  profileCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    marginBottom: 20,
  },
  avatar: { width: 64, height: 64, borderRadius: 32 },
  userName: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary },
  userEmail: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  userTier: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold, marginTop: 5 },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.surfacePill,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radii.pill,
  },
  editText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '600', color: Colors.textPrimary },
  groupWrap: { marginBottom: 18 },
  groupHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  groupTitle: { fontFamily: Fonts.serif, fontSize: 17.5, color: Colors.textPrimary },
  groupTag: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1, color: Colors.gold },
  groupCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  menuRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  menuRowBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: Colors.border },
  iconCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '600', color: Colors.textPrimary },
  menuSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  badgePill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 8, paddingVertical: 4, borderRadius: Radii.pill, flexShrink: 1, maxWidth: '42%' },
  badgeText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  greenDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.success },
  signOutBtn: {
    marginTop: 6,
    height: 48,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surfacePill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  signOutText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 0.9, color: Colors.textPrimary },
  footerSeal: { alignItems: 'center', marginTop: 18, gap: 4 },
  versionText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', letterSpacing: 0.9, color: Colors.textSecondary },
  encText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted, textAlign: 'center' },
});
