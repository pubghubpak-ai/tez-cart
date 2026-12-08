import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '../config';
import { useStore } from '../context/StoreContext';
import { calculateShippingFee, formatPKR } from '../utils/format';
import { SafeImage } from './SafeImage';

export function CartDrawer() {
  const {
    state,
    cartCount,
    cartSubtotal,
    promoDiscount,
    setCartOpen,
    removeFromCart,
    updateCartQty,
    applyPromoCode,
    removePromoCode,
    openCheckout,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!state.isCartOpen) return null;

  const subtotalAfterDiscount = Math.max(0, cartSubtotal - promoDiscount);
  const amountRemainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD + 1 - subtotalAfterDiscount
  );
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotalAfterDiscount / (FREE_SHIPPING_THRESHOLD + 1)) * 100)
  );
  const allItemsFreeDelivery =
    state.cart.length > 0 && state.cart.every((i) => i.freeDelivery);
  const freeShippingUnlocked =
    state.cart.length > 0 &&
    (subtotalAfterDiscount > FREE_SHIPPING_THRESHOLD || allItemsFreeDelivery);

  const estimatedShipping = calculateShippingFee(
    'Lahore',
    subtotalAfterDiscount,
    state.cart
  );
  const total = subtotalAfterDiscount + estimatedShipping;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) {
      setPromoError('Enter a promo code (e.g. PAK10).');
      return;
    }
    const ok = applyPromoCode(promoInput);
    if (ok) {
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid promo code. Try PAK10 for 10% off.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      onClick={() => setCartOpen(false)}
    >
      <div
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#065F46]" />
            <h2 className="font-heading text-lg font-extrabold text-[#0F172A]">
              Your Cart
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-xs font-bold text-[#0F172A] tabular-nums">
              {cartCount}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="p-2 rounded-xl text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {state.cart.length > 0 && (
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
            <div className="flex items-center gap-2 text-xs font-medium mb-1.5">
              {freeShippingUnlocked ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span className="text-[#16A34A] font-semibold">
                    Congrats! You&rsquo;ve unlocked FREE nationwide shipping!
                  </span>
                </>
              ) : (
                <>
                  <Truck className="w-4 h-4 text-[#065F46] shrink-0" />
                  <span className="text-[#0F172A]">
                    Add{' '}
                    <strong className="text-[#065F46] tabular-nums">
                      {formatPKR(amountRemainingForFreeShipping)}
                    </strong>{' '}
                    more for FREE shipping!
                  </span>
                </>
              )}
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  freeShippingUnlocked ? 'bg-[#16A34A]' : 'bg-[#065F46]'
                }`}
                style={{ width: `${freeShippingUnlocked ? 100 : freeShippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items or Empty State */}
        <div className="flex-1 overflow-y-auto p-5">
          {state.cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                Your TezKart cart is empty
              </h3>
              <p className="text-xs sm:text-sm text-[#64748B] mt-1.5 max-w-xs">
                Explore authentic electronics, 2026 lawn suits, and kitchen
                essentials with fast nationwide delivery.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-sm font-semibold transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {state.cart.map((item) => {
                const variantText = [item.selectedSize, item.selectedColor]
                  .filter(Boolean)
                  .join(' · ');

                return (
                  <li
                    key={item.key}
                    className="flex gap-3.5 p-3 rounded-2xl border border-[#E2E8F0] bg-white"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      width={120}
                      height={90}
                      className="w-20 h-20 object-cover rounded-xl bg-slate-50 border border-slate-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#0F172A] line-clamp-2 leading-snug">
                            {item.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.title}`}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-[#DC2626] hover:bg-red-50 transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        {variantText && (
                          <p className="text-[11px] text-[#64748B] mt-0.5">
                            {variantText}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-2.5">
                        <div className="inline-flex items-center border border-[#E2E8F0] rounded-lg bg-slate-50">
                          <button
                            type="button"
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              updateCartQty(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#0F172A] disabled:opacity-40"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={item.quantity >= item.maxStock}
                            onClick={() =>
                              updateCartQty(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#0F172A] disabled:opacity-40"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-sm font-extrabold text-[#0F172A] tabular-nums">
                          {formatPKR(item.price * item.quantity)}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {state.cart.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50/70 space-y-4">
            {/* Promo Code Input */}
            <div>
              {state.promoCode ? (
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#DCFCE7] border border-green-200 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#16A34A]">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Promo {state.promoCode} applied (10% OFF)</span>
                  </span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    className="text-[#0F172A] hover:text-[#DC2626] font-semibold underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyPromo} className="space-y-1">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        setPromoError('');
                      }}
                      placeholder="Promo code (try PAK10)"
                      aria-label="Promo code"
                      className="flex-1 h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F172A]"
                    />
                    <button
                      type="submit"
                      className="px-4 h-10 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-xs font-medium text-[#DC2626]">
                      {promoError}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-1.5 text-sm tabular-nums">
              <div className="flex justify-between text-[#64748B]">
                <span>Subtotal</span>
                <span className="font-medium text-[#0F172A]">
                  {formatPKR(cartSubtotal)}
                </span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-[#16A34A]">
                  <span>Discount ({state.promoCode})</span>
                  <span className="font-semibold">-{formatPKR(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#64748B]">
                <span>Estimated Shipping</span>
                <span className="font-medium text-[#0F172A]">
                  {estimatedShipping === 0 ? 'FREE' : formatPKR(estimatedShipping)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 text-base font-extrabold text-[#0F172A]">
                <span>Total</span>
                <span>{formatPKR(total)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => openCheckout(null)}
                className="w-full min-h-[46px] px-4 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-full py-1.5 text-xs font-semibold text-[#065F46] hover:underline text-center"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
