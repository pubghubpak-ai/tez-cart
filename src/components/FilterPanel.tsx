import React from 'react';
import { RotateCcw, Star, Truck, X } from 'lucide-react';
import { CATEGORIES } from '../config';
import { useStore } from '../context/StoreContext';
import type { CategoryName } from '../types';
import { formatPKR } from '../utils/format';

const PRICE_PRESETS = [
  { label: 'Under Rs. 1,000', min: 0, max: 1000 },
  { label: 'Rs. 1,000–5,000', min: 1000, max: 5000 },
  { label: 'Rs. 5,000–20,000', min: 5000, max: 20000 },
  { label: 'Above Rs. 20,000', min: 20000, max: 100000 },
];

export function FilterPanel({ activeFilterCount }: { activeFilterCount: number }) {
  const {
    state,
    setFilter,
    resetFilters,
    setMobileFiltersOpen,
  } = useStore();
  const { filters, products } = state;

  const categoryCounts = React.useMemo(() => {
    const map: Record<string, number> = { All: products.length };
    for (const c of CATEGORIES) {
      map[c.name] = products.filter((p) => p.category === c.name).length;
    }
    return map;
  }, [products]);

  const content = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <h3 className="font-heading text-base font-bold text-[#0F172A]">
            Filters
          </h3>
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[#065F46] text-xs font-bold tabular-nums">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] hover:text-[#C2410C] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
          Category
        </h4>
        <div className="space-y-1.5">
          {(['All', ...CATEGORIES.map((c) => c.name)] as (CategoryName | 'All')[]).map(
            (cat) => {
              const checked = filters.category === cat;
              return (
                <label
                  key={cat}
                  className={`flex items-center justify-between px-2.5 py-2 rounded-xl cursor-pointer text-sm transition-colors ${
                    checked
                      ? 'bg-emerald-50 text-[#065F46] font-semibold'
                      : 'text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <input
                      type="radio"
                      name="category-filter"
                      checked={checked}
                      onChange={() => setFilter({ category: cat })}
                      className="accent-[#065F46] w-4 h-4 shrink-0"
                    />
                    <span className="truncate">{cat}</span>
                  </span>
                  <span className="text-xs text-[#64748B] tabular-nums ml-2 shrink-0">
                    {categoryCounts[cat] ?? 0}
                  </span>
                </label>
              );
            }
          )}
        </div>
      </div>

      {/* PKR Price Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
            Price Range (PKR)
          </h4>
        </div>
        <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A] tabular-nums mb-3">
          <span>{formatPKR(filters.priceMin)}</span>
          <span className="text-slate-400">–</span>
          <span>{formatPKR(filters.priceMax)}</span>
        </div>

        {/* Dual Range Sliders */}
        <div className="space-y-2.5 mb-3">
          <div>
            <label className="text-[11px] text-[#64748B] block mb-1">
              Min: {formatPKR(filters.priceMin)}
            </label>
            <input
              type="range"
              min={0}
              max={100000}
              step={500}
              value={filters.priceMin}
              aria-label="Minimum price in PKR"
              onChange={(e) => {
                const val = Number(e.target.value);
                setFilter({
                  priceMin: Math.min(val, filters.priceMax - 500),
                });
              }}
              className="w-full accent-[#065F46] cursor-pointer"
            />
          </div>
          <div>
            <label className="text-[11px] text-[#64748B] block mb-1">
              Max: {formatPKR(filters.priceMax)}
            </label>
            <input
              type="range"
              min={0}
              max={100000}
              step={500}
              value={filters.priceMax}
              aria-label="Maximum price in PKR"
              onChange={(e) => {
                const val = Number(e.target.value);
                setFilter({
                  priceMax: Math.max(val, filters.priceMin + 500),
                });
              }}
              className="w-full accent-[#065F46] cursor-pointer"
            />
          </div>
        </div>

        {/* Quick Price Presets */}
        <div className="grid grid-cols-2 gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const isSelected =
              filters.priceMin === preset.min && filters.priceMax === preset.max;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() =>
                  setFilter({ priceMin: preset.min, priceMax: preset.max })
                }
                className={`px-2 py-1.5 rounded-lg text-[11px] font-medium border text-left transition-colors ${
                  isSelected
                    ? 'bg-[#065F46] text-white border-[#065F46]'
                    : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#065F46]/40'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
          Minimum Rating
        </h4>
        <div className="space-y-1.5">
          {[
            { label: '4★ & Up', value: 4 },
            { label: '3★ & Up', value: 3 },
            { label: 'All Ratings', value: 0 },
          ].map((opt) => {
            const checked = filters.minRating === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilter({ minRating: opt.value })}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  checked
                    ? 'bg-emerald-50 text-[#065F46] border-[#065F46]/30 font-semibold'
                    : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {opt.value > 0 && (
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  )}
                  <span>{opt.label}</span>
                </span>
                {checked && <span className="text-[11px]">Active</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Free Delivery Only Toggle */}
      <div className="pt-2 border-t border-slate-200">
        <label className="flex items-center justify-between gap-3 cursor-pointer py-1">
          <span className="flex items-center gap-2 text-sm font-medium text-[#0F172A]">
            <Truck className="w-4 h-4 text-[#065F46]" />
            <span>Free Delivery Only</span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={filters.freeDeliveryOnly}
            onClick={() =>
              setFilter({ freeDeliveryOnly: !filters.freeDeliveryOnly })
            }
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 shrink-0 ${
              filters.freeDeliveryOnly ? 'bg-[#065F46]' : 'bg-slate-300'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-200 mt-0.5 ${
                filters.freeDeliveryOnly ? 'translate-x-5 ml-0.5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </label>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-20 bg-white border border-[#E2E8F0] rounded-2xl p-5">
          {content}
        </div>
      </aside>

      {/* Mobile Bottom-Sheet Filter Drawer */}
      {state.isMobileFiltersOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex items-end bg-slate-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Product Filters"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-full max-h-[85vh] bg-white rounded-t-3xl flex flex-col overflow-hidden animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                Filter Products
              </h3>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{content}</div>
            <div className="p-4 border-t border-slate-200 bg-white flex items-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="flex-1 h-11 rounded-xl border border-slate-200 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                Reset All
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 h-11 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-sm font-semibold"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
