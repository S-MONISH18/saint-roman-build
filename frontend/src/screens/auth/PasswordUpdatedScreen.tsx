import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'PasswordUpdated'>;

export const PasswordUpdatedScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <MaisonCareStatusPage
      headerSubtitle="ACCOUNT ACCESS"
      eyebrow="ACCOUNT SECURED"
      headline="Password updated."
      description="Your new password is ready. Sign in again to return to your personal atelier."
      careLines={['For your privacy, keep your password unique and never share it.']}
      primaryLabel="RETURN TO SIGN IN"
      onPrimaryPress={() => navigation.reset({ index: 0, routes: [{ name: 'SignIn' }] })}
    />
  );
};
