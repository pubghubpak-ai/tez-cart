import type { CategoryName, OrderStatus, PaymentMethod } from './types';

// ============================================================================
// TEZKART MARKETPLACE CONFIGURATION
// Change business constants below in one place.
// ============================================================================

export const STORE_NAME = 'TezKart';
export const WHATSAPP_NUMBER = '923001234567';
export const SUPPORT_EMAIL = 'care@tezkart.pk';
export const FREE_SHIPPING_THRESHOLD = 2999;
export const ADMIN_PIN = '1234';

export const STORAGE_KEYS = {
  CART: 'bpk_cart_v1',
  WISHLIST: 'bpk_wishlist_v1',
  ORDERS: 'bpk_orders_v1',
  PRODUCTS: 'bpk_products_v1',
} as const;

export const PROMO_CODES: Record<
  string,
  { code: string; discountPercent: number; description: string }
> = {
  PAK10: {
    code: 'PAK10',
    discountPercent: 10,
    description: '10% off your order subtotal',
  },
};

export const MAJOR_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
] as const;

export const ALL_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Sialkot',
  'Gujranwala',
  'Quetta',
  'Hyderabad',
  'Other City',
] as const;

export const CITY_SHIPPING = {
  major: 150,
  other: 250,
} as const;

export const PAYMENT_ACCOUNTS: Record<
  Exclude<PaymentMethod, 'card'>,
  {
    title: string;
    accountTitle: string;
    accountNumber: string;
    bankName?: string;
    instructions: string;
  }
> = {
  jazzcash: {
    title: 'JazzCash Mobile Account',
    accountTitle: 'TezKart Commerce Pvt Ltd',
    accountNumber: '0300-1234567',
    instructions:
      'Open JazzCash app -> Money Transfer -> Mobile Account -> Enter number above and send exact total.',
  },
  easypaisa: {
    title: 'EasyPaisa Account',
    accountTitle: 'TezKart Commerce Pvt Ltd',
    accountNumber: '0345-7654321',
    instructions:
      'Open EasyPaisa app -> Send Money -> EasyPaisa Transfer -> Enter number above and confirm payment.',
  },
  raast: {
    title: 'Raast / IBFT Bank Transfer',
    accountTitle: 'TezKart Commerce Pvt Ltd',
    accountNumber: 'PK36MEZN0002810104567890',
    bankName: 'Meezan Bank Limited (Raast ID: 03001234567)',
    instructions:
      'Transfer via Raast or IBFT from any Pakistani banking app. Instant verification within 15 minutes.',
  },
};

export interface CategoryMeta {
  name: CategoryName;
  shortLabel: string;
  subCategories: string[];
  tagline: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    name: 'Mobiles & Accessories',
    shortLabel: 'Mobiles',
    subCategories: ['Smartphones', 'Wireless Audio', 'Power & Charging'],
    tagline: 'PTA-approved devices & fast charging gear',
  },
  {
    name: 'Fashion',
    shortLabel: 'Fashion',
    subCategories: ['Lawn & Pret', 'Men Eastern Wear', 'Footwear'],
    tagline: '2026 seasonal lawn, kurtas & everyday footwear',
  },
  {
    name: 'Electronics & Gadgets',
    shortLabel: 'Electronics',
    subCategories: ['Smartwatches', 'Audio & Speakers', 'Smart Security'],
    tagline: 'AMOLED wearables, speakers & smart home tech',
  },
  {
    name: 'Home & Kitchen',
    shortLabel: 'Home & Kitchen',
    subCategories: ['Kitchen Appliances', 'Beverage Makers', 'Cookware'],
    tagline: 'Energy-smart appliances & non-stick essentials',
  },
  {
    name: 'Health & Beauty',
    shortLabel: 'Beauty',
    subCategories: ['Skincare', 'Personal Grooming', 'Fragrances & Attar'],
    tagline: 'Dermatologist-tested serums, trimmers & Oud',
  },
  {
    name: 'Sports & Fitness',
    shortLabel: 'Sports',
    subCategories: ['Strength Training', 'Yoga & Recovery', 'Cricket Gear'],
    tagline: 'Sialkot craftsmanship & home gym gear',
  },
];

export const ORDER_STATUS_STEPS: OrderStatus[] = [
  'Order Placed',
  'Confirmed',
  'Handed to Courier',
  'Out for Delivery',
  'Delivered',
];

export const COURIERS = ['TCS Express', 'Leopards Courier', 'PostEx'] as const;

export const ANNOUNCEMENT_MESSAGES = [
  'Pay Safely via JazzCash, EasyPaisa, Raast & Cards • Free Shipping Above Rs. 2,999 • 7-Day Easy Return Guarantee',
  'Use code PAK10 in Cart for 10% OFF your entire order • Fast dispatch via TCS, Leopards & PostEx',
  '7-Day Easy Return Warranty across Karachi, Lahore, Islamabad & 100+ Cities',
];
