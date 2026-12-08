import React from 'react';
import { Heart, ShoppingCart, Star, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { calculateDiscountPercent, formatPKR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = React.memo(function ProductCard({
  product,
}: ProductCardProps) {
  const { state, addToCart, toggleWishlist, openQuickView } = useStore();
  const isWishlisted = state.wishlist.includes(product.id);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);
  const isOutOfStock = product.stock <= 0;

  return (
    <article className="group bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all duration-200">
      {/* Image Area */}
      <div className="relative aspect-[4/3] bg-slate-50 overflow-hidden">
        <button
          type="button"
          onClick={() => openQuickView(product.id)}
          aria-label={`Quick view ${product.title}`}
          className="w-full h-full block text-left"
        >
          <SafeImage
            src={product.images[0]}
            alt={product.title}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              isOutOfStock ? 'opacity-60 grayscale-[30%]' : ''
            }`}
          />
        </button>

        {/* Top-left Discount Pill */}
        {discount > 0 && !isOutOfStock && (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold tabular-nums pointer-events-none">
            -{discount}% OFF
          </span>
        )}

        {isOutOfStock && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-slate-900/85 text-white text-[11px] font-semibold pointer-events-none">
            Out of Stock
          </span>
        )}

        {/* Top-right Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={
            isWishlisted
              ? `Remove ${product.title} from wishlist`
              : `Save ${product.title} to wishlist`
          }
          className={`absolute top-2 right-2 w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-xs ${
            isWishlisted
              ? 'bg-red-50 text-[#DC2626]'
              : 'bg-white/90 text-slate-600 hover:text-[#DC2626] hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
            <span className="font-medium uppercase tracking-wide truncate">
              {product.brand}
            </span>
            {product.badge && (
              <span className="text-[11px] font-semibold text-[#065F46] shrink-0">
                {product.badge}
              </span>
            )}
          </div>

          <h3
            onClick={() => openQuickView(product.id)}
            className="mt-1 text-sm sm:text-[15px] font-semibold text-[#0F172A] leading-snug line-clamp-2 cursor-pointer hover:text-[#065F46] transition-colors"
          >
            {product.title}
          </h3>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            <div className="flex items-center gap-0.5 text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-semibold text-[#0F172A] tabular-nums ml-0.5">
                {product.rating.toFixed(1)}
              </span>
            </div>
            <span className="text-[#64748B] tabular-nums">
              ({product.reviewCount})
            </span>
            {product.freeDelivery && (
              <>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-[#16A34A] font-medium text-[11px] truncate">
                  <Truck className="w-3 h-3 shrink-0" />
                  <span className="hidden sm:inline">Free Delivery</span>
                </span>
              </>
            )}
          </div>

          {/* Price */}
          <div className="mt-2.5 flex items-baseline flex-wrap gap-x-2 gap-y-0.5 tabular-nums">
            <span className="text-base sm:text-[17px] font-extrabold text-[#0F172A]">
              {formatPKR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#64748B] line-through">
                {formatPKR(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Quick Add to Cart */}
        <button
          type="button"
          disabled={isOutOfStock}
          onClick={() => addToCart(product)}
          className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
            isOutOfStock
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
          }`}
        >
          <ShoppingCart className="w-4 h-4 shrink-0" />
          <span>{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
        </button>
      </div>
    </article>
  );
});
