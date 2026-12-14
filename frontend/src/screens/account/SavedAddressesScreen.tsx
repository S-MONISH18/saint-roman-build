import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pencil, Plus, ShieldCheck, Trash2, Truck } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'SavedAddresses'>;

export const SavedAddressesScreen: React.FC<Props> = ({ navigation }) => {
  const { addresses, selectedAddressId, selectAddress, setDefaultAddress, deleteAddress } = useApp();
  const { contentMaxWidth, horizontalPadding } = useResponsive();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="Saved Addresses" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <View style={styles.rowBetween}>
          <View style={{ flex: 1, paddingRight: 8 }}>
            <Text style={styles.heading}>Delivery Portfolio</Text>
            <Text style={styles.sub}>• {addresses.length} Saved {addresses.length === 1 ? 'Location' : 'Locations'} • Private Courier Dispatch</Text>
          </View>
          <View style={styles.truckCircle}>
            <Truck size={18} color={Colors.gold} />
          </View>
        </View>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddNewAddress')}>
          <Plus size={16} color={Colors.white} />
          <Text style={styles.addText}>ADD NEW ADDRESS</Text>
        </TouchableOpacity>

        {addresses.map(addr => {
          const active = addr.id === selectedAddressId;
          return (
            <TouchableOpacity
              key={addr.id}
              activeOpacity={0.9}
              style={[styles.card, active && styles.cardActive]}
              onPress={() => selectAddress(addr.id)}>
              <View style={[styles.rowBetween, { flexWrap: 'wrap', gap: 8 }]}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active ? <View style={styles.radioDot} /> : null}
                  </View>
                  <View style={styles.tagPill}>
                    <Text style={styles.tagText}>{addr.tag}</Text>
                  </View>
                </View>
                {addr.isDefault ? (
                  <View style={styles.defaultBadge}>
                    <Text style={styles.defaultBadgeText}>DEFAULT</Text>
                  </View>
                ) : (
                  <TouchableOpacity onPress={() => setDefaultAddress(addr.id)}>
                    <Text style={styles.setDefLink}>SET AS DEFAULT</Text>
                  </TouchableOpacity>
                )}
              </View>

              <View style={[styles.rowBetween, { marginTop: 10 }]}>
                <Text style={styles.name}>{addr.name}</Text>
                {addr.isDefault ? <Text style={styles.primaryTag}>Primary</Text> : null}
              </View>

              <Text style={styles.addrBody}>
                {addr.house}, {addr.street}, {addr.city}, {addr.state} — {addr.postalCode}
              </Text>
              <Text style={styles.phone}>📞 {addr.phone}</Text>

              <View style={[styles.rowBetween, { marginTop: 12, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: Colors.border }]}>
                <Text style={styles.noteText} numberOfLines={1}>{addr.note}</Text>
                <View style={{ flexDirection: 'row', gap: 14 }}>
                  <TouchableOpacity
                    style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
                    onPress={() => navigation.navigate('AddNewAddress', { editAddressId: addr.id })}>
                    <Pencil size={13} color={Colors.textPrimary} />
                    <Text style={styles.editLink}>Edit</Text>
                  </TouchableOpacity>
                  {addresses.length > 1 ? (
                    <TouchableOpacity onPress={() => deleteAddress(addr.id)}>
                      <Trash2 size={14} color={Colors.textMuted} />
                    </TouchableOpacity>
                  ) : null}
                </View>
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.packCard}>
          <Text style={styles.packTitle}>Signature Atelier Packaging</Text>
          <Text style={styles.packBody}>
            All dispatches arrive enveloped in archival mulberry paper, housed in rigid debossed
            linen boxes, sealed with botanical beeswax.
          </Text>
        </View>

        <TouchableOpacity style={styles.deliverBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.deliverText}>USE SELECTED ADDRESS →</Text>
        </TouchableOpacity>

        <View style={styles.vaultFooter}>
          <ShieldCheck size={14} color={Colors.gold} />
          <Text style={styles.vaultText}>
            256-Bit Sovereign Vault • White-Glove Concierge Dispatch
          </Text>
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heading: { fontFamily: Fonts.serif, fontSize: 25, color: Colors.textPrimary },
  sub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.gold, marginTop: 3 },
  truckCircle: { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  addBtn: {
    marginTop: 16,
    marginBottom: 16,
    backgroundColor: Colors.obsidian,
    height: 48,
    borderRadius: Radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardActive: { borderColor: Colors.obsidian, borderWidth: 1.4 },
  radio: { width: 18, height: 18, borderRadius: 9, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  radioActive: { backgroundColor: Colors.obsidian },
  radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  tagPill: { backgroundColor: Colors.surfacePill, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  tagText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  defaultBadge: { backgroundColor: Colors.obsidian, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  defaultBadgeText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.white },
  setDefLink: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textSecondary },
  name: { flex: 1, paddingRight: 8, fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary },
  primaryTag: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted },
  addrBody: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginTop: 6 },
  phone: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textPrimary, marginTop: 6 },
  noteText: { flex: 1, fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginRight: 8 },
  editLink: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
  packCard: { backgroundColor: Colors.surfaceSand, borderRadius: Radii.xl, padding: 16, marginTop: 6, marginBottom: 18 },
  packTitle: { fontFamily: Fonts.serif, fontSize: 16.5, color: Colors.textPrimary, marginBottom: 4 },
  packBody: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 18 },
  deliverBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  deliverText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  vaultFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 14 },
  vaultText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textMuted, flexShrink: 1, textAlign: 'center' },
});
