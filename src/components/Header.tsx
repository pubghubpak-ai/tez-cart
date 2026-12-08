import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Dumbbell,
  Heart,
  Home,
  LayoutGrid,
  Lock,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Tv,
  Shirt,
  X,
} from 'lucide-react';
import { CATEGORIES, STORE_NAME } from '../config';
import { useStore } from '../context/StoreContext';
import type { CategoryName } from '../types';
import { formatPKR } from '../utils/format';
import { SafeImage } from './SafeImage';

const CATEGORY_ICONS: Record<CategoryName, React.ReactNode> = {
  'Mobiles & Accessories': <Smartphone className="w-4 h-4 text-[#065F46]" />,
  Fashion: <Shirt className="w-4 h-4 text-[#065F46]" />,
  'Electronics & Gadgets': <Tv className="w-4 h-4 text-[#065F46]" />,
  'Home & Kitchen': <Home className="w-4 h-4 text-[#065F46]" />,
  'Health & Beauty': <Sparkles className="w-4 h-4 text-[#065F46]" />,
  'Sports & Fitness': <Dumbbell className="w-4 h-4 text-[#065F46]" />,
};

export function Header() {
  const {
    state,
    cartCount,
    setCategory,
    setFilter,
    openQuickView,
    setCartOpen,
    setWishlistOpen,
    setAdminOpen,
    setMobileSearchOpen,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(state.filters.searchQuery);
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const megaRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  // Sync external filter reset
  useEffect(() => {
    setLocalSearch(state.filters.searchQuery);
  }, [state.filters.searchQuery]);

  // Debounce search by 200ms
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(localSearch.trim());
      setFilter({ searchQuery: localSearch });
    }, 200);
    return () => window.clearTimeout(timer);
  }, [localSearch, setFilter]);

  // Header scroll shadow
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus mobile search when expanded from bottom nav or header icon
  useEffect(() => {
    if (state.isMobileSearchOpen) {
      window.setTimeout(() => mobileInputRef.current?.focus(), 60);
    }
  }, [state.isMobileSearchOpen]);

  // Close dropdowns on outside click
  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const predictiveResults = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) return [];
    return state.products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [debouncedQuery, state.products]);

  const handleSelectCategory = (cat: CategoryName | 'All') => {
    setCategory(cat);
    setMegaMenuOpen(false);
    const el = document.getElementById('products-section');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectSearchItem = (productId: string) => {
    setSearchFocused(false);
    setMobileSearchOpen(false);
    openQuickView(productId);
  };

  const clearSearch = () => {
    setLocalSearch('');
    setDebouncedQuery('');
    setFilter({ searchQuery: '' });
  };

  const showDropdown = searchFocused && debouncedQuery.length > 0;

  return (
    <header
      className={`sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 md:gap-6">
        {/* Left: Brand Logo + Desktop Category Mega-Menu */}
        <div className="flex items-center gap-4 lg:gap-6 shrink-0">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 group"
            aria-label={`${STORE_NAME} Home`}
          >
            <span className="w-9 h-9 rounded-xl bg-[#065F46] text-white flex items-center justify-center shadow-sm group-hover:bg-[#047857] transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </span>
            <span className="font-heading text-xl font-extrabold tracking-tight">
              <span className="text-[#0F172A]">Tez</span>
              <span className="text-[#065F46]">Kart</span>
            </span>
          </a>

          {/* Category Mega-Menu (Desktop) */}
          <div ref={megaRef} className="relative hidden lg:block">
            <button
              type="button"
              onClick={() => setMegaMenuOpen((prev) => !prev)}
              aria-expanded={megaMenuOpen}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="w-4 h-4 text-[#065F46]" />
              <span>Categories</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-150 ${
                  megaMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {megaMenuOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-[640px] bg-white border border-slate-200 rounded-2xl shadow-xl p-5 grid grid-cols-2 gap-3 animate-fade-in z-50"
              >
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.name}
                    type="button"
                    role="menuitem"
                    onClick={() => handleSelectCategory(cat.name)}
                    className="flex items-start gap-3 p-3 rounded-xl text-left hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
                  >
                    <span className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                      {CATEGORY_ICONS[cat.name]}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#0F172A] truncate">
                        {cat.name}
                      </div>
                      <div className="text-xs text-[#64748B] mt-0.5 truncate">
                        {cat.subCategories.join(' · ')}
                      </div>
                    </div>
                  </button>
                ))}
                <div className="col-span-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-[#64748B]">
                    All orders ship nationwide via TCS, Leopards & PostEx
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectCategory('All')}
                    className="text-xs font-semibold text-[#065F46] hover:text-[#047857]"
                  >
                    View All Products →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center: Desktop Predictive Search Bar */}
        <div
          ref={searchContainerRef}
          className="relative hidden md:block flex-1 max-w-xl"
        >
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              ref={desktopInputRef}
              type="search"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setSearchFocused(true);
              }}
              onFocus={() => setSearchFocused(true)}
              placeholder="Search mobiles, lawn suits, air fryers, brands..."
              aria-label="Search products"
              className="w-full h-11 pl-10 pr-10 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#065F46] transition-colors"
            />
            {localSearch && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-2.5 p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {showDropdown && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50 animate-fade-in">
              {predictiveResults.length > 0 ? (
                <ul className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                  {predictiveResults.map((prod) => (
                    <li key={prod.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectSearchItem(prod.id)}
                        className="w-full flex items-center gap-3 p-3 text-left hover:bg-slate-50 transition-colors"
                      >
                        <SafeImage
                          src={prod.images[0]}
                          alt={prod.title}
                          width={56}
                          height={42}
                          className="w-14 h-11 object-cover rounded-lg border border-slate-200 shrink-0 bg-slate-50"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-[#0F172A] truncate">
                            {prod.title}
                          </div>
                          <div className="text-xs text-[#64748B] truncate">
                            {prod.brand} · {prod.category}
                          </div>
                        </div>
                        <div className="text-sm font-bold text-[#0F172A] tabular-nums shrink-0">
                          {formatPKR(prod.price)}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-6 text-center text-sm text-[#64748B]">
                  No results found for &ldquo;{debouncedQuery}&rdquo;
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Mobile Search Icon */}
          <button
            type="button"
            onClick={() => setMobileSearchOpen(!state.isMobileSearchOpen)}
            aria-label="Toggle search"
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl text-[#0F172A] hover:bg-slate-100 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Wishlist */}
          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={`Wishlist (${state.wishlist.length} items)`}
            className="relative w-10 h-10 sm:w-auto sm:px-3 rounded-xl flex items-center justify-center gap-1.5 text-sm font-medium text-[#0F172A] hover:bg-slate-100 transition-colors shrink-0"
          >
            <Heart className="w-5 h-5 text-[#0F172A]" />
            <span className="hidden xl:inline">Wishlist</span>
            {state.wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 sm:static min-w-[18px] h-[18px] px-1 rounded-full bg-[#065F46] text-white text-[11px] font-bold flex items-center justify-center tabular-nums">
                {state.wishlist.length}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart (${cartCount} items)`}
            className="relative flex items-center gap-2 px-3 sm:px-3.5 h-10 rounded-xl bg-[#0F172A] text-white hover:bg-slate-800 transition-colors text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#EA580C] text-white text-xs font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          {/* Subtle Seller Admin toggle */}
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            aria-label="Seller Admin Panel"
            title="Seller Admin"
            className="hidden md:flex items-center gap-1 px-2.5 h-9 rounded-xl border border-slate-200 text-xs font-medium text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>
        </div>
      </div>

      {/* Expandable Full-Width Mobile Search Bar */}
      {state.isMobileSearchOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 animate-fade-in">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              ref={mobileInputRef}
              type="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search mobiles, lawn suits, air fryers..."
              aria-label="Mobile search products"
              className="w-full h-11 pl-10 pr-20 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#0F172A] focus:bg-white focus:border-[#065F46]"
            />
            {localSearch ? (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear mobile search"
                className="absolute right-10 p-1.5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => setMobileSearchOpen(false)}
              className="absolute right-2.5 text-xs font-semibold text-[#065F46] px-1.5 py-1"
            >
              Done
            </button>
          </div>

          {debouncedQuery.length > 0 && (
            <div className="mt-2 bg-white border border-slate-200 rounded-xl overflow-hidden max-h-72 overflow-y-auto">
              {predictiveResults.length > 0 ? (
                <ul className="divide-y divide-slate-100">
                  {predictiveResults.map((prod) => (
                    <li key={prod.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectSearchItem(prod.id)}
                        className="w-full flex items-center gap-3 p-2.5 text-left hover:bg-slate-50"
                      >
                        <SafeImage
                          src={prod.images[0]}
                          alt={prod.title}
                          width={48}
                          height={36}
                          className="w-12 h-9 object-cover rounded-lg border border-slate-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-[#0F172A] truncate">
                            {prod.title}
                          </div>
                          <div className="text-[11px] text-[#64748B]">
                            {prod.brand}
                          </div>
                        </div>
                        <div className="text-xs font-bold text-[#0F172A] tabular-nums shrink-0">
                          {formatPKR(prod.price)}
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-4 text-center text-xs text-[#64748B]">
                  No results found for &ldquo;{debouncedQuery}&rdquo;
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
