import React, { memo, useCallback, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Heart, Plus, Star } from 'lucide-react-native';
import { useProductCardBinding } from '../context/AppContext';
import { Colors, Fonts, Radii, Shadows } from '../theme/tokens';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  width?: number;
  variant?: 'default' | 'quickAddButton';
  onPress: () => void;
  onQuickAdd?: () => void;
}

const ProductCardComponent: React.FC<ProductCardProps> = ({
  product,
  width,
  variant = 'default',
  onPress,
  onQuickAdd,
}) => {
  const { saved, toggleWishlist, addToCart } = useProductCardBinding(product.id);
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.timing(scale, {
      toValue: 0.98,
      duration: 85,
      useNativeDriver: true,
    }).start();
  }, [scale]);

  const handlePressOut = useCallback(() => {
    Animated.timing(scale, {
      toValue: 1,
      duration: 120,
      useNativeDriver: true,
    }).start();
  }, [scale]);

  const handleAdd = useCallback(() => {
    if (onQuickAdd) {
      onQuickAdd();
    } else {
      addToCart(product);
    }
  }, [onQuickAdd, addToCart, product]);

  const badgeBg =
    product.badgeTone === 'crimson'
      ? Colors.danger
      : product.badgeTone === 'gold'
      ? Colors.gold
      : Colors.obsidian;

  return (
    <Animated.View style={[width ? { width } : styles.cardFluid, { transform: [{ scale }] }]}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityRole="button"
        accessibilityLabel={`${product.title}, ₹${product.price.toLocaleString('en-IN')}`}
        style={styles.card}>
        <View style={styles.imageWrap}>
          <Image
            source={product.image}
            style={styles.image}
            resizeMode="cover"
            fadeDuration={0}
          />

          {product.badge ? (
            <View style={[styles.badge, { backgroundColor: badgeBg }]}>
              <Text style={styles.badgeText} maxFontSizeMultiplier={1.15}>
                {product.badge}
              </Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={styles.heartBtn}
            onPress={() => toggleWishlist(product.id)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={saved ? 'Remove from wishlist' : 'Add to wishlist'}>
            <Heart
              size={15}
              color={saved ? Colors.danger : Colors.textPrimary}
              fill={saved ? Colors.danger : 'transparent'}
              strokeWidth={1.7}
            />
          </TouchableOpacity>

          {variant === 'default' ? (
            <TouchableOpacity
              style={styles.plusCircle}
              onPress={handleAdd}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={`Quick add ${product.title} to bag`}>
              <Plus size={16} color={Colors.white} strokeWidth={2} />
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.meta}>
          <View style={styles.swatchAndRatingRow}>
            <View style={styles.swatchesRow}>
              {product.colors.slice(0, 3).map(c => (
                <View key={c.name} style={[styles.swatchDot, { backgroundColor: c.hex }]} />
              ))}
            </View>
            <View style={styles.ratingRow}>
              <Star size={10} color={Colors.gold} fill={Colors.gold} />
              <Text style={styles.ratingText} maxFontSizeMultiplier={1.15}>
                {product.rating.toFixed(1)}
              </Text>
            </View>
          </View>

          <Text style={styles.brandText} numberOfLines={1} maxFontSizeMultiplier={1.15}>
            {product.brand}
          </Text>
          <Text style={styles.titleText} numberOfLines={2} maxFontSizeMultiplier={1.2}>
            {product.title}
          </Text>

          <View style={styles.priceRow}>
            <Text style={styles.priceText} maxFontSizeMultiplier={1.2}>
              ₹{product.price.toLocaleString('en-IN')}
            </Text>
            {product.originalPrice ? (
              <Text style={styles.origPriceText} maxFontSizeMultiplier={1.15}>
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </Text>
            ) : null}
            {product.discountPercent ? (
              <View style={styles.offPill}>
                <Text style={styles.offPillText} maxFontSizeMultiplier={1.1}>
                  {product.discountPercent}% OFF
                </Text>
              </View>
            ) : null}
          </View>

          {variant === 'quickAddButton' ? (
            <TouchableOpacity
              style={styles.quickAddBtn}
              onPress={handleAdd}
              activeOpacity={0.8}
              accessibilityRole="button">
              <Text style={styles.quickAddText} maxFontSizeMultiplier={1.15}>
                + QUICK ADD
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export const ProductCard = memo(ProductCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.md,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.border,
    ...Shadows.card,
  },
  cardFluid: {
    flex: 1,
  },
  imageWrap: {
    height: 195,
    backgroundColor: Colors.surfaceSand,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
  },
  badgeText: {
    fontFamily: Fonts.sans,
    fontSize: 8.5,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: Colors.white,
  },
  heartBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusCircle: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    padding: 10,
  },
  swatchAndRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  swatchesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  swatchDot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    borderWidth: 0.7,
    borderColor: Colors.borderStrong,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  brandText: {
    fontFamily: Fonts.sans,
    fontSize: 8.5,
    letterSpacing: 0.9,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  titleText: {
    fontFamily: Fonts.sans,
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: 16,
    minHeight: 32,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
    marginTop: 5,
  },
  priceText: {
    fontFamily: Fonts.sans,
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  origPriceText: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  offPill: {
    backgroundColor: Colors.surfaceSand,
    paddingHorizontal: 5,
    paddingVertical: 1.5,
    borderRadius: 4,
  },
  offPillText: {
    fontFamily: Fonts.sans,
    fontSize: 8.5,
    fontWeight: '700',
    color: Colors.gold,
  },
  quickAddBtn: {
    marginTop: 8,
    paddingVertical: 7,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: Colors.borderStrong,
    alignItems: 'center',
    backgroundColor: Colors.bg,
  },
  quickAddText: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.textPrimary,
  },
});
