import React, { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Check, Eye, EyeOff, RotateCcw, ShieldCheck } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'ChangePassword'>;

export const ChangePasswordScreen: React.FC<Props> = ({ navigation }) => {
  const { user } = useApp();
  const { contentMaxWidth, horizontalPadding, isCompact } = useResponsive();
  const [curr, setCurr] = useState('');
  const [nextPw, setNextPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [s1, setS1] = useState(false);
  const [s2, setS2] = useState(false);
  const [s3, setS3] = useState(false);
  const [error, setError] = useState('');
  const nextRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const confirmRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const checks = [
    { label: '8+ characters', ok: nextPw.length >= 8 },
    { label: 'Uppercase letter', ok: /[A-Z]/.test(nextPw) },
    { label: 'Lowercase letter', ok: /[a-z]/.test(nextPw) },
    { label: 'One number', ok: /[0-9]/.test(nextPw) },
    { label: 'Special character (!@#$%^&*)', ok: /[!@#$%^&*]/.test(nextPw) },
  ];

  const match = nextPw.length > 0 && nextPw === confirmPw;
  const passedCount = checks.filter(c => c.ok).length;
  const filledBars = passedCount >= 5 ? 4 : passedCount >= 4 ? 3 : passedCount >= 2 ? 2 : passedCount >= 1 ? 1 : 0;
  const strengthLabel =
    passedCount >= 5
      ? 'SOVEREIGN (TIER IV)'
      : passedCount >= 4
      ? 'STRONG (TIER III)'
      : passedCount >= 2
      ? 'MODERATE (TIER II)'
      : 'DEVELOPING';
  const initials = user.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(p => p[0].toUpperCase())
    .join('') || 'SR';

  const handleSubmit = () => {
    if (!curr.trim()) {
      setError('Please enter your current password.');
      return;
    }
    if (passedCount < 4) {
      setError('Please fulfill at least 4 cryptographic password requirements.');
      return;
    }
    if (!match) {
      setError('New password and confirmation do not match.');
      return;
    }
    setError('');
    navigation.replace('PasswordUpdated');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="back" title="Change Password" subtitle="SAINT ROMAN" showSearch={false} showBell={false} showBag={false} showConcierge showAccount />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: horizontalPadding },
        ]}>
        <View style={{ width: '100%', maxWidth: contentMaxWidth, alignSelf: 'center' }}>
        <View style={styles.vaultPill}>
          <Text style={styles.vaultText}>• SOVEREIGN CREDENTIAL VAULT • 256-BIT</Text>
        </View>
        <Text style={styles.heading}>Change Password</Text>
        <Text style={styles.sub}>
          Keep your atelier account secured with private cryptographic standards.
        </Text>

        <View style={styles.userCard}>
          <View style={styles.initialsCircle}>
            <Text style={styles.initialsText}>{initials}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail} numberOfLines={1}>{user.email}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.lastLbl}>LAST UPDATE</Text>
            <Text style={styles.lastVal}>90d ago</Text>
          </View>
        </View>

        <View style={styles.rowBetween}>
          <Text style={styles.fieldLabel}>Current Password</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.forgotLink}>Forgot Current Password?</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.inputRow}>
          <TextInput
            value={curr}
            onChangeText={t => {
              setCurr(t);
              if (error) setError('');
            }}
            placeholder="Enter current password"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!s1}
            returnKeyType="next"
            onSubmitEditing={() => nextRef.current?.focus()}
            style={styles.input}
          />
          <TouchableOpacity onPress={() => setS1(p => !p)}>
            {s1 ? <Eye size={17} color={Colors.textSecondary} /> : <EyeOff size={17} color={Colors.textSecondary} />}
          </TouchableOpacity>
        </View>

        <Text style={[styles.fieldLabel, { marginTop: 16 }]}>New Password</Text>
        <View style={styles.inputRow}>
          <TextInput
            ref={nextRef}
            value={nextPw}
            onChangeText={t => {
              setNextPw(t);
              if (error) setError('');
            }}
            placeholder="Create new strong password"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!s2}
            returnKeyType="next"
            onSubmitEditing={() => confirmRef.current?.focus()}
            style={styles.input}
          />
          <TouchableOpacity onPress={() => setS2(p => !p)}>
            {s2 ? <Eye size={17} color={Colors.textSecondary} /> : <EyeOff size={17} color={Colors.textSecondary} />}
          </TouchableOpacity>
        </View>

        <View style={[styles.rowBetween, { marginTop: 12 }]}>
          <Text style={styles.strengthLbl}>PASSWORD STRENGTH</Text>
          <Text style={styles.strengthTier}>{strengthLabel}</Text>
        </View>
        <View style={styles.barsRow}>
          {[0, 1, 2, 3].map(i => (
            <View key={i} style={[styles.bar, i < filledBars && styles.barGold]} />
          ))}
        </View>

        <View style={styles.reqCard}>
          <Text style={styles.reqHeader}>CRYPTOGRAPHIC REQUIREMENTS</Text>
          <View style={styles.reqGrid}>
            {checks.map(c => (
              <View key={c.label} style={[styles.reqItem, isCompact && styles.reqItemCompact]}>
                <View style={[styles.reqDot, c.ok && styles.reqDotOk]}>
                  <Check size={10} color={Colors.white} strokeWidth={2.5} />
                </View>
                <Text style={styles.reqLabel}>{c.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.rowBetween, { marginTop: 16 }]}>
          <Text style={styles.fieldLabel}>Confirm New Password</Text>
          {match ? <Text style={styles.matchText}>✓ PASSWORDS MATCH</Text> : null}
        </View>
        <View style={styles.inputRow}>
          <TextInput
            ref={confirmRef}
            value={confirmPw}
            onChangeText={t => {
              setConfirmPw(t);
              if (error) setError('');
            }}
            placeholder="Re-enter new password"
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={!s3}
            returnKeyType="done"
            onSubmitEditing={handleSubmit}
            style={styles.input}
          />
          <TouchableOpacity onPress={() => setS3(p => !p)}>
            {s3 ? <Eye size={17} color={Colors.textSecondary} /> : <EyeOff size={17} color={Colors.textSecondary} />}
          </TouchableOpacity>
        </View>

        <SmoothTransitionView transitionKey={error || 'no-error'}>
          {error ? <Text style={styles.errorBanner}>{error}</Text> : null}
        </SmoothTransitionView>

        <TouchableOpacity
          style={styles.updateBtn}
          onPress={handleSubmit}>
          <Text style={styles.updateText}>UPDATE PASSWORD</Text>
          <RotateCcw size={15} color={Colors.white} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelLink} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Cancel & Return to Account</Text>
        </TouchableOpacity>

        <View style={styles.footerSeal}>
          <ShieldCheck size={15} color={Colors.gold} />
          <Text style={styles.footerText}>
            256-BIT SOVEREIGN TLS VAULT PROTECTION • MAISON CONFIDENTIAL
          </Text>
        </View>
        </View>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 16, paddingBottom: 34 },
  vaultPill: { alignSelf: 'flex-start', backgroundColor: Colors.surfaceSand, paddingHorizontal: 12, paddingVertical: 5, borderRadius: Radii.pill, marginBottom: 10 },
  vaultText: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 25, color: Colors.textPrimary },
  sub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, lineHeight: 18, marginTop: 4, marginBottom: 16 },
  userCard: {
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
  initialsCircle: { width: 42, height: 42, borderRadius: 21, backgroundColor: Colors.obsidian, alignItems: 'center', justifyContent: 'center' },
  initialsText: { fontFamily: Fonts.serif, fontSize: 15, color: Colors.white },
  userName: { fontFamily: Fonts.sans, fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  userEmail: { fontFamily: Fonts.sans, fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  lastLbl: { fontFamily: Fonts.sans, fontSize: 9, color: Colors.textMuted },
  lastVal: { fontFamily: Fonts.sans, fontSize: 11, fontWeight: '700', color: Colors.textPrimary, marginTop: 2 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  fieldLabel: { fontFamily: Fonts.sans, fontSize: 12.5, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  forgotLink: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, textDecorationLine: 'underline', marginBottom: 8 },
  inputRow: { backgroundColor: Colors.white, borderRadius: Radii.lg, paddingHorizontal: 14, height: 50, flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  input: { flex: 1, fontFamily: Fonts.sans, fontSize: 14, color: Colors.textPrimary, paddingVertical: 0 },
  errorBanner: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.danger, textAlign: 'center', marginTop: 12 },
  strengthLbl: { fontFamily: Fonts.sans, fontSize: 10, color: Colors.textMuted },
  strengthTier: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold },
  barsRow: { flexDirection: 'row', gap: 6, marginTop: 6, marginBottom: 12 },
  bar: { flex: 1, height: 3.5, borderRadius: 2, backgroundColor: Colors.border },
  barGold: { backgroundColor: Colors.gold },
  reqCard: { backgroundColor: Colors.white, borderRadius: Radii.xl, padding: 14, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  reqHeader: { fontFamily: Fonts.sans, fontSize: 9.5, fontWeight: '700', letterSpacing: 0.9, color: Colors.textMuted, marginBottom: 10 },
  reqGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  reqItem: { width: '47%', flexDirection: 'row', alignItems: 'center', gap: 7 },
  reqItemCompact: { width: '100%' },
  reqDot: { width: 16, height: 16, borderRadius: 8, backgroundColor: Colors.borderStrong, alignItems: 'center', justifyContent: 'center' },
  reqDotOk: { backgroundColor: Colors.obsidian },
  reqLabel: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textPrimary, flex: 1 },
  matchText: { fontFamily: Fonts.sans, fontSize: 10, fontWeight: '700', color: Colors.gold, marginBottom: 8 },
  updateBtn: { marginTop: 22, backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  updateText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1, color: Colors.white },
  cancelLink: { alignItems: 'center', paddingVertical: 14 },
  cancelText: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  footerSeal: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 6 },
  footerText: { fontFamily: Fonts.sans, fontSize: 10, color: Colors.textMuted, flex: 1, textAlign: 'center' },
});
