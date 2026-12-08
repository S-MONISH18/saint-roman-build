import React, { useRef, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AtSign, Check, Eye, EyeOff, Lock, Phone, RotateCcw, User, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { GenderPref, RootStackParamList } from '../../types';
import { animateLayout } from '../../utils/motion';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

const GENDERS: GenderPref[] = ['WOMEN', 'MEN', 'PREFER NOT TO SAY'];

export const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const { signUp, setActiveLegalModal } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [gender, setGender] = useState<GenderPref>('WOMEN');
  const [agreed, setAgreed] = useState(false);

  const emailRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const phoneRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const passRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const confirmRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const handleCreate = () => {
    signUp({
      name: fullName.trim() || 'Aadhavan Ramanathan',
      email: email.trim() || 'aadhavan.r@atelier-privilege.com',
      phone: phone.trim() || '98102 44910',
      gender,
    });
    navigation.navigate('OtpVerification', {
      phone: phone ? `+91 ${phone}` : '+91 •••••••421',
      flow: 'signup',
    });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <MobileFormView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
            <X size={21} color={Colors.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>CREATE</Text>
          <View style={styles.accountBadge}>
            <User size={15} color={Colors.white} />
          </View>
        </View>

        <View style={styles.heroWrap}>
          <Image source={Images.signupHero} style={styles.heroImg} resizeMode="cover" />
        </View>

        <Text style={styles.heading}>Create Your Account</Text>
        <Text style={styles.subtitle}>Join us and discover your style.</Text>

        <View style={styles.inputRow}>
          <User size={16} color={Colors.textMuted} />
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Full Name"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
          />
        </View>

        <View style={styles.inputRow}>
          <AtSign size={16} color={Colors.textMuted} />
          <TextInput
            ref={emailRef}
            value={email}
            onChangeText={setEmail}
            placeholder="Email Address"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            returnKeyType="next"
            onSubmitEditing={() => phoneRef.current?.focus()}
          />
        </View>

        <View style={styles.inputRow}>
          <Phone size={15} color={Colors.textMuted} />
          <Text style={styles.prefix}>+91</Text>
          <TextInput
            ref={phoneRef}
            value={phone}
            onChangeText={setPhone}
            placeholder="Mobile Number"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            keyboardType="phone-pad"
            returnKeyType="next"
            onSubmitEditing={() => passRef.current?.focus()}
          />
        </View>

        <View style={styles.inputRow}>
          <Lock size={15} color={Colors.textMuted} />
          <TextInput
            ref={passRef}
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!showPass}
            style={styles.input}
            returnKeyType="next"
            onSubmitEditing={() => confirmRef.current?.focus()}
          />
          <TouchableOpacity onPress={() => setShowPass(p => !p)} hitSlop={8}>
            {showPass ? (
              <Eye size={17} color={Colors.textSecondary} />
            ) : (
              <EyeOff size={17} color={Colors.textSecondary} />
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.inputRow}>
          <RotateCcw size={15} color={Colors.textMuted} />
          <TextInput
            ref={confirmRef}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirm Password"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!showConfirm}
            style={styles.input}
            returnKeyType="done"
          />
          <TouchableOpacity onPress={() => setShowConfirm(p => !p)} hitSlop={8}>
            {showConfirm ? (
              <Eye size={17} color={Colors.textSecondary} />
            ) : (
              <EyeOff size={17} color={Colors.textSecondary} />
            )}
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionLabel}>GENDER</Text>
        <View style={styles.genderRow}>
          {GENDERS.map(item => {
            const active = gender === item;
            return (
              <TouchableOpacity
                key={item}
                style={[styles.genderChip, active && styles.genderChipActive]}
                onPress={() => {
                  animateLayout('ease');
                  setGender(item);
                }}>
                <Text style={[styles.genderText, active && styles.genderTextActive]}>{item}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.agreeRow}
          onPress={() => setAgreed(p => !p)}
          activeOpacity={0.8}>
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed ? <Check size={13} color={Colors.white} strokeWidth={2.5} /> : null}
          </View>
          <Text style={styles.agreeText}>
            I agree to the{' '}
            <Text style={styles.inlineLink} onPress={() => setActiveLegalModal('terms')}>
              Terms & Conditions
            </Text>{' '}
            and{' '}
            <Text style={styles.inlineLink} onPress={() => setActiveLegalModal('privacy')}>
              Privacy Policy
            </Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.createBtn, agreed && styles.createBtnReady]}
          onPress={handleCreate}
          activeOpacity={0.85}>
          <Text style={[styles.createBtnText, agreed && styles.createBtnTextReady]}>
            CREATE ACCOUNT
          </Text>
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn} onPress={handleCreate}>
            <Text style={{ fontSize: 17 }}></Text>
            <Text style={styles.socialLabel}>Apple</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn} onPress={handleCreate}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: '#4285F4' }}>G</Text>
            <Text style={styles.socialLabel}>Google</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.loginFooter}>
          <Text style={styles.loginPrompt}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.loginLink}>Login</Text>
          </TouchableOpacity>
        </View>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingHorizontal: 20, paddingBottom: 30 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  headerTitle: {
    fontFamily: Fonts.serif,
    fontSize: 16,
    letterSpacing: 1.5,
    color: Colors.textPrimary,
  },
  accountBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroWrap: {
    marginTop: 6,
    height: 196,
    borderRadius: Radii.xl,
    overflow: 'hidden',
  },
  heroImg: { width: '100%', height: '100%' },
  heading: {
    fontFamily: Fonts.serif,
    fontSize: 28,
    color: Colors.textPrimary,
    marginTop: 20,
  },
  subtitle: {
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    color: Colors.textSecondary,
    marginTop: 4,
    marginBottom: 16,
  },
  inputRow: {
    backgroundColor: Colors.white,
    borderRadius: Radii.pill,
    height: 50,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  prefix: {
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    paddingRight: 4,
  },
  input: {
    flex: 1,
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    color: Colors.textPrimary,
  },
  sectionLabel: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    letterSpacing: 1,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginTop: 6,
    marginBottom: 10,
  },
  genderRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  genderChip: {
    flex: 1,
    minHeight: 40,
    borderRadius: Radii.pill,
    backgroundColor: Colors.surfacePill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  genderChipActive: {
    backgroundColor: Colors.obsidian,
  },
  genderText: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    fontWeight: '600',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  genderTextActive: { color: Colors.white },
  agreeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: { backgroundColor: Colors.obsidian, borderColor: Colors.obsidian },
  agreeText: { flex: 1, fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18 },
  inlineLink: { color: Colors.textPrimary, textDecorationLine: 'underline', fontWeight: '600' },
  createBtn: {
    height: 52,
    borderRadius: Radii.pill,
    backgroundColor: Colors.blushBtn,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createBtnReady: { backgroundColor: Colors.obsidian },
  createBtnText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.textPrimary,
  },
  createBtnTextReady: { color: Colors.white },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 18, gap: 10 },
  dividerLine: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: Colors.borderStrong },
  dividerText: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, color: Colors.textMuted },
  socialRow: { flexDirection: 'row', gap: 12 },
  socialBtn: {
    flex: 1,
    height: 46,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  socialLabel: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  loginFooter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 18,
    marginTop: 20,
  },
  loginPrompt: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
  loginLink: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    textDecorationLine: 'underline',
  },
});
