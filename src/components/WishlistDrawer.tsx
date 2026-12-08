import React from 'react';
import { Heart, ShoppingCart, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../utils/format';
import { SafeImage } from './SafeImage';

export function WishlistDrawer() {
  const {
    state,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    openQuickView,
  } = useStore();

  if (!state.isWishlistOpen) return null;

  const savedProducts = state.products.filter((p) =>
    state.wishlist.includes(p.id)
  );

  const handleMoveToCart = (productId: string) => {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;
    if (product.stock <= 0) {
      openQuickView(product.id);
      setWishlistOpen(false);
      return;
    }
    const added = addToCart(product, { openDrawer: true });
    if (added) {
      toggleWishlist(product.id);
      setWishlistOpen(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
      onClick={() => setWishlistOpen(false)}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#DC2626]" />
            <h2 className="font-heading text-lg font-extrabold text-[#0F172A]">
              Saved Wishlist
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-xs font-bold text-[#0F172A] tabular-nums">
              {savedProducts.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="p-2 rounded-xl text-slate-500 hover:text-[#0F172A] hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                No saved items yet
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] mt-1.5 max-w-xs">
                Tap the heart icon on any product to save it here for later.
              </p>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-sm font-semibold"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {savedProducts.map((product) => {
                const isOut = product.stock <= 0;
                return (
                  <li
                    key={product.id}
                    className="flex gap-3.5 p-3 rounded-2xl border border-[#E2E8F0] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setWishlistOpen(false);
                        openQuickView(product.id);
                      }}
                      className="shrink-0"
                    >
                      <SafeImage
                        src={product.images[0]}
                        alt={product.title}
                        width={120}
                        height={90}
                        className="w-20 h-20 object-cover rounded-xl bg-slate-50 border border-slate-100"
                      />
                    </button>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3
                            onClick={() => {
                              setWishlistOpen(false);
                              openQuickView(product.id);
                            }}
                            className="text-sm font-semibold text-[#0F172A] line-clamp-2 cursor-pointer hover:text-[#065F46]"
                          >
                            {product.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(product.id)}
                            aria-label={`Remove ${product.title} from wishlist`}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-[#DC2626] hover:bg-red-50 shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="mt-1 text-sm font-extrabold text-[#0F172A] tabular-nums">
                          {formatPKR(product.price)}
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={isOut}
                        onClick={() => handleMoveToCart(product.id)}
                        className={`mt-2 w-full h-9 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                          isOut
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
                        }`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>{isOut ? 'Out of Stock' : 'Move to Cart'}</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
