import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { TrackOrderModal } from './components/TrackOrderModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SizeGuidePage } from './pages/SizeGuidePage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { WebsiteIntroLoader } from './components/WebsiteIntroLoader';

// ScrollToTop helper on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

// Protected route wrapper for Admin Dashboard
const ProtectedAdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Main application content with route-aware layout
const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdminOrLogin =
    location.pathname.startsWith('/admin') || location.pathname === '/login';
  const isHomePage = location.pathname === '/';

  const [isTrackOrderOpen, setIsTrackOrderOpen] = useState(false);
  const [trackQuery, setTrackQuery] = useState('');

  useEffect(() => {
    const handleOpenTrack = (e: Event) => {
      const customEvent = e as CustomEvent<{ query?: string }>;
      setTrackQuery(customEvent.detail?.query || '');
      setIsTrackOrderOpen(true);
    };
    window.addEventListener('open_track_order_modal', handleOpenTrack);
    return () => window.removeEventListener('open_track_order_modal', handleOpenTrack);
  }, []);

  return (
    <div
      className={
        isAdminOrLogin
          ? 'min-h-screen bg-[#08080a]'
          : 'min-h-screen flex flex-col bg-[#FFF8F8] text-[#201A1C] selection:bg-[#8B1E2F] selection:text-white'
      }
    >
      <ScrollToTop />
      {!isAdminOrLogin && <WebsiteIntroLoader />}
      
      {/* Customer Storefront Navigation (Hidden on Admin & Login) */}
      {!isAdminOrLogin && (
        <Navbar
          overlay={isHomePage}
          onOpenTrackOrder={() => setIsTrackOrderOpen(true)}
        />
      )}

      <main className="flex-1">
        <Routes>
          {/* Customer Facing Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/size-guide" element={<SizeGuidePage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Admin & Auth Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <AdminDashboardPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      {/* Customer Storefront Footer & Overlays */}
      {!isAdminOrLogin && (
        <>
          <Footer onOpenTrackOrder={() => setIsTrackOrderOpen(true)} />
          <CartDrawer />
          <CheckoutModal />
          <WhatsAppFloatingButton />
          <TrackOrderModal
            isOpen={isTrackOrderOpen}
            onClose={() => setIsTrackOrderOpen(false)}
            initialQuery={trackQuery}
          />
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
