import React from 'react';
import { CATEGORIES } from '../config';
import { useStore } from '../context/StoreContext';
import type { CategoryName } from '../types';

export function CategoryPills() {
  const { state, setCategory } = useStore();
  const active = state.filters.category;

  const pills: (CategoryName | 'All')[] = [
    'All',
    ...CATEGORIES.map((c) => c.name),
  ];

  const handleSelect = (cat: CategoryName | 'All') => {
    setCategory(cat);
  };

  return (
    <div className="sticky top-16 z-20 md:static bg-[#F8FAFC]/95 backdrop-blur-sm border-y border-slate-200/70 md:border-y-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 md:py-3">
        <div
          role="tablist"
          aria-label="Product categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth"
        >
          {pills.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 min-h-[38px] ${
                  isActive
                    ? 'bg-[#065F46] text-white shadow-sm'
                    : 'bg-white text-[#0F172A] border border-[#E2E8F0] hover:border-[#065F46]/50 hover:text-[#065F46]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
