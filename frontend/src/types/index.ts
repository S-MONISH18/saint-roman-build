import { ImageSourcePropType } from 'react-native';

export type DepartmentTab = 'OFFER' | 'NEW IN' | 'WOMEN' | 'MEN' | 'KIDS';

export type GenderPref = 'WOMEN' | 'MEN' | 'PREFER NOT TO SAY';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  brand: string;
  title: string;
  subtitle?: string;
  category:
    | 'bras'
    | 'panties'
    | 'silk-slips'
    | 'nightwear'
    | 'loungewear'
    | 'men-shirts'
    | 'men-trousers'
    | 'men-innerwear'
    | 'kids';
  department: 'women' | 'men' | 'kids';
  subcategory: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  badge?: string;
  badgeTone?: 'dark' | 'crimson' | 'gold' | 'sand';
  rating: number;
  reviewCount: number;
  recommendPercent?: number;
  image: ImageSourcePropType;
  gallery?: ImageSourcePropType[];
  colors: ProductColor[];
  sizes: string[];
  popularSize?: string;
  fabric: string;
  highlights: string[];
  description: string;
  isNew?: boolean;
  isOffer?: boolean;
  isBestseller?: boolean;
  stockLeft?: number;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedColor: ProductColor;
  selectedSize: string;
  quantity: number;
}

export interface Address {
  id: string;
  tag: 'HOME' | 'WORK' | 'ATELIER STAY' | 'RETREAT';
  name: string;
  phone: string;
  house: string;
  street: string;
  landmark?: string;
  postalCode: string;
  city: string;
  state: string;
  note?: string;
  isDefault: boolean;
  estimatedDelivery: string;
}

export interface PaymentMethodItem {
  id: string;
  type: 'card' | 'upi' | 'wallet';
  label: string;
  sublabel: string;
  last4?: string;
  holderName?: string;
  expiry?: string;
  upiId?: string;
  tierBadge?: string;
  isDefault: boolean;
}

export type OrderStatus =
  | 'ATELIER DISPATCH PREP'
  | 'VALET EN ROUTE'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'EXCHANGE REQUESTED';

export interface OrderItem {
  productId: string;
  brand: string;
  title: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
  originalPrice?: number;
  image: ImageSourcePropType;
  badge?: string;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  deliveryFee: number;
  gstIncluded: number;
  total: number;
  paymentMethodLabel: string;
  transactionId: string;
  address: Address;
  estimatedArrival: string;
  deliveredDate?: string;
  courierName: string;
  awb: string;
  cancellationReason?: string;
  refundStage?: number;
  exchangeRequestedSize?: string;
  exchangeResolution?: 'Exchange' | 'Return';
  exchangeReason?: string;
  exchangeNotes?: string;
}

export interface NotificationItem {
  id: string;
  category: 'OFFERS' | 'NEW IN' | 'ORDERS' | 'PERSONAL';
  tag: string;
  tagTone: 'sand' | 'dark' | 'blush' | 'light';
  title: string;
  body: string;
  time: string;
  section: 'TODAY' | 'YESTERDAY';
  unread: boolean;
  targetScreen?: keyof RootStackParamList;
}

export interface Coupon {
  code: string;
  discountText: string;
  discountAmount: number;
  discountPercent?: number;
  minOrder: number;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  initials: string;
  city: string;
  timeAgo: string;
  size: string;
  shade: string;
  rating: number;
  headline?: string;
  text: string;
  verified: boolean;
  dimensions?: string[];
}

export interface FitProfile {
  gender: 'WOMEN' | 'MEN';
  unit: 'CM' | 'IN';
  height: string;
  weight: string;
  chest: string;
  underBust: string;
  shoulder: string;
  sleeve: string;
  neck: string;
  acrossBack: string;
  waist: string;
  hips: string;
  inseam: string;
  thigh: string;
  outseam: string;
  preferredSilhouette: 'Slim' | 'Regular' | 'Relaxed';
  offTheRackSize: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  drapeFeel: 'Tailored Snug' | 'Comfort Drape' | 'Flowing Free';
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: GenderPref;
  preferredSilhouette: string;
  secondaryPhone: string;
  tier: string;
}

export interface AppSettings {
  theme: 'LIGHT' | 'DARK' | 'SYSTEM';
  language: string;
  region: string;
  haptics: boolean;
  soundEffects: boolean;
  pushNotifications: boolean;
  orderUpdates: boolean;
  newArrivalsAlerts: boolean;
  exclusiveOffers: boolean;
  imageQuality: 'High Resolution' | 'Standard' | 'Data Saver';
  autoplayVideos: 'Wi-Fi Only' | 'Always' | 'Off';
  diagnostics: boolean;
}

export interface FilterState {
  silhouettes: string[];
  bandSizes: string[];
  sizes: string[];
  colors: string[];
  priceTier: string | null;
  fabrics: string[];
  sortBy: 'Recommended' | 'Popularity' | 'Price: Low to High' | 'Price: High to Low' | 'Newest';
}

export type RootStackParamList = {
  Splash: undefined;
  SignIn: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  OtpVerification: { phone?: string; flow?: 'signup' | 'reset' } | undefined;
  PasswordResetSent: { email?: string } | undefined;
  CreateNewPassword: undefined;
  PasswordUpdated: undefined;

  MainTabs:
    | {
        initialTab?: 'Home' | 'Categories' | 'Explore' | 'Saved' | 'Profile';
        department?: DepartmentTab;
        navToken?: number;
      }
    | undefined;

  DepartmentHome: { department: DepartmentTab };
  OfferScreen: undefined;
  NewInScreen: undefined;
  WomenCollection: undefined;
  MenCollection: undefined;
  KidsCollection: undefined;

  CategoryListing: {
    category: 'bras' | 'panties' | 'all' | 'men' | 'nightwear' | 'offers';
    title?: string;
    initialFilter?: Partial<FilterState>;
  };
  RefineFilter: {
    mode: 'bras' | 'panties';
    currentFilter: FilterState;
    filterScope?: 'category' | 'offer' | 'search';
    totalCount?: number;
  };
  ProductDetails: { productId: string };
  FittingGuide: undefined;
  WriteReview: { productId: string; orderId?: string };
  ReviewSubmitted: { productId: string };

  SearchScreen: undefined;
  RecentSearches: undefined;
  SearchSuggestions: { query: string };
  SearchResults: { query: string };
  NoSearchResults: { query: string };

  Cart: undefined;
  SelectDeliveryAddress: { fromCheckout?: boolean } | undefined;
  AddNewAddress: { editAddressId?: string } | undefined;
  DeliveryMethodSelection: undefined;
  Checkout: undefined;
  OrderSummary: undefined;
  PaymentMethod: { fromCheckout?: boolean } | undefined;
  AddPaymentMethod: undefined;
  PaymentUnsuccessful: undefined;
  OrderConfirmation: { orderId: string };

  MyOrders: undefined;
  OrderDetails: { orderId: string };
  TrackOrder: { orderId: string };
  CancelOrder: { orderId: string };
  OrderCancelled: { orderId: string; refundAmount: number };
  ReturnExchange: { orderId: string };
  ReturnSubmitted: { orderId: string; requestedSize: string; resolution: 'Exchange' | 'Return' };
  RefundStatus: { orderId: string };

  EditProfile: undefined;
  ChangePassword: undefined;
  FitProfile: undefined;
  SavedAddresses: undefined;
  SavedPaymentMethods: undefined;
  CouponsRewards: undefined;
  Notifications: undefined;
  AppSettings: undefined;
  HelpSupport: undefined;
};
