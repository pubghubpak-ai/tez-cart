import React, { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Loader2,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Wallet,
  X,
} from 'lucide-react';
import {
  ALL_CITIES,
  COURIERS,
  PAYMENT_ACCOUNTS,
  STORE_NAME,
  WHATSAPP_NUMBER,
} from '../config';
import { useStore } from '../context/StoreContext';
import type { Order, PaymentMethod } from '../types';
import {
  calculateShippingFee,
  formatCardExpiry,
  formatCardNumber,
  formatPKR,
  formatPhonePK,
  generateTrackingId,
  getEstimatedDeliveryDateRange,
  luhnCheck,
  validatePhonePK,
} from '../utils/format';
import { SafeImage } from './SafeImage';

const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  label: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'jazzcash',
    label: 'JazzCash',
    desc: 'Instant mobile wallet transfer',
    icon: <Smartphone className="w-5 h-5 text-[#DC2626]" />,
  },
  {
    id: 'easypaisa',
    label: 'EasyPaisa',
    desc: 'Pay via EasyPaisa app or shop',
    icon: <Wallet className="w-5 h-5 text-[#16A34A]" />,
  },
  {
    id: 'raast',
    label: 'Raast / IBFT Bank Transfer',
    desc: 'Zero-fee instant Pakistani bank transfer',
    icon: <Building2 className="w-5 h-5 text-[#0F172A]" />,
  },
  {
    id: 'card',
    label: 'Visa / Mastercard',
    desc: 'Debit or credit card (Demo checkout)',
    icon: <CreditCard className="w-5 h-5 text-[#2563EB]" />,
  },
];

export function CheckoutModal() {
  const {
    state,
    promoDiscount,
    closeCheckout,
    placeOrder,
    showToast,
  } = useStore();

  const isBuyNow = Boolean(state.buyNowItem);
  const checkoutItems = useMemo(
    () => (state.buyNowItem ? [state.buyNowItem] : state.cart),
    [state.buyNowItem, state.cart]
  );

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('jazzcash');
  const [transactionId, setTransactionId] = useState('');

  // Card demo fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  if (!state.isCheckoutOpen) return null;

  const subtotal = checkoutItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const appliedDiscount = isBuyNow ? 0 : promoDiscount;
  const subtotalAfterDiscount = Math.max(0, subtotal - appliedDiscount);
  const shipping = calculateShippingFee(
    city,
    subtotalAfterDiscount,
    checkoutItems
  );
  const total = subtotalAfterDiscount + shipping;

  // Field Validations
  const nameError =
    fullName.trim().length < 3 ? 'Enter your full name (min 3 characters).' : '';
  const phoneError = !validatePhonePK(phone)
    ? 'Enter a valid 11-digit Pakistani mobile number starting with 03 (e.g. 0300-1234567).'
    : '';
  const emailError =
    email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? 'Enter a valid email address.'
      : '';
  const addressError =
    address.trim().length < 10
      ? 'Enter your complete house, street, and sector/area address.'
      : '';

  let cardErrors: Record<string, string> = {};
  if (paymentMethod === 'card') {
    if (!luhnCheck(cardNumber)) {
      cardErrors.number = 'Enter a valid card number (Luhn check failed).';
    }
    const expMatch = cardExpiry.match(/^(\d{2})\/(\d{2})$/);
    if (!expMatch || Number(expMatch[1]) < 1 || Number(expMatch[1]) > 12) {
      cardErrors.expiry = 'Enter valid MM/YY.';
    }
    if (!/^\d{3,4}$/.test(cardCvv)) {
      cardErrors.cvv = 'Enter 3 or 4 digit CVV.';
    }
    if (cardName.trim().length < 3) {
      cardErrors.name = 'Enter name printed on card.';
    }
  }

  const isFormValid =
    checkoutItems.length > 0 &&
    !nameError &&
    !phoneError &&
    !emailError &&
    !addressError &&
    Object.keys(cardErrors).length === 0;

  const handleCopyAccount = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      showToast('Account number copied!', 'success');
    } catch {
      showToast(`Account: ${val}`, 'info');
    }
  };

  const handleCopyOrderRef = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(true);
      showToast(`Order Reference ${id} copied!`, 'success');
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      showToast(`Order Reference: ${id}`, 'info');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      address: true,
      cardNumber: true,
      cardExpiry: true,
      cardCvv: true,
      cardName: true,
    });
    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const trackingId = generateTrackingId(state.orders);
      const courier = COURIERS[Math.floor(Math.random() * COURIERS.length)];
      const now = new Date().toISOString();
      const newOrder: Order = {
        id: trackingId,
        createdAt: now,
        estimatedDelivery: getEstimatedDeliveryDateRange(city),
        courier,
        customer: {
          fullName: fullName.trim(),
          phone,
          email: email.trim() || undefined,
          city,
          address: address.trim(),
          notes: notes.trim() || undefined,
        },
        items: checkoutItems,
        subtotal,
        discount: appliedDiscount,
        promoCode: isBuyNow ? undefined : (state.promoCode ?? undefined),
        shipping,
        total,
        paymentMethod,
        transactionId: transactionId.trim() || undefined,
        status: 'Order Placed',
        timeline: [
          {
            status: 'Order Placed',
            timestamp: now,
            note: `Order placed via ${
              PAYMENT_OPTIONS.find((p) => p.id === paymentMethod)?.label ??
              paymentMethod
            }.`,
          },
        ],
      };

      placeOrder(newOrder, !isBuyNow);
      setPlacedOrder(newOrder);
      setIsSubmitting(false);
    }, 600);
  };

  const handleWhatsAppConfirm = (order: Order) => {
    const itemLines = order.items
      .map(
        (i) =>
          `• ${i.title} x${i.quantity} (${formatPKR(i.price * i.quantity)})`
      )
      .join('\n');
    const msg = `Assalam o Alaikum ${STORE_NAME}! I just placed order *${order.id}*:\n\n${itemLines}\n\n*Total:* ${formatPKR(
      order.total
    )}\n*City:* ${order.customer.city}\n*Phone:* ${
      order.customer.phone
    }\n\nPlease confirm dispatch.`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={() => {
        if (!isSubmitting) {
          setPlacedOrder(null);
          closeCheckout();
        }
      }}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#065F46]" />
            <h2 className="font-heading text-lg font-extrabold text-[#0F172A]">
              {placedOrder ? 'Order Confirmed' : 'Secure Pakistani Checkout'}
            </h2>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => {
              setPlacedOrder(null);
              closeCheckout();
            }}
            aria-label="Close checkout"
            className="p-2 rounded-xl text-slate-500 hover:text-[#0F172A] hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success View vs Checkout Form */}
        {placedOrder ? (
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center mx-auto mb-4 animate-pop-check">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-heading text-2xl font-extrabold text-[#0F172A]">
              Shukriya, {placedOrder.customer.fullName}!
            </h3>
            <p className="text-sm text-[#64748B] mt-2">
              Your order has been received and will be dispatched via{' '}
              <strong className="text-[#0F172A]">{placedOrder.courier}</strong>.
            </p>

            {/* Order Reference Card */}
            <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-[#E2E8F0] inline-flex flex-col sm:flex-row items-center gap-3">
              <div className="text-left">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Order Reference
                </div>
                <div className="font-mono text-xl font-extrabold text-[#065F46] tracking-wide">
                  {placedOrder.id}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopyOrderRef(placedOrder.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 transition-colors"
              >
                {copiedId ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left bg-white border border-[#E2E8F0] rounded-2xl p-4 text-xs">
              <div>
                <div className="text-[#64748B]">Estimated Delivery</div>
                <div className="font-bold text-[#0F172A] mt-0.5">
                  {placedOrder.estimatedDelivery}
                </div>
              </div>
              <div>
                <div className="text-[#64748B]">City & Phone</div>
                <div className="font-bold text-[#0F172A] mt-0.5">
                  {placedOrder.customer.city} · {placedOrder.customer.phone}
                </div>
              </div>
              <div>
                <div className="text-[#64748B]">Total Amount</div>
                <div className="font-bold text-[#0F172A] mt-0.5 tabular-nums">
                  {formatPKR(placedOrder.total)}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleWhatsAppConfirm(placedOrder)}
                className="w-full sm:w-auto px-5 h-11 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Confirmation on WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlacedOrder(null);
                  closeCheckout();
                }}
                className="w-full sm:w-auto px-5 h-11 rounded-xl border border-slate-200 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="flex-1 overflow-y-auto p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left Form */}
            <div className="lg:col-span-7 space-y-6">
              {/* Shipping Details */}
              <section className="space-y-4">
                <h3 className="font-heading text-base font-bold text-[#0F172A]">
                  1. Delivery Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Full Name <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      onBlur={() =>
                        setTouched((t) => ({ ...t, fullName: true }))
                      }
                      placeholder="e.g. Muhammad Ahmed"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#E2E8F0] text-sm"
                    />
                    {touched.fullName && nameError && (
                      <p className="text-[11px] text-[#DC2626] mt-1">
                        {nameError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Mobile Number <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(formatPhonePK(e.target.value))}
                      onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                      placeholder="03XX-XXXXXXX"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#E2E8F0] text-sm tabular-nums"
                    />
                    {touched.phone && phoneError && (
                      <p className="text-[11px] text-[#DC2626] mt-1">
                        {phoneError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      City <span className="text-[#DC2626]">*</span>
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-[#E2E8F0] text-sm bg-white"
                    >
                      {ALL_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      placeholder="name@example.com"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#E2E8F0] text-sm"
                    />
                    {touched.email && emailError && (
                      <p className="text-[11px] text-[#DC2626] mt-1">
                        {emailError}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Full Street Address <span className="text-[#DC2626]">*</span>
                  </label>
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, address: true }))}
                    placeholder="House / Flat #, Street #, Sector / Phase, Landmark"
                    className="w-full p-3 rounded-xl border border-[#E2E8F0] text-sm"
                  />
                  {touched.address && addressError && (
                    <p className="text-[11px] text-[#DC2626] mt-1">
                      {addressError}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Order Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Call before delivery, deliver after 2 PM"
                    className="w-full h-10 px-3.5 rounded-xl border border-[#E2E8F0] text-sm"
                  />
                </div>
              </section>

              {/* Payment Method */}
              <section className="space-y-3 pt-2 border-t border-slate-200">
                <h3 className="font-heading text-base font-bold text-[#0F172A]">
                  2. Payment Method
                </h3>

                <div className="space-y-2">
                  {PAYMENT_OPTIONS.map((opt) => {
                    const selected = paymentMethod === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#065F46] bg-emerald-50/40'
                            : 'border-[#E2E8F0] bg-white hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment-method"
                          checked={selected}
                          onChange={() => setPaymentMethod(opt.id)}
                          className="accent-[#065F46] mt-1 w-4 h-4 shrink-0"
                        />
                        <div className="mt-0.5 shrink-0">{opt.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-[#0F172A]">
                            {opt.label}
                          </div>
                          <div className="text-xs text-[#64748B]">
                            {opt.desc}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {/* Method-Specific Details */}
                {(paymentMethod === 'jazzcash' ||
                  paymentMethod === 'easypaisa' ||
                  paymentMethod === 'raast') && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-[#E2E8F0] space-y-3 text-xs">
                    <div className="font-bold text-[#0F172A] text-sm">
                      {PAYMENT_ACCOUNTS[paymentMethod].title}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-slate-200">
                      <div>
                        <div className="text-[#64748B]">
                          Account Title:{' '}
                          <strong className="text-[#0F172A]">
                            {PAYMENT_ACCOUNTS[paymentMethod].accountTitle}
                          </strong>
                        </div>
                        {PAYMENT_ACCOUNTS[paymentMethod].bankName && (
                          <div className="text-[#64748B] mt-0.5">
                            {PAYMENT_ACCOUNTS[paymentMethod].bankName}
                          </div>
                        )}
                        <div className="font-mono text-sm font-bold text-[#065F46] mt-0.5">
                          {PAYMENT_ACCOUNTS[paymentMethod].accountNumber}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyAccount(
                            PAYMENT_ACCOUNTS[paymentMethod].accountNumber
                          )
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 font-semibold text-[#0F172A]"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </button>
                    </div>
                    <p className="text-[#64748B]">
                      {PAYMENT_ACCOUNTS[paymentMethod].instructions}
                    </p>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                        Transaction ID / TID (Optional)
                      </label>
                      <input
                        type="text"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        placeholder="e.g. TID-98412054"
                        className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-xs"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-[#E2E8F0] space-y-3">
                    <div className="text-xs font-medium text-[#065F46] bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                      Demo Checkout Notice: Card validation uses Luhn check for
                      testing. No real payment is charged.
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                        Card Number
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(formatCardNumber(e.target.value))
                        }
                        onBlur={() =>
                          setTouched((t) => ({ ...t, cardNumber: true }))
                        }
                        placeholder="4242 4242 4242 4242"
                        className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-sm font-mono"
                      />
                      {touched.cardNumber && cardErrors.number && (
                        <p className="text-[11px] text-[#DC2626] mt-1">
                          {cardErrors.number}
                        </p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                          Expiry (MM/YY)
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardExpiry}
                          onChange={(e) =>
                            setCardExpiry(formatCardExpiry(e.target.value))
                          }
                          onBlur={() =>
                            setTouched((t) => ({ ...t, cardExpiry: true }))
                          }
                          placeholder="08/29"
                          className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-sm font-mono"
                        />
                        {touched.cardExpiry && cardErrors.expiry && (
                          <p className="text-[11px] text-[#DC2626] mt-1">
                            {cardErrors.expiry}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                          CVV
                        </label>
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={cardCvv}
                          onChange={(e) =>
                            setCardCvv(e.target.value.replace(/\D/g, ''))
                          }
                          onBlur={() =>
                            setTouched((t) => ({ ...t, cardCvv: true }))
                          }
                          placeholder="123"
                          className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-sm font-mono"
                        />
                        {touched.cardCvv && cardErrors.cvv && (
                          <p className="text-[11px] text-[#DC2626] mt-1">
                            {cardErrors.cvv}
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        onBlur={() =>
                          setTouched((t) => ({ ...t, cardName: true }))
                        }
                        placeholder="Name on card"
                        className="w-full h-10 px-3 rounded-xl bg-white border border-[#E2E8F0] text-sm"
                      />
                      {touched.cardName && cardErrors.name && (
                        <p className="text-[11px] text-[#DC2626] mt-1">
                          {cardErrors.name}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </section>
            </div>

            {/* Right: Live Order Summary */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 border border-[#E2E8F0] rounded-2xl p-5 space-y-4 sticky top-0">
                <h3 className="font-heading text-base font-bold text-[#0F172A]">
                  Order Summary ({checkoutItems.length})
                </h3>

                <ul className="divide-y divide-slate-200 max-h-60 overflow-y-auto pr-1">
                  {checkoutItems.map((item) => (
                    <li
                      key={item.key}
                      className="py-2.5 flex items-center gap-3 text-xs"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        width={96}
                        height={72}
                        className="w-14 h-11 object-cover rounded-lg border border-slate-200 bg-white shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-[#0F172A] truncate">
                          {item.title}
                        </div>
                        <div className="text-[#64748B]">
                          Qty: {item.quantity}
                          {item.selectedSize ? ` · ${item.selectedSize}` : ''}
                          {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                        </div>
                      </div>
                      <div className="font-bold text-[#0F172A] tabular-nums shrink-0">
                        {formatPKR(item.price * item.quantity)}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 pt-3 border-t border-slate-200 text-sm tabular-nums">
                  <div className="flex justify-between text-[#64748B]">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#0F172A]">
                      {formatPKR(subtotal)}
                    </span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-[#16A34A]">
                      <span>Promo ({state.promoCode})</span>
                      <span className="font-semibold">
                        -{formatPKR(appliedDiscount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#64748B]">
                    <span>Shipping to {city}</span>
                    <span className="font-medium text-[#0F172A]">
                      {shipping === 0 ? 'FREE' : formatPKR(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200 text-lg font-extrabold text-[#0F172A]">
                    <span>Payable Total</span>
                    <span>{formatPKR(total)}</span>
                  </div>
                </div>

                {!isFormValid && (
                  <p className="text-[11px] text-[#64748B]">
                    Complete required Name, 03XX Phone, Address{paymentMethod === 'card' ? ', and Card details' : ''} to place order.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Confirming Order...</span>
                    </>
                  ) : (
                    <span>Place Order · {formatPKR(total)}</span>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
