import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CreditCard, Landmark, Lock, Plus, ShieldCheck, Smartphone, Trash2 } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'SavedPaymentMethods'>;

export const SavedPaymentMethodsScreen: React.FC<Props> = ({ navigation }) => {
  const { paymentMethods, selectedPaymentId, selectPaymentMethod, setDefaultPaymentMethod, deletePaymentMethod } = useApp();
  const { contentMaxWidth, horizontalPadding } = useResponsive();

  const cards = paymentMethods.filter(p => p.type === 'card');
  const upis = paymentMethods.filter(p => p.type === 'upi');
  const wallets = paymentMethods.filter(p => p.type === 'wallet');
  const canDelete = paymentMethods.length > 1;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="Saved Payment Methods" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <View style={styles.vaultBanner}>
          <Text style={styles.vaultBannerText}>• PAYMENT PORTFOLIO • 256-BIT SOVEREIGN PCI-DSS VAULT</Text>
          <ShieldCheck size={15} color={Colors.gold} />
        </View>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddPaymentMethod')}>
          <Plus size={16} color={Colors.white} />
          <Text style={styles.addText}>ADD NEW PAYMENT METHOD</Text>
        </TouchableOpacity>

        <View style={styles.rowBetween}>
          <Text style={styles.secHeading}>CREDIT & DEBIT CARDS</Text>
          <Text style={styles.countText}>{cards.length} CARDS ACTIVE</Text>
        </View>

        {cards.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No saved cards yet. Add a card above to store a tokenized credential.</Text>
          </View>
        ) : (
          cards.map(card => {
            const active = card.id === selectedPaymentId;
            return (
              <TouchableOpacity
                key={card.id}
                activeOpacity={0.9}
                style={[styles.cardBox, card.isDefault && styles.cardBoxGold, active && styles.cardBoxActive]}
                onPress={() => selectPaymentMethod(card.id)}>
                <View style={[styles.rowBetween, { flexWrap: 'wrap', gap: 8 }]}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap', flex: 1 }}>
                    {card.isDefault ? (
                      <View style={styles.defaultBlack}><Text style={styles.defaultBlackText}>DEFAULT</Text></View>
                    ) : null}
                    {card.tierBadge ? (
                      <View style={styles.tierSand}><Text style={styles.tierSandText}>{card.tierBadge}</Text></View>
                    ) : null}
                  </View>
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active ? <View style={styles.radioDot} /> : null}
                  </View>
                </View>

                <View style={[styles.rowBetween, { marginTop: 12, gap: 8 }]}>
                  <CreditCard size={22} color={Colors.gold} />
                  <Text style={styles.brandLabel} numberOfLines={1}>{card.label}</Text>
                </View>

                <Text style={styles.cardNum}>••••  ••••  ••••  {card.last4}</Text>

                <View style={[styles.rowBetween, { gap: 10 }]}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.metaLbl}>CARDHOLDER</Text>
                    <Text style={styles.metaVal} numberOfLines={1}>{card.holderName}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.metaLbl}>EXPIRES</Text>
                    <Text style={styles.metaVal}>{card.expiry}</Text>
                  </View>
                </View>

                <View style={styles.cardFooter}>
                  {card.isDefault ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                      <Lock size={12} color={Colors.gold} />
                      <Text style={styles.tokenText}>ENCRYPTED TOKEN</Text>
                    </View>
                  ) : (
                    <TouchableOpacity onPress={() => setDefaultPaymentMethod(card.id)}>
                      <Text style={styles.setDefText}>SET AS DEFAULT</Text>
                    </TouchableOpacity>
                  )}
                  {canDelete ? (
                    <TouchableOpacity
                      accessibilityLabel={`Delete ${card.label}`}
                      onPress={() => deletePaymentMethod(card.id)}>
                      <Trash2 size={14} color={Colors.danger} />
                    </TouchableOpacity>
                  ) : null}
                </View>
              </TouchableOpacity>
            );
          })
        )}

        <View style={[styles.rowBetween, { marginTop: 18 }]}>
          <Text style={styles.secHeading}>UPI options</Text>
          <Text style={styles.countText}>FAST & DIRECT</Text>
        </View>

        {upis.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No UPI handles linked yet.</Text>
          </View>
        ) : (
          upis.map(u => {
            const active = u.id === selectedPaymentId;
            return (
              <TouchableOpacity
                key={u.id}
                style={[styles.upiCard, active && styles.cardBoxActive]}
                onPress={() => selectPaymentMethod(u.id)}>
                <View style={[styles.rowBetween, { gap: 10 }]}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                    <View style={styles.upiIcon}>
                      <Landmark size={16} color={Colors.textSecondary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <Text style={styles.upiId} numberOfLines={1}>{u.label}</Text>
                        {u.tierBadge ? (
                          <View style={styles.tierSand}><Text style={styles.tierSandText}>{u.tierBadge}</Text></View>
                        ) : null}
                      </View>
                      <Text style={styles.upiSub}>{u.sublabel}</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    {canDelete ? (
                      <TouchableOpacity
                        accessibilityLabel={`Delete ${u.label}`}
                        onPress={() => deletePaymentMethod(u.id)}>
                        <Trash2 size={14} color={Colors.danger} />
                      </TouchableOpacity>
                    ) : null}
                    <View style={[styles.radio, active && styles.radioActive]}>
                      {active ? <View style={styles.radioDot} /> : null}
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}

        <View style={[styles.rowBetween, { marginTop: 18 }]}>
          <Text style={styles.secHeading}>DIGITAL WALLETS</Text>
          <Text style={styles.countText}>BIOMETRIC DIRECT</Text>
        </View>

        {wallets.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No biometric wallets linked yet.</Text>
          </View>
        ) : (
          wallets.map(w => {
            const active = w.id === selectedPaymentId;
            return (
              <TouchableOpacity
                key={w.id}
                style={[styles.upiCard, active && styles.cardBoxActive]}
                onPress={() => selectPaymentMethod(w.id)}>
                <View style={[styles.rowBetween, { gap: 10 }]}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
                    <View style={styles.walletCircle}>
                      <Smartphone size={15} color={Colors.white} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <Text style={styles.upiId} numberOfLines={1}>{w.label}</Text>
                        {w.tierBadge ? (
                          <View style={styles.tierSand}><Text style={styles.tierSandText}>{w.tierBadge}</Text></View>
                        ) : null}
                      </View>
                      <Text style={styles.upiSub}>{w.sublabel}</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    {canDelete ? (
                      <TouchableOpacity
                        accessibilityLabel={`Delete ${w.label}`}
                        onPress={() => deletePaymentMethod(w.id)}>
                        <Trash2 size={14} color={Colors.danger} />
                      </TouchableOpacity>
                    ) : null}
                    <View style={[styles.radio, active && styles.radioActive]}>
                      {active ? <View style={styles.radioDot} /> : null}
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}

        <View style={styles.securityCard}>
          <ShieldCheck size={18} color={Colors.gold} />
          <View style={{ flex: 1 }}>
            <Text style={styles.secCardTitle}>ATELIER SOVEREIGN PAYMENT SECURITY</Text>
            <Text style={styles.secCardCopy}>
              All card credentials are tokenized via RBI-mandated end-to-end tokenization and
              encrypted with 256-Bit banking grade SSL. Saint Roman never stores raw CVV numbers.
            </Text>
          </View>
        </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  vaultBanner: {
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.lg,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  vaultBannerText: { flex: 1, fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textSecondary },
  addBtn: {
    backgroundColor: Colors.obsidian,
    height: 48,
    borderRadius: Radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  addText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 0.9, color: Colors.white },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  secHeading: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary, marginBottom: 10 },
  countText: { fontFamily: Fonts.sans, fontSize: 9.5, color: Colors.textMuted, marginBottom: 10 },
  cardBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardBoxGold: { borderColor: Colors.gold },
  cardBoxActive: { borderColor: Colors.obsidian, borderWidth: 1.5 },
  defaultBlack: { backgroundColor: Colors.obsidian, paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill },
  defaultBlackText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.white },
  tierSand: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radii.pill },
  tierSandText: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  radio: { width: 18, height: 18, borderRadius: 9, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  radioActive: { backgroundColor: Colors.obsidian },
  radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  brandLabel: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.gold, flexShrink: 1 },
  emptyBox: { backgroundColor: Colors.surfacePill, borderRadius: Radii.lg, padding: 14, marginBottom: 10 },
  emptyText: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  cardNum: { fontFamily: Fonts.sans, fontSize: 17, fontWeight: '700', letterSpacing: 1.5, color: Colors.textPrimary, marginVertical: 14 },
  metaLbl: { fontFamily: Fonts.sans, fontSize: 9, color: Colors.textMuted },
  metaVal: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '600', color: Colors.textPrimary, marginTop: 2 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: Colors.border },
  tokenText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  setDefText: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary },
  upiCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: Colors.border },
  upiIcon: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.surfacePill, alignItems: 'center', justifyContent: 'center' },
  upiId: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  upiSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  walletCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.obsidian, alignItems: 'center', justifyContent: 'center' },
  securityCard: { marginTop: 12, backgroundColor: Colors.surfacePill, borderRadius: Radii.xl, padding: 16, flexDirection: 'row', gap: 12 },
  secCardTitle: { fontFamily: Fonts.sans, fontSize: 10.5, fontWeight: '700', color: Colors.textPrimary, marginBottom: 4 },
  secCardCopy: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, lineHeight: 17 },
});
