import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  calculateDiscountPercent,
  formatPKR,
  getKarachiMidnightCountdown,
} from '../utils/format';
import { SafeImage } from './SafeImage';

export function FlashDeals() {
  const { state, addToCart, openQuickView } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  const [countdown, setCountdown] = useState(() => getKarachiMidnightCountdown());

  // Live ticking Asia/Karachi midnight countdown with proper cleanup
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getKarachiMidnightCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const flashProducts = useMemo(
    () => state.products.filter((p) => p.isFlashDeal).slice(0, 6),
    [state.products]
  );

  if (flashProducts.length === 0) return null;

  const scrollByAmount = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const offset = dir === 'left' ? -320 : 320;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section id="flash-deals" className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-orange-50 text-[#EA580C] flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#0F172A]">
                  Today&rsquo;s Flash Deals
                </h2>
                <p className="text-xs text-[#64748B]">
                  Limited-stock daily drops · Ends at Karachi midnight (PKT)
                </p>
              </div>
            </div>

            {/* Live Countdown Boxes */}
            <div
              className="flex items-center gap-1.5 font-mono tabular-nums"
              aria-label={`Flash deals end in ${countdown.hours} hours ${countdown.minutes} minutes ${countdown.seconds} seconds`}
            >
              <span className="px-2.5 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs sm:text-sm font-bold min-w-[36px] text-center">
                {countdown.hours}
              </span>
              <span className="text-[#0F172A] font-bold text-sm">:</span>
              <span className="px-2.5 py-1.5 rounded-lg bg-[#0F172A] text-white text-xs sm:text-sm font-bold min-w-[36px] text-center">
                {countdown.minutes}
              </span>
              <span className="text-[#0F172A] font-bold text-sm">:</span>
              <span className="px-2.5 py-1.5 rounded-lg bg-[#EA580C] text-white text-xs sm:text-sm font-bold min-w-[36px] text-center">
                {countdown.seconds}
              </span>
            </div>
          </div>

          {/* Desktop Scroll Arrows */}
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label="Scroll flash deals left"
              className="w-9 h-9 rounded-xl border border-[#E2E8F0] bg-white hover:bg-slate-50 flex items-center justify-center text-[#0F172A] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label="Scroll flash deals right"
              className="w-9 h-9 rounded-xl border border-[#E2E8F0] bg-white hover:bg-slate-50 flex items-center justify-center text-[#0F172A] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Deals Row */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1"
        >
          {flashProducts.map((product) => {
            const discount = calculateDiscountPercent(
              product.price,
              product.originalPrice
            );
            // Reference cap of 24 units for visual stock bar percentage
            const stockPct = Math.min(100, Math.max(8, Math.round((product.stock / 24) * 100)));
            const isLowStock = stockPct < 25;
            const isOutOfStock = product.stock <= 0;

            return (
              <article
                key={product.id}
                className="snap-start min-w-[235px] sm:min-w-[255px] w-[255px] shrink-0 bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all duration-200 group"
              >
                <div
                  onClick={() => openQuickView(product.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openQuickView(product.id);
                    }
                  }}
                  className="relative aspect-[4/3] bg-slate-50 overflow-hidden cursor-pointer"
                >
                  <SafeImage
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {discount > 0 && (
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold tabular-nums">
                      -{discount}% OFF
                    </span>
                  )}
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-medium text-[#64748B] truncate">
                      {product.brand}
                    </div>
                    <h3
                      onClick={() => openQuickView(product.id)}
                      className="text-sm font-semibold text-[#0F172A] line-clamp-2 mt-0.5 cursor-pointer hover:text-[#065F46] transition-colors"
                    >
                      {product.title}
                    </h3>

                    <div className="mt-2 flex items-baseline gap-2 tabular-nums">
                      <span className="text-base font-extrabold text-[#0F172A]">
                        {formatPKR(product.price)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-[#64748B] line-through">
                          {formatPKR(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    {/* Stock Progress Bar */}
                    <div className="mt-2.5">
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span
                          className={`font-semibold ${
                            isOutOfStock
                              ? 'text-[#DC2626]'
                              : isLowStock
                                ? 'text-[#EA580C]'
                                : 'text-[#64748B]'
                          }`}
                        >
                          {isOutOfStock
                            ? 'Sold Out'
                            : `Only ${product.stock} left in stock`}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isOutOfStock
                              ? 'bg-slate-300'
                              : isLowStock
                                ? 'bg-[#DC2626]'
                                : 'bg-[#065F46]'
                          }`}
                          style={{ width: `${isOutOfStock ? 0 : stockPct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={() => addToCart(product)}
                    className={`w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                      isOutOfStock
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
                    }`}
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
