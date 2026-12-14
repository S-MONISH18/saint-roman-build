import React, { useEffect, useState } from 'react';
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
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { Address, RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'AddNewAddress'>;

export const AddNewAddressScreen: React.FC<Props> = ({ navigation, route }) => {
  const { addresses, addAddress, updateAddress } = useApp();
  const { contentMaxWidth, getScaledHeight } = useResponsive();
  const editing = route.params?.editAddressId
    ? addresses.find(a => a.id === route.params?.editAddressId)
    : undefined;

  const stripPrefix = (p?: string) => (p ? p.replace(/^\+91\s*/, '') : '');

  const [name, setName] = useState(editing?.name || '');
  const [phone, setPhone] = useState(stripPrefix(editing?.phone));
  const [house, setHouse] = useState(editing?.house || '');
  const [street, setStreet] = useState(editing?.street || '');
  const [landmark, setLandmark] = useState(editing?.landmark || '');
  const [postalCode, setPostalCode] = useState(editing?.postalCode || '');
  const [city, setCity] = useState(editing?.city || '');
  const [stateName, setStateName] = useState(editing?.state || '');
  const [tag, setTag] = useState<Address['tag']>(editing?.tag || 'HOME');
  const [isDefault, setIsDefault] = useState(editing?.isDefault ?? true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setName(editing?.name || '');
    setPhone(stripPrefix(editing?.phone));
    setHouse(editing?.house || '');
    setStreet(editing?.street || '');
    setLandmark(editing?.landmark || '');
    setPostalCode(editing?.postalCode || '');
    setCity(editing?.city || '');
    setStateName(editing?.state || '');
    setTag(editing?.tag || 'HOME');
    setIsDefault(editing?.isDefault ?? true);
    setErrorMsg(null);
  }, [editing]);

  const mapHeight = getScaledHeight(112, 0.22);

  const handleSave = () => {
    if (
      !name.trim() ||
      !phone.trim() ||
      !house.trim() ||
      !street.trim() ||
      !postalCode.trim() ||
      !city.trim() ||
      !stateName.trim()
    ) {
      setErrorMsg('Please complete all required address and contact fields.');
      return;
    }
    setErrorMsg(null);
    const cleanPhone = phone.trim().startsWith('+91') ? phone.trim() : `+91 ${phone.trim()}`;
    const payload = {
      name: name.trim(),
      phone: cleanPhone,
      house: house.trim(),
      street: street.trim(),
      landmark: landmark.trim(),
      postalCode: postalCode.trim(),
      city: city.trim(),
      state: stateName.trim(),
      tag,
      isDefault,
      note:
        editing?.note ||
        'White-glove lobby handoff preferred. No chime or doorbell ring past 20:00.',
    };
    if (editing) {
      updateAddress(editing.id, payload);
    } else {
      addAddress(payload);
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader
        variant="back"
        title={editing ? 'Edit Address' : 'Shipping Address'}
        showSearch={false}
        showBell={false}
        showBag={false}
      />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <Text style={styles.eyebrow}>• SHIPPING DESTINATION • ATELIER HANDOFF</Text>
        <Text style={styles.heading}>{editing ? 'Edit Delivery Address' : 'Add New Address'}</Text>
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
            <Image source={Images.mapCamellias} style={[styles.mapImg, { height: mapHeight }]} resizeMode="cover" fadeDuration={0} />
            <View style={styles.mapAddressBar}>
              <MapPin size={14} color={Colors.gold} />
              <View style={{ flex: 1 }}>
                <Text style={styles.mapAddrTitle} numberOfLines={1}>
                  {house.trim() || 'The Camellias, Golf Course Rd'}
                </Text>
                <Text style={styles.mapAddrSub} numberOfLines={1}>
                  {street.trim() || 'Golf Course Road'}, {city.trim() || 'Gurugram'} • {postalCode.trim() || '122002'}
                </Text>
              </View>
              <Text style={styles.adjustPin}>ADJUST PIN</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.gpsBtn}
            onPress={() => {
              setStreet(s => s || 'Golf Course Road, DLF Phase 5');
              setCity('Gurugram');
              setStateName(st => st || 'Haryana');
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
          <TextInput
            value={name}
            onChangeText={t => {
              setName(t);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder="e.g. Aadhavan Ramanathan"
            placeholderTextColor={Colors.textMuted}
            style={styles.inputBox}
          />
          <Text style={styles.fieldLabel}>Mobile Number *</Text>
          <View style={styles.phoneRow}>
            <Text style={styles.countryCode}>🇮🇳 +91</Text>
            <TextInput
              value={phone}
              onChangeText={t => {
                setPhone(t);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="98102 44910"
              placeholderTextColor={Colors.textMuted}
              style={styles.phoneInput}
              keyboardType="phone-pad"
            />
          </View>
        </View>

        {/* Residential Details */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardLabel}>RESIDENTIAL DETAILS</Text>
            <Text style={styles.stepNum}>Step 2 of 2</Text>
          </View>
          <Text style={styles.fieldLabel}>House / Flat / Apartment / Suite *</Text>
          <TextInput
            value={house}
            onChangeText={setHouse}
            placeholder="Apartment 402, Tower 3"
            placeholderTextColor={Colors.textMuted}
            style={styles.inputBox}
          />
          <Text style={styles.fieldLabel}>Street / Colony / Boulevard *</Text>
          <TextInput
            value={street}
            onChangeText={setStreet}
            placeholder="Golf Course Road, DLF Phase 5"
            placeholderTextColor={Colors.textMuted}
            style={styles.inputBox}
          />
          <Text style={styles.fieldLabel}>Landmark (OPTIONAL)</Text>
          <TextInput
            value={landmark}
            onChangeText={setLandmark}
            placeholder="Near Horizon Centre"
            placeholderTextColor={Colors.textMuted}
            style={styles.inputBox}
          />

          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.fieldLabel}>Postal Code *</Text>
              <TextInput
                value={postalCode}
                onChangeText={setPostalCode}
                placeholder="122002"
                placeholderTextColor={Colors.textMuted}
                style={styles.inputBox}
                keyboardType="number-pad"
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.fieldLabel}>City *</Text>
              <TextInput
                value={city}
                onChangeText={setCity}
                placeholder="Gurugram"
                placeholderTextColor={Colors.textMuted}
                style={styles.inputBox}
              />
            </View>
          </View>
          {city.trim() ? <Text style={styles.verifiedCity}>✓ {city.trim()} Verified</Text> : null}

          <Text style={styles.fieldLabel}>State / Region *</Text>
          <TextInput
            value={stateName}
            onChangeText={setStateName}
            placeholder="Haryana"
            placeholderTextColor={Colors.textMuted}
            style={styles.inputBox}
          />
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
                  onPress={() => setTag(t)}>
                  <Text
                    style={[styles.tagBtnText, active && { color: Colors.white }]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    maxFontSizeMultiplier={1.1}>
                    {t}
                  </Text>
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

        {errorMsg ? (
          <SmoothTransitionView transitionKey={errorMsg} animateOnMount duration={180} style={styles.errorBanner}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </SmoothTransitionView>
        ) : null}

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText} maxFontSizeMultiplier={1.15}>SAVE ADDRESS & CONTINUE →</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>CANCEL & GO BACK</Text>
        </TouchableOpacity>
        <AtelierFooter marginHorizontal={0} />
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
  phoneInput: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary, paddingVertical: 0 },
  verifiedCity: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '600', color: Colors.gold, marginTop: 6 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  tagBtn: { flex: 1, minWidth: 86, paddingVertical: 11, paddingHorizontal: 6, borderRadius: Radii.md, backgroundColor: Colors.surfacePill, alignItems: 'center' },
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
  errorBanner: {
    backgroundColor: Colors.dangerBg,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 12,
  },
  errorText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: Colors.danger,
    fontWeight: '600',
    textAlign: 'center',
  },
});
