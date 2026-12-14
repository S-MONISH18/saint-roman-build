import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { BottomTabBar, BottomTabBarProps, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bookmark, Home, LayoutGrid, Sparkles, UserCircle } from 'lucide-react-native';
import { AtelierHeader } from '../components/AtelierHeader';
import { SegmentTabs } from '../components/SegmentTabs';
import { Colors, Fonts } from '../theme/tokens';
import { DepartmentTab, RootStackParamList } from '../types';
import { registerTabDispatcher } from '../utils/navigation';

// Auth
import { SplashScreen } from '../screens/auth/SplashScreen';
import { SignInScreen } from '../screens/auth/SignInScreen';
import { SignUpScreen } from '../screens/auth/SignUpScreen';
import { ForgotPasswordScreen } from '../screens/auth/ForgotPasswordScreen';
import { OtpVerificationScreen } from '../screens/auth/OtpVerificationScreen';
import { PasswordResetSentScreen } from '../screens/auth/PasswordResetSentScreen';
import { CreateNewPasswordScreen } from '../screens/auth/CreateNewPasswordScreen';
import { PasswordUpdatedScreen } from '../screens/auth/PasswordUpdatedScreen';

// Home & Discovery
import { HomeScreen } from '../screens/home/HomeScreen';
import { ExploreScreen } from '../screens/home/ExploreScreen';
import { OfferScreen } from '../screens/home/OfferScreen';
import { NewInScreen } from '../screens/home/NewInScreen';
import { WomenCollectionScreen } from '../screens/home/WomenCollectionScreen';
import { MenCollectionScreen } from '../screens/home/MenCollectionScreen';
import { KidsCollectionScreen } from '../screens/home/KidsCollectionScreen';
import { WishlistScreen } from '../screens/home/WishlistScreen';

// Shop
import { CategoryListingScreen } from '../screens/shop/CategoryListingScreen';
import { RefineFilterScreen } from '../screens/shop/RefineFilterScreen';
import { ProductDetailsScreen } from '../screens/shop/ProductDetailsScreen';
import { FittingGuideScreen } from '../screens/shop/FittingGuideScreen';
import { WriteReviewScreen } from '../screens/shop/WriteReviewScreen';
import { ReviewSubmittedScreen } from '../screens/shop/ReviewSubmittedScreen';

// Search
import { SearchScreen } from '../screens/search/SearchScreen';
import { RecentSearchesScreen } from '../screens/search/RecentSearchesScreen';
import { SearchSuggestionsScreen } from '../screens/search/SearchSuggestionsScreen';
import { SearchResultsScreen } from '../screens/search/SearchResultsScreen';
import { NoSearchResultsScreen } from '../screens/search/NoSearchResultsScreen';

// Checkout
import { CartScreen } from '../screens/checkout/CartScreen';
import { SelectDeliveryAddressScreen } from '../screens/checkout/SelectDeliveryAddressScreen';
import { AddNewAddressScreen } from '../screens/checkout/AddNewAddressScreen';
import { DeliveryMethodSelectionScreen } from '../screens/checkout/DeliveryMethodSelectionScreen';
import { CheckoutScreen } from '../screens/checkout/CheckoutScreen';
import { OrderSummaryScreen } from '../screens/checkout/OrderSummaryScreen';
import { PaymentMethodScreen } from '../screens/checkout/PaymentMethodScreen';
import { AddPaymentMethodScreen } from '../screens/checkout/AddPaymentMethodScreen';
import { PaymentUnsuccessfulScreen } from '../screens/checkout/PaymentUnsuccessfulScreen';
import { OrderConfirmationScreen } from '../screens/checkout/OrderConfirmationScreen';

// Orders
import { MyOrdersScreen } from '../screens/orders/MyOrdersScreen';
import { OrderDetailsScreen } from '../screens/orders/OrderDetailsScreen';
import { TrackOrderScreen } from '../screens/orders/TrackOrderScreen';
import { CancelOrderScreen } from '../screens/orders/CancelOrderScreen';
import { OrderCancelledScreen } from '../screens/orders/OrderCancelledScreen';
import { ReturnExchangeScreen } from '../screens/orders/ReturnExchangeScreen';
import { ReturnSubmittedScreen } from '../screens/orders/ReturnSubmittedScreen';
import { RefundStatusScreen } from '../screens/orders/RefundStatusScreen';

// Account
import { AccountScreen } from '../screens/account/AccountScreen';
import { EditProfileScreen } from '../screens/account/EditProfileScreen';
import { ChangePasswordScreen } from '../screens/account/ChangePasswordScreen';
import { FitProfileScreen } from '../screens/account/FitProfileScreen';
import { SavedAddressesScreen } from '../screens/account/SavedAddressesScreen';
import { SavedPaymentMethodsScreen } from '../screens/account/SavedPaymentMethodsScreen';
import { CouponsRewardsScreen } from '../screens/account/CouponsRewardsScreen';
import { NotificationsScreen } from '../screens/account/NotificationsScreen';
import { AppSettingsScreen } from '../screens/account/AppSettingsScreen';
import { HelpSupportScreen } from '../screens/account/HelpSupportScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

interface TabIconProps {
  routeName: string;
  focused: boolean;
}

const TabIcon: React.FC<TabIconProps> = ({ routeName, focused }) => {
  const color = focused ? Colors.textPrimary : Colors.textSecondary;
  const strokeWidth = focused ? 2 : 1.5;
  let IconComp = Home;
  if (routeName === 'Categories') IconComp = LayoutGrid;
  if (routeName === 'Explore') IconComp = Sparkles;
  if (routeName === 'Saved') IconComp = Bookmark;
  if (routeName === 'Profile') IconComp = UserCircle;

  return (
    <View style={styles.tabItem}>
      <IconComp size={20} color={color} strokeWidth={strokeWidth} />
      <Text
        maxFontSizeMultiplier={1.15}
        numberOfLines={1}
        style={[styles.tabLabel, focused && styles.tabLabelFocused]}>
        {routeName}
      </Text>
      {focused ? <View style={styles.activeDot} /> : <View style={styles.dotSpacer} />}
    </View>
  );
};

const ALL_DEPTS: DepartmentTab[] = ['OFFER', 'NEW IN', 'WOMEN', 'MEN', 'KIDS'];

const DepartmentPane: React.FC<{
  dept: DepartmentTab;
  isActive: boolean;
  onSelect: (tab: DepartmentTab) => void;
}> = ({ dept, isActive, onSelect }) => {
  const opacity = useRef(new Animated.Value(isActive ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: isActive ? 1 : 0,
      duration: isActive ? 180 : 140,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [isActive, opacity]);

  return (
    <Animated.View
      pointerEvents={isActive ? 'auto' : 'none'}
      style={[
        styles.deptPane,
        {
          opacity,
          zIndex: isActive ? 2 : 1,
        },
      ]}>
      {dept === 'OFFER' ? (
        <OfferScreen isTabRoot hideChrome onSegmentSelect={onSelect} />
      ) : dept === 'NEW IN' ? (
        <NewInScreen isTabRoot hideChrome onSegmentSelect={onSelect} />
      ) : dept === 'MEN' ? (
        <MenCollectionScreen isTabRoot hideChrome onSegmentSelect={onSelect} />
      ) : dept === 'KIDS' ? (
        <KidsCollectionScreen isTabRoot hideChrome onSegmentSelect={onSelect} />
      ) : (
        <WomenCollectionScreen isTabRoot hideChrome onSegmentSelect={onSelect} />
      )}
    </Animated.View>
  );
};

/**
 * Keeps header and SegmentTabs pinned while lazily mounting and preserving
 * visited department panes for instant 60fps crossfading with zero image reloads.
 */
const CategoriesTabRoot: React.FC<any> = ({ route }) => {
  const initialDept: DepartmentTab = route?.params?.department || 'NEW IN';
  const [activeDept, setActiveDept] = useState<DepartmentTab>(initialDept);
  const [mountedDepts, setMountedDepts] = useState<DepartmentTab[]>([initialDept]);
  const lastTokenRef = useRef<number | undefined>(route?.params?.navToken);

  useEffect(() => {
    const nextDept = route?.params?.department as DepartmentTab | undefined;
    const token = route?.params?.navToken as number | undefined;
    if (!nextDept) return;
    if (token !== undefined && lastTokenRef.current === token) return;
    lastTokenRef.current = token;
    setMountedDepts(prev => (prev.includes(nextDept) ? prev : [...prev, nextDept]));
    setActiveDept(nextDept);
  }, [route?.params]);

  const handleSelectDept = (next: DepartmentTab) => {
    if (next === activeDept) return;
    setMountedDepts(prev => (prev.includes(next) ? prev : [...prev, next]));
    setActiveDept(next);
  };

  return (
    <SafeAreaView style={styles.categoriesSafe} edges={['top']}>
      <AtelierHeader variant="brand" />
      <SegmentTabs active={activeDept} onSelect={handleSelectDept} />
      <View style={styles.flexOne}>
        {ALL_DEPTS.filter(d => mountedDepts.includes(d)).map(dept => (
          <DepartmentPane
            key={dept}
            dept={dept}
            isActive={activeDept === dept}
            onSelect={handleSelectDept}
          />
        ))}
      </View>
    </SafeAreaView>
  );
};

const makeTabBarIcon =
  (routeName: string) =>
  ({ focused }: { focused: boolean }) =>
    <TabIcon routeName={routeName} focused={focused} />;

const MainTabBar: React.FC<BottomTabBarProps> = props => {
  useEffect(() => {
    registerTabDispatcher(props.navigation);
  }, [props.navigation]);
  return <BottomTabBar {...props} />;
};

const renderMainTabBar = (props: BottomTabBarProps) => <MainTabBar {...props} />;

const MainTabs: React.FC<any> = ({ route }) => {
  const insets = useSafeAreaInsets();
  const initialRouteName = route?.params?.initialTab || 'Home';
  const initialDepartment = route?.params?.department as DepartmentTab | undefined;
  const initialToken = route?.params?.navToken as number | undefined;

  useEffect(() => {
    return () => {
      registerTabDispatcher(null);
    };
  }, []);

  return (
    <Tab.Navigator
      initialRouteName={initialRouteName}
      backBehavior="history"
      detachInactiveScreens={false}
      tabBar={renderMainTabBar}
      screenOptions={({ route: tabRoute }) => ({
        headerShown: false,
        lazy: true,
        freezeOnBlur: false,
        animation: 'fade',
        tabBarHideOnKeyboard: true,
        sceneStyle: { backgroundColor: Colors.bg },
        tabBarStyle: [
          styles.tabBar,
          {
            height: 62 + insets.bottom,
            paddingBottom: Math.max(6, insets.bottom),
          },
        ],
        tabBarShowLabel: false,
        tabBarIcon: makeTabBarIcon(tabRoute.name),
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Categories"
        component={CategoriesTabRoot}
        initialParams={
          initialDepartment ? { department: initialDepartment, navToken: initialToken } : undefined
        }
      />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Saved" component={WishlistScreen} />
      <Tab.Screen name="Profile" component={AccountScreen} />
    </Tab.Navigator>
  );
};

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'ios_from_right',
        contentStyle: { backgroundColor: Colors.bg },
        freezeOnBlur: true,
        gestureEnabled: true,
      }}>
      {/* Auth */}
      <Stack.Screen name="Splash" component={SplashScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="SignIn" component={SignInScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
      <Stack.Screen name="PasswordResetSent" component={PasswordResetSentScreen} />
      <Stack.Screen name="CreateNewPassword" component={CreateNewPasswordScreen} />
      <Stack.Screen name="PasswordUpdated" component={PasswordUpdatedScreen} />

      {/* Main Tabs */}
      <Stack.Screen
        name="MainTabs"
        component={MainTabs}
        options={{ animation: 'fade', freezeOnBlur: false }}
      />

      {/* Discovery */}
      <Stack.Screen name="OfferScreen" component={OfferScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="NewInScreen" component={NewInScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="WomenCollection" component={WomenCollectionScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="MenCollection" component={MenCollectionScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="KidsCollection" component={KidsCollectionScreen} options={{ animation: 'fade' }} />

      {/* Shop */}
      <Stack.Screen name="CategoryListing" component={CategoryListingScreen} />
      <Stack.Screen
        name="RefineFilter"
        component={RefineFilterScreen}
        options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
      />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
      <Stack.Screen name="FittingGuide" component={FittingGuideScreen} />
      <Stack.Screen name="WriteReview" component={WriteReviewScreen} />
      <Stack.Screen name="ReviewSubmitted" component={ReviewSubmittedScreen} />

      {/* Search */}
      <Stack.Screen name="SearchScreen" component={SearchScreen} />
      <Stack.Screen name="RecentSearches" component={RecentSearchesScreen} />
      <Stack.Screen name="SearchSuggestions" component={SearchSuggestionsScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="SearchResults" component={SearchResultsScreen} />
      <Stack.Screen name="NoSearchResults" component={NoSearchResultsScreen} options={{ animation: 'fade' }} />

      {/* Checkout */}
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="SelectDeliveryAddress" component={SelectDeliveryAddressScreen} />
      <Stack.Screen name="AddNewAddress" component={AddNewAddressScreen} />
      <Stack.Screen name="DeliveryMethodSelection" component={DeliveryMethodSelectionScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="OrderSummary" component={OrderSummaryScreen} />
      <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} />
      <Stack.Screen name="AddPaymentMethod" component={AddPaymentMethodScreen} />
      <Stack.Screen name="PaymentUnsuccessful" component={PaymentUnsuccessfulScreen} />
      <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} options={{ animation: 'fade' }} />

      {/* Orders */}
      <Stack.Screen name="MyOrders" component={MyOrdersScreen} />
      <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
      <Stack.Screen name="TrackOrder" component={TrackOrderScreen} />
      <Stack.Screen name="CancelOrder" component={CancelOrderScreen} />
      <Stack.Screen name="OrderCancelled" component={OrderCancelledScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="ReturnExchange" component={ReturnExchangeScreen} />
      <Stack.Screen name="ReturnSubmitted" component={ReturnSubmittedScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="RefundStatus" component={RefundStatusScreen} />

      {/* Account */}
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
      <Stack.Screen name="FitProfile" component={FitProfileScreen} />
      <Stack.Screen name="SavedAddresses" component={SavedAddressesScreen} />
      <Stack.Screen name="SavedPaymentMethods" component={SavedPaymentMethodsScreen} />
      <Stack.Screen name="CouponsRewards" component={CouponsRewardsScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="AppSettings" component={AppSettingsScreen} />
      <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  categoriesSafe: { flex: 1, backgroundColor: Colors.bg },
  deptPane: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: Colors.bg,
  },
  tabBar: {
    height: 62,
    backgroundColor: Colors.bg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    paddingTop: 6,
    paddingBottom: 6,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 68,
  },
  tabLabel: {
    fontFamily: Fonts.sans,
    fontSize: 10.5,
    color: Colors.textSecondary,
    marginTop: 3,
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
    marginTop: 2,
  },
  dotSpacer: {
    height: 4,
    marginTop: 2,
  },
});
