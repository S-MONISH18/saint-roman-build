import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaisonCareStatusPage } from '../../components/MaisonCareBox';
import { RootStackParamList } from '../../types';
import { navigateToDepartment } from '../../utils/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'NoSearchResults'>;

export const NoSearchResultsScreen: React.FC<Props> = ({ navigation, route }) => {
  const query = route.params?.query || 'silk kids';
  return (
    <MaisonCareStatusPage
      headerSubtitle="CURATED SEARCH"
      eyebrow="A DIFFERENT DISCOVERY"
      headline="No pieces found."
      description={`We couldn't find a match for "${query}". Try a broader phrase or explore one of our curated collections.`}
      careLines={['Try "silk", "lace" or "nightwear".']}
      primaryLabel="SEARCH AGAIN"
      onPrimaryPress={() => navigation.navigate('SearchScreen')}
      secondaryLabel="EXPLORE NEW IN"
      onSecondaryPress={() => navigateToDepartment(navigation, 'NEW IN')}
    />
  );
};
