import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'PasswordResetSent'>;

export const PasswordResetSentScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <MaisonCareStatusPage
      headerSubtitle="ACCOUNT ACCESS"
      eyebrow="CHECK YOUR INBOX"
      headline="A fresh start awaits."
      description="If an account exists for your email address, you'll receive a secure password reset link shortly."
      careLines={[
        'Check your spam folder too. Only use the most recent reset email.',
      ]}
      primaryLabel="OPEN RESET LINK • DEMO"
      onPrimaryPress={() => navigation.navigate('CreateNewPassword')}
      secondaryLabel="BACK TO SIGN IN"
      onSecondaryPress={() => navigation.navigate('SignIn')}
    />
  );
};
