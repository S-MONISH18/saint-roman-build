import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LocateFixed, MapPin, Star } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { Address, RootStackParamList } from '../../types';
import { animateLayout } from '../../utils/motion';

type Props = NativeStackScreenProps<RootStackParamList, 'AddNewAddress'>;

export const AddNewAddressScreen: React.FC<Props> = ({ navigation, route }) => {
  const { addresses, addAddress, updateAddress } = useApp();
  const editing = route.params?.editAddressId
    ? addresses.find(a => a.id === route.params?.editAddressId)
    : undefined;

  const [name, setName] = useState(editing?.name || 'Aadhavan Ramanathan');
  const [phone, setPhone] = useState(editing?.phone.replace('+91 ', '') || '98102 44910');
  const [house, setHouse] = useState(editing?.house || 'Apartment 402, Tower 3, The Camellias');
  const [street, setStreet] = useState(editing?.street || 'Golf Course Road, DLF Phase 5');
  const [landmark, setLandmark] = useState(editing?.landmark || 'Near Horizon Centre / Opposite Club');
  const [postalCode, setPostalCode] = useState(editing?.postalCode || '122002');
  const [city, setCity] = useState(editing?.city || 'Gurugram');
  const [stateName, setStateName] = useState(editing?.state || 'Haryana');
  const [tag, setTag] = useState<Address['tag']>(editing?.tag || 'HOME');
  const [isDefault, setIsDefault] = useState(editing?.isDefault ?? true);

  const handleSave = () => {
    const payload = {
      name,
      phone: `+91 ${phone}`,
      house,
      street,
      landmark,
      postalCode,
      city,
      state: stateName,
      tag,
      isDefault,
      note: 'White-glove lobby handoff preferred. No chime or doorbell ring past 20:00.',
    };
    if (editing) {
      updateAddress(editing.id, payload);
    } else {
      addAddress(payload);
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <AtelierHeader variant="back" title="Shipping Address" showSearch={false} showBell={false} showBag={false} />
      <MobileFormView contentContainerStyle={styles.scroll}>
        <Text style={styles.eyebrow}>• SHIPPING DESTINATION • ATELIER HANDOFF</Text>
        <Text style={styles.heading}>Add New Address</Text>
        <Text style={styles.sub}>
          Please provide precise delivery coordinates for our complimentary white-glove valet
          concierge.
        </Text>

        {/* Map Card */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>PIN DELIVERY</Text>
            <View style={styles.gpsPill}>
              <Text style={styles.gpsText}>GPS Assisted</Text>
            </View>
          </View>
          <View style={styles.mapWrap}>
            <Image source={Images.mapCamellias} style={styles.mapImg} resizeMode="cover" />
            <View style={styles.mapAddressBar}>
              <MapPin size={14} color={Colors.gold} />
              <View style={{ flex: 1 }}>
                <Text style={styles.mapAddrTitle}>The Camellias, Golf Course Rd</Text>
                <Text style={styles.mapAddrSub}>{street}, {city} • {postalCode}</Text>
              </View>
              <Text style={styles.adjustPin}>ADJUST PIN</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.gpsBtn}
            onPress={() => {
              setCity('Gurugram');
              setPostalCode('122002');
            }}>
            <LocateFixed size={15} color={Colors.textPrimary} />
            <Text style={styles.gpsBtnText}>USE CURRENT GPS LOCATION</Text>
          </TouchableOpacity>
        </View>

        {/* Contact Details */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>CONTACT DETAILS</Text>
            <Text style={styles.stepNum}>Step 1 of 2</Text>
          </View>
          <Text style={styles.fieldLabel}>Full Name *</Text>
          <TextInput value={name} onChangeText={setName} style={styles.inputBox} />
          <Text style={styles.fieldLabel}>Mobile Number *</Text>
          <View style={styles.phoneRow}>
            <Text style={styles.countryCode}>🇮🇳 +91</Text>
            <TextInput value={phone} onChangeText={setPhone} style={styles.phoneInput} keyboardType="phone-pad" />
          </View>
        </View>

        {/* Residential Details */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>RESIDENTIAL DETAILS</Text>
            <Text style={styles.stepNum}>Step 2 of 2</Text>
          </View>
          <Text style={styles.fieldLabel}>House / Flat / Apartment / Suite *</Text>
          <TextInput value={house} onChangeText={setHouse} style={styles.inputBox} />
          <Text style={styles.fieldLabel}>Street / Colony / Boulevard *</Text>
          <TextInput value={street} onChangeText={setStreet} style={styles.inputBox} />
          <Text style={styles.fieldLabel}>Landmark (OPTIONAL)</Text>
          <TextInput value={landmark} onChangeText={setLandmark} style={styles.inputBox} />

          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.fieldLabel}>Postal Code *</Text>
              <TextInput value={postalCode} onChangeText={setPostalCode} style={styles.inputBox} keyboardType="number-pad" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.fieldLabel}>City *</Text>
              <TextInput value={city} onChangeText={setCity} style={styles.inputBox} />
            </View>
          </View>
          <Text style={styles.verifiedCity}>✓ {city} Verified</Text>

          <Text style={styles.fieldLabel}>State / Region *</Text>
          <TextInput value={stateName} onChangeText={setStateName} style={styles.inputBox} />
        </View>

        {/* Delivery Tag */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>DELIVERY TAG & CONCIERGE PREFERENCE</Text>
          <View style={styles.tagRow}>
            {(['HOME', 'WORK', 'ATELIER STAY'] as Address['tag'][]).map(t => {
              const active = tag === t;
              return (
                <TouchableOpacity
                  key={t}
                  style={[styles.tagBtn, active && styles.tagBtnActive]}
                  onPress={() => {
                    animateLayout('ease');
                    setTag(t);
                  }}>
                  <Text style={[styles.tagBtnText, active && { color: Colors.white }]}>{t}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.discretionBox}>
            <Text style={styles.discretionTitle}>Valet Discretion Active</Text>
            <Text style={styles.discretionSub}>
              White-glove lobby handoff preferred. No chime or doorbell ring past 20:00.
            </Text>
          </View>
        </View>

        {/* Primary Toggle */}
        <View style={[styles.card, styles.rowBetween]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 }}>
            <View style={styles.starCircle}>
              <Star size={15} color={Colors.gold} fill={Colors.gold} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.primaryLabel}>Set as Primary Address</Text>
              <Text style={styles.primarySub}>Default choice for bespoke private appointments</Text>
            </View>
          </View>
          <Switch
            value={isDefault}
            onValueChange={setIsDefault}
            trackColor={{ true: Colors.obsidian, false: Colors.borderStrong }}
            thumbColor={Colors.white}
          />
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>SAVE ADDRESS & CONTINUE →</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>CANCEL & RETURN TO CHECKOUT</Text>
        </TouchableOpacity>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 26, color: Colors.textPrimary, marginTop: 4 },
  sub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginTop: 4, marginBottom: 16 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 16,
    marginBottom: 14,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardLabel: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 0.9, fontWeight: '700', color: Colors.textSecondary },
  gpsPill: { backgroundColor: Colors.surfaceSand, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radii.pill },
  gpsText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '600', color: Colors.gold },
  mapWrap: { marginTop: 12, borderRadius: Radii.lg, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  mapImg: { width: '100%', height: 112 },
  mapAddressBar: { backgroundColor: Colors.white, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  mapAddrTitle: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.textPrimary },
  mapAddrSub: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textMuted },
  adjustPin: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary },
  gpsBtn: {
    marginTop: 12,
    height: 44,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surfacePill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  gpsBtnText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  stepNum: { fontFamily: Fonts.sans, fontSize: 10.5, color: Colors.textMuted },
  fieldLabel: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '600', color: Colors.textSecondary, marginTop: 12, marginBottom: 6 },
  inputBox: {
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    height: 46,
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    color: Colors.textPrimary,
  },
  phoneRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfacePill, borderRadius: Radii.md, paddingHorizontal: 12, height: 46, gap: 10 },
  countryCode: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  phoneInput: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary },
  verifiedCity: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.gold, marginTop: 6 },
  tagRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  tagBtn: { flex: 1, paddingVertical: 11, borderRadius: Radii.md, backgroundColor: Colors.surfacePill, alignItems: 'center' },
  tagBtnActive: { backgroundColor: Colors.obsidian },
  tagBtnText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary },
  discretionBox: { marginTop: 12, backgroundColor: Colors.bg, borderRadius: Radii.md, padding: 12 },
  discretionTitle: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.textPrimary, marginBottom: 3 },
  discretionSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, lineHeight: 16 },
  starCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: Colors.surfaceSand, alignItems: 'center', justifyContent: 'center' },
  primaryLabel: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary },
  primarySub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  saveBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  saveText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  cancelBtn: { alignItems: 'center', paddingVertical: 14 },
  cancelText: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textSecondary },
});
