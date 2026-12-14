import React, { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { useResponsive } from '../../utils/responsive';

type Props = NativeStackScreenProps<RootStackParamList, 'AddPaymentMethod'>;

export const AddPaymentMethodScreen: React.FC<Props> = ({ navigation }) => {
  const { addPaymentMethod } = useApp();
  const { contentMaxWidth } = useResponsive();
  const [holderName, setHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const cardRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const expiryRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const cvvRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const handleSave = () => {
    const digits = cardNumber.replace(/\D/g, '');
    const cvvDigits = cvv.replace(/\D/g, '');
    if (!holderName.trim()) {
      setErrorMsg('Please enter the cardholder name.');
      return;
    }
    if (digits.length < 12) {
      setErrorMsg('Please enter a valid 12–19 digit card number.');
      return;
    }
    if (!expiry.trim() || expiry.trim().length < 4) {
      setErrorMsg('Please enter a valid expiry date (MM / YY).');
      return;
    }
    if (cvvDigits.length < 3 || cvvDigits.length > 4) {
      setErrorMsg('Please enter a valid 3 or 4 digit security code.');
      return;
    }
    setErrorMsg(null);
    const last4 = digits.slice(-4);
    const network = digits.startsWith('5')
      ? 'MASTERCARD WORLD'
      : digits.startsWith('3')
      ? 'AMEX PLATINUM'
      : 'VISA INFINITE';
    addPaymentMethod({
      type: 'card',
      label: network,
      sublabel: `Infinite Privilege •••• ${last4}`,
      last4,
      holderName: holderName.trim(),
      expiry: expiry.trim(),
      tierBadge: 'Infinite Privilege',
      isDefault: true,
    });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <AtelierHeader variant="minimal" subtitle="PAYMENT PORTFOLIO" />
      <MobileFormView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}>
        <Text style={styles.eyebrow}>SECURE PAYMENT PORTFOLIO</Text>
        <Text style={styles.heading}>Add a payment method</Text>
        <Text style={styles.sub}>Save a card for a more effortless checkout.</Text>

        <View style={styles.typePill}>
          <Text style={styles.typeText}>CREDIT / DEBIT CARD</Text>
        </View>

        {errorMsg ? (
          <SmoothTransitionView transitionKey={errorMsg} animateOnMount duration={180} style={styles.errorBanner}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </SmoothTransitionView>
        ) : null}

        <Text style={styles.label}>CARDHOLDER NAME</Text>
        <TextInput
          value={holderName}
          onChangeText={t => {
            setHolderName(t);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="e.g. Aadhavan Ramanathan"
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
          returnKeyType="next"
          onSubmitEditing={() => cardRef.current?.focus()}
        />

        <Text style={styles.label}>CARD NUMBER</Text>
        <TextInput
          ref={cardRef}
          value={cardNumber}
          onChangeText={t => {
            setCardNumber(t);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="4532 •••• •••• 8820"
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={19}
          returnKeyType="next"
          onSubmitEditing={() => expiryRef.current?.focus()}
        />

        <Text style={styles.label}>EXPIRY DATE</Text>
        <TextInput
          ref={expiryRef}
          value={expiry}
          onChangeText={t => {
            setExpiry(t);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="08 / 29"
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
          keyboardType="numbers-and-punctuation"
          maxLength={7}
          returnKeyType="next"
          onSubmitEditing={() => cvvRef.current?.focus()}
        />

        <Text style={styles.label}>SECURITY CODE</Text>
        <TextInput
          ref={cvvRef}
          value={cvv}
          onChangeText={t => {
            setCvv(t);
            if (errorMsg) setErrorMsg(null);
          }}
          placeholder="•••"
          placeholderTextColor={Colors.textMuted}
          style={styles.input}
          keyboardType="number-pad"
          maxLength={4}
          returnKeyType="done"
          onSubmitEditing={handleSave}
          secureTextEntry
        />

        <Text style={styles.disclaimer}>
          Your security code is never stored. Card details are securely handled by your payment
          provider.
        </Text>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText} maxFontSizeMultiplier={1.15}>SAVE PAYMENT METHOD</Text>
        </TouchableOpacity>
        <AtelierFooter marginHorizontal={0} />
      </MobileFormView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { padding: 20, paddingBottom: 34 },
  eyebrow: { fontFamily: Fonts.sans, fontSize: 10, letterSpacing: 1.2, fontWeight: '700', color: Colors.gold },
  heading: { fontFamily: Fonts.serif, fontSize: 28, color: Colors.textPrimary, marginTop: 6 },
  sub: { fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textSecondary, marginTop: 4, marginBottom: 20 },
  typePill: { backgroundColor: Colors.surfaceSand, borderRadius: Radii.pill, paddingVertical: 12, paddingHorizontal: 18, marginBottom: 20 },
  typeText: { fontFamily: Fonts.sans, fontSize: 11.5, fontWeight: '700', color: Colors.textPrimary, letterSpacing: 0.8 },
  label: { fontFamily: Fonts.sans, fontSize: 10.5, letterSpacing: 1, fontWeight: '600', color: Colors.textSecondary, marginBottom: 8 },
  input: { backgroundColor: Colors.white, borderRadius: Radii.lg, paddingHorizontal: 16, height: 50, fontFamily: Fonts.sans, fontSize: 14, color: Colors.textPrimary, marginBottom: 16, borderWidth: StyleSheet.hairlineWidth, borderColor: Colors.border },
  disclaimer: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.textSecondary, lineHeight: 18, marginTop: 6, marginBottom: 22 },
  saveBtn: { backgroundColor: Colors.obsidian, height: 52, borderRadius: Radii.pill, alignItems: 'center', justifyContent: 'center' },
  saveText: { fontFamily: Fonts.sans, fontSize: 12, fontWeight: '700', letterSpacing: 1.2, color: Colors.white },
  errorBanner: { backgroundColor: Colors.dangerBg, borderRadius: Radii.md, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 14 },
  errorText: { fontFamily: Fonts.sans, fontSize: 12, color: Colors.danger, fontWeight: '600', textAlign: 'center' },
});
