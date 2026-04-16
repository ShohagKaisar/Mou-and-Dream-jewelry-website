'use client';

import { useNavigationStore } from '@/store/useNavigationStore';
import { useCartStore } from '@/store/useCartStore';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import HomePage from '@/components/home/HomePage';
import ProductListPage from '@/components/product/ProductListPage';
import ProductDetailPage from '@/components/product/ProductDetailPage';
import CheckoutPage from '@/components/cart/CheckoutPage';
import AuthPage from '@/components/user/AuthPage';
import UserProfilePage from '@/components/user/UserProfilePage';
import AdminPanel from '@/components/admin/AdminPanel';
import { AnimatePresence, motion } from 'framer-motion';

function AppContent() {
  const { currentPage } = useNavigationStore();
  const { isOpen: isCartOpen } = useCartStore();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'products':
        return <ProductListPage />;
      case 'product-detail':
        return <ProductDetailPage />;
      case 'cart':
        return <HomePage />; // Cart opens as drawer overlay
      case 'checkout':
        return <CheckoutPage />;
      case 'auth':
        return <AuthPage />;
      case 'profile':
      case 'orders':
      case 'order-detail':
        return <UserProfilePage />;
      case 'admin':
      case 'admin-products':
      case 'admin-categories':
      case 'admin-orders':
      case 'admin-analytics':
        return <AdminPanel />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

export default function Home() {
  return <AppContent />;
}
