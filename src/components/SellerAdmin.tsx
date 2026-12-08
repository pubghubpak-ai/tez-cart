import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  DollarSign,
  Lock,
  LogOut,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { ADMIN_PIN, CATEGORIES, ORDER_STATUS_STEPS } from '../config';
import { useStore } from '../context/StoreContext';
import type { CategoryName, OrderStatus, Product } from '../types';
import { formatPKR } from '../utils/format';
import { buildStudioSvgUrl } from '../utils/productArt';

export function SellerAdmin() {
  const {
    state,
    setAdminOpen,
    updateOrderStatus,
    addProduct,
    deleteProduct,
    updateProductStock,
    showToast,
  } = useStore();

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<'orders' | 'add' | 'inventory'>(
    'orders'
  );

  // Add Product Form State
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<CategoryName>('Mobiles & Accessories');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [stock, setStock] = useState('15');
  const [freeDelivery, setFreeDelivery] = useState(true);
  const [imageUrls, setImageUrls] = useState('');
  const [sizesInput, setSizesInput] = useState('');
  const [colorsInput, setColorsInput] = useState('');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');

  const metrics = useMemo(() => {
    const totalOrders = state.orders.length;
    const totalRevenue = state.orders.reduce((s, o) => s + o.total, 0);
    const pendingOrders = state.orders.filter(
      (o) => o.status !== 'Delivered'
    ).length;
    const lowStockCount = state.products.filter((p) => p.stock <= 5).length;
    return { totalOrders, totalRevenue, pendingOrders, lowStockCount };
  }, [state.orders, state.products]);

  if (!state.isAdminOpen) return null;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setIsUnlocked(true);
      setPinError('');
      setPinInput('');
      showToast('Entered Seller Admin mode', 'success');
    } else {
      setPinError('Incorrect PIN. Default Seller PIN is 1234.');
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numPrice = Number(price);
    const numOrig = Number(originalPrice) || numPrice;
    const numStock = Number(stock);

    if (!title.trim() || !brand.trim() || !description.trim()) {
      setFormError('Title, Brand, and Description are required.');
      return;
    }
    if (!Number.isFinite(numPrice) || numPrice <= 0) {
      setFormError('Enter a valid PKR price greater than 0.');
      return;
    }
    if (numOrig < numPrice) {
      setFormError('Original price must be greater than or equal to selling price.');
      return;
    }
    if (!Number.isFinite(numStock) || numStock < 0) {
      setFormError('Stock must be 0 or greater.');
      return;
    }

    const parsedImages = imageUrls
      .split(',')
      .map((u) => u.trim())
      .filter(Boolean);

    const fallbackArt1 = buildStudioSvgUrl({
      kind: 'smartphone',
      title: title.trim(),
      subtitle: brand.trim(),
      accent: '#065F46',
      secondary: '#0F172A',
      angle: 1,
    });
    const fallbackArt2 = buildStudioSvgUrl({
      kind: 'smartphone',
      title: title.trim(),
      subtitle: brand.trim(),
      accent: '#065F46',
      secondary: '#0F172A',
      angle: 2,
    });

    const finalImages =
      parsedImages.length > 0 ? parsedImages : [fallbackArt1, fallbackArt2];

    const sizes = sizesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const colors = colorsInput
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)
      .map((name) => ({ name, hex: '#065F46' }));

    const newProduct: Product = {
      id: `prod-custom-${Date.now()}`,
      title: title.trim(),
      brand: brand.trim(),
      category,
      subCategory:
        CATEGORIES.find((c) => c.name === category)?.subCategories[0] ??
        'Featured',
      price: Math.round(numPrice),
      originalPrice: Math.round(numOrig),
      rating: 4.8,
      reviewCount: 1,
      stock: Math.round(numStock),
      freeDelivery,
      badge: 'New',
      images: finalImages,
      variants:
        sizes.length > 0 || colors.length > 0
          ? {
              sizes: sizes.length > 0 ? sizes : undefined,
              colors: colors.length > 0 ? colors : undefined,
            }
          : undefined,
      description: description.trim(),
      highlights: [
        'Verified TezKart Marketplace listing',
        '7-Day Replacement & Return Warranty',
        'Fast nationwide delivery across Pakistan',
        `Fulfilled by ${brand.trim()} official store`,
      ],
      reviews: [
        {
          id: `rev-${Date.now()}`,
          author: 'TezKart QA',
          city: 'Lahore',
          rating: 5,
          date: new Date().toISOString().slice(0, 10),
          comment: 'Inspected and approved for immediate nationwide dispatch.',
          verified: true,
        },
      ],
    };

    addProduct(newProduct);
    setTitle('');
    setBrand('');
    setPrice('');
    setOriginalPrice('');
    setStock('15');
    setImageUrls('');
    setSizesInput('');
    setColorsInput('');
    setDescription('');
    setFormError('');
    setActiveTab('inventory');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Seller Admin Dashboard"
      onClick={() => setAdminOpen(false)}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-[#0F172A] text-white">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-emerald-400" />
            <h2 className="font-heading text-base sm:text-lg font-bold">
              TezKart Seller Admin
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {isUnlocked && (
              <button
                type="button"
                onClick={() => setIsUnlocked(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setAdminOpen(false)}
              aria-label="Close Seller Admin"
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PIN Gate vs Dashboard */}
        {!isUnlocked ? (
          <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#065F46] flex items-center justify-center mb-4">
              <Lock className="w-7 h-7" />
            </div>
            <h3 className="font-heading text-xl font-extrabold text-[#0F172A]">
              Seller Portal Access
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Enter your 4-digit Seller PIN to manage orders & catalog (Demo PIN:{' '}
              <strong className="font-mono text-[#0F172A]">{ADMIN_PIN}</strong>)
            </p>
            <form
              onSubmit={handlePinSubmit}
              className="mt-5 w-full max-w-xs space-y-3"
            >
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="Enter PIN (1234)"
                aria-label="Seller Admin PIN"
                className="w-full h-11 px-4 rounded-xl border border-[#E2E8F0] text-center font-mono text-lg tracking-widest"
              />
              {pinError && (
                <p className="text-xs font-medium text-[#DC2626]">{pinError}</p>
              )}
              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white text-sm font-semibold transition-colors"
              >
                Unlock Admin Panel
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-4 rounded-2xl border border-[#E2E8F0] bg-slate-50/70">
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span>Total Orders</span>
                  <ShoppingBag className="w-4 h-4 text-[#065F46]" />
                </div>
                <div className="mt-1.5 text-2xl font-extrabold text-[#0F172A] tabular-nums">
                  {metrics.totalOrders}
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-[#E2E8F0] bg-slate-50/70">
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span>Total Revenue</span>
                  <DollarSign className="w-4 h-4 text-[#16A34A]" />
                </div>
                <div className="mt-1.5 text-xl sm:text-2xl font-extrabold text-[#0F172A] tabular-nums">
                  {formatPKR(metrics.totalRevenue)}
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-[#E2E8F0] bg-slate-50/70">
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span>Pending Orders</span>
                  <Package className="w-4 h-4 text-[#EA580C]" />
                </div>
                <div className="mt-1.5 text-2xl font-extrabold text-[#0F172A] tabular-nums">
                  {metrics.pendingOrders}
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-[#E2E8F0] bg-slate-50/70">
                <div className="flex items-center justify-between text-xs text-[#64748B]">
                  <span>Low-Stock Items</span>
                  <AlertTriangle className="w-4 h-4 text-[#DC2626]" />
                </div>
                <div className="mt-1.5 text-2xl font-extrabold text-[#0F172A] tabular-nums">
                  {metrics.lowStockCount}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === 'orders'
                    ? 'bg-[#065F46] text-white'
                    : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
                }`}
              >
                Orders ({state.orders.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inventory')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === 'inventory'
                    ? 'bg-[#065F46] text-white'
                    : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
                }`}
              >
                Inventory ({state.products.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('add')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  activeTab === 'add'
                    ? 'bg-[#EA580C] text-white'
                    : 'bg-orange-50 text-[#EA580C] hover:bg-orange-100'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>Add New Product</span>
              </button>
            </div>

            {/* Tab 1: Orders Table */}
            {activeTab === 'orders' && (
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-2xl">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-200 text-[#64748B]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Order ID</th>
                      <th className="py-3 px-4 font-semibold">Customer</th>
                      <th className="py-3 px-4 font-semibold">City</th>
                      <th className="py-3 px-4 font-semibold">Total</th>
                      <th className="py-3 px-4 font-semibold">Payment</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {state.orders.map((order) => (
                      <tr key={order.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 font-mono font-bold text-[#065F46] whitespace-nowrap">
                          {order.id}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-[#0F172A]">
                            {order.customer.fullName}
                          </div>
                          <div className="text-[11px] text-[#64748B] tabular-nums">
                            {order.customer.phone}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#0F172A]">
                          {order.customer.city}
                        </td>
                        <td className="py-3 px-4 font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                          {formatPKR(order.total)}
                        </td>
                        <td className="py-3 px-4 uppercase text-xs font-semibold text-[#64748B]">
                          {order.paymentMethod}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={order.status}
                            aria-label={`Update status for ${order.id}`}
                            onChange={(e) =>
                              updateOrderStatus(
                                order.id,
                                e.target.value as OrderStatus
                              )
                            }
                            className="h-9 px-2.5 rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0F172A]"
                          >
                            {ORDER_STATUS_STEPS.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Tab 2: Inventory Stock & Delete */}
            {activeTab === 'inventory' && (
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-2xl">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead className="bg-slate-50 border-b border-slate-200 text-[#64748B]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Product</th>
                      <th className="py-3 px-4 font-semibold">Category</th>
                      <th className="py-3 px-4 font-semibold">Price</th>
                      <th className="py-3 px-4 font-semibold">Stock</th>
                      <th className="py-3 px-4 font-semibold text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {state.products.map((prod) => (
                      <tr key={prod.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 max-w-xs">
                          <div className="font-semibold text-[#0F172A] truncate">
                            {prod.title}
                          </div>
                          <div className="text-[11px] text-[#64748B]">
                            {prod.brand}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#64748B] whitespace-nowrap">
                          {prod.category}
                        </td>
                        <td className="py-3 px-4 font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                          {formatPKR(prod.price)}
                        </td>
                        <td className="py-3 px-4">
                          <input
                            type="number"
                            min={0}
                            max={999}
                            value={prod.stock}
                            aria-label={`Stock for ${prod.title}`}
                            onChange={(e) =>
                              updateProductStock(
                                prod.id,
                                Number(e.target.value) || 0
                              )
                            }
                            className={`w-20 h-9 px-2.5 rounded-lg border text-xs font-bold tabular-nums ${
                              prod.stock <= 5
                                ? 'border-red-300 bg-red-50 text-[#DC2626]'
                                : 'border-[#E2E8F0] bg-white text-[#0F172A]'
                            }`}
                          />
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => deleteProduct(prod.id)}
                            aria-label={`Delete ${prod.title}`}
                            className="p-2 rounded-lg text-slate-400 hover:text-[#DC2626] hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Tab 3: Add New Product Form */}
            {activeTab === 'add' && (
              <form
                onSubmit={handleAddProduct}
                className="max-w-2xl space-y-4 bg-slate-50/60 border border-[#E2E8F0] rounded-2xl p-5"
              >
                <h3 className="font-heading text-base font-bold text-[#0F172A]">
                  Publish New Storefront Product
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Product Title *
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Ronin R-9000 Fast Charger"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Brand *
                    </label>
                    <input
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      placeholder="e.g. Ronin"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as CategoryName)
                      }
                      className="w-full h-10 px-2.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-medium"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Sale Price (PKR) *
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="2499"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Original Price (PKR)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(e.target.value)}
                      placeholder="3299"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Initial Stock *
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-sm tabular-nums"
                    />
                  </div>
                  <label className="flex items-center gap-2.5 h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] cursor-pointer text-xs font-semibold text-[#0F172A]">
                    <input
                      type="checkbox"
                      checked={freeDelivery}
                      onChange={(e) => setFreeDelivery(e.target.checked)}
                      className="accent-[#065F46] w-4 h-4"
                    />
                    <span>Enable Free Nationwide Delivery</span>
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Image URL(s) (Optional comma-separated; studio art generated
                    if empty)
                  </label>
                  <input
                    type="text"
                    value={imageUrls}
                    onChange={(e) => setImageUrls(e.target.value)}
                    placeholder="/src/assets/images/hero_mobiles_tech_1796731980679.jpg"
                    className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Sizes (comma-separated, optional)
                    </label>
                    <input
                      type="text"
                      value={sizesInput}
                      onChange={(e) => setSizesInput(e.target.value)}
                      placeholder="S, M, L, XL"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Colors (comma-separated, optional)
                    </label>
                    <input
                      type="text"
                      value={colorsInput}
                      onChange={(e) => setColorsInput(e.target.value)}
                      placeholder="Matte Black, Emerald"
                      className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Product Description *
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe key specs, warranty, and box contents..."
                    className="w-full p-3 rounded-xl bg-white border border-[#E2E8F0] text-sm"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-semibold text-[#DC2626]">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-6 h-11 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors"
                >
                  Publish Product to Storefront
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
