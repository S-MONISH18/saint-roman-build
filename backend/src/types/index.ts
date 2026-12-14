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
  imageKey: string;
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
  imageKey: string;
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

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: GenderPref;
  preferredSilhouette: string;
  secondaryPhone: string;
  tier: string;
}

export interface Coupon {
  code: string;
  discountText: string;
  discountAmount: number;
  discountPercent?: number;
  minOrder: number;
  description: string;
}
