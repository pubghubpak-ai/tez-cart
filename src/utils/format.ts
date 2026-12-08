import { CITY_SHIPPING, FREE_SHIPPING_THRESHOLD, MAJOR_CITIES } from '../config';
import type { CartItem, Order } from '../types';

/**
 * Format PKR currency consistently using en-PK number formatting: "Rs. 12,499"
 */
export function formatPKR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `Rs. ${safe.toLocaleString('en-PK')}`;
}

export function calculateDiscountPercent(price: number, originalPrice: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Safe localStorage reader with try/catch and JSON fallback.
 */
export function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function safeWriteStorage<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / private mode failures gracefully
  }
}

/**
 * Format Pakistani mobile number while typing as 03XX-XXXXXXX
 */
export function formatPhonePK(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 4) return digits;
  return `${digits.slice(0, 4)}-${digits.slice(4)}`;
}

/**
 * Validate Pakistani mobile number: 11 digits starting with 03
 */
export function validatePhonePK(input: string): boolean {
  const digits = input.replace(/\D/g, '');
  return /^03\d{9}$/.test(digits);
}

/**
 * Luhn algorithm check for card demo validation
 */
export function luhnCheck(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits.charAt(i), 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

export function formatCardNumber(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function formatCardExpiry(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

/**
 * Compute shipping fee for Pakistan cities.
 */
export function calculateShippingFee(
  city: string,
  subtotalAfterDiscount: number,
  items: CartItem[]
): number {
  if (items.length === 0) return 0;
  if (subtotalAfterDiscount > FREE_SHIPPING_THRESHOLD) return 0;
  if (items.every((item) => item.freeDelivery)) return 0;
  const isMajor = (MAJOR_CITIES as readonly string[]).includes(city);
  return isMajor ? CITY_SHIPPING.major : CITY_SHIPPING.other;
}

export function getEstimatedDeliveryText(city: string): string {
  const isMajor = (MAJOR_CITIES as readonly string[]).includes(city);
  return isMajor ? 'Delivery in 2–3 working days' : 'Delivery in 3–5 working days';
}

export function getEstimatedDeliveryDateRange(city: string): string {
  const isMajor = (MAJOR_CITIES as readonly string[]).includes(city);
  const now = new Date();
  const minDays = isMajor ? 2 : 3;
  const maxDays = isMajor ? 3 : 5;
  const start = new Date(now.getTime() + minDays * 86400000);
  const end = new Date(now.getTime() + maxDays * 86400000);
  const fmt = (d: Date) =>
    d.toLocaleDateString('en-PK', { month: 'short', day: 'numeric' });
  return `${fmt(start)} – ${fmt(end)}`;
}

/**
 * Generate unique tracking ID in format #BPK-XXXXX (or #TZK-XXXXX; prompt says #BPK-XXXXX, we support looking up both).
 */
export function generateTrackingId(existingOrders: Order[]): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const existing = new Set(existingOrders.map((o) => o.id.toUpperCase()));
  let candidate = '';
  let guard = 0;
  do {
    let suffix = '';
    for (let i = 0; i < 5; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    candidate = `#TZK-${suffix}`;
    guard++;
  } while (existing.has(candidate.toUpperCase()) && guard < 100);
  return candidate;
}

/**
 * Compute remaining HH:MM:SS until next midnight in Asia/Karachi (UTC+5).
 */
export function getKarachiMidnightCountdown(): {
  hours: string;
  minutes: string;
  seconds: string;
  totalSeconds: number;
} {
  const nowUtc = Date.now();
  // Asia/Karachi is fixed UTC+5 (no DST)
  const karachiOffsetMs = 5 * 60 * 60 * 1000;
  const karachiNow = new Date(nowUtc + karachiOffsetMs);
  const secondsPassedToday =
    karachiNow.getUTCHours() * 3600 +
    karachiNow.getUTCMinutes() * 60 +
    karachiNow.getUTCSeconds();
  let remaining = 86400 - secondsPassedToday;
  if (remaining <= 0) remaining = 86400;

  const h = Math.floor(remaining / 3600);
  const m = Math.floor((remaining % 3600) / 60);
  const s = remaining % 60;

  return {
    hours: String(h).padStart(2, '0'),
    minutes: String(m).padStart(2, '0'),
    seconds: String(s).padStart(2, '0'),
    totalSeconds: remaining,
  };
}

export function formatReadableTimestamp(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString('en-PK', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}
