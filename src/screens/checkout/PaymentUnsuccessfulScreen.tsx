import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'PaymentUnsuccessful'>;

export const PaymentUnsuccessfulScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <MaisonCareStatusPage
      headerSubtitle="SECURE CHECKOUT"
      eyebrow="PAYMENT NEEDS ATTENTION"
      headline="Let's try that again."
      description="Your payment could not be completed. Your bag is saved, and no order has been placed."
      careLines={['If a debit appears, check with your payment provider before retrying.']}
      primaryLabel="TRY PAYMENT AGAIN"
      onPrimaryPress={() => navigation.goBack()}
      secondaryLabel="CHOOSE ANOTHER METHOD"
      onSecondaryPress={() => navigation.navigate('PaymentMethod', { fromCheckout: true })}
    />
  );
};
