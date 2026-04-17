// ============================================
// Mou & Dream - TypeScript Type Definitions
// ============================================

// --- Navigation / Routing ---
export type PageRoute =
  | 'home'
  | 'products'
  | 'product-detail'
  | 'cart'
  | 'checkout'
  | 'auth'
  | 'profile'
  | 'orders'
  | 'order-detail'
  | 'admin'
  | 'admin-products'
  | 'admin-categories'
  | 'admin-orders'
  | 'admin-analytics';

export interface NavigationState {
  currentPage: PageRoute;
  productDetailId: string | null;
  orderDetailId: string | null;
  previousPage: PageRoute | null;
  navigate: (page: PageRoute, id?: string) => void;
  goBack: () => void;
}

// --- Category ---
export interface Category {
  id: string;
  name: string;
  nameBn: string;
  slug: string;
  image: string;
  description?: string;
  productCount: number;
}

// --- Product ---
export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  price?: number;
  stock: number;
}

export interface ProductReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
}

export interface Product {
  id: string;
  name: string;
  nameBn: string;
  slug: string;
  description: string;
  descriptionBn?: string;
  price: number;
  comparePrice?: number;
  costPrice?: number;
  currency: string;
  images: ProductImage[];
  categoryId: string;
  category: string;
  categoryBn: string;
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  stock: number;
  sku: string;
  tags: string[];
  isFeatured: boolean;
  isNew: boolean;
  isTrending: boolean;
  isFlashSale: boolean;
  flashSalePrice?: number;
  flashSaleEnd?: string;
  createdAt: string;
  updatedAt: string;
}

// --- Cart ---
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedVariant?: ProductVariant;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, variant?: ProductVariant) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  totalPrice: () => number;
  totalItems: () => number;
  totalPriceBDT: () => string;
}

// --- Wishlist ---
export interface WishlistState {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
}

// --- User / Auth ---
export type UserRole = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  address?: Address;
  createdAt: string;
}

export interface Address {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  district: string;
  postalCode?: string;
  isDefault: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

// --- Order ---
export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'returned';

export type PaymentMethod = 'cod' | 'sslcommerz' | 'bkash' | 'nagad' | 'card';

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  variant?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userName: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'paid' | 'failed';
  address: Address;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  trackingEvents?: TrackingEvent[];
}

export interface TrackingEvent {
  status: OrderStatus;
  description: string;
  timestamp: string;
}

// --- Search ---
export interface SearchState {
  query: string;
  isSearchOpen: boolean;
  suggestions: Product[];
  isSearching: boolean;
  setQuery: (query: string) => void;
  openSearch: () => void;
  closeSearch: () => void;
  setSuggestions: (products: Product[]) => void;
  clearSearch: () => void;
}

// --- Admin ---
export interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  recentOrders: Order[];
  monthlySales: { month: string; revenue: number; orders: number }[];
  topProducts: { product: Product; sold: number }[];
  orderStatusBreakdown: { status: OrderStatus; count: number }[];
}

// --- Filter ---
export interface ProductFilters {
  categories: string[];
  priceRange: [number, number];
  rating: number;
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'rating' | 'popular';
  inStock: boolean;
  onSale: boolean;
}

// --- i18n ---
export type Language = 'en' | 'bn';

export interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}
