/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CartDrawer } from './components/CartDrawer';
import { CategoryPills } from './components/CategoryPills';
import { CheckoutModal } from './components/CheckoutModal';
import { FlashDeals } from './components/FlashDeals';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PolicyModal } from './components/PolicyModal';
import { ProductGrid } from './components/ProductGrid';
import { QuickViewModal } from './components/QuickViewModal';
import { SellerAdmin } from './components/SellerAdmin';
import { ToastContainer } from './components/Toast';
import { WishlistDrawer } from './components/WishlistDrawer';
import { StoreProvider } from './context/StoreContext';

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        <AnnouncementBar />
        <Header />

        <main className="flex-1">
          <Hero />
          <CategoryPills />
          <FlashDeals />
          <ProductGrid />
        </main>

        <Footer />
        <MobileBottomNav />

        {/* Interactive Modals, Drawers & Toasts */}
        <QuickViewModal />
        <CartDrawer />
        <WishlistDrawer />
        <CheckoutModal />
        <SellerAdmin />
        <PolicyModal />
        <ToastContainer />
      </div>
    </StoreProvider>
  );
}
