import React from 'react';
import {
  Home,
  LayoutGrid,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../config';
import { useStore } from '../context/StoreContext';
import type { CategoryName } from '../types';

export function MobileBottomNav() {
  const {
    state,
    cartCount,
    setCategory,
    setCartOpen,
    setMobileCategoriesOpen,
    setMobileSearchOpen,
  } = useStore();

  const activeTab = state.isCartOpen
    ? 'cart'
    : state.isMobileCategoriesOpen
      ? 'categories'
      : state.isMobileSearchOpen
        ? 'search'
        : 'home';

  const handleHome = () => {
    setMobileCategoriesOpen(false);
    setMobileSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCat = (cat: CategoryName | 'All') => {
    setCategory(cat);
    setMobileCategoriesOpen(false);
    document
      .getElementById('products-section')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Mobile Categories Sheet */}
      {state.isMobileCategoriesOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex items-end bg-slate-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Browse Categories"
          onClick={() => setMobileCategoriesOpen(false)}
        >
          <div
            className="w-full bg-white rounded-t-3xl p-5 pb-8 animate-fade-in max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 mb-3">
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                All Categories
              </h3>
              <button
                type="button"
                onClick={() => setMobileCategoriesOpen(false)}
                aria-label="Close categories"
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => handleSelectCat('All')}
                className="w-full p-3 rounded-xl text-left text-sm font-semibold bg-emerald-50 text-[#065F46]"
              >
                All Products
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleSelectCat(cat.name)}
                  className="w-full p-3 rounded-xl border border-[#E2E8F0] text-left hover:bg-slate-50"
                >
                  <div className="text-sm font-semibold text-[#0F172A]">
                    {cat.name}
                  </div>
                  <div className="text-xs text-[#64748B] mt-0.5">
                    {cat.tagline}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Bar (<768px) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4 h-16">
          <button
            type="button"
            onClick={handleHome}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'home' ? 'text-[#065F46] font-bold' : 'text-[#64748B]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileCategoriesOpen(true)}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'categories'
                ? 'text-[#065F46] font-bold'
                : 'text-[#64748B]'
            }`}
          >
            <LayoutGrid className="w-5 h-5" />
            <span>Categories</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'search'
                ? 'text-[#065F46] font-bold'
                : 'text-[#64748B]'
            }`}
          >
            <Search className="w-5 h-5" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'cart' ? 'text-[#065F46] font-bold' : 'text-[#64748B]'
            }`}
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#EA580C] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </div>
            <span>Cart</span>
          </button>
        </div>
      </nav>
    </>
  );
}
