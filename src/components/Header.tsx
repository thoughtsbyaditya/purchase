import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  ShoppingBag, 
  Search, 
  ShoppingCart, 
  Heart, 
  User as UserIcon, 
  MapPin, 
  SlidersHorizontal, 
  Code2, 
  PackageCheck, 
  Sparkles, 
  ChevronDown, 
  X, 
  Clock, 
  Trash2, 
  ShieldCheck,
  LogOut,
  Settings,
  LogIn,
  TrendingUp,
  Tag,
  Store,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Category, Product, User } from '../types';
import { ProductSearchEngine, SearchSuggestion } from '../utils/searchEngine';

interface HeaderProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  currentUser: User | null;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAdmin: () => void;
  onOpenPolyglot: () => void;
  onOpenOrders: () => void;
  onOpenAuth: () => void;
  onOpenAccount: () => void;
  onLogout: () => void;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
  recentSearches: string[];
  onAddRecentSearch: (query: string) => void;
  onClearRecentSearches: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartCount,
  cartTotal,
  wishlistCount,
  currentUser,
  onOpenCart,
  onOpenWishlist,
  onOpenAdmin,
  onOpenPolyglot,
  onOpenOrders,
  onOpenAuth,
  onOpenAccount,
  onLogout,
  allProducts,
  onSelectProduct,
  recentSearches,
  onAddRecentSearch,
  onClearRecentSearches
}) => {
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [pincode, setPincode] = useState('110001');
  const [showPincodeModal, setShowPincodeModal] = useState(false);
  const [newPincodeInput, setNewPincodeInput] = useState('110001');
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Real-time Search Engine Indexing
  const searchEngine = useMemo(() => {
    return new ProductSearchEngine(allProducts, categories);
  }, [allProducts, categories]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setShowSearchDropdown(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Real-time intelligent multi-facet suggestions
  const intelligentSuggestions: SearchSuggestion[] = useMemo(() => {
    return searchEngine.getIntelligentSuggestions(searchQuery, selectedCategory, 10);
  }, [searchEngine, searchQuery, selectedCategory]);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      onAddRecentSearch(searchQuery.trim());
      setShowSearchDropdown(false);
    }
  };

  const handleSelectSuggestion = (s: SearchSuggestion) => {
    if (s.type === 'product' && s.product) {
      onAddRecentSearch(s.product.title);
      onSelectProduct(s.product);
      setShowSearchDropdown(false);
    } else if (s.type === 'category' && s.categoryId) {
      onSelectCategory(s.categoryId);
      onAddRecentSearch(searchQuery || s.text);
      setShowSearchDropdown(false);
    } else if (s.type === 'brand' && s.brand) {
      onSearchChange(s.brand);
      onAddRecentSearch(s.brand);
      setShowSearchDropdown(false);
    } else {
      onSearchChange(s.text);
      onAddRecentSearch(s.text);
      setShowSearchDropdown(false);
    }
  };

  const handleSelectRecent = (term: string) => {
    onSearchChange(term);
    onAddRecentSearch(term);
    setShowSearchDropdown(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-purple-900 text-white shadow-lg">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-800 via-purple-700 to-indigo-900 text-purple-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider border border-emerald-400/30 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              Universal Index Live: 200M+ Products
            </span>
            <span className="hidden sm:inline font-medium">Over 1,000,000+ Categories: From a single nail & Parker pen to space rockets, cars & every item on earth</span>
          </div>
          <div className="flex items-center space-x-4 text-purple-200 text-xs">
            <button onClick={onOpenOrders} className="hover:text-white transition flex items-center gap-1">
              <PackageCheck className="w-3.5 h-3.5 text-purple-300" />
              <span className="hidden md:inline">Track Orders</span>
            </button>
            <span className="text-purple-400">|</span>
            <button onClick={onOpenPolyglot} className="hover:text-white transition flex items-center gap-1 text-purple-200">
              <Code2 className="w-3.5 h-3.5 text-purple-300" />
              <span className="hidden md:inline">Polyglot Engine</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <button 
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
              }}
              className="flex items-center gap-2 text-left group"
            >
              <div className="bg-white text-purple-900 p-2 rounded-2xl shadow-md group-hover:scale-105 transition">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-white via-purple-100 to-purple-200 bg-clip-text text-transparent">
                  Purchase
                </span>
                <span className="block text-[10px] font-extrabold tracking-wider text-purple-200 uppercase">
                  Universal Superstore
                </span>
              </div>
            </button>

            {/* Delivery Pincode Selector */}
            <div className="hidden lg:flex items-center gap-1.5 text-xs bg-purple-950/40 px-3 py-1.5 rounded-xl border border-purple-700/50 relative">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="leading-tight">
                <div className="text-[10px] text-purple-300">Deliver to</div>
                <button 
                  onClick={() => setShowPincodeModal(!showPincodeModal)}
                  className="font-bold text-white hover:underline flex items-center gap-0.5"
                >
                  <span>New Delhi {pincode}</span>
                  <ChevronDown className="w-3 h-3 text-purple-300" />
                </button>
              </div>

              {showPincodeModal && (
                <div className="absolute top-full left-0 mt-2 bg-white text-slate-800 p-3 rounded-2xl shadow-2xl border border-purple-100 z-50 w-64 animate-in fade-in zoom-in-95">
                  <div className="text-xs font-bold text-slate-900 mb-1">Select Delivery Pincode</div>
                  <p className="text-[11px] text-slate-500 mb-2">Check 24-hour express delivery availability</p>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={newPincodeInput}
                      onChange={(e) => setNewPincodeInput(e.target.value)}
                      maxLength={6}
                      className="w-full bg-purple-50 border border-purple-200 rounded-xl px-2.5 py-1 text-xs font-bold text-slate-800 focus:outline-none"
                    />
                    <button
                      onClick={() => { setPincode(newPincodeInput); setShowPincodeModal(false); }}
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs px-3 py-1 rounded-xl transition"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Intelligent Real-Time Search Bar */}
          <div className="flex-1 max-w-2xl relative" ref={searchContainerRef}>
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-white rounded-xl overflow-hidden shadow-inner border-2 border-purple-400 focus-within:border-purple-300 focus-within:ring-2 focus-within:ring-purple-400/50">
              {/* Category selector dropdown */}
              <select 
                value={selectedCategory} 
                onChange={(e) => onSelectCategory(e.target.value)}
                className="bg-purple-100/80 text-purple-950 text-xs font-bold px-3 py-2.5 border-r border-purple-200 focus:outline-none cursor-pointer hidden md:block max-w-[135px] truncate"
              >
                <option value="all">All Departments</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setShowSearchDropdown(true);
                }}
                onFocus={() => setShowSearchDropdown(true)}
                placeholder="Search everything: Parker pens, steel nails, space rockets, Tesla cars, gold bars..."
                className="w-full px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
              />

              {searchQuery && (
                <button 
                  type="button"
                  onClick={() => { onSearchChange(''); }}
                  className="p-2 text-slate-400 hover:text-slate-600"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button 
                type="submit" 
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 sm:px-5 py-2.5 flex items-center justify-center transition"
                aria-label="Submit search"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Live Search & Autocomplete Dropdown */}
            {showSearchDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden z-50 text-slate-800 divide-y divide-purple-50 animate-in fade-in duration-150 max-h-[80vh] overflow-y-auto">
                
                {/* Search Index Status / Smart Matching Header */}
                <div className="px-3.5 py-2 bg-gradient-to-r from-purple-50 to-indigo-50/50 flex items-center justify-between text-[11px] font-bold text-purple-900">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    {searchQuery.trim() ? `Intelligent Results for "${searchQuery}"` : 'Trending In Catalog (Nails to Rockets)'}
                  </span>
                  <span className="text-[10px] text-purple-600 bg-white px-2 py-0.5 rounded-full border border-purple-200 font-black">
                    Real-time Indexed
                  </span>
                </div>

                {/* Suggestions by Category / Type */}
                {intelligentSuggestions.length > 0 && (
                  <div className="p-2 space-y-1">
                    {intelligentSuggestions.map((s, index) => {
                      if (s.type === 'category') {
                        return (
                          <button
                            key={`cat-${index}`}
                            onClick={() => handleSelectSuggestion(s)}
                            className="w-full p-2 text-left hover:bg-purple-50 rounded-xl flex items-center justify-between gap-3 transition group"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                                <Layers className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-slate-900 group-hover:text-purple-700">{s.text}</div>
                                <div className="text-[10px] text-slate-400 font-medium">{s.subtext}</div>
                              </div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-0.5 transition" />
                          </button>
                        );
                      }

                      if (s.type === 'brand') {
                        return (
                          <button
                            key={`brand-${index}`}
                            onClick={() => handleSelectSuggestion(s)}
                            className="w-full p-2 text-left hover:bg-purple-50 rounded-xl flex items-center justify-between gap-3 transition group"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                                <Store className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-slate-900 group-hover:text-purple-700">Brand: {s.text}</div>
                                <div className="text-[10px] text-slate-400 font-medium">{s.subtext}</div>
                              </div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-0.5 transition" />
                          </button>
                        );
                      }

                      if (s.type === 'product' && s.product) {
                        const p = s.product;
                        return (
                          <button
                            key={`prod-${p.id}`}
                            onClick={() => handleSelectSuggestion(s)}
                            className="w-full p-2 text-left hover:bg-purple-50 rounded-xl flex items-center gap-3 transition group"
                          >
                            <img src={p.image} alt={p.title} className="w-10 h-10 object-cover rounded-lg border border-purple-100 shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-bold text-slate-900 group-hover:text-purple-700 truncate">{p.title}</div>
                              <div className="text-[11px] text-purple-600 font-semibold flex items-center gap-2">
                                <span className="text-slate-500 font-medium">{p.brand}</span>
                                <span className="text-slate-900 font-black">₹{p.price.toLocaleString('en-IN')}</span>
                                {p.discount > 0 && (
                                  <span className="text-rose-600 font-bold text-[10px] bg-rose-50 px-1 rounded">{p.discount}% off</span>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      }

                      // Default keyword suggestion
                      return (
                        <button
                          key={`kw-${index}`}
                          onClick={() => handleSelectSuggestion(s)}
                          className="w-full p-2 text-left hover:bg-purple-50 rounded-xl flex items-center justify-between gap-3 transition group"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                              <Search className="w-3.5 h-3.5" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 group-hover:text-purple-700 capitalize">{s.text}</div>
                              {s.subtext && <div className="text-[10px] text-slate-400">{s.subtext}</div>}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-purple-300 group-hover:text-purple-600 transition" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div className="p-3 bg-purple-50/40">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-purple-500" />
                        Recent Searches
                      </span>
                      <button 
                        onClick={onClearRecentSearches}
                        className="text-red-500 hover:text-red-700 flex items-center gap-0.5 normal-case font-semibold text-[11px]"
                      >
                        <Trash2 className="w-3 h-3" />
                        Clear All
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {recentSearches.map((term, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSelectRecent(term)}
                          className="bg-white hover:bg-purple-100 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-lg border border-purple-200 transition"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {intelligentSuggestions.length === 0 && searchQuery.trim().length > 0 && (
                  <div className="p-4 text-center text-xs text-slate-500">
                    No instant suggestions for "{searchQuery}". Press Enter to view full search results.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Admin Portal Button */}
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 bg-purple-800/90 hover:bg-purple-700 border border-purple-600 text-purple-100 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-bold transition shadow-sm"
              title="Admin Management Dashboard"
            >
              <SlidersHorizontal className="w-4 h-4 text-purple-300" />
              <span className="hidden md:inline">Admin</span>
            </button>

            {/* Wishlist Button */}
            <button 
              onClick={onOpenWishlist}
              className="p-2 sm:px-3 sm:py-2 rounded-xl hover:bg-purple-800/80 transition relative flex items-center gap-1 text-xs font-semibold"
              title="Saved Wishlist Items"
            >
              <Heart className="w-5 h-5 text-pink-300" />
              <span className="hidden lg:inline">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button 
              onClick={onOpenCart}
              className="bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 font-black px-3 sm:px-4 py-2 rounded-xl flex items-center gap-2 text-xs shadow-md hover:scale-105 transition"
            >
              <div className="relative">
                <ShoppingCart className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-purple-900 text-white text-[9px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline">
                {cartTotal > 0 ? `₹${cartTotal.toLocaleString('en-IN')}` : 'Cart'}
              </span>
            </button>

            {/* User Account / Profile Menu */}
            <div className="relative" ref={userMenuRef}>
              <button 
                onClick={() => setShowUserDropdown(!showUserDropdown)}
                className="flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl hover:bg-purple-800/80 transition text-xs font-medium border border-purple-700/60"
              >
                {currentUser ? (
                  <>
                    <img 
                      src={currentUser.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'} 
                      alt={currentUser.name} 
                      className="w-6 h-6 rounded-full object-cover border border-purple-300"
                    />
                    <span className="hidden lg:inline max-w-[80px] truncate font-bold text-white">
                      {currentUser.name.split(' ')[0]}
                    </span>
                  </>
                ) : (
                  <>
                    <UserIcon className="w-5 h-5 text-purple-200" />
                    <span className="hidden lg:inline font-bold">Sign In</span>
                  </>
                )}
                <ChevronDown className="w-3 h-3 text-purple-300" />
              </button>

              {/* User Dropdown */}
              {showUserDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-purple-100 overflow-hidden z-50 text-slate-800 animate-in fade-in zoom-in-95 divide-y divide-purple-50">
                  {currentUser ? (
                    <>
                      <div className="p-3 bg-purple-50/60">
                        <div className="text-xs font-bold text-slate-900">{currentUser.name}</div>
                        <div className="text-[11px] text-slate-500 truncate">{currentUser.email}</div>
                        <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-black uppercase text-purple-700 bg-purple-100 px-1.5 py-0.5 rounded">
                          <ShieldCheck className="w-3 h-3" />
                          {currentUser.role} Member
                        </div>
                      </div>
                      <div className="p-1.5 text-xs font-semibold">
                        <button
                          onClick={() => { onOpenAccount(); setShowUserDropdown(false); }}
                          className="w-full p-2 text-left hover:bg-purple-50 rounded-xl flex items-center gap-2 text-slate-700"
                        >
                          <UserIcon className="w-4 h-4 text-purple-600" />
                          <span>My Profile & Addresses</span>
                        </button>
                        <button
                          onClick={() => { onOpenOrders(); setShowUserDropdown(false); }}
                          className="w-full p-2 text-left hover:bg-purple-50 rounded-xl flex items-center gap-2 text-slate-700"
                        >
                          <PackageCheck className="w-4 h-4 text-purple-600" />
                          <span>Orders & Invoices</span>
                        </button>
                      </div>
                      <div className="p-1.5 text-xs font-semibold">
                        <button
                          onClick={() => { onLogout(); setShowUserDropdown(false); }}
                          className="w-full p-2 text-left hover:bg-rose-50 rounded-xl flex items-center gap-2 text-rose-600"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="p-2 text-xs font-semibold">
                      <button
                        onClick={() => { onOpenAuth(); setShowUserDropdown(false); }}
                        className="w-full p-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl flex items-center justify-center gap-2 font-bold transition shadow-xs"
                      >
                        <LogIn className="w-4 h-4" />
                        <span>Sign In / Register</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
