import React, { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AtelierHeader } from '../../components/AtelierHeader';
import { MobileFormView } from '../../components/MobileFormView';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'AddPaymentMethod'>;

export const AddPaymentMethodScreen: React.FC<Props> = ({ navigation }) => {
  const { addPaymentMethod } = useApp();
  const [holderName, setHolderName] = useState('Aadhavan Ramanathan');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 8820');
  const [expiry, setExpiry] = useState('08 / 29');
  const [cvv, setCvv] = useState('•••');
  const cardRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const expiryRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const cvvRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const handleSave = () => {
    const digits = cardNumber.replace(/\D/g, '');
    const last4 = digits.slice(-4) || '8820';
    addPaymentMethod({
      type: 'card',
      label: 'VISA INFINITE',
      sublabel: `Infinite Privilege •••• ${last4}`,
      last4,
      holderName,
      expiry,
      tierBadge: 'Infinite Privilege',
      isDefault: true,
    });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <AtelierHeader variant="minimal" subtitle="PAYMENT PORTFOLIO" />
      <MobileFormView contentContainerStyle={styles.scroll}>
        <Text style={styles.eyebrow}>SECURE PAYMENT PORTFOLIO</Text>
        <Text style={styles.heading}>Add a payment method</Text>
        <Text style={styles.sub}>Save a card for a more effortless checkout.</Text>

        <View style={styles.typePill}>
          <Text style={styles.typeText}>CREDIT / DEBIT CARD</Text>
        </View>

        <Text style={styles.label}>CARDHOLDER NAME</Text>
        <TextInput
          value={holderName}
          onChangeText={setHolderName}
          style={styles.input}
          returnKeyType="next"
          onSubmitEditing={() => cardRef.current?.focus()}
        />

        <Text style={styles.label}>CARD NUMBER</Text>
        <TextInput
          ref={cardRef}
          value={cardNumber}
          onChangeText={setCardNumber}
          style={styles.input}
          keyboardType="number-pad"
          returnKeyType="next"
          onSubmitEditing={() => expiryRef.current?.focus()}
        />

        <Text style={styles.label}>EXPIRY DATE</Text>
        <TextInput
          ref={expiryRef}
          value={expiry}
          onChangeText={setExpiry}
          style={styles.input}
          keyboardType="numbers-and-punctuation"
          returnKeyType="next"
          onSubmitEditing={() => cvvRef.current?.focus()}
        />

        <Text style={styles.label}>SECURITY CODE</Text>
        <TextInput
          ref={cvvRef}
          value={cvv}
          onChangeText={setCvv}
          style={styles.input}
          keyboardType="number-pad"
          returnKeyType="done"
          secureTextEntry
        />

        <Text style={styles.disclaimer}>
          Your security code is never stored. Card details are securely handled by your payment
          provider.
        </Text>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>SAVE PAYMENT METHOD</Text>
        </TouchableOpacity>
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
});
