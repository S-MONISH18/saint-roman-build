import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { RootStackParamList } from '../../types';
import { navigateToTab } from '../../utils/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'ReviewSubmitted'>;

export const ReviewSubmittedScreen: React.FC<Props> = ({ navigation, route }) => {
  return (
    <MaisonCareStatusPage
      headerSubtitle="CLIENT IMPRESSIONS"
      eyebrow="THANK YOU FOR SHARING"
      headline="Your voice matters."
      description="Your atelier review has been received. Thank you for helping other clients find their perfect fit."
      careLines={[
        'Your review will appear after it has been checked against our community guidelines.',
      ]}
      primaryLabel="BACK TO THE PIECE"
      onPrimaryPress={() =>
        navigation.navigate('ProductDetails', { productId: route.params.productId })
      }
      secondaryLabel="CONTINUE SHOPPING"
      onSecondaryPress={() => navigateToTab(navigation, 'Home')}
    />
  );
};
