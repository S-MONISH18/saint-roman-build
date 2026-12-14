import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { useApp } from '../../context/AppContext';
import { RootStackParamList } from '../../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ReturnSubmitted'>;

export const ReturnSubmittedScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orderId, requestedSize, resolution } = route.params;
  const { orders } = useApp();
  const order = orders.find(o => o.id === orderId);
  const itemTitle = order?.items[0]?.title || 'your atelier piece';

  return (
    <MaisonCareStatusPage
      headerSubtitle="ORDER CARE"
      eyebrow="YOUR REQUEST IS WITH US"
      headline={`${resolution} requested.`}
      description={`Your request for ${itemTitle} has been submitted for review.`}
      careLines={[
        `Order ${orderId}`,
        `Requested size: ${requestedSize}`,
        'Keep the piece unworn with tags attached. Our concierge will confirm the next steps.',
      ]}
      primaryLabel="VIEW MY ORDERS"
      onPrimaryPress={() => navigation.navigate('MyOrders')}
      secondaryLabel="CONTACT CONCIERGE"
      onSecondaryPress={() => navigation.navigate('HelpSupport')}
    />
  );
};
