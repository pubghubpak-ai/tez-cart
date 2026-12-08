import React, { useState } from 'react';
import { MessageCircle, Send, ShoppingBag } from 'lucide-react';
import { CATEGORIES, STORE_NAME, WHATSAPP_NUMBER } from '../config';
import { useStore } from '../context/StoreContext';
import type { CategoryName } from '../types';

export function Footer() {
  const { setCategory, setPolicy, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setEmail('');
    showToast('Subscribed! Watch your inbox for Pakistani flash drops.', 'success');
  };

  const handleCategoryClick = (cat: CategoryName) => {
    setCategory(cat);
    document
      .getElementById('products-section')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 mt-12 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Column 1: About TezKart */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#065F46] text-white flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </span>
              <span className="font-heading text-xl font-extrabold text-white tracking-tight">
                Tez<span className="text-emerald-400">Kart</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Pakistan&rsquo;s modern multi-category marketplace built for fast
              dispatch, authentic PKR pricing, and instant digital checkout via
              JazzCash, EasyPaisa, Raast & Cards.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                `Assalam o Alaikum ${STORE_NAME} Support!`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Support</span>
            </a>
          </div>

          {/* Column 2: Customer Care */}
          <div>
            <h3 className="font-heading text-sm font-bold text-white mb-3.5">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setPolicy('shipping')}
                  className="hover:text-white transition-colors"
                >
                  Shipping Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicy('returns')}
                  className="hover:text-white transition-colors"
                >
                  Return & Refund Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicy('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h3 className="font-heading text-sm font-bold text-white mb-3.5">
              Categories
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.name}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat.name)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter + Payments & Couriers */}
          <div className="space-y-4">
            <div>
              <h3 className="font-heading text-sm font-bold text-white mb-2">
                Flash Deal Alerts
              </h3>
              <p className="text-xs text-slate-400 mb-3">
                Get weekly PKR price drops & seasonal lawn launches.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-1.5">
                <div className="flex gap-1.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError('');
                    }}
                    placeholder="Enter your email"
                    aria-label="Newsletter email"
                    className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-400 focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="px-3.5 h-10 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-semibold flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                {emailError && (
                  <p className="text-[11px] text-red-400">{emailError}</p>
                )}
              </form>
            </div>

            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Payments & Couriers
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                JazzCash · EasyPaisa · Raast · Visa · Mastercard · TCS ·
                Leopards · PostEx
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>&copy; 2026 {STORE_NAME}. Made for Pakistan.</p>
          <p>All prices in Pakistani Rupees (PKR)</p>
        </div>
      </div>
    </footer>
  );
}
