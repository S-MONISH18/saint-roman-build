import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { useApp } from '../../context/AppContext';
import { RootStackParamList } from '../../types';
import { navigateToTab } from '../../utils/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderCancelled'>;

export const OrderCancelledScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orderId, refundAmount } = route.params;
  const { orders } = useApp();
  const order = orders.find(o => o.id === orderId);

  return (
    <MaisonCareStatusPage
      headerSubtitle="ORDER CARE"
      eyebrow="CANCELLATION RECEIVED"
      headline="Order cancelled."
      description={`Your cancellation request for order ${orderId} has been recorded.`}
      careLines={[
        `Refund amount: ₹${refundAmount.toLocaleString('en-IN')}`,
        `Original payment method: ${order?.paymentMethodLabel || 'Original payment instrument'}`,
        'Follow the latest update in Refund Status.',
      ]}
      primaryLabel="VIEW REFUND STATUS"
      onPrimaryPress={() => navigation.replace('RefundStatus', { orderId })}
      secondaryLabel="CONTINUE SHOPPING"
      onSecondaryPress={() => navigateToTab(navigation, 'Home')}
    />
  );
};
