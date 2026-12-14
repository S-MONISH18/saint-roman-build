import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Camera, Check, Gift } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { GenderPref, RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'EditProfile'>;

export const EditProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user, updateUser } = useApp();
  const { contentMaxWidth, horizontalPadding, isCompact } = useResponsive();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [dob, setDob] = useState(user.dob);
  const [gender, setGender] = useState<GenderPref>(user.gender);
  const [pref, setPref] = useState(user.preferredSilhouette);
  const [altPhone, setAltPhone] = useState(user.secondaryPhone);
  const [savedBanner, setSavedBanner] = useState(false);
  const [error, setError] = useState('');
  const [photoHint, setPhotoHint] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSave = () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (!cleanName) {
      setError('Please enter your full name.');
      return;
    }
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    updateUser({
      name: cleanName,
      email: cleanEmail,
      phone: phone.trim(),
      dob: dob.trim(),
      gender,
      preferredSilhouette: pref.trim(),
      secondaryPhone: altPhone.trim(),
    });
    setSavedBanner(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSavedBanner(false);
      navigation.goBack();
    }, 500);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="Edit Profile" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrap}>
            <Image source={Images.avatarAadhavan} style={styles.avatar} resizeMode="cover" fadeDuration={0} />
            <View style={styles.camBadge}>
              <Camera size={14} color={Colors.goldBright} />
            </View>
          </View>
          <Text style={styles.nameHeading}>{name || user.name}</Text>
          <Text style={styles.tierSub}>Client Dossier • Haute Tier Member</Text>
          <View style={styles.photoLinksRow}>
            <TouchableOpacity
              onPress={() => setPhotoHint('Maison camera roll upload queued for verified dossier.')}>
              <Text style={styles.photoLinks}>UPLOAD NEW PORTRAIT</Text>
            </TouchableOpacity>
            <Text style={styles.photoLinks}>•</Text>
            <TouchableOpacity
              onPress={() => setPhotoHint('Default Maison crest portrait remains active until confirmed.')}>
              <Text style={styles.photoLinks}>REMOVE PHOTO</Text>
            </TouchableOpacity>
          </View>
          {photoHint ? <Text style={styles.photoHintText}>{photoHint}</Text> : null}
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardTitle}>Personal Details</Text>
            <Text style={styles.confTag}>MAISON CONFIDENTIAL</Text>
          </View>

          <Text style={styles.fieldLabel}>FULL NAME</Text>
          <TextInput
            value={name}
            onChangeText={t => {
              setName(t);
              if (error) setError('');
            }}
            style={styles.input}
          />

          <View style={[styles.rowBetween, { marginTop: 12 }]}>
            <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
            <Text style={styles.verifiedTag}>✓ VERIFIED</Text>
          </View>
          <TextInput
            value={email}
            onChangeText={t => {
              setEmail(t);
              if (error) setError('');
            }}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <Text style={[styles.fieldLabel, { marginTop: 12 }]}>MOBILE NUMBER</Text>
          <View style={styles.phoneRow}>
            <Text style={styles.prefix}>🇮🇳 +91</Text>
            <TextInput value={phone} onChangeText={setPhone} style={styles.phoneInput} keyboardType="phone-pad" />
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 12 }]}>DATE OF BIRTH</Text>
          <View style={styles.dobRow}>
            <TextInput value={dob} onChangeText={setDob} style={styles.dobInput} />
            <Calendar size={16} color={Colors.textMuted} />
          </View>
          <View style={styles.bdayNote}>
            <Gift size={13} color={Colors.gold} />
            <Text style={styles.bdayText}>
              Used for exclusive Maison anniversary & birthday privileges
            </Text>
          </View>

          <Text style={[styles.fieldLabel, { marginTop: 14 }]}>GENDER</Text>
          <View style={styles.genderRow}>
            {(['WOMEN', 'MEN', 'PREFER NOT TO SAY'] as GenderPref[]).map(g => {
              const active = gender === g;
              return (
                <TouchableOpacity
                  key={g}
                  style={[
                    styles.genderChip,
                    isCompact && styles.genderChipCompact,
                    active && styles.genderChipActive,
                  ]}
                  onPress={() => setGender(g)}>
                  <Text style={[styles.genderText, active && { color: Colors.white }]}>
                    {active ? `✓ ${g}` : g}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Optional Atelier Preferences</Text>
          <Text style={[styles.fieldLabel, { marginTop: 12 }]}>PREFERRED FIT SILHOUETTE (OPTIONAL)</Text>
          <TextInput value={pref} onChangeText={setPref} style={styles.input} />
          <Text style={[styles.fieldLabel, { marginTop: 12 }]}>SECONDARY CONTACT (OPTIONAL)</Text>
          <TextInput
            value={altPhone}
            onChangeText={setAltPhone}
            placeholder="+91 Enter alternate contact number"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
          />
        </View>

        <SmoothTransitionView transitionKey={error || 'no-error'}>
          {error ? <Text style={styles.errorBanner}>{error}</Text> : null}
        </SmoothTransitionView>

        <SmoothTransitionView transitionKey={savedBanner ? 'saved' : 'idle'}>
          {savedBanner ? (
            <View style={styles.savedPill}>
              <Check size={14} color={Colors.success} />
              <Text style={styles.savedText}>Client profile updated</Text>
            </View>
          ) : null}
        </SmoothTransitionView>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>SAVE CHANGES</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>CANCEL</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.changePwLink}
          onPress={() => navigation.navigate('ChangePassword')}>
          <Text style={styles.changePwText}>Change password</Text>
        </TouchableOpacity>
        </View>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  avatarSection: { alignItems: 'center', marginBottom: 18 },
  avatarWrap: { position: 'relative' },
  avatar: { width: 92, height: 92, borderRadius: 46 },
  camBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameHeading: { fontFamily: Fonts.serif, fontSize: 22, color: Colors.textPrimary, marginTop: 12 },
  tierSub: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  photoLinksRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6, marginTop: 10 },
  photoLinks: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold, letterSpacing: 0.7 },
  photoHintText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 6, textAlign: 'center' },
  card: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 16, marginBottom: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  cardTitle: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary },
  confTag: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 0.9, color: Colors.gold },
  fieldLabel: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 0.8, fontWeight: '600', color: Colors.textSecondary, marginBottom: 6, marginTop: 10 },
  verifiedTag: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  input: { backgroundColor: Colors.surfacePill, borderRadius: Radii.md, paddingHorizontal: 14, height: 46, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary },
  phoneRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfacePill, borderRadius: Radii.md, paddingHorizontal: 14, height: 46, gap: 10 },
  prefix: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  phoneInput: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary, paddingVertical: 0 },
  dobRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfacePill, borderRadius: Radii.md, paddingHorizontal: 14, height: 46 },
  dobInput: { flex: 1, fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textPrimary, paddingVertical: 0 },
  bdayNote: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  bdayText: { flex: 1, fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary },
  genderRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  genderChip: { flex: 1, minWidth: 86, paddingVertical: 10, borderRadius: Radii.md, backgroundColor: Colors.surfacePill, alignItems: 'center', paddingHorizontal: 6 },
  genderChipCompact: { minWidth: '46%' },
  genderChipActive: { backgroundColor: Colors.obsidian },
  genderText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.textPrimary, textAlign: 'center' },
  errorBanner: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.danger, textAlign: 'center', marginBottom: 10 },
  savedPill: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 10 },
  savedText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.success },
  saveBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  saveText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1.2, color: Colors.white },
  cancelBtn: { alignItems: 'center', paddingVertical: 14 },
  cancelText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '600', color: Colors.textSecondary },
  changePwLink: { alignItems: 'center', paddingBottom: 10 },
  changePwText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', color: Colors.gold },
});
