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
import { ChevronLeft, Clock, Lock, MessageSquare, Pencil, Smartphone } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { MobileFormView } from '../../components/MobileFormView';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'OtpVerification'>;

export const OtpVerificationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { formMaxWidth, horizontalPadding } = useResponsive();
  const phone = route.params?.phone || '+91 •••••••421';
  const [digits, setDigits] = useState(['8', '4', '2', '', '', '']);
  const [focusedIdx, setFocusedIdx] = useState(3);
  const [seconds, setSeconds] = useState(48);
  const inputRefs = useRef<Array<React.ComponentRef<typeof TextInput> | null>>([]);

  const hasRemaining = seconds > 0;

  useEffect(() => {
    if (!hasRemaining) return;
    const id = setInterval(() => {
      setSeconds(s => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [hasRemaining]);

  const updateDigit = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '');
    if (clean.length > 1) {
      // Support pasting a full 6-digit OTP across boxes
      const chars = clean.slice(0, 6).split('');
      const next = [...digits];
      chars.forEach((ch, offset) => {
        if (idx + offset < 6) {
          next[idx + offset] = ch;
        }
      });
      setDigits(next);
      const nextFocus = Math.min(5, idx + chars.length);
      inputRefs.current[nextFocus]?.focus();
      return;
    }
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyPress = (idx: number, key: string) => {
    if (key === 'Backspace' && !digits[idx] && idx > 0) {
      const next = [...digits];
      next[idx - 1] = '';
      setDigits(next);
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerify = () => {
    if (route.params?.flow === 'reset') {
      navigation.navigate('CreateNewPassword');
    } else {
      navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={8}>
          <ChevronLeft size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.topTitle} numberOfLines={1} maxFontSizeMultiplier={1.15}>VERIFICATION</Text>
          <Text style={styles.topSub} numberOfLines={1} maxFontSizeMultiplier={1.15}>SAINT ROMAN</Text>
        </View>
        <View style={styles.topSpacer} />
      </View>

      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: Math.max(horizontalPadding, 16) },
          formMaxWidth ? { maxWidth: formMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.center}>
          <View style={styles.lockRingOuter}>
            <View style={styles.lockRingInner}>
              <Lock size={20} color={Colors.textPrimary} />
            </View>
            <View style={styles.goldCornerDot} />
          </View>

          <View style={styles.clientPill}>
            <View style={styles.goldDot} />
            <Text style={styles.clientPillText}>PRIVATE CLIENT VERIFICATION</Text>
          </View>

          <Text style={styles.heading}>Verify Your Account</Text>
          <Text style={styles.sub}>
            Please enter the 6-digit atelier authentication code delivered to your private device.
          </Text>

          <View style={styles.phonePill}>
            <Smartphone size={14} color={Colors.textSecondary} />
            <Text style={styles.phoneText} numberOfLines={1} maxFontSizeMultiplier={1.15}>{phone}</Text>
            <TouchableOpacity
              style={styles.changeRow}
              onPress={() => navigation.goBack()}>
              <Text style={styles.changeText} maxFontSizeMultiplier={1.15}>Change</Text>
              <Pencil size={11} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.otpRow}>
          {digits.map((d, i) => (
            <TextInput
              key={i}
              ref={el => {
                inputRefs.current[i] = el;
              }}
              value={d}
              onChangeText={v => updateDigit(i, v)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(i, nativeEvent.key)}
              onFocus={() => setFocusedIdx(i)}
              keyboardType="number-pad"
              returnKeyType={i === 5 ? 'done' : 'next'}
              textContentType="oneTimeCode"
              maxFontSizeMultiplier={1.15}
              style={[styles.otpBox, focusedIdx === i && styles.otpBoxActive]}
              textAlign="center"
            />
          ))}
        </View>

        <View style={styles.timerCard}>
          <View style={styles.timerRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Clock size={14} color={Colors.textSecondary} />
              <Text style={styles.timerLabel}>Code validity:</Text>
            </View>
            <Text style={styles.timerVal}>00:{seconds.toString().padStart(2, '0')}</Text>
          </View>
          <View style={styles.timerDivider} />
          <View style={styles.timerRow}>
            <Text style={styles.timerLabel}>Didn&apos;t receive code?</Text>
            <TouchableOpacity onPress={() => setSeconds(48)}>
              <Text style={styles.resendText}>RESEND OTP</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={handleVerify} activeOpacity={0.85}>
          <Text style={styles.primaryBtnText} maxFontSizeMultiplier={1.15}>VERIFY & ENTER ATELIER →</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.whatsappBtn} onPress={() => setSeconds(48)}>
          <MessageSquare size={16} color={Colors.success} />
          <Text style={styles.whatsappText} maxFontSizeMultiplier={1.15}>SEND CODE VIA WHATSAPP</Text>
        </TouchableOpacity>

        <View style={styles.maisonCard}>
          <Image source={Images.otpCardThumb} style={styles.maisonThumb} resizeMode="cover" fadeDuration={0} />
          <View style={{ flex: 1 }}>
            <View style={styles.maisonHeaderRow}>
              <Text style={styles.maisonBrand}>Maison Ellora</Text>
              <Text style={styles.maisonTag}>• SIGNATURE SERVICE</Text>
            </View>
            <Text style={styles.maisonBody}>
              Your credentials preserve personalized haute-couture fittings and curated archives.
            </Text>
          </View>
        </View>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28 },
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
  topTitle: { fontFamily: Fonts.serif, fontSize: 14, letterSpacing: 1.4, color: Colors.textPrimary },
  topSub: { fontFamily: Fonts.sans, fontSize: 8.5, letterSpacing: 2, color: Colors.textMuted },
  topSpacer: { width: 28 },
  center: { alignItems: 'center', marginTop: 10 },
  lockRingOuter: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: Colors.surfaceSand,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 14,
  },
  lockRingInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldCornerDot: {
    position: 'absolute',
    top: 4,
    right: 6,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.gold,
  },
  clientPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.surfacePill,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    marginBottom: 14,
  },
  goldDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.gold },
  clientPillText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    letterSpacing: 1,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  heading: { fontFamily: Fonts.serif, fontSize: 26, color: Colors.textPrimary, marginBottom: 8 },
  sub: {
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  phonePill: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surfacePill,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    marginBottom: 22,
    maxWidth: '100%',
  },
  phoneText: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '600', color: Colors.textPrimary, flexShrink: 1 },
  changeRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginLeft: 6 },
  changeText: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 20,
  },
  otpBox: {
    flex: 1,
    height: 54,
    borderRadius: 12,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    fontFamily: Fonts.serif,
    fontSize: 20,
    color: Colors.textPrimary,
  },
  otpBoxActive: {
    backgroundColor: Colors.surfaceSand,
    borderColor: Colors.borderStrong,
  },
  timerCard: {
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.lg,
    padding: 16,
    marginBottom: 20,
  },
  timerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timerDivider: { height: StyleSheet.hairlineWidth, backgroundColor: Colors.border, marginVertical: 12 },
  timerLabel: { fontFamily: Fonts.sans, fontSize: 13, color: Colors.textSecondary },
  timerVal: { fontFamily: Fonts.sans, fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  resendText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textMuted },
  primaryBtn: {
    backgroundColor: Colors.obsidian,
    height: 52,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primaryBtnText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.3,
    color: Colors.white,
  },
  whatsappBtn: {
    backgroundColor: Colors.white,
    height: 48,
    borderRadius: Radii.pill,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 22,
  },
  whatsappText: {
    fontFamily: Fonts.sans,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.textPrimary,
  },
  maisonCard: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    padding: 14,
    flexDirection: 'row',
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  maisonThumb: { width: 58, height: 74, borderRadius: Radii.sm },
  maisonHeaderRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginBottom: 4 },
  maisonBrand: { fontFamily: Fonts.serifItalic, fontSize: 14, color: Colors.textPrimary },
  maisonTag: { fontFamily: Fonts.sans, fontSize: 9.5, letterSpacing: 1, color: Colors.gold, fontWeight: '700' },
  maisonBody: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 17 },
});
