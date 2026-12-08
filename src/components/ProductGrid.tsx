import React, { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X, PackageX, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { SortOption } from '../types';
import { calculateDiscountPercent, formatPKR } from '../utils/format';
import { FilterPanel } from './FilterPanel';
import { ProductCard } from './ProductCard';

const PAGE_SIZE = 12;

export function ProductGrid() {
  const {
    state,
    setFilter,
    setSortBy,
    resetFilters,
    setMobileFiltersOpen,
  } = useStore();
  const { filters, products } = state;

  const [isLoadingSkeleton, setIsLoadingSkeleton] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Smooth ~600ms skeleton shimmer on first load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoadingSkeleton(false);
    }, 600);
    return () => window.clearTimeout(timer);
  }, []);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    filters.category,
    filters.priceMin,
    filters.priceMax,
    filters.minRating,
    filters.freeDeliveryOnly,
    filters.searchQuery,
    filters.sortBy,
  ]);

  const filteredProducts = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (filters.category !== 'All' && p.category !== filters.category) {
        return false;
      }
      if (p.price < filters.priceMin || p.price > filters.priceMax) {
        return false;
      }
      if (filters.minRating > 0 && p.rating < filters.minRating) {
        return false;
      }
      if (filters.freeDeliveryOnly && !p.freeDelivery) {
        return false;
      }
      if (q) {
        const match =
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (filters.sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'top-rated':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'biggest-discount':
        sorted.sort(
          (a, b) =>
            calculateDiscountPercent(b.price, b.originalPrice) -
            calculateDiscountPercent(a.price, a.originalPrice)
        );
        break;
      case 'featured':
      default:
        break;
    }

    return sorted;
  }, [products, filters]);

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  );

  // Active filter chips
  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; onClear: () => void }[] = [];
    if (filters.category !== 'All') {
      chips.push({
        key: 'category',
        label: filters.category,
        onClear: () => setFilter({ category: 'All' }),
      });
    }
    if (filters.priceMin > 0 || filters.priceMax < 100000) {
      chips.push({
        key: 'price',
        label: `${formatPKR(filters.priceMin)} – ${formatPKR(filters.priceMax)}`,
        onClear: () => setFilter({ priceMin: 0, priceMax: 100000 }),
      });
    }
    if (filters.minRating > 0) {
      chips.push({
        key: 'rating',
        label: `${filters.minRating}★ & Up`,
        onClear: () => setFilter({ minRating: 0 }),
      });
    }
    if (filters.freeDeliveryOnly) {
      chips.push({
        key: 'freeDelivery',
        label: 'Free Delivery',
        onClear: () => setFilter({ freeDeliveryOnly: false }),
      });
    }
    if (filters.searchQuery.trim()) {
      chips.push({
        key: 'search',
        label: `"${filters.searchQuery.trim()}"`,
        onClear: () => setFilter({ searchQuery: '' }),
      });
    }
    return chips;
  }, [filters, setFilter]);

  return (
    <section
      id="products-section"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8"
    >
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <FilterPanel activeFilterCount={activeChips.length} />

        {/* Main Grid Area */}
        <div className="flex-1 w-full min-w-0">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              {/* Mobile Filter Trigger */}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-3.5 h-11 rounded-xl bg-white border border-[#E2E8F0] text-sm font-semibold text-[#0F172A] hover:bg-slate-50 transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#065F46]" />
                <span>Filters</span>
                {activeChips.length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#065F46] text-white text-[11px] font-bold tabular-nums">
                    {activeChips.length}
                  </span>
                )}
              </button>

              <div>
                <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#0F172A]">
                  {filters.category === 'All' ? 'All Products' : filters.category}
                </h2>
                <p className="text-xs text-[#64748B] tabular-nums">
                  Showing {visibleProducts.length} of {filteredProducts.length}{' '}
                  products
                </p>
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="text-xs font-medium text-[#64748B] hidden sm:inline"
              >
                Sort by:
              </label>
              <select
                id="sort-select"
                value={filters.sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm font-medium text-[#0F172A] focus:border-[#065F46]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="top-rated">Top Rated</option>
                <option value="biggest-discount">Biggest Discount</option>
              </select>
            </div>
          </div>

          {/* Removable Active Filter Chips */}
          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onClear}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-medium text-[#0F172A] hover:border-[#DC2626]/40 hover:text-[#DC2626] transition-colors"
                >
                  <span>{chip.label}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#065F46] hover:underline px-2 py-1"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Grid States: Skeleton -> Empty -> Products */}
          {isLoadingSkeleton ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden p-3 space-y-3"
                >
                  <div className="aspect-[4/3] rounded-xl skeleton-shimmer" />
                  <div className="h-3 w-1/3 rounded skeleton-shimmer" />
                  <div className="h-4 w-4/5 rounded skeleton-shimmer" />
                  <div className="h-4 w-1/2 rounded skeleton-shimmer" />
                  <div className="h-10 w-full rounded-xl skeleton-shimmer" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-10 sm:p-14 text-center">
              <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                <PackageX className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                No products match your filters
              </h3>
              <p className="text-sm text-[#64748B] mt-1.5 max-w-md mx-auto">
                Try widening your PKR price range, clearing your search term, or
                browsing all categories.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="px-7 py-3 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#065F46] text-sm font-semibold text-[#0F172A] hover:text-[#065F46] transition-colors shadow-xs"
                  >
                    Load More Products ({filteredProducts.length - visibleCount}{' '}
                    remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
