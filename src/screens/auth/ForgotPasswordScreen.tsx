import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, Lock, Mail, RotateCcw, User } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MobileFormView } from '../../components/MobileFormView';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ChevronLeft size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>NO ISSUES</Text>
        <View style={styles.accountBadge}>
          <User size={15} color={Colors.white} />
        </View>
      </View>

      <MobileFormView contentContainerStyle={styles.body}>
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

        <Text style={styles.label}>EMAIL ADDRESS</Text>
        <View style={styles.inputRow}>
          <Mail size={16} color={Colors.gold} />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="e.g. client@ellora-atelier.com"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            returnKeyType="done"
            onSubmitEditing={() => navigation.navigate('PasswordResetSent', { email })}
          />
        </View>

        <TouchableOpacity
          style={[styles.sendBtn, email.includes('@') && styles.sendBtnActive]}
          onPress={() => navigation.navigate('PasswordResetSent', { email })}
          activeOpacity={0.85}>
          <Text style={[styles.sendText, email.includes('@') && styles.sendTextActive]}>
            SEND RESET LINK →
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.backLoginBtn} onPress={() => navigation.navigate('SignIn')}>
          <Text style={styles.backLoginText}>← BACK TO LOGIN</Text>
        </TouchableOpacity>

        <View style={styles.bottomSection}>
          <View style={styles.tlsPill}>
            <Lock size={12} color={Colors.textSecondary} />
            <Text style={styles.tlsText}>256-BIT MAISON TLS ENCRYPTION</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  headerTitle: { fontFamily: Fonts.serif, fontSize: 16, letterSpacing: 1, color: Colors.textPrimary },
  accountBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
  },
  tlsText: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, color: Colors.textSecondary },
  assistText: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
  assistLink: { color: Colors.textPrimary, textDecorationLine: 'underline', fontWeight: '600' },
});
