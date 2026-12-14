import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Lock, Mail, RotateCcw } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MobileFormView } from '../../components/MobileFormView';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const { formMaxWidth, horizontalPadding } = useResponsive();
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const isEmailValid = email.trim().includes('@') && email.trim().includes('.');

  const handleSend = () => {
    if (!isEmailValid) {
      setErrorMsg('Please enter a valid registered email address.');
      return;
    }
    setErrorMsg(null);
    navigation.navigate('PasswordResetSent', { email: email.trim() });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ChevronLeft size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1} maxFontSizeMultiplier={1.15}>RECOVERY</Text>
        <View style={styles.topSpacer} />
      </View>

      <MobileFormView
        contentContainerStyle={[
          styles.body,
          { paddingHorizontal: Math.max(horizontalPadding, 18) },
          formMaxWidth ? { maxWidth: formMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.center}>
          <View style={styles.iconCircle}>
            <RotateCcw size={22} color={Colors.gold} />
          </View>
          <Text style={styles.eyebrow}>MAISON DE HAUTE COUTURE</Text>
          <Text style={styles.heading}>Forgot Your Password?</Text>
          <Text style={styles.sub}>
            Enter your registered email address to receive a secure password reset link.
          </Text>
        </View>

        {errorMsg ? (
          <SmoothTransitionView transitionKey={errorMsg} animateOnMount duration={180} style={styles.errorBanner}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </SmoothTransitionView>
        ) : null}

        <Text style={styles.label}>EMAIL ADDRESS</Text>
        <View style={styles.inputRow}>
          <Mail size={16} color={Colors.gold} />
          <TextInput
            value={email}
            onChangeText={t => {
              setEmail(t);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder="e.g. client@ellora-atelier.com"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            returnKeyType="done"
            onSubmitEditing={handleSend}
          />
        </View>

        <TouchableOpacity
          style={[styles.sendBtn, isEmailValid && styles.sendBtnActive]}
          onPress={handleSend}
          activeOpacity={0.85}>
          <Text
            style={[styles.sendText, isEmailValid && styles.sendTextActive]}
            maxFontSizeMultiplier={1.15}>
            SEND RESET LINK →
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backLoginBtn} onPress={() => navigation.navigate('SignIn')}>
          <Text style={styles.backLoginText} maxFontSizeMultiplier={1.15}>← BACK TO LOGIN</Text>
        </TouchableOpacity>

        <View style={styles.bottomSection}>
          <View style={styles.tlsPill}>
            <Lock size={12} color={Colors.textSecondary} />
            <Text style={styles.tlsText} numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.1}>
              256-BIT MAISON TLS ENCRYPTION
            </Text>
          </View>
          <Text style={styles.assistText}>
            Need assistance?{' '}
            <Text
              style={styles.assistLink}
              onPress={() => navigation.navigate('HelpSupport')}>
              Contact Atelier Concierge
            </Text>
          </Text>
        </View>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  topBar: {
    height: 54,
    backgroundColor: Colors.bg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontFamily: Fonts.serif, fontSize: 15, letterSpacing: 1.2, color: Colors.textPrimary },
  topSpacer: { width: 28 },
  body: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 28 },
  center: { alignItems: 'center', marginBottom: 28 },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.surfaceSand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  eyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    letterSpacing: 1.2,
    color: Colors.gold,
    fontWeight: '600',
    marginBottom: 8,
  },
  heading: {
    fontFamily: Fonts.serif,
    fontSize: 28,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 10,
  },
  sub: {
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 12,
  },
  label: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    letterSpacing: 1,
    fontWeight: '600',
    color: Colors.gold,
    marginBottom: 8,
  },
  inputRow: {
    backgroundColor: Colors.white,
    borderRadius: Radii.md,
    height: 52,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  input: { flex: 1, fontFamily: Fonts.sans, fontSize: 14, color: Colors.textPrimary },
  sendBtn: {
    marginTop: 22,
    height: 52,
    borderRadius: Radii.pill,
    backgroundColor: Colors.sandBtn,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnActive: { backgroundColor: Colors.obsidian },
  sendText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.textPrimary,
  },
  sendTextActive: { color: Colors.white },
  backLoginBtn: { marginTop: 24, alignItems: 'center' },
  backLoginText: {
    fontFamily: Fonts.sans,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.textPrimary,
  },
  bottomSection: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 26, gap: 12 },
  tlsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surfacePill,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    maxWidth: '100%',
  },
  tlsText: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, color: Colors.textSecondary, flexShrink: 1 },
  assistText: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, textAlign: 'center' },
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
