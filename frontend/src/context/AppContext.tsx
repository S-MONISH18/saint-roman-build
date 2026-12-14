import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Images } from '../assets';
import {
  COUPONS,
  DEFAULT_ADDRESSES,
  DEFAULT_FIT_PROFILE,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_ORDERS,
  DEFAULT_PAYMENT_METHODS,
  DEFAULT_RECENT_SEARCHES,
  DEFAULT_USER,
  DEFAULT_WISHLIST_IDS,
  PRODUCTS,
} from '../data/catalog';
import {
  Address,
  AppSettings,
  CartItem,
  FilterState,
  FitProfile,
  NotificationItem,
  Order,
  PaymentMethodItem,
  Product,
  ProductColor,
  Review,
  UserProfile,
} from '../types';
import { EMPTY_FILTER } from '../utils/filtering';

export type DeliverySpeed = 'standard' | 'express' | 'sameday';
export type FilterScope = 'category' | 'offer' | 'search';

interface SearchHistoryEntry {
  query: string;
  meta: string;
  image: any;
}

interface AppContextValue {
  // Auth
  isSignedIn: boolean;
  isGuest: boolean;
  user: UserProfile;
  signIn: (email?: string) => void;
  signUp: (payload: Partial<UserProfile>) => void;
  continueAsGuest: () => void;
  signOut: () => void;
  updateUser: (next: Partial<UserProfile>) => void;

  // Catalog & Reviews
  products: Product[];
  reviewsByProduct: Record<string, Review[]>;
  addReview: (productId: string, review: Omit<Review, 'id' | 'timeAgo'>) => void;

  // Filters
  filterByScope: Record<FilterScope, FilterState>;
  setScopeFilter: (scope: FilterScope, next: FilterState) => void;

  // Cart & Checkout
  cartItems: CartItem[];
  addToCart: (product: Product, color?: ProductColor, size?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQty: (itemId: string, delta: number) => void;
  clearCart: () => void;
  appliedPromoCode: string | null;
  applyPromoCode: (code: string | null) => { ok: boolean; message: string };
  giftWrap: boolean;
  setGiftWrap: (v: boolean) => void;
  giftMessage: string;
  setGiftMessage: (v: string) => void;
  deliverySpeed: DeliverySpeed;
  setDeliverySpeed: (v: DeliverySpeed) => void;
  cartTotals: {
    itemCount: number;
    bagSubtotal: number;
    catalogDiscount: number;
    promoDiscount: number;
    deliveryFee: number;
    totalPayable: number;
    totalSavings: number;
  };

  // Wishlist & Recently Viewed
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  recentlyViewedIds: string[];
  markProductViewed: (productId: string) => void;
  clearRecentlyViewed: () => void;

  // Addresses & Payments
  addresses: Address[];
  selectedAddressId: string;
  selectAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  addAddress: (addr: Omit<Address, 'id' | 'estimatedDelivery'>) => Address;
  updateAddress: (id: string, addr: Partial<Address>) => void;
  deleteAddress: (id: string) => void;

  paymentMethods: PaymentMethodItem[];
  selectedPaymentId: string;
  selectPaymentMethod: (id: string) => void;
  setDefaultPaymentMethod: (id: string) => void;
  addPaymentMethod: (pm: Omit<PaymentMethodItem, 'id'>) => PaymentMethodItem;
  deletePaymentMethod: (id: string) => void;

  // Orders
  orders: Order[];
  placeOrder: (paymentModeLabel?: string) => Order;
  cancelOrder: (orderId: string, reason: string) => void;
  requestExchange: (
    orderId: string,
    requestedSize: string,
    resolution: 'Exchange' | 'Return',
    reason?: string,
    notes?: string,
  ) => void;

  // Search
  recentSearches: SearchHistoryEntry[];
  addRecentSearch: (query: string) => void;
  removeRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  // Fit Profile
  fitProfile: FitProfile;
  updateFitProfile: (next: Partial<FitProfile>) => void;
  resetFitProfile: () => void;

  // Notifications
  notifications: NotificationItem[];
  unreadCount: number;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;

  // Settings
  settings: AppSettings;
  updateSettings: (next: Partial<AppSettings>) => void;
  resetSettings: () => void;

  // Legal Modals
  activeLegalModal: 'none' | 'terms' | 'privacy' | 'charterGate';
  setActiveLegalModal: (m: 'none' | 'terms' | 'privacy' | 'charterGate') => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);
const WishlistContext = createContext<string[]>([]);
const HeaderBadgeContext = createContext<{ itemCount: number; unreadCount: number }>({
  itemCount: 0,
  unreadCount: 0,
});
const CardActionsContext = createContext<{
  toggleWishlist: (productId: string) => void;
  addToCart: (product: Product, color?: ProductColor, size?: string) => void;
} | null>(null);

const INITIAL_CART: CartItem[] = [
  {
    id: 'cart-1',
    product: PRODUCTS[0],
    selectedColor: PRODUCTS[0].colors[0],
    selectedSize: '34B',
    quantity: 1,
  },
  {
    id: 'cart-2',
    product: PRODUCTS.find(p => p.id === 'champagne-mulberry-slip') || PRODUCTS[1],
    selectedColor: { name: 'Emerald Champagne', hex: '#0F4C3A' },
    selectedSize: 'M',
    quantity: 1,
  },
];

const INITIAL_SETTINGS: AppSettings = {
  theme: 'LIGHT',
  language: 'English (UK)',
  region: 'India • INR (₹)',
  haptics: true,
  soundEffects: false,
  pushNotifications: true,
  orderUpdates: true,
  newArrivalsAlerts: true,
  exclusiveOffers: false,
  imageQuality: 'High Resolution',
  autoplayVideos: 'Wi-Fi Only',
  diagnostics: false,
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);

  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>('ATELIER15');
  const [giftWrap, setGiftWrap] = useState(true);
  const [giftMessage, setGiftMessage] = useState(
    'With warmth and admiration. Enjoy this timeless piece from Saint Roman.',
  );
  const [deliverySpeed, setDeliverySpeed] = useState<DeliverySpeed>('express');

  const [wishlistIds, setWishlistIds] = useState<string[]>(DEFAULT_WISHLIST_IDS);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([
    'men-supima-tee',
    'men-silk-pajama-shirt',
    'modal-lounge-bralette',
  ]);

  const [addresses, setAddresses] = useState<Address[]>(DEFAULT_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState<string>(DEFAULT_ADDRESSES[0].id);

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodItem[]>(DEFAULT_PAYMENT_METHODS);
  const [selectedPaymentId, setSelectedPaymentId] = useState<string>('pay-upi-1');

  const [orders, setOrders] = useState<Order[]>(DEFAULT_ORDERS);
  const [recentSearches, setRecentSearches] = useState<SearchHistoryEntry[]>(DEFAULT_RECENT_SEARCHES);
  const [fitProfile, setFitProfile] = useState<FitProfile>(DEFAULT_FIT_PROFILE);
  const [notifications, setNotifications] = useState<NotificationItem[]>(DEFAULT_NOTIFICATIONS);

  const [reviewsByProduct, setReviewsByProduct] = useState<Record<string, Review[]>>({});
  const [filterByScope, setFilterByScope] = useState<Record<FilterScope, FilterState>>({
    category: EMPTY_FILTER,
    offer: EMPTY_FILTER,
    search: EMPTY_FILTER,
  });

  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);
  const [activeLegalModal, setActiveLegalModal] = useState<
    'none' | 'terms' | 'privacy' | 'charterGate'
  >('none');

  const signIn = useCallback((email?: string) => {
    if (email && email.trim()) {
      setUser(prev => ({ ...prev, email: email.trim() }));
    }
    setIsSignedIn(true);
    setIsGuest(false);
  }, []);

  const signUp = useCallback((payload: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...payload }));
    setIsSignedIn(true);
    setIsGuest(false);
  }, []);

  const continueAsGuest = useCallback(() => {
    setIsSignedIn(true);
    setIsGuest(true);
  }, []);

  const signOut = useCallback(() => {
    setIsSignedIn(false);
    setIsGuest(false);
  }, []);

  const updateUser = useCallback((next: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...next }));
  }, []);

  const setScopeFilter = useCallback((scope: FilterScope, next: FilterState) => {
    setFilterByScope(prev => ({ ...prev, [scope]: next }));
  }, []);

  const addToCart = useCallback((product: Product, color?: ProductColor, size?: string) => {
    const chosenColor = color || product.colors[0];
    const chosenSize = size || product.popularSize || product.sizes[0] || 'M';
    setCartItems(prev => {
      const existing = prev.find(
        c =>
          c.product.id === product.id &&
          c.selectedColor.name === chosenColor.name &&
          c.selectedSize === chosenSize,
      );
      if (existing) {
        return prev.map(c => (c.id === existing.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [
        ...prev,
        {
          id: `${product.id}-${chosenSize}-${chosenColor.name}-${Date.now()}`,
          product,
          selectedColor: chosenColor,
          selectedSize: chosenSize,
          quantity: 1,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCartItems(prev => prev.filter(c => c.id !== itemId));
  }, []);

  const updateCartQty = useCallback((itemId: string, delta: number) => {
    setCartItems(prev =>
      prev
        .map(c => (c.id === itemId ? { ...c, quantity: c.quantity + delta } : c))
        .filter(c => c.quantity > 0),
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const applyPromoCode = useCallback(
    (code: string | null) => {
      if (!code) {
        setAppliedPromoCode(null);
        return { ok: true, message: 'Promo removed' };
      }
      const clean = code.trim().toUpperCase();
      const found = COUPONS.find(c => c.code === clean);
      if (!found) {
        return { ok: false, message: 'Unrecognized atelier passcode.' };
      }
      const currentSubtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
      if (currentSubtotal > 0 && currentSubtotal < found.minOrder) {
        return {
          ok: false,
          message: `Minimum bag ₹${found.minOrder.toLocaleString('en-IN')} required for ${found.code}.`,
        };
      }
      setAppliedPromoCode(found.code);
      return { ok: true, message: `${found.code} applied` };
    },
    [cartItems],
  );

  const cartTotals = useMemo(() => {
    const itemCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
    const bagSubtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    const catalogDiscount = cartItems.reduce((sum, i) => {
      const orig = i.product.originalPrice ?? i.product.price;
      return sum + Math.max(0, orig - i.product.price) * i.quantity;
    }, 0);

    let promoDiscount = 0;
    if (appliedPromoCode) {
      const coupon = COUPONS.find(c => c.code === appliedPromoCode);
      if (coupon && bagSubtotal >= coupon.minOrder) {
        if (coupon.discountPercent) {
          promoDiscount = Math.round((bagSubtotal * coupon.discountPercent) / 100);
        } else {
          promoDiscount = coupon.discountAmount;
        }
      }
    }
    promoDiscount = Math.min(promoDiscount, bagSubtotal);

    const deliveryFee =
      cartItems.length === 0
        ? 0
        : deliverySpeed === 'standard'
        ? 0
        : deliverySpeed === 'express'
        ? 199
        : 350;
    const totalPayable = Math.max(0, bagSubtotal - promoDiscount + deliveryFee);
    const totalSavings = catalogDiscount + promoDiscount;

    return {
      itemCount,
      bagSubtotal,
      catalogDiscount,
      promoDiscount,
      deliveryFee,
      totalPayable,
      totalSavings,
    };
  }, [cartItems, appliedPromoCode, deliverySpeed]);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [productId, ...prev],
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds],
  );

  const markProductViewed = useCallback((productId: string) => {
    setRecentlyViewedIds(prev => {
      if (prev[0] === productId) return prev;
      return [productId, ...prev.filter(id => id !== productId)].slice(0, 8);
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => setRecentlyViewedIds([]), []);

  const selectAddress = useCallback((id: string) => setSelectedAddressId(id), []);

  const setDefaultAddress = useCallback((id: string) => {
    setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));
    setSelectedAddressId(id);
  }, []);

  const addAddress = useCallback((addr: Omit<Address, 'id' | 'estimatedDelivery'>) => {
    const newAddr: Address = {
      ...addr,
      id: `addr-${Date.now()}`,
      estimatedDelivery: 'Tomorrow, 2:00 PM - 6:00 PM',
    };
    setAddresses(prev => {
      const list = addr.isDefault ? prev.map(a => ({ ...a, isDefault: false })) : prev;
      return [newAddr, ...list];
    });
    setSelectedAddressId(newAddr.id);
    return newAddr;
  }, []);

  const updateAddress = useCallback((id: string, next: Partial<Address>) => {
    setAddresses(prev =>
      prev.map(a => {
        if (a.id === id) return { ...a, ...next };
        return next.isDefault ? { ...a, isDefault: false } : a;
      }),
    );
  }, []);

  const deleteAddress = useCallback((id: string) => {
    setAddresses(prev => {
      if (prev.length <= 1) return prev;
      const filtered = prev.filter(a => a.id !== id);
      setSelectedAddressId(curr =>
        curr === id && filtered.length > 0 ? filtered[0].id : curr,
      );
      return filtered;
    });
  }, []);

  const selectPaymentMethod = useCallback((id: string) => setSelectedPaymentId(id), []);

  const setDefaultPaymentMethod = useCallback((id: string) => {
    setPaymentMethods(prev => prev.map(p => ({ ...p, isDefault: p.id === id })));
    setSelectedPaymentId(id);
  }, []);

  const addPaymentMethod = useCallback((pm: Omit<PaymentMethodItem, 'id'>) => {
    const created: PaymentMethodItem = { ...pm, id: `pay-${Date.now()}` };
    setPaymentMethods(prev => {
      const list = pm.isDefault ? prev.map(p => ({ ...p, isDefault: false })) : prev;
      return [created, ...list];
    });
    setSelectedPaymentId(created.id);
    return created;
  }, []);

  const deletePaymentMethod = useCallback((id: string) => {
    setPaymentMethods(prev => {
      if (prev.length <= 1) return prev;
      const filtered = prev.filter(p => p.id !== id);
      setSelectedPaymentId(curr =>
        curr === id && filtered.length > 0 ? filtered[0].id : curr,
      );
      return filtered;
    });
  }, []);

  const placeOrder = useCallback(
    (paymentModeLabel?: string) => {
      const addr =
        addresses.find(a => a.id === selectedAddressId) ||
        addresses[0] ||
        DEFAULT_ADDRESSES[0];
      const pm = paymentMethods.find(p => p.id === selectedPaymentId);
      const id = `#SR-${Math.floor(90000 + Math.random() * 9999)}-LX`;
      const arrivalMap: Record<DeliverySpeed, string> = {
        standard: '3–5 Days (Standard Tracked)',
        express: 'Tomorrow, Between 2:00 PM - 6:00 PM IST',
        sameday: 'Today by 9:00 PM IST (Same-Day Valet)',
      };
      const newOrder: Order = {
        id,
        date: 'Today • Just Now',
        status: 'ATELIER DISPATCH PREP',
        items: cartItems.map(ci => ({
          productId: ci.product.id,
          brand: ci.product.brand,
          title: ci.product.title,
          size: ci.selectedSize,
          color: ci.selectedColor.name,
          quantity: ci.quantity,
          price: ci.product.price,
          originalPrice: ci.product.originalPrice,
          image: ci.product.image,
          badge: 'Complimentary Doorstep Fitting',
        })),
        subtotal: cartTotals.bagSubtotal,
        discount: cartTotals.promoDiscount,
        promoCode: appliedPromoCode || undefined,
        deliveryFee: cartTotals.deliveryFee,
        gstIncluded: Math.round(cartTotals.totalPayable * 0.12),
        total: cartTotals.totalPayable,
        paymentMethodLabel: paymentModeLabel || pm?.label || 'UPI • aadhavan@oksbi',
        transactionId: `TXN-${Math.floor(1000000000 + Math.random() * 8999999999)}`,
        address: addr,
        estimatedArrival: arrivalMap[deliverySpeed],
        courierName:
          deliverySpeed === 'sameday'
            ? 'Saint Roman Private Valet'
            : 'Bluedart Apex Concierge Express',
        awb: `BD-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(1000 + Math.random() * 8999)}-IN`,
        refundStage: 3,
      };
      setOrders(prev => [newOrder, ...prev]);
      setCartItems([]);
      return newOrder;
    },
    [
      addresses,
      selectedAddressId,
      paymentMethods,
      selectedPaymentId,
      cartItems,
      cartTotals,
      appliedPromoCode,
      deliverySpeed,
    ],
  );

  const cancelOrder = useCallback((orderId: string, reason: string) => {
    setOrders(prev =>
      prev.map(o =>
        o.id === orderId
          ? { ...o, status: 'CANCELLED', cancellationReason: reason, refundStage: 3 }
          : o,
      ),
    );
  }, []);

  const requestExchange = useCallback(
    (
      orderId: string,
      requestedSize: string,
      resolution: 'Exchange' | 'Return',
      reason?: string,
      notes?: string,
    ) => {
      setOrders(prev =>
        prev.map(o =>
          o.id === orderId
            ? {
                ...o,
                status: 'EXCHANGE REQUESTED',
                exchangeRequestedSize: requestedSize,
                exchangeResolution: resolution,
                exchangeReason: reason,
                exchangeNotes: notes,
              }
            : o,
        ),
      );
    },
    [],
  );

  const addRecentSearch = useCallback((query: string) => {
    const clean = query.trim();
    if (!clean) return;
    setRecentSearches(prev => [
      { query: clean, meta: 'Just now • ATELIER SEARCH', image: Images.offerSilkSlipDress },
      ...prev.filter(item => item.query.toLowerCase() !== clean.toLowerCase()),
    ]);
  }, []);

  const removeRecentSearch = useCallback((query: string) => {
    setRecentSearches(prev => prev.filter(item => item.query !== query));
  }, []);

  const clearRecentSearches = useCallback(() => setRecentSearches([]), []);

  const updateFitProfile = useCallback((next: Partial<FitProfile>) => {
    setFitProfile(prev => ({ ...prev, ...next }));
  }, []);

  const resetFitProfile = useCallback(() => setFitProfile(DEFAULT_FIT_PROFILE), []);

  const unreadCount = useMemo(
    () => notifications.filter(n => n.unread).length,
    [notifications],
  );

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, unread: false } : n)));
  }, []);

  const updateSettings = useCallback((next: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...next }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(INITIAL_SETTINGS);
  }, []);

  const addReview = useCallback((productId: string, review: Omit<Review, 'id' | 'timeAgo'>) => {
    const created: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      timeAgo: 'Just now',
    };
    setReviewsByProduct(prev => ({
      ...prev,
      [productId]: [created, ...(prev[productId] || [])],
    }));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      isSignedIn,
      isGuest,
      user,
      signIn,
      signUp,
      continueAsGuest,
      signOut,
      updateUser,
      products: PRODUCTS,
      reviewsByProduct,
      addReview,
      filterByScope,
      setScopeFilter,
      cartItems,
      addToCart,
      removeFromCart,
      updateCartQty,
      clearCart,
      appliedPromoCode,
      applyPromoCode,
      giftWrap,
      setGiftWrap,
      giftMessage,
      setGiftMessage,
      deliverySpeed,
      setDeliverySpeed,
      cartTotals,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      recentlyViewedIds,
      markProductViewed,
      clearRecentlyViewed,
      addresses,
      selectedAddressId,
      selectAddress,
      setDefaultAddress,
      addAddress,
      updateAddress,
      deleteAddress,
      paymentMethods,
      selectedPaymentId,
      selectPaymentMethod,
      setDefaultPaymentMethod,
      addPaymentMethod,
      deletePaymentMethod,
      orders,
      placeOrder,
      cancelOrder,
      requestExchange,
      recentSearches,
      addRecentSearch,
      removeRecentSearch,
      clearRecentSearches,
      fitProfile,
      updateFitProfile,
      resetFitProfile,
      notifications,
      unreadCount,
      markAllNotificationsRead,
      markNotificationRead,
      settings,
      updateSettings,
      resetSettings,
      activeLegalModal,
      setActiveLegalModal,
    }),
    [
      isSignedIn,
      isGuest,
      user,
      signIn,
      signUp,
      continueAsGuest,
      signOut,
      updateUser,
      reviewsByProduct,
      addReview,
      filterByScope,
      setScopeFilter,
      cartItems,
      addToCart,
      removeFromCart,
      updateCartQty,
      clearCart,
      appliedPromoCode,
      applyPromoCode,
      giftWrap,
      setGiftWrap,
      giftMessage,
      setGiftMessage,
      deliverySpeed,
      cartTotals,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      recentlyViewedIds,
      markProductViewed,
      clearRecentlyViewed,
      addresses,
      selectedAddressId,
      selectAddress,
      setDefaultAddress,
      addAddress,
      updateAddress,
      deleteAddress,
      paymentMethods,
      selectedPaymentId,
      selectPaymentMethod,
      setDefaultPaymentMethod,
      addPaymentMethod,
      deletePaymentMethod,
      orders,
      placeOrder,
      cancelOrder,
      requestExchange,
      recentSearches,
      addRecentSearch,
      removeRecentSearch,
      clearRecentSearches,
      fitProfile,
      updateFitProfile,
      resetFitProfile,
      notifications,
      unreadCount,
      markAllNotificationsRead,
      markNotificationRead,
      settings,
      updateSettings,
      resetSettings,
      activeLegalModal,
    ],
  );

  const headerBadges = useMemo(
    () => ({ itemCount: cartTotals.itemCount, unreadCount }),
    [cartTotals.itemCount, unreadCount],
  );

  const cardActions = useMemo(
    () => ({ toggleWishlist, addToCart }),
    [toggleWishlist, addToCart],
  );

  return (
    <AppContext.Provider value={value}>
      <CardActionsContext.Provider value={cardActions}>
        <WishlistContext.Provider value={wishlistIds}>
          <HeaderBadgeContext.Provider value={headerBadges}>
            {children}
          </HeaderBadgeContext.Provider>
        </WishlistContext.Provider>
      </CardActionsContext.Provider>
    </AppContext.Provider>
  );
};

export function useHeaderBadges(): { itemCount: number; unreadCount: number } {
  return useContext(HeaderBadgeContext);
}

export function useProductCardBinding(productId: string) {
  const wishlistIds = useContext(WishlistContext);
  const actions = useContext(CardActionsContext);
  if (!actions) {
    throw new Error('useProductCardBinding must be used inside AppProvider');
  }
  return {
    saved: wishlistIds.includes(productId),
    toggleWishlist: actions.toggleWishlist,
    addToCart: actions.addToCart,
  };
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
