export type CategoryName =
  | 'Mobiles & Accessories'
  | 'Fashion'
  | 'Electronics & Gadgets'
  | 'Home & Kitchen'
  | 'Health & Beauty'
  | 'Sports & Fitness';

export type ProductBadge = 'Best Seller' | 'New' | 'Free Delivery' | 'Fast Dispatch';

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface ProductVariants {
  sizes?: string[];
  colors?: { name: string; hex: string }[];
}

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: CategoryName;
  subCategory: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  stock: number;
  freeDelivery: boolean;
  isFlashDeal?: boolean;
  badge?: ProductBadge;
  images: string[];
  variants?: ProductVariants;
  description: string;
  highlights: string[];
  reviews: ProductReview[];
}

export interface CartItem {
  key: string; // productId + variant string
  productId: string;
  title: string;
  brand: string;
  price: number;
  originalPrice: number;
  image: string;
  quantity: number;
  maxStock: number;
  freeDelivery: boolean;
  selectedSize?: string;
  selectedColor?: string;
}

export type PaymentMethod = 'jazzcash' | 'easypaisa' | 'raast' | 'card';

export type OrderStatus =
  | 'Order Placed'
  | 'Confirmed'
  | 'Handed to Courier'
  | 'Out for Delivery'
  | 'Delivered';

export interface OrderTimelineEntry {
  status: OrderStatus;
  timestamp: string;
  note: string;
}

export interface OrderCustomer {
  fullName: string;
  phone: string;
  email?: string;
  city: string;
  address: string;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  estimatedDelivery: string;
  courier: string;
  customer: OrderCustomer;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  shipping: number;
  total: number;
  paymentMethod: PaymentMethod;
  transactionId?: string;
  status: OrderStatus;
  timeline: OrderTimelineEntry[];
}

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'top-rated'
  | 'biggest-discount';

export interface FilterState {
  category: CategoryName | 'All';
  priceMin: number;
  priceMax: number;
  minRating: number;
  freeDeliveryOnly: boolean;
  sortBy: SortOption;
  searchQuery: string;
}

export type ToastType = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export type PolicyType = 'shipping' | 'returns' | 'contact' | null;
