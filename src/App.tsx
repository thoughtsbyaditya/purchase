import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { INITIAL_PRODUCTS } from './data/products';
import { INITIAL_CATEGORIES } from './data/categories';
import { INITIAL_USERS } from './data/users';
import { safeStorage } from './utils/storage';
import { ProductSearchEngine } from './utils/searchEngine';
import { 
  Product, 
  Category, 
  CartItem, 
  Order, 
  User, 
  Address, 
  OrderStatus, 
  Review 
} from './types';

// Components
import { Header } from './components/Header';
import { CategoryNav } from './components/CategoryNav';
import { BannerSlider } from './components/BannerSlider';
import { HomeShelves } from './components/HomeShelves';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { OrdersListModal } from './components/OrdersListModal';
import { WishlistModal } from './components/WishlistModal';
import { AuthModal } from './components/AuthModal';
import { AccountModal } from './components/AccountModal';
import { AdminPanel } from './components/AdminPanel';
import { PolyglotEngineDrawer } from './components/PolyglotEngineDrawer';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage } from './components/Toast';

// Icons for filter bar & stream controls
import { 
  Filter, 
  SlidersHorizontal, 
  ArrowUpDown, 
  Sparkles, 
  Zap, 
  RotateCcw,
  Search,
  RefreshCw,
  Radio,
  Layers,
  ArrowDown,
  ArrowUp,
  ChevronsUp,
  ArrowDownCircle,
  Flame,
  Check
} from 'lucide-react';

export default function App() {
  const safeScrollToTop = useCallback(() => {
    try {
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      // Safe fallback
    }
  }, []);

  // 1. Persistence State with safeStorage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = safeStorage.getItem<Product[]>('purchase_products', INITIAL_PRODUCTS);
    if (!Array.isArray(saved) || saved.length < INITIAL_PRODUCTS.length || saved.some(p => !p.price || p.price === 0)) {
      return INITIAL_PRODUCTS;
    }
    const savedIds = new Set(saved.map(p => p.id));
    const missing = INITIAL_PRODUCTS.filter(p => !savedIds.has(p.id));
    return missing.length > 0 ? [...saved, ...missing] : saved;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = safeStorage.getItem<Category[]>('purchase_categories', INITIAL_CATEGORIES);
    if (!Array.isArray(saved) || saved.length < INITIAL_CATEGORIES.length) {
      return INITIAL_CATEGORIES;
    }
    const savedIds = new Set(saved.map(c => c.id));
    const missing = INITIAL_CATEGORIES.filter(c => !savedIds.has(c.id));
    return missing.length > 0 ? [...saved, ...missing] : saved;
  });

  const [users, setUsers] = useState<User[]>(() => {
    return safeStorage.getItem<User[]>('purchase_users', INITIAL_USERS);
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    return safeStorage.getItem<User | null>('purchase_current_user', INITIAL_USERS[0]);
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    return safeStorage.getItem<CartItem[]>('purchase_cart', []);
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    return safeStorage.getItem<string[]>('purchase_wishlist', []);
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    return safeStorage.getItem<Order[]>('purchase_orders', []);
  });

  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    return safeStorage.getItem<string[]>('purchase_recent_searches', [
      'Parker Pen',
      'Steel Nails',
      'Umbrella',
      'Artisanal Soap',
      'Roasted Cashew',
      'Organic Coffee',
      'Tesla Plaid',
      'Space Rocket',
      '24K Gold Bar',
      'DJI 8K Drone'
    ]);
  });

  // 2. Navigation & Filter State
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'recommended' | 'rating' | 'reviews' | 'mrp_high' | 'mrp_low'>('recommended');
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyRefurbished, setOnlyRefurbished] = useState<boolean>(false);
  const [onlyExpress, setOnlyExpress] = useState<boolean>(false);
  const [selectedBrand, setSelectedBrand] = useState<string>('all');

  // 3. Infinite Stream & Live Feed Refresh State
  const [streamSeed, setStreamSeed] = useState<number>(0);
  const [streamPage, setStreamPage] = useState<number>(0);
  const [streamProducts, setStreamProducts] = useState<Product[]>([]);
  const [isStreamLoading, setIsStreamLoading] = useState<boolean>(false);
  const [isRefreshingFeed, setIsRefreshingFeed] = useState<boolean>(false);
  const [pullDistance, setPullDistance] = useState<number>(0);
  const [isPulling, setIsPulling] = useState<boolean>(false);
  const [showScrollUpPill, setShowScrollUpPill] = useState<boolean>(false);
  const touchStartYRef = useRef<number>(0);
  const isPullingRef = useRef<boolean>(false);
  const lastScrollYRef = useRef<number>(0);
  const loadSentinelRef = useRef<HTMLDivElement | null>(null);

  // 4. Modals State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState<boolean>(false);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);
  const [isOrderTrackingOpen, setIsOrderTrackingOpen] = useState<boolean>(false);
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [isOrdersListOpen, setIsOrdersListOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isAccountOpen, setIsAccountOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isPolyglotOpen, setIsPolyglotOpen] = useState<boolean>(false);

  // 5. Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((text: string, type: 'success' | 'info' | 'error' = 'success') => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      type,
      title: text
    };
    setToasts(prev => [...prev, newToast]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Sync to safeStorage
  useEffect(() => {
    safeStorage.setItem('purchase_products', products);
  }, [products]);

  useEffect(() => {
    safeStorage.setItem('purchase_categories', categories);
  }, [categories]);

  useEffect(() => {
    safeStorage.setItem('purchase_users', users);
  }, [users]);

  useEffect(() => {
    safeStorage.setItem('purchase_current_user', currentUser);
  }, [currentUser]);

  useEffect(() => {
    safeStorage.setItem('purchase_cart', cartItems);
  }, [cartItems]);

  useEffect(() => {
    safeStorage.setItem('purchase_wishlist', wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    safeStorage.setItem('purchase_orders', orders);
  }, [orders]);

  useEffect(() => {
    safeStorage.setItem('purchase_recent_searches', recentSearches);
  }, [recentSearches]);

  // Cart operations
  const handleAddToCart = (product: Product, quantity = 1, selectedVariants?: Record<string, string>, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        if (selectedVariants) {
          updated[existingIndex].selectedVariants = selectedVariants;
        }
        return updated;
      } else {
        return [...prev, { product, quantity, selectedVariants }];
      }
    });

    addToast(`Added "${product.title.slice(0, 32)}..." to cart`, 'success');
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCartItems(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
    addToast('Item removed from cart.', 'info');
  };

  const handleSaveForLater = (productId: string) => {
    const item = cartItems.find(i => i.product.id === productId);
    if (item) {
      if (!wishlistIds.includes(productId)) {
        setWishlistIds(prev => [...prev, productId]);
      }
      handleRemoveCartItem(productId);
      addToast('Item moved to your Wishlist!', 'success');
    }
  };

  const getCartQuantity = (productId: string): number => {
    const item = cartItems.find(i => i.product.id === productId);
    return item ? item.quantity : 0;
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    if (wishlistIds.includes(product.id)) {
      setWishlistIds(prev => prev.filter(id => id !== product.id));
      addToast(`Removed "${product.title.slice(0, 24)}..." from Wishlist`, 'info');
    } else {
      setWishlistIds(prev => [...prev, product.id]);
      addToast(`Added "${product.title.slice(0, 24)}..." to Wishlist`, 'success');
    }
  };

  const isProductWishlisted = (productId: string): boolean => {
    return wishlistIds.includes(productId);
  };

  // Instant Buy Now Checkout
  const handleBuyNow = (product: Product, quantity = 1, selectedVariants?: Record<string, string>) => {
    handleAddToCart(product, quantity, selectedVariants);
    setSelectedProduct(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Complete Order
  const handleCompleteOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    setCartItems([]);
    setLastPlacedOrder(order);
    setIsCheckoutOpen(false);
    setIsOrderSuccessOpen(true);
    addToast(`Order ${order.id} placed successfully with zero payment cost!`, 'success');
  };

  // Advance Order Status for live timeline simulation
  const handleAdvanceOrderStatus = (orderId: string) => {
    const statuses: OrderStatus[] = ['placed', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered'];
    
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const currentIndex = statuses.indexOf(o.orderStatus);
        if (currentIndex < statuses.length - 1) {
          const nextStatus = statuses[currentIndex + 1];
          const updatedOrder = {
            ...o,
            orderStatus: nextStatus,
            trackingHistory: [
              ...o.trackingHistory,
              {
                status: nextStatus,
                title: nextStatus.replace(/_/g, ' ').toUpperCase(),
                description: `Package status advanced to ${nextStatus.replace(/_/g, ' ')} via logistics network.`,
                location: 'Regional Hub - Express Delivery Center',
                timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
              }
            ]
          };
          if (trackedOrder && trackedOrder.id === orderId) {
            setTrackedOrder(updatedOrder);
          }
          addToast(`Order tracking updated: ${nextStatus.replace(/_/g, ' ')}`, 'info');
          return updatedOrder;
        }
      }
      return o;
    }));
  };

  // Recent Searches
  const handleAddRecentSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    setRecentSearches(prev => {
      const filtered = prev.filter(t => t.toLowerCase() !== trimmed.toLowerCase());
      return [trimmed, ...filtered].slice(0, 10);
    });
  };

  const handleClearRecentSearches = () => {
    setRecentSearches([]);
    addToast('Cleared search history.', 'info');
  };

  // Product Reviews
  const handleAddReview = (productId: string, review: Review) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const updatedReviews = [review, ...(p.reviews || [])];
        const newReviewsCount = (p.reviewsCount || 0) + 1;
        const newRating = Number(((p.rating * (p.reviewsCount || 1) + review.rating) / newReviewsCount).toFixed(1));
        const updatedProduct = {
          ...p,
          rating: newRating,
          reviewsCount: newReviewsCount,
          reviews: updatedReviews
        };
        if (selectedProduct && selectedProduct.id === productId) {
          setSelectedProduct(updatedProduct);
        }
        return updatedProduct;
      }
      return p;
    }));
    addToast('Your review has been verified and posted!', 'success');
  };

  // Admin Catalog actions
  const handleSaveProduct = (product: Product) => {
    setProducts(prev => {
      const index = prev.findIndex(p => p.id === product.id);
      if (index > -1) {
        const updated = [...prev];
        updated[index] = product;
        return updated;
      } else {
        return [product, ...prev];
      }
    });
    addToast(`Product "${product.title.slice(0, 24)}..." saved to catalog`, 'success');
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    addToast('Product removed from catalog.', 'info');
  };

  const handleSaveCategory = (category: Category) => {
    setCategories(prev => {
      const index = prev.findIndex(c => c.id === category.id);
      if (index > -1) {
        const updated = [...prev];
        updated[index] = category;
        return updated;
      } else {
        return [...prev, category];
      }
    });
    addToast(`Department category "${category.name}" saved.`, 'success');
  };

  const handleDeleteCategory = (categoryId: string) => {
    setCategories(prev => prev.filter(c => c.id !== categoryId));
    addToast('Category deleted.', 'info');
  };

  const handleAdminUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, orderStatus: status } : o));
    addToast(`Order ${orderId} status set to ${status}`, 'success');
  };

  const handleToggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, isEnabled: !u.isEnabled } : u));
    addToast('User status updated.', 'info');
  };

  // Extract distinct available brands for current filtering
  const availableBrands = Array.from(new Set(products.map(p => p.brand))).filter(Boolean);

  // Real-Time Search Engine instance for the entire catalog
  const searchEngine = useMemo(() => {
    return new ProductSearchEngine(products, categories);
  }, [products, categories]);

  // Intelligent trending/popular discovery keywords
  const popularKeywords = [
    'Slippers',
    'Parker Pen',
    'Steel Nails',
    'Umbrella',
    'Artisanal Soap',
    'Roasted Cashew',
    'Organic Coffee',
    'Tesla Plaid',
    'Space Rocket',
    'BBS Wheels',
    '24K Gold Bar',
    'MacBook Pro',
    'Alphonso Mango',
    'Stanley Hammer',
    'Ducati Superbike',
    'Steinway Piano',
    'DJI 8K Drone'
  ];

  // Base list from static catalog + exact search results
  const baseFilteredProducts = useMemo(() => {
    let baseList: Product[];

    if (searchQuery.trim().length > 0) {
      baseList = searchEngine.search(searchQuery, selectedCategory);
    } else {
      baseList = products.filter(p => {
        if (p.isActive === false) return false;
        if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
        return true;
      });
    }

    return baseList.filter(p => {
      if (p.isActive === false) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (onlyRefurbished && !p.isRefurbished) return false;
      if (onlyExpress && !p.isExpress) return false;
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviewsCount - a.reviewsCount;
      if (sortBy === 'mrp_high') return b.originalPrice - a.originalPrice;
      if (sortBy === 'mrp_low') return a.originalPrice - b.originalPrice;
      return 0; // default recommended / search relevance
    });
  }, [products, categories, searchEngine, searchQuery, selectedCategory, minRating, onlyRefurbished, onlyExpress, selectedBrand, sortBy]);

  // Reset stream pagination whenever search query or category filter changes
  useEffect(() => {
    setStreamPage(0);
    setStreamProducts([]);
  }, [searchQuery, selectedCategory]);

  // Load more stream products function
  const loadMoreStreamProducts = useCallback(() => {
    if (isStreamLoading) return;
    setIsStreamLoading(true);

    setTimeout(() => {
      const nextPage = streamPage + 1;
      const newItems = searchEngine.getInfiniteDiscoveryFeed(nextPage, 8, selectedCategory, searchQuery, streamSeed);
      
      setStreamProducts(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const added = newItems.filter(p => !existingIds.has(p.id));
        return [...prev, ...added];
      });

      setStreamPage(nextPage);
      setIsStreamLoading(false);
    }, 350);
  }, [isStreamLoading, streamPage, searchEngine, selectedCategory, searchQuery, streamSeed]);

  // Live Refresh Feed / Shuffle Stream
  const handleRefreshFeed = useCallback(() => {
    if (isRefreshingFeed) return;
    setIsRefreshingFeed(true);
    const newSeed = streamSeed + 1;
    setStreamSeed(newSeed);
    setStreamPage(0);

    setTimeout(() => {
      const freshDiscovery = searchEngine.getInfiniteDiscoveryFeed(0, 8, selectedCategory, searchQuery, newSeed);
      setStreamProducts(freshDiscovery);
      setIsRefreshingFeed(false);
      addToast('Universal catalog stream refreshed with fresh items!', 'info');
    }, 320);
  }, [isRefreshingFeed, streamSeed, searchEngine, selectedCategory, searchQuery, addToast]);

  // Window scroll event listener for infinite bottom streaming and scroll-up tracking
  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === 'undefined') return;
      const currentScrollY = window.scrollY;
      const scrollPosition = window.innerHeight + currentScrollY;
      const threshold = document.documentElement.scrollHeight - 600;

      // 1. Bottom Infinite Scroll Trigger
      if (scrollPosition >= threshold && !isStreamLoading) {
        loadMoreStreamProducts();
      }

      // 2. Upside Scroll Detection: When user is scrolling back up towards top
      if (currentScrollY < lastScrollYRef.current && currentScrollY > 200 && currentScrollY < 1400) {
        setShowScrollUpPill(true);
      } else if (currentScrollY <= 60 || currentScrollY > 1500) {
        setShowScrollUpPill(false);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMoreStreamProducts, isStreamLoading]);

  // Touch Pull-To-Refresh Gestures at top of the page
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (typeof window === 'undefined') return;
      if (window.scrollY <= 5) {
        touchStartYRef.current = e.touches[0].clientY;
        isPullingRef.current = true;
      } else {
        isPullingRef.current = false;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isPullingRef.current || typeof window === 'undefined') return;
      if (window.scrollY <= 5) {
        const currentY = e.touches[0].clientY;
        const delta = currentY - touchStartYRef.current;
        if (delta > 0) {
          // Apply resistance damping curve
          const distance = Math.min(85, delta * 0.42);
          setPullDistance(distance);
          setIsPulling(true);
        } else {
          setPullDistance(0);
          setIsPulling(false);
        }
      }
    };

    const handleTouchEnd = () => {
      if (isPullingRef.current) {
        isPullingRef.current = false;
        setIsPulling(false);
        setPullDistance(prev => {
          if (prev >= 45 && !isRefreshingFeed) {
            handleRefreshFeed();
          }
          return 0;
        });
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isRefreshingFeed, handleRefreshFeed]);

  // Combine Base Filtered Products + Stream Products without duplicates
  const finalDisplayProducts = useMemo(() => {
    const productMap = new Map<string, Product>();

    baseFilteredProducts.forEach(p => {
      productMap.set(p.id, p);
    });

    streamProducts.forEach(p => {
      if (!productMap.has(p.id)) {
        if (minRating > 0 && p.rating < minRating) return;
        if (onlyRefurbished && !p.isRefurbished) return;
        if (onlyExpress && !p.isExpress) return;
        if (selectedBrand !== 'all' && p.brand !== selectedBrand) return;
        productMap.set(p.id, p);
      }
    });

    return Array.from(productMap.values());
  }, [baseFilteredProducts, streamProducts, minRating, onlyRefurbished, onlyExpress, selectedBrand]);

  const isHomeFiltered = selectedCategory !== 'all' || searchQuery.trim().length > 0;
  const wishlistedProducts = products.filter(p => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 flex flex-col font-sans antialiased selection:bg-purple-200 selection:text-purple-900">
      
      {/* 1. Header with Search, Pincode, User Menu, Wishlist & Cart */}
      <Header
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        cartTotal={cartItems.reduce((acc, i) => acc + (i.product.price * i.quantity), 0)}
        wishlistCount={wishlistIds.length}
        currentUser={currentUser}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenPolyglot={() => setIsPolyglotOpen(true)}
        onOpenOrders={() => setIsOrdersListOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onLogout={() => {
          setCurrentUser(null);
          addToast('Signed out successfully.', 'info');
        }}
        allProducts={products}
        onSelectProduct={(p) => setSelectedProduct(p)}
        recentSearches={recentSearches}
        onAddRecentSearch={handleAddRecentSearch}
        onClearRecentSearches={handleClearRecentSearches}
      />

      {/* 2. Horizontal Category Navigation Bar */}
      <CategoryNav
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          safeScrollToTop();
        }}
      />

      {/* Floating Top-Side Scroll-Up Refresh Pill */}
      {showScrollUpPill && (
        <div className="fixed top-28 left-1/2 -translate-x-1/2 z-40 animate-bounce">
          <button
            onClick={() => {
              safeScrollToTop();
              handleRefreshFeed();
              setShowScrollUpPill(false);
            }}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-black text-xs px-4 py-2 rounded-full shadow-xl border border-purple-300/40 hover:scale-105 active:scale-95 transition"
          >
            <ChevronsUp className="w-4 h-4 animate-pulse" />
            <span>At Top • Tap to Refresh Catalog</span>
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingFeed ? 'animate-spin' : ''}`} />
          </button>
        </div>
      )}

      {/* Dynamic Pull-to-Refresh Interactive Indicator */}
      {(pullDistance > 0 || isRefreshingFeed) && (
        <div 
          className="w-full flex items-center justify-center overflow-hidden transition-all duration-150 bg-gradient-to-b from-purple-100/90 to-transparent"
          style={{ height: isRefreshingFeed ? 60 : `${pullDistance}px` }}
        >
          <div className="flex items-center gap-3 bg-white/95 px-5 py-2 rounded-full border border-purple-200 shadow-md text-xs font-black text-purple-900">
            <RefreshCw className={`w-4 h-4 text-purple-600 ${isRefreshingFeed || pullDistance >= 45 ? 'animate-spin' : ''}`} />
            <span>
              {isRefreshingFeed 
                ? 'Refreshing universal catalog with fresh products...' 
                : pullDistance >= 45 
                  ? 'Release now to refresh catalog ✨' 
                  : 'Pull down to refresh feed...'}
            </span>
          </div>
        </div>
      )}

      {/* 3. Main Body Content */}
      <main className="max-w-7xl mx-auto px-4 py-4 flex-1 w-full">
        
        {/* If user is on default home view without specific query/category: Show Hero Slider & Shelves */}
        {!isHomeFiltered ? (
          <>
            {/* Hero Banner Slider */}
            <BannerSlider onSelectCategory={setSelectedCategory} />

            {/* Featured, Trending & Recommended Shelves */}
            <HomeShelves
              products={products}
              onSelectProduct={(p) => setSelectedProduct(p)}
              onAddToCart={handleAddToCart}
              getCartQuantity={getCartQuantity}
              isProductWishlisted={isProductWishlisted}
              onToggleWishlist={handleToggleWishlist}
              onViewAllCategory={setSelectedCategory}
              onRefreshShelves={handleRefreshFeed}
              isRefreshing={isRefreshingFeed}
            />
          </>
        ) : null}

        {/* 4. Product Listing View & Filter Engine */}
        <section className="my-6 space-y-5">
          
          {/* Listing Title & Controls Header */}
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-purple-100 shadow-xs flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-slate-900 capitalize">
                  {searchQuery.trim() 
                    ? `Results for "${searchQuery}"`
                    : selectedCategory === 'all' 
                      ? 'Universal Product Catalog' 
                      : `${categories.find(c => c.id === selectedCategory)?.name || selectedCategory} Department`}
                </h2>
                <span className="bg-purple-100 text-purple-900 text-xs font-black px-2.5 py-0.5 rounded-full">
                  {finalDisplayProducts.length} Showing
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span>200M+ Universal Index Active</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Authentic, spec-rich products from global manufacturers. Infinite discovery streaming enabled on scroll.
              </p>
            </div>

            {/* Action buttons: Refresh Stream & Filter Reset */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleRefreshFeed}
                disabled={isRefreshingFeed}
                className="text-xs font-bold text-white bg-purple-600 hover:bg-purple-700 active:scale-95 px-3.5 py-2 rounded-xl shadow-xs transition flex items-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingFeed ? 'animate-spin' : ''}`} />
                <span>{isRefreshingFeed ? 'Refreshing...' : 'Shuffle & Refresh Feed'}</span>
              </button>

              {(selectedCategory !== 'all' || searchQuery || minRating > 0 || onlyRefurbished || onlyExpress || selectedBrand !== 'all') && (
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setMinRating(0);
                    setOnlyRefurbished(false);
                    setOnlyExpress(false);
                    setSelectedBrand('all');
                    setSortBy('recommended');
                  }}
                  className="text-xs font-bold text-purple-700 hover:text-purple-900 bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-xl border border-purple-200 transition flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Intelligent Keyword Discovery Pills */}
          <div className="bg-purple-50/60 p-3 rounded-2xl border border-purple-100/80 flex items-center gap-2 overflow-x-auto text-xs no-scrollbar">
            <span className="text-[10px] font-black uppercase text-purple-900 flex items-center gap-1 shrink-0 bg-purple-200/70 px-2 py-1 rounded-lg">
              <Sparkles className="w-3 h-3 text-purple-700" />
              <span>Trending Searches:</span>
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {popularKeywords.map((kw) => (
                <button
                  key={kw}
                  onClick={() => setSearchQuery(kw)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-semibold border transition ${
                    searchQuery.toLowerCase() === kw.toLowerCase()
                      ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                      : 'bg-white text-slate-700 border-purple-200 hover:border-purple-400 hover:text-purple-900'
                  }`}
                >
                  {kw}
                </button>
              ))}
            </div>
          </div>

          {/* Filters & Sorting Bar */}
          <div className="bg-white p-3.5 rounded-2xl border border-purple-100 shadow-2xs flex flex-wrap items-center justify-between gap-3 text-xs">
            
            {/* Left side filters */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-extrabold text-slate-500 uppercase tracking-wider text-[10px] flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-purple-600" />
                <span>Filter By:</span>
              </span>

              {/* Brand Selector */}
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-slate-50 border border-purple-200 rounded-xl px-2.5 py-1.5 text-slate-800 font-bold focus:outline-none"
              >
                <option value="all">All Brands</option>
                {availableBrands.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>

              {/* Rating Filter */}
              <select
                value={minRating}
                onChange={(e) => setMinRating(Number(e.target.value))}
                className="bg-slate-50 border border-purple-200 rounded-xl px-2.5 py-1.5 text-slate-800 font-bold focus:outline-none"
              >
                <option value={0}>Any Rating</option>
                <option value={4.5}>4.5★ and above</option>
                <option value={4.0}>4.0★ and above</option>
                <option value={3.5}>3.5★ and above</option>
              </select>

              {/* Refurbished Toggle */}
              <button
                onClick={() => setOnlyRefurbished(!onlyRefurbished)}
                className={`px-3 py-1.5 rounded-xl font-bold border transition ${
                  onlyRefurbished 
                    ? 'bg-amber-500 text-white border-amber-500 shadow-xs' 
                    : 'bg-slate-50 text-slate-700 border-purple-100 hover:border-purple-200'
                }`}
              >
                Certified Refurbished
              </button>

              {/* Express Toggle */}
              <button
                onClick={() => setOnlyExpress(!onlyExpress)}
                className={`px-3 py-1.5 rounded-xl font-bold border transition flex items-center gap-1 ${
                  onlyExpress 
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs' 
                    : 'bg-slate-50 text-slate-700 border-purple-100 hover:border-purple-200'
                }`}
              >
                <Zap className="w-3 h-3" />
                <span>24H Express</span>
              </button>
            </div>

            {/* Right side Sort */}
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-slate-500 uppercase tracking-wider text-[10px] flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5 text-purple-600" />
                <span>Sort:</span>
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-50 border border-purple-200 rounded-xl px-3 py-1.5 text-slate-800 font-bold focus:outline-none"
              >
                <option value="recommended">Recommended & Popularity</option>
                <option value="rating">Customer Rating: High to Low</option>
                <option value="reviews">Most Reviewed</option>
                <option value="mrp_high">Original MRP: High to Low</option>
                <option value="mrp_low">Original MRP: Low to High</option>
              </select>
            </div>

          </div>

          {/* Product Grid */}
          {finalDisplayProducts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-purple-100 p-10 text-center space-y-4 shadow-2xs">
              <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center mx-auto text-purple-600">
                <Search className="w-8 h-8 stroke-1.5" />
              </div>
              <h3 className="text-base font-black text-slate-800">
                {searchQuery ? `No exact matches found for "${searchQuery}"` : 'No products match this filter criteria'}
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Our catalog indexes everything from steel fasteners to space rockets. Try one of these popular catalog searches:
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 max-w-lg mx-auto pt-1">
                {['Steel Nails', 'Parker Pen', 'Umbrella', 'Artisanal Soap', 'Roasted Cashew', 'Tesla Plaid', '24K Gold Bar', 'Stanley Hammer'].map(term => (
                  <button
                    key={term}
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery(term);
                    }}
                    className="bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 text-xs font-semibold px-3 py-1.5 rounded-xl transition"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchQuery('');
                    setMinRating(0);
                    setOnlyRefurbished(false);
                    setOnlyExpress(false);
                    setSelectedBrand('all');
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-md inline-block"
                >
                  Browse Entire Catalog
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {finalDisplayProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onSelect={(p) => setSelectedProduct(p)}
                    onAddToCart={handleAddToCart}
                    cartQuantity={getCartQuantity(product.id)}
                    isWishlisted={isProductWishlisted(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>

              {/* Sentinel for Infinite Scroll & Manual Trigger */}
              <div ref={loadSentinelRef} className="pt-8 pb-4 text-center">
                {isStreamLoading ? (
                  <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border border-purple-200 shadow-sm text-xs font-bold text-purple-900">
                    <RefreshCw className="w-4 h-4 animate-spin text-purple-600" />
                    <span>Streaming fresh verified products from 200M+ Universal Index...</span>
                  </div>
                ) : (
                  <button
                    onClick={loadMoreStreamProducts}
                    className="inline-flex items-center gap-2 bg-white hover:bg-purple-50 text-purple-700 hover:text-purple-900 font-black text-xs px-6 py-3 rounded-2xl border border-purple-200 shadow-2xs transition active:scale-95"
                  >
                    <ArrowDown className="w-4 h-4 text-purple-600" />
                    <span>Scroll down or Click to load more products</span>
                  </button>
                )}
              </div>
            </>
          )}

        </section>

      </main>

      {/* 5. Footer */}
      <Footer
        onOpenPolyglot={() => setIsPolyglotOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          safeScrollToTop();
        }}
      />

      {/* 6. Modals & Overlays */}
      
      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          isWishlisted={isProductWishlisted(selectedProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          currentUser={currentUser}
          onAddReview={handleAddReview}
        />
      )}

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onSaveForLater={handleSaveForLater}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Zero Cost Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        currentUser={currentUser}
        onCompleteOrder={handleCompleteOrder}
        onAddNewAddress={(newAddress) => {
          if (currentUser) {
            const updatedAddresses = [...(currentUser.addresses || []), newAddress];
            const updatedUser = { ...currentUser, addresses: updatedAddresses };
            setCurrentUser(updatedUser);
            setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
          }
        }}
      />

      {/* Order Success Confetti Modal */}
      <OrderSuccessModal
        isOpen={isOrderSuccessOpen}
        order={lastPlacedOrder}
        onClose={() => setIsOrderSuccessOpen(false)}
        onTrackOrder={(order) => {
          setIsOrderSuccessOpen(false);
          setTrackedOrder(order);
          setIsOrderTrackingOpen(true);
        }}
      />

      {/* Order Tracking Modal (6-stage timeline) */}
      <OrderTrackingModal
        isOpen={isOrderTrackingOpen}
        order={trackedOrder}
        onClose={() => setIsOrderTrackingOpen(false)}
        onAdvanceStatus={handleAdvanceOrderStatus}
      />

      {/* My Orders History List Modal */}
      <OrdersListModal
        isOpen={isOrdersListOpen}
        onClose={() => setIsOrdersListOpen(false)}
        orders={orders}
        onTrackOrder={(order) => {
          setIsOrdersListOpen(false);
          setTrackedOrder(order);
          setIsOrderTrackingOpen(true);
        }}
        onReorder={(order) => {
          order.items.forEach(item => {
            handleAddToCart(item.product, item.quantity, item.selectedVariants);
          });
          setIsOrdersListOpen(false);
          setIsCartOpen(true);
          addToast('Added all items from past order into your cart!', 'success');
        }}
      />

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistedProducts}
        onRemoveFromWishlist={(p) => handleToggleWishlist(p)}
        onMoveToCart={(p) => {
          handleAddToCart(p);
          handleToggleWishlist(p);
        }}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={(user) => {
          setCurrentUser(user);
          addToast(`Welcome back, ${user.name}!`, 'success');
        }}
        onRegister={(newUser) => {
          setUsers(prev => [...prev, newUser]);
          setCurrentUser(newUser);
          addToast(`Account created for ${newUser.name}!`, 'success');
        }}
        availableUsers={users}
      />

      {/* User Account & Addresses Modal */}
      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        currentUser={currentUser}
        onUpdateUser={(updated) => {
          setCurrentUser(updated);
          setUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
          addToast('Account profile updated successfully.', 'success');
        }}
        onOpenOrders={() => {
          setIsAccountOpen(false);
          setIsOrdersListOpen(true);
        }}
        onOpenWishlist={() => {
          setIsAccountOpen(false);
          setIsWishlistOpen(true);
        }}
        onLogout={() => {
          setCurrentUser(null);
          setIsAccountOpen(false);
          addToast('Signed out.', 'info');
        }}
      />

      {/* Admin Management Dashboard */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        categories={categories}
        orders={orders}
        users={users}
        onSaveProduct={handleSaveProduct}
        onDeleteProduct={handleDeleteProduct}
        onSaveCategory={handleSaveCategory}
        onDeleteCategory={handleDeleteCategory}
        onUpdateOrderStatus={handleAdminUpdateOrderStatus}
        onToggleUserStatus={handleToggleUserStatus}
      />

      {/* Polyglot Engine Drawer (C, C++, Python, SQL, Java, JS) */}
      <PolyglotEngineDrawer
        isOpen={isPolyglotOpen}
        onClose={() => setIsPolyglotOpen(false)}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

    </div>
  );
}
