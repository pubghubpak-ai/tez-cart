import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import { PROMO_CODES, STORAGE_KEYS } from '../config';
import { INITIAL_ORDERS, INITIAL_PRODUCTS } from '../data/products';
import type {
  CartItem,
  CategoryName,
  FilterState,
  Order,
  OrderStatus,
  PolicyType,
  Product,
  ProductReview,
  SortOption,
  ToastItem,
  ToastType,
} from '../types';
import { safeReadStorage, safeWriteStorage } from '../utils/format';

interface StoreState {
  products: Product[];
  cart: CartItem[];
  wishlist: string[]; // array of product IDs
  orders: Order[];
  promoCode: string | null;
  filters: FilterState;
  announcementDismissed: boolean;
  // UI Overlays
  quickViewProductId: string | null;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isCheckoutOpen: boolean;
  buyNowItem: CartItem | null;
  isAdminOpen: boolean;
  isMobileFiltersOpen: boolean;
  isMobileCategoriesOpen: boolean;
  isMobileSearchOpen: boolean;
  activePolicy: PolicyType;
  toasts: ToastItem[];
}

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  priceMin: 0,
  priceMax: 100000,
  minRating: 0,
  freeDeliveryOnly: false,
  sortBy: 'featured',
  searchQuery: '',
};

function buildInitialState(): StoreState {
  const storedProducts = safeReadStorage<Product[] | null>(
    STORAGE_KEYS.PRODUCTS,
    null
  );
  const rawProducts =
    Array.isArray(storedProducts) && storedProducts.length > 0
      ? storedProducts
      : INITIAL_PRODUCTS;
  const products = rawProducts.map((p) =>
    (p.badge as string) === 'COD Available'
      ? { ...p, badge: 'Fast Dispatch' as const }
      : p
  );

  const storedCart = safeReadStorage<CartItem[]>(STORAGE_KEYS.CART, []);
  const cart = Array.isArray(storedCart) ? storedCart : [];

  const storedWishlist = safeReadStorage<string[]>(STORAGE_KEYS.WISHLIST, []);
  const wishlist = Array.isArray(storedWishlist) ? storedWishlist : [];

  const storedOrders = safeReadStorage<Order[] | null>(
    STORAGE_KEYS.ORDERS,
    null
  );
  const rawOrders =
    Array.isArray(storedOrders) && storedOrders.length > 0
      ? storedOrders
      : INITIAL_ORDERS;
  const orders = rawOrders.map((o) =>
    (o.paymentMethod as string) === 'cod'
      ? { ...o, paymentMethod: 'jazzcash' as const }
      : o
  );

  return {
    products,
    cart,
    wishlist,
    orders,
    promoCode: null,
    filters: DEFAULT_FILTERS,
    announcementDismissed: false,
    quickViewProductId: null,
    isCartOpen: false,
    isWishlistOpen: false,
    isCheckoutOpen: false,
    buyNowItem: null,
    isAdminOpen: false,
    isMobileFiltersOpen: false,
    isMobileCategoriesOpen: false,
    isMobileSearchOpen: false,
    activePolicy: null,
    toasts: [],
  };
}

type Action =
  | { type: 'ADD_TO_CART'; item: CartItem }
  | { type: 'REMOVE_FROM_CART'; key: string }
  | { type: 'RESTORE_CART_ITEM'; item: CartItem }
  | { type: 'UPDATE_CART_QTY'; key: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_PROMO'; code: string | null }
  | { type: 'TOGGLE_WISHLIST'; productId: string }
  | { type: 'SET_FILTER'; patch: Partial<FilterState> }
  | { type: 'RESET_FILTERS' }
  | { type: 'SET_QUICK_VIEW'; productId: string | null }
  | { type: 'SET_CART_OPEN'; open: boolean }
  | { type: 'SET_WISHLIST_OPEN'; open: boolean }
  | { type: 'SET_CHECKOUT_OPEN'; open: boolean; buyNowItem?: CartItem | null }
  | { type: 'SET_ADMIN_OPEN'; open: boolean }
  | { type: 'SET_MOBILE_FILTERS_OPEN'; open: boolean }
  | { type: 'SET_MOBILE_CATEGORIES_OPEN'; open: boolean }
  | { type: 'SET_MOBILE_SEARCH_OPEN'; open: boolean }
  | { type: 'SET_POLICY'; policy: PolicyType }
  | { type: 'DISMISS_ANNOUNCEMENT' }
  | { type: 'CLOSE_ALL_OVERLAYS' }
  | { type: 'ADD_TOAST'; toast: ToastItem }
  | { type: 'REMOVE_TOAST'; id: string }
  | { type: 'PLACE_ORDER'; order: Order; clearCart: boolean }
  | { type: 'UPDATE_ORDER_STATUS'; orderId: string; status: OrderStatus }
  | { type: 'ADD_PRODUCT'; product: Product }
  | { type: 'DELETE_PRODUCT'; productId: string }
  | { type: 'UPDATE_PRODUCT_STOCK'; productId: string; stock: number }
  | { type: 'ADD_PRODUCT_REVIEW'; productId: string; review: ProductReview };

function reducer(state: StoreState, action: Action): StoreState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingIndex = state.cart.findIndex((i) => i.key === action.item.key);
      let nextCart: CartItem[];
      if (existingIndex > -1) {
        nextCart = state.cart.map((item, idx) => {
          if (idx !== existingIndex) return item;
          const nextQty = Math.min(item.maxStock, item.quantity + action.item.quantity);
          return { ...item, quantity: nextQty };
        });
      } else {
        nextCart = [...state.cart, action.item];
      }
      return { ...state, cart: nextCart };
    }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((item) => item.key !== action.key),
      };

    case 'RESTORE_CART_ITEM': {
      const exists = state.cart.some((i) => i.key === action.item.key);
      if (exists) return state;
      return { ...state, cart: [...state.cart, action.item] };
    }

    case 'UPDATE_CART_QTY':
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.key === action.key
              ? {
                  ...item,
                  quantity: Math.max(1, Math.min(item.maxStock, action.quantity)),
                }
              : item
          )
          .filter((item) => item.quantity > 0),
      };

    case 'CLEAR_CART':
      return { ...state, cart: [], promoCode: null };

    case 'APPLY_PROMO':
      return { ...state, promoCode: action.code };

    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.productId);
      const next = exists
        ? state.wishlist.filter((id) => id !== action.productId)
        : [action.productId, ...state.wishlist];
      return { ...state, wishlist: next };
    }

    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.patch } };

    case 'RESET_FILTERS':
      return { ...state, filters: DEFAULT_FILTERS };

    case 'SET_QUICK_VIEW':
      return { ...state, quickViewProductId: action.productId };

    case 'SET_CART_OPEN':
      return { ...state, isCartOpen: action.open };

    case 'SET_WISHLIST_OPEN':
      return { ...state, isWishlistOpen: action.open };

    case 'SET_CHECKOUT_OPEN':
      return {
        ...state,
        isCheckoutOpen: action.open,
        buyNowItem: action.open ? (action.buyNowItem ?? null) : null,
      };

    case 'SET_ADMIN_OPEN':
      return { ...state, isAdminOpen: action.open };

    case 'SET_MOBILE_FILTERS_OPEN':
      return { ...state, isMobileFiltersOpen: action.open };

    case 'SET_MOBILE_CATEGORIES_OPEN':
      return { ...state, isMobileCategoriesOpen: action.open };

    case 'SET_MOBILE_SEARCH_OPEN':
      return { ...state, isMobileSearchOpen: action.open };

    case 'SET_POLICY':
      return { ...state, activePolicy: action.policy };

    case 'DISMISS_ANNOUNCEMENT':
      return { ...state, announcementDismissed: true };

    case 'CLOSE_ALL_OVERLAYS':
      return {
        ...state,
        quickViewProductId: null,
        isCartOpen: false,
        isWishlistOpen: false,
        isCheckoutOpen: false,
        buyNowItem: null,
        isAdminOpen: false,
        isMobileFiltersOpen: false,
        isMobileCategoriesOpen: false,
        isMobileSearchOpen: false,
        activePolicy: null,
      };

    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [...state.toasts.slice(-3), action.toast],
      };

    case 'REMOVE_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.id),
      };

    case 'PLACE_ORDER': {
      // Decrement stock for ordered items
      const qtyByProduct = new Map<string, number>();
      for (const item of action.order.items) {
        qtyByProduct.set(
          item.productId,
          (qtyByProduct.get(item.productId) ?? 0) + item.quantity
        );
      }

      const nextProducts = state.products.map((prod) => {
        const bought = qtyByProduct.get(prod.id);
        if (!bought) return prod;
        return { ...prod, stock: Math.max(0, prod.stock - bought) };
      });

      return {
        ...state,
        products: nextProducts,
        orders: [action.order, ...state.orders],
        cart: action.clearCart ? [] : state.cart,
        promoCode: action.clearCart ? null : state.promoCode,
      };
    }

    case 'UPDATE_ORDER_STATUS': {
      const now = new Date().toISOString();
      const statusNotes: Record<OrderStatus, string> = {
        'Order Placed': 'Order placed by customer.',
        Confirmed: 'Order confirmed & quality checked by TezKart.',
        'Handed to Courier': 'Handed over to courier partner for dispatch.',
        'Out for Delivery': 'Rider is on the way to your delivery address.',
        Delivered: 'Parcel delivered successfully.',
      };

      return {
        ...state,
        orders: state.orders.map((order) => {
          if (order.id !== action.orderId) return order;
          const hasStep = order.timeline.some((t) => t.status === action.status);
          const nextTimeline = hasStep
            ? order.timeline
            : [
                ...order.timeline,
                {
                  status: action.status,
                  timestamp: now,
                  note: statusNotes[action.status],
                },
              ];
          return {
            ...order,
            status: action.status,
            timeline: nextTimeline,
          };
        }),
      };
    }

    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [action.product, ...state.products],
      };

    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.productId),
        wishlist: state.wishlist.filter((id) => id !== action.productId),
        cart: state.cart.filter((item) => item.productId !== action.productId),
      };

    case 'UPDATE_PRODUCT_STOCK':
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.productId ? { ...p, stock: Math.max(0, action.stock) } : p
        ),
      };

    case 'ADD_PRODUCT_REVIEW':
      return {
        ...state,
        products: state.products.map((p) => {
          if (p.id !== action.productId) return p;
          const nextReviews = [action.review, ...p.reviews];
          const avg =
            nextReviews.reduce((acc, r) => acc + r.rating, 0) /
            nextReviews.length;
          return {
            ...p,
            reviews: nextReviews,
            reviewCount: p.reviewCount + 1,
            rating: Math.round(avg * 10) / 10,
          };
        }),
      };

    default:
      return state;
  }
}

interface StoreContextValue {
  state: StoreState;
  cartCount: number;
  cartSubtotal: number;
  promoDiscount: number;
  hasOpenModal: boolean;
  showToast: (
    message: string,
    type?: ToastType,
    action?: { label: string; onAction: () => void }
  ) => void;
  dismissToast: (id: string) => void;
  addToCart: (
    product: Product,
    options?: {
      quantity?: number;
      size?: string;
      color?: string;
      openDrawer?: boolean;
    }
  ) => boolean;
  removeFromCart: (key: string) => void;
  updateCartQty: (key: string, quantity: number) => void;
  applyPromoCode: (rawCode: string) => boolean;
  removePromoCode: () => void;
  toggleWishlist: (productId: string) => void;
  setCategory: (category: CategoryName | 'All') => void;
  setFilter: (patch: Partial<FilterState>) => void;
  resetFilters: () => void;
  setSortBy: (sortBy: SortOption) => void;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  openCheckout: (buyNowItem?: CartItem | null) => void;
  closeCheckout: () => void;
  setAdminOpen: (open: boolean) => void;
  setMobileFiltersOpen: (open: boolean) => void;
  setMobileCategoriesOpen: (open: boolean) => void;
  setMobileSearchOpen: (open: boolean) => void;
  setPolicy: (policy: PolicyType) => void;
  dismissAnnouncement: () => void;
  closeAllOverlays: () => void;
  placeOrder: (order: Order, clearCart: boolean) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateProductStock: (productId: string, stock: number) => void;
  addProductReview: (productId: string, review: ProductReview) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, buildInitialState);

  // Sync persisted keys to localStorage
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.PRODUCTS, state.products);
  }, [state.products]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.CART, state.cart);
  }, [state.cart]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
  }, [state.wishlist]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.ORDERS, state.orders);
  }, [state.orders]);

  const dismissToast = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_TOAST', id });
  }, []);

  const showToast = useCallback(
    (
      message: string,
      type: ToastType = 'success',
      action?: { label: string; onAction: () => void }
    ) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      dispatch({
        type: 'ADD_TOAST',
        toast: {
          id,
          type,
          message,
          actionLabel: action?.label,
          onAction: action?.onAction,
        },
      });
      window.setTimeout(() => {
        dispatch({ type: 'REMOVE_TOAST', id });
      }, 3800);
    },
    []
  );

  const addToCart = useCallback(
    (
      product: Product,
      options?: {
        quantity?: number;
        size?: string;
        color?: string;
        openDrawer?: boolean;
      }
    ): boolean => {
      if (product.stock <= 0) {
        showToast('This item is currently out of stock.', 'error');
        return false;
      }
      const size = options?.size ?? product.variants?.sizes?.[0];
      const color = options?.color ?? product.variants?.colors?.[0]?.name;
      const key = `${product.id}|${size ?? ''}|${color ?? ''}`;
      const qty = Math.min(product.stock, Math.max(1, options?.quantity ?? 1));

      dispatch({
        type: 'ADD_TO_CART',
        item: {
          key,
          productId: product.id,
          title: product.title,
          brand: product.brand,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.images[0],
          quantity: qty,
          maxStock: product.stock,
          freeDelivery: product.freeDelivery,
          selectedSize: size,
          selectedColor: color,
        },
      });

      showToast(`${product.title} added to cart`, 'success');
      if (options?.openDrawer) {
        dispatch({ type: 'SET_CART_OPEN', open: true });
      }
      return true;
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (key: string) => {
      const removed = state.cart.find((item) => item.key === key);
      dispatch({ type: 'REMOVE_FROM_CART', key });
      if (removed) {
        showToast(`Removed "${removed.title}"`, 'info', {
          label: 'Undo',
          onAction: () => {
            dispatch({ type: 'RESTORE_CART_ITEM', item: removed });
          },
        });
      }
    },
    [state.cart, showToast]
  );

  const updateCartQty = useCallback((key: string, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QTY', key, quantity });
  }, []);

  const applyPromoCode = useCallback(
    (rawCode: string): boolean => {
      const normalized = rawCode.trim().toUpperCase();
      const promo = PROMO_CODES[normalized];
      if (!promo) {
        showToast('Invalid promo code. Try PAK10 for 10% off.', 'error');
        return false;
      }
      dispatch({ type: 'APPLY_PROMO', code: promo.code });
      showToast(`Promo ${promo.code} applied (${promo.discountPercent}% off)!`, 'success');
      return true;
    },
    [showToast]
  );

  const removePromoCode = useCallback(() => {
    dispatch({ type: 'APPLY_PROMO', code: null });
    showToast('Promo code removed.', 'info');
  }, [showToast]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const exists = state.wishlist.includes(productId);
      dispatch({ type: 'TOGGLE_WISHLIST', productId });
      showToast(
        exists ? 'Removed from Wishlist' : 'Saved to Wishlist',
        exists ? 'info' : 'success'
      );
    },
    [state.wishlist, showToast]
  );

  const setCategory = useCallback((category: CategoryName | 'All') => {
    dispatch({ type: 'SET_FILTER', patch: { category } });
  }, []);

  const setFilter = useCallback((patch: Partial<FilterState>) => {
    dispatch({ type: 'SET_FILTER', patch });
  }, []);

  const resetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' });
  }, []);

  const setSortBy = useCallback((sortBy: SortOption) => {
    dispatch({ type: 'SET_FILTER', patch: { sortBy } });
  }, []);

  const openQuickView = useCallback((productId: string) => {
    dispatch({ type: 'SET_QUICK_VIEW', productId });
  }, []);

  const closeQuickView = useCallback(() => {
    dispatch({ type: 'SET_QUICK_VIEW', productId: null });
  }, []);

  const setCartOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_CART_OPEN', open });
  }, []);

  const setWishlistOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_WISHLIST_OPEN', open });
  }, []);

  const openCheckout = useCallback((buyNowItem?: CartItem | null) => {
    dispatch({ type: 'SET_CART_OPEN', open: false });
    dispatch({ type: 'SET_QUICK_VIEW', productId: null });
    dispatch({ type: 'SET_CHECKOUT_OPEN', open: true, buyNowItem: buyNowItem ?? null });
  }, []);

  const closeCheckout = useCallback(() => {
    dispatch({ type: 'SET_CHECKOUT_OPEN', open: false });
  }, []);

  const setAdminOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_ADMIN_OPEN', open });
  }, []);

  const setMobileFiltersOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_MOBILE_FILTERS_OPEN', open });
  }, []);

  const setMobileCategoriesOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_MOBILE_CATEGORIES_OPEN', open });
  }, []);

  const setMobileSearchOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_MOBILE_SEARCH_OPEN', open });
  }, []);

  const setPolicy = useCallback((policy: PolicyType) => {
    dispatch({ type: 'SET_POLICY', policy });
  }, []);

  const dismissAnnouncement = useCallback(() => {
    dispatch({ type: 'DISMISS_ANNOUNCEMENT' });
  }, []);

  const closeAllOverlays = useCallback(() => {
    dispatch({ type: 'CLOSE_ALL_OVERLAYS' });
  }, []);

  const placeOrder = useCallback(
    (order: Order, clearCart: boolean) => {
      dispatch({ type: 'PLACE_ORDER', order, clearCart });
      showToast(`Order ${order.id} placed successfully!`, 'success');
    },
    [showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      dispatch({ type: 'UPDATE_ORDER_STATUS', orderId, status });
      showToast(`Order ${orderId} updated to "${status}"`, 'success');
    },
    [showToast]
  );

  const addProduct = useCallback(
    (product: Product) => {
      dispatch({ type: 'ADD_PRODUCT', product });
      showToast(`"${product.title}" published to storefront`, 'success');
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      dispatch({ type: 'DELETE_PRODUCT', productId });
      showToast('Product removed from catalog', 'info');
    },
    [showToast]
  );

  const updateProductStock = useCallback(
    (productId: string, stock: number) => {
      dispatch({ type: 'UPDATE_PRODUCT_STOCK', productId, stock });
      showToast('Stock updated', 'success');
    },
    [showToast]
  );

  const addProductReview = useCallback(
    (productId: string, review: ProductReview) => {
      dispatch({ type: 'ADD_PRODUCT_REVIEW', productId, review });
      showToast('Thank you! Your review has been published.', 'success');
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const cartSubtotal = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.cart]
  );

  const promoDiscount = useMemo(() => {
    if (!state.promoCode) return 0;
    const promo = PROMO_CODES[state.promoCode];
    if (!promo) return 0;
    return Math.round((cartSubtotal * promo.discountPercent) / 100);
  }, [state.promoCode, cartSubtotal]);

  const hasOpenModal = Boolean(
    state.quickViewProductId ||
      state.isCartOpen ||
      state.isWishlistOpen ||
      state.isCheckoutOpen ||
      state.isAdminOpen ||
      state.isMobileFiltersOpen ||
      state.isMobileCategoriesOpen ||
      state.activePolicy
  );

  // Body scroll lock & Escape key handler
  useEffect(() => {
    if (hasOpenModal) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [hasOpenModal]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeAllOverlays]);

  const value = useMemo<StoreContextValue>(
    () => ({
      state,
      cartCount,
      cartSubtotal,
      promoDiscount,
      hasOpenModal,
      showToast,
      dismissToast,
      addToCart,
      removeFromCart,
      updateCartQty,
      applyPromoCode,
      removePromoCode,
      toggleWishlist,
      setCategory,
      setFilter,
      resetFilters,
      setSortBy,
      openQuickView,
      closeQuickView,
      setCartOpen,
      setWishlistOpen,
      openCheckout,
      closeCheckout,
      setAdminOpen,
      setMobileFiltersOpen,
      setMobileCategoriesOpen,
      setMobileSearchOpen,
      setPolicy,
      dismissAnnouncement,
      closeAllOverlays,
      placeOrder,
      updateOrderStatus,
      addProduct,
      deleteProduct,
      updateProductStock,
      addProductReview,
    }),
    [
      state,
      cartCount,
      cartSubtotal,
      promoDiscount,
      hasOpenModal,
      showToast,
      dismissToast,
      addToCart,
      removeFromCart,
      updateCartQty,
      applyPromoCode,
      removePromoCode,
      toggleWishlist,
      setCategory,
      setFilter,
      resetFilters,
      setSortBy,
      openQuickView,
      closeQuickView,
      setCartOpen,
      setWishlistOpen,
      openCheckout,
      closeCheckout,
      setAdminOpen,
      setMobileFiltersOpen,
      setMobileCategoriesOpen,
      setMobileSearchOpen,
      setPolicy,
      dismissAnnouncement,
      closeAllOverlays,
      placeOrder,
      updateOrderStatus,
      addProduct,
      deleteProduct,
      updateProductStock,
      addProductReview,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
