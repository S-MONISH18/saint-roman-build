import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeftRight, Camera, RotateCcw } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'ReturnExchange'>;

const REASONS = [
  'Band or cup sizing discrepancy',
  'Colorway preference adjustment',
  'Delicate lace or silk stitch irregularity',
  'Other personal atelier consideration',
];

const SIZES = ['32B', '34A', '34B', '34C', '34D', '36B'];
const COLORS = [
  { name: 'Champagne', hex: '#E8D5BE' },
  { name: 'Noir', hex: '#141414' },
  { name: 'Bordeaux', hex: '#631D28' },
  { name: 'Alabaster', hex: '#F6F4EF' },
];

export const ReturnExchangeScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orders, requestExchange } = useApp();
  const { contentMaxWidth } = useResponsive();
  const order = orders.find(o => o.id === route.params.orderId) || orders[0];

  const [resolution, setResolution] = useState<'Exchange' | 'Return'>('Exchange');
  const [reason, setReason] = useState(REASONS[0]);
  const [newSize, setNewSize] = useState('34C');
  const [newColor, setNewColor] = useState('Champagne');
  const [notes, setNotes] = useState('');
  const [photoAttached, setPhotoAttached] = useState(false);

  if (!order) {
    return (
      <MaisonCareStatusPage
        headerSubtitle="RETURN & EXCHANGE"
        eyebrow="ATELIER CARE"
        headline="No order found."
        description="Return to view your orders and start an exchange or return request."
        careLines={['14-day complimentary doorstep exchanges are available for eligible items.']}
        primaryLabel="RETURN TO HOME"
        onPrimaryPress={() => navigateToTab(navigation, 'Home')}
      />
    );
  }

  const first = order.items[0];

  const handleSubmit = () => {
    const combinedNotes = [
      resolution === 'Exchange' ? `Preferred Shade: ${newColor}` : '',
      notes.trim(),
    ]
      .filter(Boolean)
      .join(' • ');
    requestExchange(order.id, newSize, resolution, reason, combinedNotes || undefined);
    navigation.replace('ReturnSubmitted', {
      orderId: order.id,
      requestedSize: newSize,
      resolution,
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="Return & Exchange" showSearch={false} showBell={false} showBag={false} />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.rowBetweenWrap}>
          <Text style={styles.dossier}>DOSSIER {order.id}</Text>
          <View style={styles.windowPill}>
            <Text style={styles.windowText}>• 14-DAY WINDOW ACTIVE</Text>
          </View>
        </View>
        <Text style={styles.subDate}>Purchased on {order.date}</Text>

        {first ? (
          <View style={styles.itemCard}>
            <Image source={first.image} style={styles.thumb} resizeMode="cover" fadeDuration={0} />
            <View style={{ flex: 1 }}>
              <Text style={styles.brand}>{first.brand}</Text>
              <Text style={styles.title}>{first.title}</Text>
              <Text style={styles.meta}>Size: {first.size} • {first.color} • Qty: {first.quantity}</Text>
              <View style={[styles.rowBetween, { marginTop: 6 }]}>
                <Text style={styles.origLbl}>ORIGINAL PRICE</Text>
                <Text style={styles.price}>₹{first.price.toLocaleString('en-IN')}</Text>
              </View>
            </View>
          </View>
        ) : null}

        <Text style={styles.secHeading}>Select Resolution</Text>
        <Text style={styles.secSub}>Choose how our atelier may perfect your fitting</Text>

        <View style={styles.resRow}>
          {[
            { key: 'Exchange' as const, sub: 'Instant valet doorstep size or color swap', icon: ArrowLeftRight },
            { key: 'Return' as const, sub: 'Valet pickup with instant bank refund', icon: RotateCcw },
          ].map(opt => {
            const active = resolution === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                style={[styles.resCard, active && styles.resCardActive]}
                onPress={() => setResolution(opt.key)}>
                <View style={styles.rowBetween}>
                  <opt.icon size={17} color={Colors.textPrimary} />
                  <View style={[styles.radio, active && styles.radioActive]}>
                    {active ? <View style={styles.radioDot} /> : null}
                  </View>
                </View>
                <Text style={styles.resTitle}>{opt.key}</Text>
                <Text style={styles.resSub}>{opt.sub}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.secHeading}>Reason for Request</Text>
        <Text style={styles.secSub}>Help our fit specialists curate your replacement or return profile</Text>

        {REASONS.map(r => {
          const active = reason === r;
          return (
            <TouchableOpacity
              key={r}
              style={styles.reasonCard}
              onPress={() => setReason(r)}>
              <Text style={styles.reasonText}>{r}</Text>
              <View style={[styles.radio, active && styles.radioActive]}>
                {active ? <View style={styles.radioDot} /> : null}
              </View>
            </TouchableOpacity>
          );
        })}

        <SmoothTransitionView transitionKey={resolution} duration={180} slideOffset={4}>
          {resolution === 'Exchange' ? (
            <View style={styles.exCard}>
              <View style={styles.rowBetweenWrap}>
                <Text style={styles.secHeading}>Exchange Preferences</Text>
                <Text style={styles.priority}>PRIORITY RESERVE</Text>
              </View>
              <View style={[styles.rowBetween, { marginTop: 10, marginBottom: 8 }]}>
                <Text style={styles.smallLabel}>SELECT NEW CUP & BAND</Text>
                <TouchableOpacity onPress={() => navigation.navigate('FittingGuide')}>
                  <Text style={styles.fitLink}>Fit Guide</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.sizeGrid}>
                {SIZES.map(sz => {
                  const active = newSize === sz;
                  return (
                    <TouchableOpacity
                      key={sz}
                      style={[styles.sizeBtn, active && styles.sizeBtnActive]}
                      onPress={() => setNewSize(sz)}>
                      <Text style={[styles.sizeBtnText, active && { color: Colors.white }]}>{sz}</Text>
                      {active ? <Text style={styles.selectedSub}>SELECTED</Text> : null}
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={[styles.smallLabel, { marginTop: 14, marginBottom: 8 }]}>
                COLORWAY EDITION
              </Text>
              <View style={styles.colorRow}>
                {COLORS.map(c => {
                  const active = newColor === c.name;
                  return (
                    <TouchableOpacity
                      key={c.name}
                      style={styles.colorItem}
                      onPress={() => setNewColor(c.name)}>
                      <View style={[styles.colorCircle, { backgroundColor: c.hex }, active && styles.colorActive]} />
                      <Text style={styles.colorName} numberOfLines={1}>{c.name}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <View style={styles.valetBox}>
                <Text style={styles.valetText}>
                  Our white-glove valet arrives with your reserved replacement piece and collects the
                  original in a single discreet visit.
                </Text>
              </View>
            </View>
          ) : null}
        </SmoothTransitionView>

        <View style={[styles.rowBetween, { marginTop: 16 }]}>
          <Text style={styles.secHeading}>Inspection Verification</Text>
          <Text style={styles.optTag}>OPTIONAL</Text>
        </View>
        <View style={styles.photoRow}>
          <View style={styles.tagIntactBox}>
            <Text style={styles.tagIntactText}>Tag Intact</Text>
          </View>
          <TouchableOpacity
            style={[styles.addPhotoBox, photoAttached && { borderColor: Colors.obsidian }]}
            onPress={() => setPhotoAttached(p => !p)}>
            <Camera size={18} color={Colors.textSecondary} />
            <Text style={styles.addPhotoTitle}>{photoAttached ? 'Photo Attached ✓' : 'Add Photo'}</Text>
            <Text style={styles.addPhotoSub}>
              {photoAttached ? 'Tap to remove verification image' : 'Max 3 images (JPG, PNG)'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.secHeading}>Atelier Concierge Notes</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="e.g. Please bring size 34C for band comparison; doorbell is silent..."
          placeholderTextColor={Colors.textMuted}
          multiline
          style={styles.notesInput}
        />

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>
            {resolution === 'Exchange' ? 'CONFIRM ATELIER EXCHANGE →' : 'CONFIRM RETURN REQUEST →'}
          </Text>
        </TouchableOpacity>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowBetweenWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  dossier: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textSecondary },
  windowPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  windowText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  subDate: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textMuted, marginTop: 4, marginBottom: 12 },
  itemCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 12, flexDirection: 'row', gap: 12, marginBottom: 18, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  thumb: { width: 66, height: 78, borderRadius: Radii.md },
  brand: { fontFamily: Fonts.sans, fontSize: 9, fontWeight: '700', color: Colors.gold },
  title: { fontFamily: Fonts.serif, fontSize: 16, color: Colors.textPrimary, marginTop: 2 },
  meta: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 3 },
  origLbl: { fontFamily: Fonts.sans, fontSize: 9.5, color: Colors.textMuted },
  price: { fontFamily: Fonts.sans, fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  secHeading: { fontFamily: Fonts.serif, fontSize: 19, color: Colors.textPrimary, marginBottom: 4 },
  secSub: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginBottom: 12 },
  resRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  resCard: { flex: 1, backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 14, borderWidth: 1, borderColor: Colors.border },
  resCardActive: { borderColor: Colors.obsidian, borderWidth: 1.5 },
  radio: { width: 18, height: 18, borderRadius: 9, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  radioActive: { backgroundColor: Colors.obsidian },
  radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.white },
  resTitle: { fontFamily: Fonts.serif, fontSize: 17, color: Colors.textPrimary, marginTop: 10 },
  resSub: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 4, lineHeight: 16 },
  reasonCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  reasonText: { flex: 1, fontFamily: Fonts.sans, fontSize: 13, color: Colors.textPrimary },
  exCard: { marginTop: 14, backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  priority: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  smallLabel: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textSecondary },
  fitLink: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '600', color: Colors.textPrimary, textDecorationLine: 'underline' },
  sizeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sizeBtn: { width: '31%', paddingVertical: 10, borderRadius: Radii.md, backgroundColor: Colors.bg, alignItems: 'center' },
  sizeBtnActive: { backgroundColor: Colors.obsidian },
  sizeBtnText: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '700', color: Colors.textPrimary },
  selectedSub: { fontFamily: Fonts.sans, fontSize: 8.5, color: Colors.goldBright, marginTop: 2 },
  colorRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  colorItem: { alignItems: 'center', minWidth: 58, flex: 1 },
  colorCircle: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: Colors.borderStrong },
  colorActive: { borderWidth: 2, borderColor: Colors.obsidian },
  colorName: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textPrimary, marginTop: 4 },
  valetBox: { marginTop: 14, backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 12 },
  valetText: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, lineHeight: 17 },
  optTag: { fontFamily: Fonts.sans, fontSize: 10, color: Colors.textMuted },
  photoRow: { flexDirection: 'row', gap: 10, marginTop: 8, marginBottom: 18 },
  tagIntactBox: { width: 92, height: 80, borderRadius: Radii.md, backgroundColor: Colors.surfaceSand, justifyContent: 'flex-end', padding: 8 },
  tagIntactText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.white, backgroundColor: Colors.obsidian, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, alignSelf: 'flex-start' },
  addPhotoBox: { flex: 1, height: 80, borderRadius: Radii.md, backgroundColor: Colors.white, borderWidth: 1, borderStyle: 'dashed', borderColor: Colors.borderStrong, alignItems: 'center', justifyContent: 'center' },
  addPhotoTitle: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textPrimary, marginTop: 4 },
  addPhotoSub: { fontFamily: Fonts.sans, fontSize: 10, color: Colors.textMuted },
  notesInput: { backgroundColor: Colors.surfacePill, borderRadius: Radii.lg, padding: 14, minHeight: 84, fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textPrimary, marginBottom: 18 },
  submitBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  submitText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
});
