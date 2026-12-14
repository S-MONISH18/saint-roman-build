import React, { memo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  Bell,
  ChevronLeft,
  Headphones,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Images } from '../assets';
import { useHeaderBadges } from '../context/AppContext';
import { Colors, Fonts } from '../theme/tokens';
import { RootStackParamList } from '../types';
import { navigateToTab } from '../utils/navigation';
import { useResponsive } from '../utils/responsive';

interface AtelierHeaderProps {
  variant?: 'brand' | 'back' | 'minimal' | 'close';
  title?: string;
  subtitle?: string;
  showSearch?: boolean;
  showBell?: boolean;
  showBag?: boolean;
  showConcierge?: boolean;
  showAccount?: boolean;
  showBack?: boolean;
  onBackPress?: () => void;
}

const AtelierHeaderComponent: React.FC<AtelierHeaderProps> = ({
  variant = 'brand',
  title,
  subtitle,
  showSearch = true,
  showBell = true,
  showBag = true,
  showConcierge = false,
  showAccount = false,
  showBack = true,
  onBackPress,
}) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { itemCount, unreadCount } = useHeaderBadges();
  const { horizontalPadding } = useResponsive();
  const headerPaddingH = Math.max(12, Math.min(24, horizontalPadding));

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigateToTab(navigation, 'Home');
    }
  };

  if (variant === 'minimal') {
    return (
      <View style={[styles.minimalContainer, { paddingHorizontal: headerPaddingH }]}>
        <TouchableOpacity onPress={handleBack} style={styles.minimalBackBtn} hitSlop={8} accessibilityLabel="Go back">
          <ChevronLeft size={22} color={Colors.textPrimary} strokeWidth={1.7} />
        </TouchableOpacity>
        <View style={styles.minimalCenter}>
          <Text style={styles.minimalBrand} numberOfLines={1} maxFontSizeMultiplier={1.15}>
            SAINT ROMAN
          </Text>
          {subtitle ? (
            <Text style={styles.minimalSub} numberOfLines={1} maxFontSizeMultiplier={1.15}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <View style={styles.minimalRightPlaceholder} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingHorizontal: headerPaddingH }]}>
      <View style={styles.leftRow}>
        {variant === 'brand' ? (
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.brandLockup}
            onPress={() => navigateToTab(navigation, 'Home')}>
            <Image source={Images.srLogoSmall} style={styles.logoMark} resizeMode="contain" fadeDuration={0} />
            <View>
              <Text style={styles.brandTitle} maxFontSizeMultiplier={1.15}>
                SAINT ROMAN
              </Text>
              <Text style={styles.brandParis} maxFontSizeMultiplier={1.15}>
                PARIS
              </Text>
            </View>
          </TouchableOpacity>
        ) : showBack ? (
          <TouchableOpacity onPress={handleBack} style={styles.iconBtn} hitSlop={8}>
            {variant === 'close' ? (
              <X size={21} color={Colors.textPrimary} strokeWidth={1.7} />
            ) : (
              <ChevronLeft size={22} color={Colors.textPrimary} strokeWidth={1.7} />
            )}
          </TouchableOpacity>
        ) : null}

        {variant !== 'brand' && title ? (
          <View style={styles.titleBlock}>
            {subtitle ? (
              <Text style={styles.titleEyebrow} numberOfLines={1} maxFontSizeMultiplier={1.15}>
                {subtitle}
              </Text>
            ) : null}
            <Text style={styles.pageTitle} numberOfLines={1} maxFontSizeMultiplier={1.15}>
              {title}
            </Text>
          </View>
        ) : null}
      </View>

      {variant !== 'brand' && !title && subtitle ? (
        <View style={styles.centerAbsolute} pointerEvents="none">
          <Text style={styles.centerBrand} numberOfLines={1} maxFontSizeMultiplier={1.15}>
            {subtitle}
          </Text>
        </View>
      ) : null}

      <View style={styles.rightRow}>
        {showSearch ? (
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.navigate('SearchScreen')}
            hitSlop={8}>
            <Search size={20} color={Colors.textPrimary} strokeWidth={1.6} />
          </TouchableOpacity>
        ) : null}

        {showBell ? (
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.navigate('Notifications')}
            hitSlop={8}>
            <Bell size={20} color={Colors.textPrimary} strokeWidth={1.6} />
            {unreadCount > 0 ? <View style={styles.goldDot} /> : null}
          </TouchableOpacity>
        ) : null}

        {showBag ? (
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.navigate('Cart')}
            hitSlop={8}>
            <ShoppingBag size={20} color={Colors.textPrimary} strokeWidth={1.6} />
            {itemCount > 0 ? (
              <View style={styles.bagBadge}>
                <Text style={styles.bagBadgeText}>{itemCount}</Text>
              </View>
            ) : null}
          </TouchableOpacity>
        ) : null}

        {showConcierge ? (
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation.navigate('HelpSupport')}
            hitSlop={8}>
            <Headphones size={19} color={Colors.textPrimary} strokeWidth={1.6} />
          </TouchableOpacity>
        ) : null}

        {showAccount ? (
          <TouchableOpacity
            style={styles.accountCircle}
            onPress={() => navigateToTab(navigation, 'Profile')}
            hitSlop={8}>
            <User size={16} color={Colors.white} strokeWidth={1.8} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export const AtelierHeader = memo(AtelierHeaderComponent);

const styles = StyleSheet.create({
  container: {
    height: 54,
    paddingHorizontal: 16,
    backgroundColor: Colors.bg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 8,
  },
  brandLockup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  logoMark: {
    width: 32,
    height: 32,
  },
  brandTitle: {
    fontFamily: Fonts.serif,
    fontSize: 15,
    letterSpacing: 1.6,
    color: Colors.gold,
    lineHeight: 17,
  },
  brandParis: {
    fontFamily: Fonts.sans,
    fontSize: 8.5,
    letterSpacing: 2.2,
    color: Colors.gold,
    marginTop: 1,
  },
  titleBlock: {
    marginLeft: 8,
    flex: 1,
    paddingRight: 8,
  },
  titleEyebrow: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    letterSpacing: 1.2,
    color: Colors.textMuted,
    textTransform: 'uppercase',
  },
  pageTitle: {
    fontFamily: Fonts.serif,
    fontSize: 17,
    color: Colors.textPrimary,
  },
  centerAbsolute: {
    position: 'absolute',
    left: 88,
    right: 88,
    alignItems: 'center',
  },
  centerBrand: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    letterSpacing: 1.5,
    color: Colors.textPrimary,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBtn: {
    position: 'relative',
    padding: 3,
  },
  goldDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.gold,
    borderWidth: 1,
    borderColor: Colors.bg,
  },
  bagBadge: {
    position: 'absolute',
    top: -2,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  bagBadgeText: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    fontWeight: '700',
    color: Colors.white,
  },
  accountCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  minimalContainer: {
    height: 54,
    paddingHorizontal: 16,
    backgroundColor: Colors.bg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  minimalBackBtn: {
    width: 56,
  },
  minimalBackText: {
    fontFamily: Fonts.sans,
    fontSize: 13,
    color: Colors.textPrimary,
  },
  minimalCenter: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  minimalBrand: {
    fontFamily: Fonts.serif,
    fontSize: 14,
    letterSpacing: 1.5,
    color: Colors.textPrimary,
  },
  minimalSub: {
    fontFamily: Fonts.sans,
    fontSize: 9,
    letterSpacing: 1.4,
    color: Colors.textMuted,
    marginTop: 1,
    textTransform: 'uppercase',
  },
  minimalRightPlaceholder: {
    width: 56,
  },
});
