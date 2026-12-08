import React from 'react';
import {
  ArrowRight,
  CreditCard,
  RotateCcw,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { CategoryName } from '../types';
import { SafeImage } from './SafeImage';

const QUICK_DEALS: {
  title: string;
  subtitle: string;
  cta: string;
  category: CategoryName;
  image: string;
}[] = [
  {
    title: 'Up to 30% off Mobiles & Audio',
    subtitle: 'PTA-approved phones & ANC earbuds',
    cta: 'Shop Mobiles',
    category: 'Mobiles & Accessories',
    image: '/src/assets/images/electronics_smartwatch_audio_1796731981340.jpg',
  },
  {
    title: 'Lawn Collection 2026',
    subtitle: '3-Piece embroidered suits & kurtas',
    cta: 'Explore Fashion',
    category: 'Fashion',
    image: '/src/assets/images/fashion_lawn_kurta_1796731982561.jpg',
  },
  {
    title: 'Kitchen Essentials',
    subtitle: 'Air fryers, kettles & granite cookware',
    cta: 'Shop Kitchen',
    category: 'Home & Kitchen',
    image: '/src/assets/images/kitchen_airfryer_appliance_1796731982545.jpg',
  },
];

const TRUST_BADGES = [
  {
    icon: <CreditCard className="w-5 h-5 text-[#065F46] shrink-0" />,
    title: 'Secure Digital Payments',
    desc: 'JazzCash · EasyPaisa · Raast · Cards',
  },
  {
    icon: <Truck className="w-5 h-5 text-[#065F46] shrink-0" />,
    title: 'Nationwide Delivery',
    desc: 'TCS · Leopards · PostEx',
  },
  {
    icon: <RotateCcw className="w-5 h-5 text-[#065F46] shrink-0" />,
    title: '7-Day Easy Returns',
    desc: 'Hassle-free pickup & refund',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-[#065F46] shrink-0" />,
    title: '100% Authentic',
    desc: 'Verified Pakistani & global brands',
  },
];

export function Hero() {
  const { setCategory } = useStore();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleQuickDeal = (category: CategoryName) => {
    setCategory(category);
    scrollToSection('products-section');
  };

  return (
    <section id="top" className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 pb-4">
      {/* Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Main Hero Banner (~2/3 width) */}
        <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0B3B31] to-[#065F46] text-white border border-slate-800/40 shadow-sm flex flex-col md:flex-row items-stretch">
          <div className="flex-1 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-emerald-200 tracking-wide mb-3">
                Nationwide Marketplace · Karachi · Lahore · Islamabad
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl xl:text-[42px] font-extrabold leading-[1.12] tracking-tight text-white [text-wrap:balance] max-w-lg">
                Pakistan&rsquo;s Smartest Way to Shop
              </h1>
              <p className="mt-3.5 text-sm sm:text-base text-slate-200/95 max-w-md leading-relaxed">
                Authentic products. Fast nationwide delivery. Pay securely with JazzCash, EasyPaisa, Raast, or Cards across Pakistan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('products-section')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('flash-deals')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                <span>View Flash Deals</span>
              </button>
            </div>
          </div>

          <div className="md:w-[44%] lg:w-[46%] relative min-h-[220px] md:min-h-full bg-slate-900/40">
            <SafeImage
              src="/src/assets/images/hero_mobiles_tech_1796731980679.jpg"
              alt="Flagship smartphone, wireless earbuds, and power bank on travertine"
              eager
              className="w-full h-full object-cover"
            />
            <div className="hidden md:block absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#084537]/90 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Side Quick-Deal Cards (~1/3 width on desktop, horizontal snap row on mobile) */}
        <div className="lg:col-span-4 flex lg:flex-col gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1 lg:pb-0">
          {QUICK_DEALS.map((deal) => (
            <button
              key={deal.title}
              type="button"
              onClick={() => handleQuickDeal(deal.category)}
              className="snap-start min-w-[270px] sm:min-w-[300px] lg:min-w-0 flex-1 group bg-white border border-[#E2E8F0] rounded-2xl p-3.5 flex items-center gap-3.5 text-left hover:border-[#065F46]/40 hover:shadow-md transition-all duration-200"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100">
                <SafeImage
                  src={deal.image}
                  alt={deal.title}
                  width={160}
                  height={160}
                  eager
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#0F172A] leading-snug group-hover:text-[#065F46] transition-colors">
                  {deal.title}
                </div>
                <p className="text-xs text-[#64748B] mt-0.5 truncate">
                  {deal.subtitle}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] mt-2">
                  <span>{deal.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Slim Row of 4 Pakistani Trust Badges */}
      <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
        {TRUST_BADGES.map((badge) => (
          <div
            key={badge.title}
            className="bg-white border border-[#E2E8F0] rounded-xl px-4 py-3 flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
              {badge.icon}
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] truncate">
                {badge.title}
              </div>
              <div className="text-[11px] sm:text-xs text-[#64748B] truncate">
                {badge.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
