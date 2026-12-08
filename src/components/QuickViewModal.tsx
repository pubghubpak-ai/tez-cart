import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  X,
  Zap,
} from 'lucide-react';
import { ALL_CITIES, STORE_NAME, WHATSAPP_NUMBER } from '../config';
import { useStore } from '../context/StoreContext';
import {
  calculateDiscountPercent,
  formatPKR,
  getEstimatedDeliveryText,
} from '../utils/format';
import { SafeImage } from './SafeImage';

export function QuickViewModal() {
  const {
    state,
    closeQuickView,
    addToCart,
    openCheckout,
    toggleWishlist,
    showToast,
    addProductReview,
  } = useStore();

  const product = state.products.find((p) => p.id === state.quickViewProductId);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [variantError, setVariantError] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [selectedCity, setSelectedCity] = useState('Lahore');
  const [activeTab, setActiveTab] = useState<'description' | 'highlights' | 'reviews'>(
    'description'
  );

  // Review Form State
  const [revName, setRevName] = useState('');
  const [revCity, setRevCity] = useState('Lahore');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revError, setRevError] = useState('');

  // Reset modal internal state when product changes
  useEffect(() => {
    if (!product) return;
    setActiveImgIdx(0);
    setSelectedSize('');
    setSelectedColor('');
    setVariantError('');
    setQuantity(1);
    setActiveTab('description');
    setRevError('');
  }, [product?.id]);

  // Arrow key support for image gallery
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveImgIdx((prev) => (prev + 1) % product.images.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveImgIdx(
          (prev) => (prev - 1 + product.images.length) % product.images.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product]);

  if (!product) return null;

  const isWishlisted = state.wishlist.includes(product.id);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);
  const isOutOfStock = product.stock <= 0;
  const hasSizes = Boolean(product.variants?.sizes?.length);
  const hasColors = Boolean(product.variants?.colors?.length);

  const validateVariants = (): boolean => {
    if (hasSizes && !selectedSize) {
      setVariantError('Please select a size before continuing.');
      return false;
    }
    if (hasColors && !selectedColor) {
      setVariantError('Please select a color option before continuing.');
      return false;
    }
    setVariantError('');
    return true;
  };

  const handleAddToCart = () => {
    if (!validateVariants()) return;
    addToCart(product, {
      quantity,
      size: selectedSize || undefined,
      color: selectedColor || undefined,
      openDrawer: true,
    });
    closeQuickView();
  };

  const handleBuyNow = () => {
    if (!validateVariants() || isOutOfStock) return;
    const key = `${product.id}|${selectedSize}|${selectedColor}`;
    openCheckout({
      key,
      productId: product.id,
      title: product.title,
      brand: product.brand,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      quantity,
      maxStock: product.stock,
      freeDelivery: product.freeDelivery,
      selectedSize: selectedSize || undefined,
      selectedColor: selectedColor || undefined,
    });
  };

  const handleWhatsAppOrder = () => {
    if (!validateVariants()) return;
    const variantParts = [selectedSize, selectedColor].filter(Boolean);
    const variantStr = variantParts.length > 0 ? variantParts.join(' / ') : 'N/A';
    const total = (product.price * quantity).toLocaleString('en-PK');
    const message = `Assalam o Alaikum ${STORE_NAME}! I want to order:\n\n*Product:* ${product.title}\n*Variant:* ${variantStr}\n*Quantity:* ${quantity}\n*Price:* Rs. ${total}\n\nPlease confirm availability and delivery details.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#${product.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Product link copied to clipboard!', 'success');
    } catch {
      showToast('Share link ready: ' + shareUrl, 'info');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || revComment.trim().length < 8) {
      setRevError('Please enter your name and a review of at least 8 characters.');
      return;
    }
    setRevError('');
    addProductReview(product.id, {
      id: `rev-${Date.now()}`,
      author: revName.trim(),
      city: revCity,
      rating: revRating,
      date: new Date().toISOString().slice(0, 10),
      comment: revComment.trim(),
      verified: true,
    });
    setRevName('');
    setRevComment('');
    setRevRating(5);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
      onClick={closeQuickView}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-white">
          <div className="text-xs font-medium text-[#64748B] truncate">
            {product.category} · {product.subCategory} · {product.brand}
          </div>
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close product quick view"
            className="p-2 rounded-xl text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Left: Multi-Angle Gallery */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl bg-slate-50 border border-[#E2E8F0] overflow-hidden">
                <SafeImage
                  src={product.images[activeImgIdx] ?? product.images[0]}
                  alt={`${product.title} angle ${activeImgIdx + 1}`}
                  eager
                  className="w-full h-full object-cover"
                />
                {discount > 0 && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#16A34A] text-xs font-bold tabular-nums">
                    -{discount}% OFF
                  </span>
                )}
                {product.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImgIdx(
                          (prev) =>
                            (prev - 1 + product.images.length) %
                            product.images.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center text-[#0F172A]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImgIdx(
                          (prev) => (prev + 1) % product.images.length
                        )
                      }
                      aria-label="Next image"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center text-[#0F172A]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    aria-label={`View angle ${idx + 1}`}
                    className={`w-20 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-slate-50 ${
                      activeImgIdx === idx
                        ? 'border-[#065F46] ring-2 ring-[#065F46]/20'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.title} thumbnail ${idx + 1}`}
                      width={160}
                      height={120}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Purchase Module */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#065F46]">
                    {product.brand}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      isOutOfStock
                        ? 'text-[#DC2626]'
                        : product.stock <= 6
                          ? 'text-[#EA580C]'
                          : 'text-[#16A34A]'
                    }`}
                  >
                    {isOutOfStock
                      ? 'Out of Stock'
                      : `In Stock (${product.stock} available)`}
                  </span>
                </div>

                <h2
                  id="quickview-title"
                  className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F172A] mt-1 leading-snug"
                >
                  {product.title}
                </h2>

                {/* Rating */}
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.round(product.rating)
                            ? 'fill-current'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-[#0F172A] tabular-nums">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-[#64748B] text-xs tabular-nums">
                    ({product.reviewCount} verified reviews)
                  </span>
                </div>

                {/* Price Block */}
                <div className="mt-3 flex items-baseline gap-3 tabular-nums">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                    {formatPKR(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-base text-[#64748B] line-through">
                      {formatPKR(product.originalPrice)}
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#16A34A] text-xs font-bold">
                      Save {formatPKR(product.originalPrice - product.price)}
                    </span>
                  )}
                </div>
              </div>

              {/* Variants: Sizes & Colors */}
              {(hasSizes || hasColors) && (
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  {hasSizes && (
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-semibold text-[#0F172A]">
                          Select Size <span className="text-[#DC2626]">*</span>
                        </span>
                        {selectedSize && (
                          <span className="text-[#065F46] font-semibold">
                            {selectedSize}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {product.variants!.sizes!.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => {
                              setSelectedSize(size);
                              setVariantError('');
                            }}
                            className={`px-3.5 min-h-[40px] rounded-xl text-xs font-semibold border transition-colors ${
                              selectedSize === size
                                ? 'bg-[#065F46] text-white border-[#065F46]'
                                : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-[#065F46]'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {hasColors && (
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-semibold text-[#0F172A]">
                          Select Color <span className="text-[#DC2626]">*</span>
                        </span>
                        {selectedColor && (
                          <span className="text-[#065F46] font-semibold">
                            {selectedColor}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {product.variants!.colors!.map((color) => (
                          <button
                            key={color.name}
                            type="button"
                            onClick={() => {
                              setSelectedColor(color.name);
                              setVariantError('');
                            }}
                            className={`inline-flex items-center gap-2 px-3 min-h-[40px] rounded-xl text-xs font-medium border transition-colors ${
                              selectedColor === color.name
                                ? 'bg-emerald-50 text-[#065F46] border-[#065F46] font-semibold'
                                : 'bg-white text-[#0F172A] border-[#E2E8F0] hover:border-slate-400'
                            }`}
                          >
                            <span
                              className="w-4 h-4 rounded-full border border-slate-300 shrink-0"
                              style={{ backgroundColor: color.hex }}
                            />
                            <span>{color.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {variantError && (
                    <p
                      role="alert"
                      className="text-xs font-semibold text-[#DC2626]"
                    >
                      {variantError}
                    </p>
                  )}
                </div>
              )}

              {/* Quantity Stepper */}
              <div className="flex items-center gap-4 pt-1">
                <span className="text-xs font-semibold text-[#0F172A]">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#E2E8F0] rounded-xl bg-slate-50">
                  <button
                    type="button"
                    disabled={quantity <= 1 || isOutOfStock}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 flex items-center justify-center text-[#0F172A] disabled:opacity-40"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold tabular-nums">
                    {isOutOfStock ? 0 : quantity}
                  </span>
                  <button
                    type="button"
                    disabled={quantity >= product.stock || isOutOfStock}
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock, q + 1))
                    }
                    aria-label="Increase quantity"
                    className="w-10 h-10 flex items-center justify-center text-[#0F172A] disabled:opacity-40"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Wishlist & Share */}
                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors ${
                      isWishlisted
                        ? 'bg-red-50 border-red-200 text-[#DC2626]'
                        : 'bg-white border-[#E2E8F0] text-slate-600 hover:text-[#DC2626]'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Copy product link"
                    className="w-10 h-10 rounded-xl border border-[#E2E8F0] bg-white text-slate-600 hover:text-[#0F172A] flex items-center justify-center transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  className={`min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                    isOutOfStock
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-[#EA580C] hover:bg-[#C2410C] text-white'
                  }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
                </button>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={handleBuyNow}
                  className={`min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                    isOutOfStock
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-[#0F172A] hover:bg-slate-800 text-white'
                  }`}
                >
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Buy Now</span>
                </button>

                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={handleWhatsAppOrder}
                  className={`sm:col-span-2 min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                    isOutOfStock
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      : 'bg-[#16A34A] hover:bg-[#15803D] text-white'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order via WhatsApp</span>
                </button>
              </div>

              {/* Estimated Delivery by City */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-[#0F172A]">
                  <MapPin className="w-4 h-4 text-[#065F46] shrink-0" />
                  <span className="font-medium">
                    {getEstimatedDeliveryText(selectedCity)} to{' '}
                    <strong>{selectedCity}</strong>
                  </span>
                </div>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  aria-label="Select city for delivery estimate"
                  className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium text-[#0F172A]"
                >
                  {ALL_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pakistani Trust Badges */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-[#0F172A]">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50/70 border border-emerald-100">
                  <Truck className="w-3.5 h-3.5 text-[#065F46] shrink-0" />
                  <span>TCS / Leopards / PostEx</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50/70 border border-emerald-100">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#065F46] shrink-0" />
                  <span>7-Day Replacement Warranty</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50/70 border border-emerald-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#065F46] shrink-0" />
                  <span>JazzCash / EasyPaisa / Raast</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50/70 border border-emerald-100">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#065F46] shrink-0" />
                  <span>Authentic Guarantee</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tabs: Description, Highlights, Reviews */}
          <div className="mt-8 border-t border-slate-200 pt-6">
            <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
              {(['description', 'highlights', 'reviews'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold capitalize transition-colors ${
                    activeTab === tab
                      ? 'bg-[#065F46] text-white'
                      : 'text-[#64748B] hover:text-[#0F172A] hover:bg-slate-100'
                  }`}
                >
                  {tab === 'reviews'
                    ? `Reviews (${product.reviews.length})`
                    : tab}
                </button>
              ))}
            </div>

            <div className="pt-4">
              {activeTab === 'description' && (
                <p className="text-sm text-[#0F172A] leading-relaxed max-w-3xl">
                  {product.description}
                </p>
              )}

              {activeTab === 'highlights' && (
                <ul className="space-y-2.5 max-w-2xl">
                  {product.highlights.map((bullet, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#065F46] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'reviews' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Existing Reviews */}
                  <div className="lg:col-span-7 space-y-3">
                    {product.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 rounded-xl border border-[#E2E8F0] bg-slate-50/50"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-[#0F172A]">
                              {rev.author}
                            </span>
                            <span className="text-[11px] font-medium text-[#065F46]">
                              Verified Buyer – {rev.city}
                            </span>
                          </div>
                          <span className="text-xs text-[#64748B] tabular-nums">
                            {rev.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5 text-amber-400 my-1.5">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`w-3.5 h-3.5 ${
                                idx < rev.rating
                                  ? 'fill-current'
                                  : 'text-slate-300'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-[#0F172A] leading-relaxed">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Write a Review Form */}
                  <form
                    onSubmit={handleReviewSubmit}
                    className="lg:col-span-5 p-4 rounded-xl border border-[#E2E8F0] bg-white space-y-3 h-fit"
                  >
                    <h4 className="font-heading text-sm font-bold text-[#0F172A]">
                      Write a Review
                    </h4>
                    <div>
                      <label className="block text-xs font-medium text-[#64748B] mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={revName}
                        onChange={(e) => setRevName(e.target.value)}
                        placeholder="e.g. Ali Raza"
                        className="w-full h-10 px-3 rounded-xl border border-[#E2E8F0] text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-xs font-medium text-[#64748B] mb-1">
                          City
                        </label>
                        <select
                          value={revCity}
                          onChange={(e) => setRevCity(e.target.value)}
                          className="w-full h-10 px-2.5 rounded-xl border border-[#E2E8F0] text-xs font-medium"
                        >
                          {ALL_CITIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#64748B] mb-1">
                          Rating
                        </label>
                        <select
                          value={revRating}
                          onChange={(e) => setRevRating(Number(e.target.value))}
                          className="w-full h-10 px-2.5 rounded-xl border border-[#E2E8F0] text-xs font-medium"
                        >
                          <option value={5}>5 Stars</option>
                          <option value={4}>4 Stars</option>
                          <option value={3}>3 Stars</option>
                          <option value={2}>2 Stars</option>
                          <option value={1}>1 Star</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#64748B] mb-1">
                        Your Experience
                      </label>
                      <textarea
                        rows={3}
                        value={revComment}
                        onChange={(e) => setRevComment(e.target.value)}
                        placeholder="Share delivery speed, packaging, and product quality..."
                        className="w-full p-3 rounded-xl border border-[#E2E8F0] text-sm"
                      />
                    </div>
                    {revError && (
                      <p className="text-xs font-medium text-[#DC2626]">
                        {revError}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="w-full h-10 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-xs font-semibold transition-colors"
                    >
                      Submit Review
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
