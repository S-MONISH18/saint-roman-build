import React, { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bookmark, Home, LayoutGrid, Sparkles, UserCircle } from 'lucide-react-native';
import { Colors, Fonts } from '../theme/tokens';
import { RootStackParamList } from '../types';
import { MainTabName, navigateToTab } from '../utils/navigation';

export const MAIN_TAB_ROUTES: MainTabName[] = ['Home', 'Categories', 'Explore', 'Saved', 'Profile'];
export const TAB_BAR_BASE_HEIGHT = 72;

interface TabBarIconProps {
  routeName: string;
  focused: boolean;
}

const TAB_ICONS: Record<string, typeof Home> = {
  Home,
  Categories: LayoutGrid,
  Explore: Sparkles,
  Saved: Bookmark,
  Profile: UserCircle,
};

export const TabBarGlyph: React.FC<TabBarIconProps> = ({ routeName, focused }) => {
  const color = focused ? Colors.textPrimary : Colors.textSecondary;
  const strokeWidth = focused ? 2 : 1.5;
  const IconComp = TAB_ICONS[routeName] || Home;

  return <IconComp size={20} color={color} strokeWidth={strokeWidth} />;
};

export const TabBarLabel: React.FC<TabBarIconProps> = ({ routeName, focused }) => (
  <View style={bottomNavBarStyles.labelWrap}>
    <Text
      allowFontScaling
      maxFontSizeMultiplier={1.15}
      numberOfLines={1}
      adjustsFontSizeToFit
      minimumFontScale={0.82}
      style={[bottomNavBarStyles.tabLabel, focused && bottomNavBarStyles.tabLabelFocused]}>
      {routeName}
    </Text>
    {focused ? <View style={bottomNavBarStyles.activeDot} /> : <View style={bottomNavBarStyles.dotSpacer} />}
  </View>
);

export const TabBarIcon: React.FC<TabBarIconProps> = ({ routeName, focused }) => (
  <View style={bottomNavBarStyles.tabItem}>
    <TabBarGlyph routeName={routeName} focused={focused} />
    <View style={bottomNavBarStyles.labelGap}>
      <TabBarLabel routeName={routeName} focused={focused} />
    </View>
  </View>
);

interface BottomNavBarProps {
  activeTab?: MainTabName | null;
}

/**
 * Standalone bottom navigation bar matching MainTabs for stack screens
 * such as ProductDetails where primary tab navigation should remain accessible.
 */
const BottomNavBarComponent: React.FC<BottomNavBarProps> = ({ activeTab = null }) => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        bottomNavBarStyles.tabBar,
        bottomNavBarStyles.row,
        {
          height: TAB_BAR_BASE_HEIGHT + insets.bottom,
          paddingBottom: Math.max(10, insets.bottom + 4),
          paddingHorizontal: Math.max(4, insets.left, insets.right),
        },
      ]}>
      {MAIN_TAB_ROUTES.map(tab => (
        <TouchableOpacity
          key={tab}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel={tab}
          style={bottomNavBarStyles.tabBtn}
          onPress={() => navigateToTab(navigation, tab)}>
          <TabBarIcon routeName={tab} focused={activeTab === tab} />
        </TouchableOpacity>
      ))}
    </View>
  );
};

export const BottomNavBar = memo(BottomNavBarComponent);

export const bottomNavBarStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabBar: {
    height: TAB_BAR_BASE_HEIGHT,
    backgroundColor: Colors.bg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    paddingTop: 10,
    paddingBottom: 10,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 4,
  },
  labelGap: {
    marginTop: 5,
    width: '100%',
  },
  labelWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  tabLabel: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    lineHeight: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  tabLabelFocused: {
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.textPrimary,
    marginTop: 4,
  },
  dotSpacer: {
    height: 4,
    marginTop: 4,
  },
});
