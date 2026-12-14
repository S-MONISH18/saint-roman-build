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
import { AtSign, ChevronRight, Compass, Eye, EyeOff, X } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Images } from '../../assets';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>;

export const SignInScreen: React.FC<Props> = ({ navigation }) => {
  const { signIn, continueAsGuest, setActiveLegalModal } = useApp();
  const { formMaxWidth, getScaledHeight, horizontalPadding } = useResponsive();
  const [email, setEmail] = useState('curator@ellora-atelier.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const passwordRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const heroHeight = getScaledHeight(192, 0.34);

  const handleSignIn = () => {
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both your email/mobile and password.');
      return;
    }
    setErrorMsg(null);
    signIn(email);
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  const handleSocialSignIn = () => {
    setErrorMsg(null);
    signIn(email.trim() || 'curator@ellora-atelier.com');
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  const handleGuest = () => {
    continueAsGuest();
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          { paddingHorizontal: Math.max(horizontalPadding, 16) },
          formMaxWidth ? { maxWidth: formMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={handleGuest} hitSlop={8}>
            <X size={21} color={Colors.textPrimary} strokeWidth={1.7} />
          </TouchableOpacity>
          <View style={styles.brandCenter}>
            <Image source={Images.srLogoSmall} style={styles.logo} resizeMode="contain" fadeDuration={0} />
            <View>
              <Text style={styles.brandTitle} maxFontSizeMultiplier={1.15}>SAINT ROMAN</Text>
              <Text style={styles.brandSub} maxFontSizeMultiplier={1.15}>PARIS</Text>
            </View>
          </View>
          <View style={{ width: 21 }} />
        </View>

        <View style={[styles.heroWrap, { height: heroHeight }]}>
          <Image source={Images.signinHero} style={styles.heroImg} resizeMode="cover" fadeDuration={0} />
          <View style={styles.insetThumbWrap}>
            <Image source={Images.prodMulberrySlip} style={styles.insetThumb} resizeMode="cover" fadeDuration={0} />
          </View>
        </View>

        <Text style={styles.heading} maxFontSizeMultiplier={1.2}>Welcome Back</Text>
        <Text style={styles.subtitle} maxFontSizeMultiplier={1.2}>Sign in to discover your style.</Text>

        {errorMsg ? (
          <SmoothTransitionView transitionKey={errorMsg} animateOnMount duration={180} style={styles.errorBanner}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </SmoothTransitionView>
        ) : null}

        <Text style={styles.label}>EMAIL OR MOBILE NUMBER</Text>
        <View style={styles.inputBox}>
          <TextInput
            value={email}
            onChangeText={t => {
              setEmail(t);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder="curator@saintroman-atelier.com"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
          />
          <AtSign size={17} color={Colors.textSecondary} />
        </View>

        <View style={styles.passwordLabelRow}>
          <Text style={styles.label}>PASSWORD</Text>
          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.forgotLink} maxFontSizeMultiplier={1.15}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.inputBox}>
          <TextInput
            ref={passwordRef}
            value={password}
            onChangeText={t => {
              setPassword(t);
              if (errorMsg) setErrorMsg(null);
            }}
            secureTextEntry={!showPassword}
            placeholder="Password"
            placeholderTextColor={Colors.textMuted}
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={handleSignIn}
          />
          <TouchableOpacity onPress={() => setShowPassword(p => !p)} hitSlop={8}>
            {showPassword ? (
              <EyeOff size={18} color={Colors.textSecondary} />
            ) : (
              <Eye size={18} color={Colors.textSecondary} />
            )}
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={handleSignIn} activeOpacity={0.88}>
          <Text style={styles.primaryBtnText} maxFontSizeMultiplier={1.15}>SIGN IN TO MAISON →</Text>
        </TouchableOpacity>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText} maxFontSizeMultiplier={1.15}>OR CONTINUE WITH</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn} onPress={handleSocialSignIn}>
            <Text style={styles.appleGlyph}></Text>
            <Text style={styles.socialLabel} maxFontSizeMultiplier={1.15}>APPLE</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn} onPress={handleSocialSignIn}>
            <Text style={styles.googleGlyph}>G</Text>
            <Text style={styles.socialLabel} maxFontSizeMultiplier={1.15}>GOOGLE</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.signupRow}>
          <Text style={styles.signupPrompt}>Don&apos;t have an atelier account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signupLink}>SIGN UP</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.guestCard} onPress={handleGuest} activeOpacity={0.85}>
          <View style={styles.guestIconWrap}>
            <Compass size={19} color={Colors.gold} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.guestTitle}>Explore as Guest</Text>
            <Text style={styles.guestSub}>Browse new couture runway drops</Text>
          </View>
          <View style={styles.guestArrowWrap}>
            <ChevronRight size={16} color={Colors.textPrimary} />
          </View>
        </TouchableOpacity>

        <View style={styles.legalFooter}>
          <TouchableOpacity onPress={() => setActiveLegalModal('terms')}>
            <Text style={styles.legalLink}>TERMS OF SERVICE</Text>
          </TouchableOpacity>
          <Text style={styles.legalDot}>•</Text>
          <TouchableOpacity onPress={() => setActiveLegalModal('privacy')}>
            <Text style={styles.legalLink}>PRIVACY POLICY</Text>
          </TouchableOpacity>
        </View>
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingHorizontal: 20, paddingBottom: 28 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 50,
    paddingVertical: 8,
  },
  brandCenter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logo: { width: 30, height: 30 },
  brandTitle: { fontFamily: Fonts.serif, fontSize: 15, letterSpacing: 1.4, color: Colors.gold },
  brandSub: { fontFamily: Fonts.sans, fontSize: 8.5, letterSpacing: 2.2, color: Colors.gold },
  heroWrap: {
    marginTop: 8,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    height: 192,
    position: 'relative',
  },
  heroImg: { width: '100%', height: '100%' },
  insetThumbWrap: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: Colors.white,
    overflow: 'hidden',
  },
  insetThumb: { width: '100%', height: '100%' },
  heading: {
    fontFamily: Fonts.serif,
    fontSize: 30,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginTop: 22,
  },
  subtitle: {
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 20,
  },
  label: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    letterSpacing: 0.9,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  passwordLabelRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
  },
  forgotLink: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    color: Colors.textPrimary,
    textDecorationLine: 'underline',
    marginBottom: 8,
  },
  inputBox: {
    backgroundColor: Colors.surfacePill,
    borderRadius: Radii.pill,
    height: 50,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  input: {
    flex: 1,
    fontFamily: Fonts.sans,
    fontSize: 14,
    color: Colors.textPrimary,
    paddingRight: 10,
  },
  primaryBtn: {
    marginTop: 22,
    backgroundColor: Colors.obsidian,
    height: 52,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: Colors.white,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    gap: 10,
  },
  dividerLine: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: Colors.borderStrong },
  dividerText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    letterSpacing: 1.2,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  socialRow: { flexDirection: 'row', gap: 12 },
  socialBtn: {
    flex: 1,
    height: 48,
    borderRadius: Radii.pill,
    backgroundColor: Colors.white,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  appleGlyph: { fontSize: 18, color: Colors.textPrimary },
  googleGlyph: { fontSize: 15, fontWeight: '700', color: '#4285F4' },
  socialLabel: {
    fontFamily: Fonts.sans,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.textPrimary,
  },
  signupRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 20,
    marginBottom: 18,
  },
  signupPrompt: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary },
  signupLink: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
    textDecorationLine: 'underline',
  },
  guestCard: {
    backgroundColor: Colors.surfaceSand,
    borderRadius: Radii.xl,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  guestIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guestTitle: { fontFamily: Fonts.sans, fontSize: 13.5, fontWeight: '700', color: Colors.textPrimary },
  guestSub: { fontFamily: Fonts.sans, fontSize: 11.5, color: Colors.textSecondary, marginTop: 2 },
  guestArrowWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  legalFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 20,
  },
  legalLink: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1, color: Colors.textSecondary },
  legalDot: { color: Colors.borderStrong },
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
