import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import {
  BottomTabBar,
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { AtelierHeader } from '../components/AtelierHeader';
import {
  bottomNavBarStyles,
  TAB_BAR_BASE_HEIGHT,
  TabBarGlyph,
  TabBarLabel,
} from '../components/BottomNavBar';
import { SegmentTabs } from '../components/SegmentTabs';
import { Colors } from '../theme/tokens';
import { DepartmentTab, RootStackParamList } from '../types';
import { nextNavToken, registerTabDispatcher } from '../utils/navigation';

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

const ALL_DEPTS: DepartmentTab[] = ['OFFER', 'NEW IN', 'WOMEN', 'MEN', 'KIDS'];

const TAB_TRANSITION_SPEC = {
  animation: 'timing' as const,
  config: {
    duration: 210,
    easing: Easing.out(Easing.cubic),
  },
};

const tabSceneInterpolator = ({ current }: { current: { progress: Animated.Value } }) => ({
  sceneStyle: {
    opacity: current.progress.interpolate({
      inputRange: [-1, -0.5, 0, 0.5, 1],
      outputRange: [0, 0.6, 1, 0.6, 0],
    }),
    transform: [
      {
        translateX: current.progress.interpolate({
          inputRange: [-1, 0, 1],
          outputRange: [-16, 0, 16],
        }),
      },
    ],
  },
});

const DepartmentPane: React.FC<{
  dept: DepartmentTab;
  isActive: boolean;
  direction: number;
  onSelect: (tab: DepartmentTab) => void;
}> = ({ dept, isActive, direction, onSelect }) => {
  const opacity = useRef(new Animated.Value(isActive ? 1 : 0)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const isFirst = useRef(true);
  const animRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      opacity.setValue(isActive ? 1 : 0);
      translateX.setValue(0);
      return;
    }

    animRef.current?.stop();
    if (isActive) {
      translateX.setValue(direction * 14);
    }

    const anim = Animated.parallel([
      Animated.timing(opacity, {
        toValue: isActive ? 1 : 0,
        duration: isActive ? 210 : 160,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateX, {
        toValue: isActive ? 0 : -direction * 10,
        duration: isActive ? 210 : 160,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);

    animRef.current = anim;
    anim.start();

    return () => {
      anim.stop();
    };
  }, [isActive, direction, opacity, translateX]);

  return (
    <Animated.View
      pointerEvents={isActive ? 'auto' : 'none'}
      style={[
        styles.deptPane,
        {
          opacity,
          transform: [{ translateX }],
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
  const initialDept: DepartmentTab = route?.params?.department || 'OFFER';
  const [activeDept, setActiveDept] = useState<DepartmentTab>(initialDept);
  const [mountedDepts, setMountedDepts] = useState<DepartmentTab[]>([initialDept]);
  const [direction, setDirection] = useState<number>(1);
  const lastTokenRef = useRef<number | undefined>(route?.params?.navToken);

  const switchDept = (nextDept: DepartmentTab) => {
    setActiveDept(prev => {
      if (prev === nextDept) return prev;
      const prevIdx = ALL_DEPTS.indexOf(prev);
      const nextIdx = ALL_DEPTS.indexOf(nextDept);
      setDirection(nextIdx >= prevIdx ? 1 : -1);
      return nextDept;
    });
    setMountedDepts(prev => (prev.includes(nextDept) ? prev : [...prev, nextDept]));
  };

  useEffect(() => {
    const nextDept = route?.params?.department as DepartmentTab | undefined;
    const token = route?.params?.navToken as number | undefined;
    if (!nextDept) return;
    if (token !== undefined && lastTokenRef.current === token) return;
    lastTokenRef.current = token;
    switchDept(nextDept);
  }, [route?.params]);

  return (
    <SafeAreaView style={styles.categoriesSafe} edges={['top', 'left', 'right']}>
      <AtelierHeader variant="brand" />
      <SegmentTabs active={activeDept} onSelect={switchDept} />
      <View style={styles.flexOne}>
        {ALL_DEPTS.filter(d => mountedDepts.includes(d)).map(dept => (
          <DepartmentPane
            key={dept}
            dept={dept}
            isActive={activeDept === dept}
            direction={direction}
            onSelect={switchDept}
          />
        ))}
      </View>
    </SafeAreaView>
  );
};

const makeTabBarGlyph =
  (routeName: string) =>
  ({ focused }: { focused: boolean }) =>
    <TabBarGlyph routeName={routeName} focused={focused} />;

const makeTabBarLabel =
  (routeName: string) =>
  ({ focused }: { focused: boolean }) =>
    <TabBarLabel routeName={routeName} focused={focused} />;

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
        animation: 'shift',
        transitionSpec: TAB_TRANSITION_SPEC,
        sceneStyleInterpolator: tabSceneInterpolator,
        tabBarHideOnKeyboard: true,
        sceneStyle: { backgroundColor: Colors.bg },
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: [
          bottomNavBarStyles.tabBar,
          {
            height: TAB_BAR_BASE_HEIGHT + insets.bottom,
            paddingTop: 8,
            paddingBottom: Math.max(10, insets.bottom + 4),
          },
        ],
        tabBarItemStyle: {
          paddingHorizontal: 2,
          paddingVertical: 2,
        },
        tabBarIconStyle: {
          width: 26,
          height: 24,
          marginBottom: 4,
        },
        tabBarShowLabel: true,
        tabBarLabel: makeTabBarLabel(tabRoute.name),
        tabBarIcon: makeTabBarGlyph(tabRoute.name),
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Categories"
        component={CategoriesTabRoot}
        initialParams={
          initialDepartment ? { department: initialDepartment, navToken: initialToken } : undefined
        }
        listeners={({ navigation }) => ({
          tabPress: () => {
            navigation.setParams({ department: 'OFFER', navToken: nextNavToken() });
          },
        })}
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
        animationDuration: 260,
        animationMatchesGesture: true,
        contentStyle: { backgroundColor: Colors.bg },
        freezeOnBlur: false,
        gestureEnabled: true,
      }}>
      {/* Auth */}
      <Stack.Screen name="Splash" component={SplashScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="SignIn" component={SignInScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
      <Stack.Screen name="PasswordResetSent" component={PasswordResetSentScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="CreateNewPassword" component={CreateNewPasswordScreen} />
      <Stack.Screen name="PasswordUpdated" component={PasswordUpdatedScreen} options={{ animation: 'fade' }} />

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
      <Stack.Screen name="ReviewSubmitted" component={ReviewSubmittedScreen} options={{ animation: 'fade' }} />

      {/* Search */}
      <Stack.Screen name="SearchScreen" component={SearchScreen} options={{ animation: 'fade_from_bottom' }} />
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
});
