import React, { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, ChevronLeft, Eye, EyeOff, KeyRound, Lock, RotateCcw, ShieldCheck } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MobileFormView } from '../../components/MobileFormView';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateNewPassword'>;

export const CreateNewPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const { formMaxWidth, horizontalPadding } = useResponsive();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const confirmRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const hasLen = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumOrSym = /[0-9!@#$%^&*]/.test(password);
  const matches = password.length > 0 && password === confirm;
  const valid = hasLen && hasUpper && hasNumOrSym && matches;

  const rules = [
    { label: 'Minimum 8 characters in length', ok: hasLen },
    { label: 'At least one uppercase character (A–Z)', ok: hasUpper },
    { label: 'At least one number or special symbol', ok: hasNumOrSym },
    { label: 'Both passwords match perfectly', ok: matches },
  ];

  const handleUpdate = () => {
    if (!valid) {
      setErrorMsg('Please meet all security requirements and confirm your password.');
      return;
    }
    setErrorMsg(null);
    navigation.navigate('PasswordUpdated');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ChevronLeft size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1} maxFontSizeMultiplier={1.15}>SECURITY</Text>
        <View style={styles.topSpacer} />
      </View>

      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: Math.max(horizontalPadding, 16) },
          formMaxWidth ? { maxWidth: formMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.center}>
          <View style={styles.iconCircle}>
            <RotateCcw size={21} color={Colors.gold} />
          </View>
          <Text style={styles.eyebrow}>SECURITY & ACCESS</Text>
          <Text style={styles.heading}>Create New Password</Text>
          <Text style={styles.sub}>
            Choose an authentic, strong key to safeguard your personal curation.
          </Text>
        </View>

        {errorMsg ? (
          <SmoothTransitionView transitionKey={errorMsg} animateOnMount duration={180} style={styles.errorBanner}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </SmoothTransitionView>
        ) : null}

        <View style={styles.labelRow}>
          <Text style={styles.label}>NEW PASSWORD</Text>
          <SmoothTransitionView transitionKey={valid ? 'SOVEREIGN' : 'QUIET'} duration={160} slideOffset={2}>
            <Text style={styles.quietText}>{valid ? 'SOVEREIGN' : 'QUIET'}</Text>
          </SmoothTransitionView>
        </View>
        <View style={styles.inputRow}>
          <KeyRound size={16} color={Colors.textMuted} />
          <TextInput
            value={password}
            onChangeText={t => {
              setPassword(t);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder="Enter new password"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!show1}
            style={styles.input}
            returnKeyType="next"
            onSubmitEditing={() => confirmRef.current?.focus()}
          />
          <TouchableOpacity onPress={() => setShow1(p => !p)} hitSlop={8}>
            {show1 ? <Eye size={17} color={Colors.textSecondary} /> : <EyeOff size={17} color={Colors.textSecondary} />}
          </TouchableOpacity>
        </View>

        <View style={styles.strengthBars}>
          {[hasLen, hasUpper, hasNumOrSym, matches].map((ok, i) => (
            <View key={i} style={[styles.bar, ok && styles.barOk]} />
          ))}
        </View>

        <Text style={[styles.label, { marginTop: 14 }]}>CONFIRM NEW PASSWORD</Text>
        <View style={styles.inputRow}>
          <Lock size={16} color={Colors.textMuted} />
          <TextInput
            ref={confirmRef}
            value={confirm}
            onChangeText={t => {
              setConfirm(t);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder="Re-enter new password"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!show2}
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={handleUpdate}
          />
          <TouchableOpacity onPress={() => setShow2(p => !p)} hitSlop={8}>
            {show2 ? <Eye size={17} color={Colors.textSecondary} /> : <EyeOff size={17} color={Colors.textSecondary} />}
          </TouchableOpacity>
        </View>

        <View style={styles.rulesCard}>
          <View style={styles.rulesHeader}>
            <Text style={styles.rulesTitle}>ATELIER SECURITY STANDARD</Text>
            <ShieldCheck size={16} color={Colors.gold} />
          </View>
          {rules.map(r => (
            <View key={r.label} style={styles.ruleRow}>
              <View style={[styles.ruleCircle, r.ok && styles.ruleCircleOk]}>
                <Check size={11} color={r.ok ? Colors.white : Colors.textMuted} strokeWidth={2.5} />
              </View>
              <Text style={[styles.ruleText, r.ok && { color: Colors.textPrimary }]}>{r.label}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.updateBtn, valid && styles.updateBtnActive]}
          onPress={handleUpdate}
          activeOpacity={0.85}>
          <Text style={[styles.updateBtnText, valid && styles.updateBtnTextActive]} maxFontSizeMultiplier={1.15}>
            UPDATE CREDENTIALS →
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.returnLink} onPress={() => navigation.navigate('SignIn')}>
          <Text style={styles.returnText} maxFontSizeMultiplier={1.15}>← RETURN TO SIGN IN</Text>
        </TouchableOpacity>

        <View style={styles.cryptoPill}>
          <Lock size={12} color={Colors.textSecondary} />
          <Text style={styles.cryptoText} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1}>
            256-Bit Maison Cryptographic Security
          </Text>
        </View>

        <Text style={styles.assistText}>
          Require private assistance?{' '}
          <Text style={styles.assistLink} onPress={() => navigation.navigate('HelpSupport')}>
            Contact Atelier Concierge
          </Text>
        </Text>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 30 },
  topBar: {
    height: 54,
    paddingHorizontal: 16,
    backgroundColor: Colors.bg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontFamily: Fonts.serif, fontSize: 15, letterSpacing: 1.2, color: Colors.textPrimary },
  topSpacer: { width: 28 },
  center: { alignItems: 'center', marginTop: 12, marginBottom: 22 },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.surfaceSand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1.2, color: Colors.gold, fontWeight: '600', marginBottom: 6 },
  heading: { fontFamily: Fonts.serif, fontSize: 28, color: Colors.textPrimary, textAlign: 'center', marginBottom: 8 },
  sub: { fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textSecondary, textAlign: 'center', lineHeight: 20, paddingHorizontal: 14 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontFamily: Fonts.sans, fontSize: 10.5, letterSpacing: 1, fontWeight: '600', color: Colors.textSecondary, marginBottom: 8 },
  quietText: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, color: Colors.gold, marginBottom: 8 },
  inputRow: {
    backgroundColor: Colors.white,
    borderRadius: Radii.md,
    height: 50,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  input: { flex: 1, fontFamily: Fonts.sans, fontSize: 14, color: Colors.textPrimary },
  strengthBars: { flexDirection: 'row', gap: 6, marginTop: 8 },
  bar: { flex: 1, height: 3, borderRadius: 2, backgroundColor: Colors.border },
  barOk: { backgroundColor: Colors.gold },
  rulesCard: {
    marginTop: 18,
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.lg,
    padding: 16,
  },
  rulesHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  rulesTitle: { fontFamily: Fonts.sans, fontSize: 10.5, letterSpacing: 1, fontWeight: '700', color: Colors.textSecondary },
  ruleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  ruleCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ruleCircleOk: { backgroundColor: Colors.obsidian },
  ruleText: { flex: 1, fontFamily: Fonts.sans, fontSize: 13, color: Colors.textSecondary },
  updateBtn: {
    marginTop: 22,
    height: 52,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sandBtn,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateBtnActive: { backgroundColor: Colors.obsidian },
  updateBtnText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1.2, color: Colors.textMuted },
  updateBtnTextActive: { color: Colors.white },
  returnLink: { marginTop: 18, alignItems: 'center' },
  returnText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', letterSpacing: 1, color: Colors.textPrimary },
  cryptoPill: {
    alignSelf: 'center',
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surfacePill,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    maxWidth: '100%',
  },
  cryptoText: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, flexShrink: 1 },
  assistText: { textAlign: 'center', fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, marginTop: 14 },
  assistLink: { color: Colors.textPrimary, textDecorationLine: 'underline', fontWeight: '600' },
  errorBanner: {
    backgroundColor: Colors.dangerBg,
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 14,
  },
  errorText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: Colors.danger,
    fontWeight: '600',
    textAlign: 'center',
  },
});
