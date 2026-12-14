import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Award, ChevronRight, Clock, MapPin, Pencil, Plus, Trash2 } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { CheckoutStepsBar } from '../../components/CheckoutStepsBar';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'SelectDeliveryAddress'>;

export const SelectDeliveryAddressScreen: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const { contentMaxWidth } = useResponsive();
  const { addresses, selectedAddressId, selectAddress, setDefaultAddress, deleteAddress } = useApp();
  const activeAddr = addresses.find(a => a.id === selectedAddressId) || addresses[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="back" title="Select Delivery Address" showSearch={false} showBell={false} showBag={false} />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}>
        <CheckoutStepsBar currentStep={1} />
        <Text style={styles.heading}>Delivery Address</Text>
        <Text style={styles.sub}>
          Choose where you want your order delivered.
        </Text>

        <TouchableOpacity
          style={styles.addCard}
          onPress={() => navigation.navigate('AddNewAddress')}>
          <View style={styles.plusCircle}>
            <Plus size={18} color={Colors.textPrimary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.addTitle}>Add New Address</Text>
            <Text style={styles.addSub}>International atelier, residence or suite</Text>
          </View>
          <ChevronRight size={18} color={Colors.textMuted} />
        </TouchableOpacity>

        <View style={styles.rowBetween}>
          <Text style={styles.savedLabel}>SAVED ADDRESSES ({addresses.length})</Text>
          <Text style={styles.curatedTag}>CURATED PROFILES</Text>
        </View>

        {addresses.map(addr => {
          const selected = addr.id === activeAddr?.id;
          return (
            <TouchableOpacity
              key={addr.id}
              activeOpacity={0.9}
              style={[styles.addrCard, selected && styles.addrCardSelected]}
              onPress={() => selectAddress(addr.id)}>
              <View style={styles.rowBetween}>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, flex: 1, paddingRight: 8 }}>
                  <View style={styles.tagBadge}>
                    <Text style={styles.tagBadgeText}>{addr.tag}</Text>
                  </View>
                  {addr.isDefault ? (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultBadgeText}>★ DEFAULT ADDRESS</Text>
                    </View>
                  ) : null}
                </View>
                <View style={[styles.radioOuter, selected && styles.radioOuterSelected]}>
                  {selected ? <View style={styles.radioDot} /> : null}
                </View>
              </View>

              <View style={[styles.rowBetweenWrap, { marginTop: 10 }]}>
                <Text style={[styles.name, { flexShrink: 1 }]}>{addr.name}</Text>
                <Text style={styles.phone}>{addr.phone}</Text>
              </View>

              <Text style={styles.fullAddr}>
                {addr.house}, {addr.street}, {addr.city}, {addr.state} — {addr.postalCode}
              </Text>

              {addr.note ? (
                <View style={styles.noteBox}>
                  <Text style={styles.noteText}>{addr.note}</Text>
                </View>
              ) : null}

              <View style={[styles.rowBetweenWrap, { marginTop: 12 }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, minWidth: 160 }}>
                  <Clock size={13} color={Colors.gold} />
                  <Text style={[styles.estText, { flex: 1 }]}>Est. Delivery: {addr.estimatedDelivery}</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  {!addr.isDefault ? (
                    <TouchableOpacity onPress={() => setDefaultAddress(addr.id)}>
                      <Text style={styles.setDefault}>SET DEFAULT</Text>
                    </TouchableOpacity>
                  ) : null}
                  <TouchableOpacity
                    onPress={() => navigation.navigate('AddNewAddress', { editAddressId: addr.id })}>
                    <Pencil size={15} color={Colors.textSecondary} />
                  </TouchableOpacity>
                  {addresses.length > 1 ? (
                    <TouchableOpacity onPress={() => deleteAddress(addr.id)}>
                      <Trash2 size={15} color={Colors.textMuted} />
                    </TouchableOpacity>
                  ) : null}
                </View>
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.guaranteeCard}>
          <View style={styles.guaranteeIcon}>
            <Award size={17} color={Colors.gold} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.guaranteeTitle}>SAINT ROMAN ATELIER GUARANTEE</Text>
            <Text style={styles.guaranteeBody}>
              Every parcel is hand-packaged in our archival presentation box with ribbon closure,
              transported via climate-regulated luxury dispatch.
            </Text>
          </View>
        </View>
        <AtelierFooter marginHorizontal={0} />
      </ScrollView>

      {activeAddr ? (
        <View
          style={[
            styles.stickyFooter,
            { paddingBottom: Math.max(16, insets.bottom) },
            contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
          ]}>
          <View style={styles.deliverToRow}>
            <MapPin size={14} color={Colors.gold} />
            <Text style={styles.deliverToText} numberOfLines={1}>
              Delivering to <Text style={{ fontWeight: '700' }}>{activeAddr.name}</Text> ({activeAddr.tag} • {activeAddr.postalCode})
            </Text>
            <Text style={styles.activeTag}>ACTIVE</Text>
          </View>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() =>
              route.params?.fromCheckout
                ? navigation.navigate('DeliveryMethodSelection')
                : navigation.goBack()
            }>
            <Text style={styles.primaryBtnText}>
              {route.params?.fromCheckout ? 'CONTINUE TO DELIVERY →' : 'USE THIS ADDRESS →'}
            </Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 24 },
  stepText: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, fontWeight: '700', color: Colors.gold },
  progressBar: { flexDirection: 'row', gap: 6, marginTop: 10, marginBottom: 14 },
  progFill: { flex: 1, height: 3, borderRadius: 2, backgroundColor: Colors.obsidian },
  progTrack: { flex: 1, height: 3, borderRadius: 2, backgroundColor: Colors.borderStrong },
  heading: { fontFamily: Fonts.serif, fontSize: 25, color: Colors.textPrimary, marginTop: 4 },
  sub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginTop: 4, marginBottom: 16 },
  addCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    marginBottom: 18,
  },
  plusCircle: { width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  addTitle: { fontFamily: Fonts.sans, fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  addSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  savedLabel: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, fontWeight: '700', color: Colors.textSecondary },
  curatedTag: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, fontWeight: '700', color: Colors.gold },
  addrCard: {
    marginTop: 12,
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  addrCardSelected: { borderColor: Colors.obsidian },
  tagBadge: { backgroundColor: Colors.surfacePill, paddingHorizontal: 9, paddingVertical: 4, borderRadius: Radii.pill },
  tagBadgeText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.textPrimary },
  defaultBadge: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 9, paddingVertical: 4, borderRadius: Radii.pill },
  defaultBadgeText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  radioOuter: { width: 20, height: 20, borderRadius: 10, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  radioOuterSelected: { backgroundColor: Colors.obsidian },
  radioDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: Colors.white },
  name: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  phone: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  fullAddr: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginTop: 6 },
  noteBox: { marginTop: 10, backgroundColor: Colors.surfacePill, borderRadius: Radii.md, padding: 10 },
  noteText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  estText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary },
  setDefault: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  guaranteeCard: {
    marginTop: 18,
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.xl,
    padding: 16,
    flexDirection: 'row',
    gap: 12,
  },
  guaranteeIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' },
  guaranteeTitle: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', letterSpacing: 0.9, color: Colors.textPrimary, marginBottom: 4 },
  guaranteeBody: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17 },
  stickyFooter: {
    backgroundColor: Colors.white,
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  deliverToRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  deliverToText: { flex: 1, fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  activeTag: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  primaryBtn: { backgroundColor: Colors.obsidian, height: 50, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 1, color: Colors.white },
});
