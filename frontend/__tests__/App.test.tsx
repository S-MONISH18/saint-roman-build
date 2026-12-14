/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from '../App';
import { AppProvider, useApp } from '../src/context/AppContext';
import { PRODUCTS, COUPONS, DEFAULT_ORDERS } from '../src/data/catalog';
import { SegmentTabs } from '../src/components/SegmentTabs';
import { FitProfileScreen } from '../src/screens/account/FitProfileScreen';
import { HomeScreen } from '../src/screens/home/HomeScreen';
import { OfferScreen } from '../src/screens/home/OfferScreen';
import { ProductDetailsScreen } from '../src/screens/shop/ProductDetailsScreen';
import { applyProductFilters, countActiveFilters, EMPTY_FILTER } from '../src/utils/filtering';

test('renders root app cleanly', async () => {
  jest.useFakeTimers();
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<App />);
  });
  expect(tree?.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    jest.runOnlyPendingTimers();
  });
  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
  jest.useRealTimers();
});

test('catalog, coupons, and orders data are valid', () => {
  expect(PRODUCTS.length).toBeGreaterThanOrEqual(20);
  expect(COUPONS.some(c => c.code === 'ELLORA500')).toBe(true);
  expect(DEFAULT_ORDERS.length).toBe(4);
});

test('filtering utility filters silhouettes, fabrics, colors, price tiers, and sorts', () => {
  const silk = applyProductFilters(PRODUCTS, {
    ...EMPTY_FILTER,
    fabrics: ['22-Momme Mulberry Silk'],
  });
  expect(silk.length).toBeGreaterThan(0);
  expect(
    silk.every(
      p =>
        p.fabric.toLowerCase().includes('silk') ||
        p.title.toLowerCase().includes('silk') ||
        p.description.toLowerCase().includes('silk'),
    ),
  ).toBe(true);

  const sortedAsc = applyProductFilters(PRODUCTS, {
    ...EMPTY_FILTER,
    sortBy: 'Price: Low to High',
  });
  for (let i = 1; i < sortedAsc.length; i++) {
    expect(sortedAsc[i].price).toBeGreaterThanOrEqual(sortedAsc[i - 1].price);
  }

  expect(
    countActiveFilters({
      ...EMPTY_FILTER,
      silhouettes: ['Balconette'],
      colors: ['Champagne'],
      priceTier: 'Above ₹2,000',
    }),
  ).toBe(3);
});

test('AppContext updates cart, wishlist, fit profile, promos, and orders dynamically', async () => {
  let ctxRef: ReturnType<typeof useApp> | null = null;
  const Harness: React.FC = () => {
    ctxRef = useApp();
    return <Text>{ctxRef.fitProfile.gender}</Text>;
  };

  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <AppProvider>
        <Harness />
      </AppProvider>,
    );
  });

  expect(ctxRef).not.toBeNull();
  const initialCartCount = ctxRef!.cartTotals.itemCount;

  await ReactTestRenderer.act(() => {
    ctxRef!.addToCart(PRODUCTS[2]);
  });
  expect(ctxRef!.cartTotals.itemCount).toBe(initialCartCount + 1);

  await ReactTestRenderer.act(() => {
    ctxRef!.updateFitProfile({ gender: 'MEN' });
  });
  expect(ctxRef!.fitProfile.gender).toBe('MEN');

  await ReactTestRenderer.act(() => {
    const okRes = ctxRef!.applyPromoCode('ELLORA500');
    expect(okRes.ok).toBe(true);
    const badRes = ctxRef!.applyPromoCode('INVALID999');
    expect(badRes.ok).toBe(false);
  });

  await ReactTestRenderer.act(() => {
    const order = ctxRef!.placeOrder('UPI • test@oksbi');
    expect(order.status).toBe('ATELIER DISPATCH PREP');
    ctxRef!.requestExchange(order.id, '34C', 'Exchange', 'Sizing', 'Note');
  });
  expect(ctxRef!.orders[0].status).toBe('EXCHANGE REQUESTED');
  expect(ctxRef!.orders[0].exchangeRequestedSize).toBe('34C');

  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('SegmentTabs, FitProfileScreen, and OfferScreen update dynamically on option selection', async () => {
  const onSelect = jest.fn();
  let segTree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    segTree = ReactTestRenderer.create(<SegmentTabs active="WOMEN" onSelect={onSelect} />);
  });
  const menTab = segTree!.root.findAllByType(TouchableOpacity).find(btn => {
    const texts = btn.findAllByType(Text);
    return texts.some(t => t.props.children === 'MEN');
  });
  expect(menTab).toBeDefined();
  await ReactTestRenderer.act(() => {
    menTab!.props.onPress();
  });
  expect(onSelect).toHaveBeenCalledWith('MEN');
  await ReactTestRenderer.act(() => {
    segTree?.unmount();
  });

  const mockNav: any = { navigate: jest.fn(), goBack: jest.fn(), replace: jest.fn() };
  let fitTree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    fitTree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <AppProvider>
          <NavigationContainer>
            <FitProfileScreen navigation={mockNav} route={{ key: 'FitProfile', name: 'FitProfile' }} />
          </NavigationContainer>
        </AppProvider>
      </SafeAreaProvider>,
    );
  });

  const getTexts = (root: ReactTestRenderer.ReactTestInstance) =>
    root
      .findAllByType(Text)
      .map(t => (Array.isArray(t.props.children) ? t.props.children.join('') : String(t.props.children)));

  const allTextsBefore = getTexts(fitTree!.root);
  expect(allTextsBefore.some(s => s.includes('Model Ref: Male No. 4'))).toBe(true);
  expect(allTextsBefore.some(s => s.includes('5 CALIBRATIONS'))).toBe(true);

  const womenToggle = fitTree!.root.findAllByType(TouchableOpacity).find(btn =>
    btn.findAllByType(Text).some(t => String(t.props.children).includes('WOMEN')),
  );
  expect(womenToggle).toBeDefined();
  await ReactTestRenderer.act(() => {
    womenToggle!.props.onPress();
  });

  const allTextsWomen = getTexts(fitTree!.root);
  expect(allTextsWomen.some(s => s.includes('Model Ref: Female No. 4'))).toBe(true);
  expect(allTextsWomen.some(s => s.includes('6 CALIBRATIONS'))).toBe(true);

  const menToggle = fitTree!.root.findAllByType(TouchableOpacity).find(btn =>
    btn.findAllByType(Text).some(t => String(t.props.children) === 'MEN'),
  );
  expect(menToggle).toBeDefined();
  await ReactTestRenderer.act(() => {
    menToggle!.props.onPress();
  });

  const allTextsAfter = getTexts(fitTree!.root);
  expect(allTextsAfter.some(s => s.includes('Model Ref: Male No. 4'))).toBe(true);
  expect(allTextsAfter.some(s => s.includes('5 CALIBRATIONS'))).toBe(true);

  await ReactTestRenderer.act(() => {
    fitTree?.unmount();
  });

  let offerTree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    offerTree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <AppProvider>
          <NavigationContainer>
            <OfferScreen isTabRoot onSegmentSelect={jest.fn()} />
          </NavigationContainer>
        </AppProvider>
      </SafeAreaProvider>,
    );
  });
  expect(offerTree!.toJSON()).toBeTruthy();
  await ReactTestRenderer.act(() => {
    offerTree?.unmount();
  });
});

test('ProductDetailsScreen displays BottomNavBar under the add-to-bag section', async () => {
  const mockNav: any = {
    navigate: jest.fn(),
    push: jest.fn(),
    goBack: jest.fn(),
    canGoBack: jest.fn(() => true),
  };
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <AppProvider>
          <NavigationContainer>
            <ProductDetailsScreen
              navigation={mockNav}
              route={{
                key: 'ProductDetails',
                name: 'ProductDetails',
                params: { productId: PRODUCTS[0].id },
              }}
            />
          </NavigationContainer>
        </AppProvider>
      </SafeAreaProvider>,
    );
  });

  const texts = tree!.root
    .findAllByType(Text)
    .map(t => (Array.isArray(t.props.children) ? t.props.children.join('') : String(t.props.children)));

  const addToBagIdx = texts.indexOf('ADD TO BAG');
  expect(addToBagIdx).toBeGreaterThan(-1);

  for (const label of ['Home', 'Categories', 'Explore', 'Saved', 'Profile']) {
    const labelIdx = texts.lastIndexOf(label);
    expect(labelIdx).toBeGreaterThan(addToBagIdx);
  }

  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});

test('HomeScreen images and banners are all interactive', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer | undefined;
  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <AppProvider>
          <NavigationContainer>
            <HomeScreen />
          </NavigationContainer>
        </AppProvider>
      </SafeAreaProvider>,
    );
  });

  const touchables = tree!.root.findAllByType(TouchableOpacity);
  const imageTouchables = touchables.filter(
    node => node.findAll(n => String(n.type) === 'Image').length > 0,
  );
  // 4 story images + hero + autumn sleepwear + 2 split cards + autumn lace + 3 product cards + gifting = 13+
  expect(imageTouchables.length).toBeGreaterThanOrEqual(13);
  for (const t of imageTouchables) {
    expect(typeof t.props.onPress).toBe('function');
  }

  await ReactTestRenderer.act(() => {
    tree?.unmount();
  });
});
