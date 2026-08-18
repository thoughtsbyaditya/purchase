export interface ProductVariant {
  id: string;
  name: string; // e.g., 'Color', 'Size', 'Storage'
  options: string[]; // e.g., ['Midnight Black', 'Starlight Silver', 'Titanium']
  selected?: string;
}

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  sku: string;
  title: string;
  brand: string;
  category: string;
  subcategory?: string;
  price: number; // Actual selling price in INR (e.g. ₹1,29,999)
  originalPrice: number; // MRP reference (e.g. ₹1,59,900)
  rating: number;
  reviewsCount: number;
  discount: number; // Calculated discount % (e.g. 19%)
  image: string;
  gallery: string[];
  stock: number;
  isActive?: boolean;
  isRefurbished?: boolean;
  isExpress?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isRecentlyAdded?: boolean;
  isRecommended?: boolean;
  badge?: string; // 'Best Seller' | 'Amazon Choice' | 'Deal of the Day' | 'Top Rated'
  description: string;
  specifications: Record<string, string>;
  variants?: ProductVariant[];
  reviews?: Review[];
  seller: {
    name: string;
    rating: number;
    deliveryDays: number;
  };
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  description: string;
  image?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariants?: Record<string, string>;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface Address {
  id?: string;
  fullName: string;
  mobile: string;
  pincode: string;
  locality: string;
  address: string;
  city: string;
  state: string;
  addressType: 'HOME' | 'WORK' | 'OTHER';
  isDefault?: boolean;
}

export type OrderStatus = 'placed' | 'confirmed' | 'processing' | 'shipped' | 'out_for_delivery' | 'delivered';
export type PaymentMethod = 'UPI' | 'CARD' | 'NETBANKING' | 'COD' | 'EMI';

export interface Order {
  id: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  tax: number;
  totalAmount: number;
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  paymentDetails?: {
    upiId?: string;
    cardLast4?: string;
    bankName?: string;
    emiMonths?: number;
  };
  orderStatus: OrderStatus;
  statusHistory: { status: OrderStatus; timestamp: string; note: string }[];
  trackingNumber: string;
  estimatedDelivery: string;
  invoiceUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  avatar?: string;
  createdAt: string;
  isEnabled: boolean;
  addresses: Address[];
}

export interface Coupon {
  code: string;
  discountPercent?: number;
  flatDiscount?: number;
  maxDiscount?: number;
  minSpend: number;
  description: string;
}

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  minDiscount: number;
  brand: string;
  sortBy: string;
  refurbishedOnly: boolean;
  expressOnly: boolean;
  inStockOnly: boolean;
}
