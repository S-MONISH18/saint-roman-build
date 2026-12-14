import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AtelierFooter } from '../../components/AtelierFooter';
import { AtelierHeader } from '../../components/AtelierHeader';
import { useApp } from '../../context/AppContext';
import { Colors, Fonts, Radii } from '../../theme/tokens';
import { RootStackParamList } from '../../types';
import { SmoothTransitionView } from '../../utils/motion';
import { navigateToTab } from '../../utils/navigation';
import { useResponsive } from '../../utils/responsive';

export const WishlistScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { products, wishlistIds, toggleWishlist } = useApp();
  const { getGridItemWidth, getScaledHeight, contentMaxWidth } = useResponsive();

  const savedProducts = products.filter(p => wishlistIds.includes(p.id));
  const cardWidth = getGridItemWidth(36, 12);
  const imgHeight = getScaledHeight(204, 0.34);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="brand" />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          contentMaxWidth ? { maxWidth: contentMaxWidth, width: '100%', alignSelf: 'center' } : null,
        ]}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.eyebrow}>YOUR PRIVATE EDIT</Text>
        <Text style={styles.headline}>Saved silhouettes</Text>
        <Text style={styles.sub}>
          {savedProducts.length} pieces to return to, whenever you&apos;re ready.
        </Text>

        <SmoothTransitionView transitionKey={savedProducts.length} duration={200} slideOffset={4}>
          {savedProducts.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>Your saved edit is empty</Text>
              <Text style={styles.emptySub}>
                Tap the heart icon on any piece across the atelier to curate your personal edit here.
              </Text>
            </View>
          ) : (
            <View style={styles.grid}>
              {savedProducts.map(item => (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.88}
                  style={[styles.card, { width: cardWidth }]}
                  onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}>
                  <View style={[styles.imgWrap, { height: imgHeight }]}>
                    <Image source={item.image} style={styles.img} resizeMode="cover" fadeDuration={0} />
                    <TouchableOpacity
                      style={styles.heartBtn}
                      onPress={() => toggleWishlist(item.id)}
                      hitSlop={10}>
                      <Heart size={14} color={Colors.danger} fill={Colors.danger} />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.cardBody}>
                    <Text style={styles.title} numberOfLines={2} maxFontSizeMultiplier={1.15}>
                      {item.title}
                    </Text>
                    <Text style={styles.price} maxFontSizeMultiplier={1.15}>
                      ₹{item.price.toLocaleString('en-IN')}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </SmoothTransitionView>

        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => navigateToTab(navigation, 'Explore')}>
          <Text style={styles.continueText} maxFontSizeMultiplier={1.15}>CONTINUE DISCOVERING</Text>
        </TouchableOpacity>
        <AtelierFooter marginHorizontal={0} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.bg },
  scroll: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 30 },
  eyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    letterSpacing: 1.4,
    fontWeight: '700',
    color: Colors.gold,
    marginBottom: 6,
  },
  headline: { fontFamily: Fonts.serif, fontSize: 28, color: Colors.textPrimary, marginBottom: 4 },
  sub: { fontFamily: Fonts.sans, fontSize: 13.5, color: Colors.textSecondary, marginBottom: 18 },
  emptyBox: {
    backgroundColor: Colors.white,
    borderRadius: Radii.xl,
    padding: 24,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  emptyTitle: { fontFamily: Fonts.serif, fontSize: 18, color: Colors.textPrimary, marginBottom: 6 },
  emptySub: { fontFamily: Fonts.sans, fontSize: 12.5, color: Colors.textSecondary, textAlign: 'center', lineHeight: 18 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
  },
  imgWrap: { height: 204, position: 'relative', backgroundColor: Colors.surfaceSand },
  img: { width: '100%', height: '100%' },
  heartBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: { padding: 11 },
  title: { fontFamily: Fonts.serif, fontSize: 14, color: Colors.textPrimary, minHeight: 36 },
  price: { fontFamily: Fonts.sans, fontSize: 13, fontWeight: '600', color: Colors.textSecondary, marginTop: 6 },
  continueBtn: {
    marginTop: 24,
    backgroundColor: Colors.obsidian,
    height: 52,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.white,
  },
});
