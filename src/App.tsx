import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ProtectedRoute } from './components/common/ProtectedRoute';

// Buyer Pages
import { HomePage } from './pages/buyer/HomePage';
import { ExplorePage } from './pages/buyer/ExplorePage';
import { ProductDetailPage } from './pages/buyer/ProductDetailPage';
import { ArtisansDirectoryPage } from './pages/buyer/ArtisansDirectoryPage';
import { ArtisanDetailPage } from './pages/buyer/ArtisanDetailPage';
import { RegionalExplorePage } from './pages/buyer/RegionalExplorePage';
import { CraftStoriesPage } from './pages/buyer/CraftStoriesPage';
import { CartPage } from './pages/buyer/CartPage';
import { WishlistPage } from './pages/buyer/WishlistPage';
import { BuyerLoginPage } from './pages/buyer/BuyerLoginPage';
import { BuyerRegisterPage } from './pages/buyer/BuyerRegisterPage';
import { BuyerOrdersPage } from './pages/buyer/BuyerOrdersPage';
import { BuyerCustomRequestsPage } from './pages/buyer/BuyerCustomRequestsPage';

// Seller Pages
import { SellerLoginPage } from './pages/seller/SellerLoginPage';
import { SellerRegisterPage } from './pages/seller/SellerRegisterPage';
import { SellerDashboardPage } from './pages/seller/SellerDashboardPage';
import { SellerOrdersPage } from './pages/seller/SellerOrdersPage';
import { SellerProductsPage } from './pages/seller/SellerProductsPage';
import { SellerNewProductPage } from './pages/seller/SellerNewProductPage';
import { SellerCustomOrdersPage } from './pages/seller/SellerCustomOrdersPage';
import { SellerProfilePage } from './pages/seller/SellerProfilePage';
import { SellerSupportPage } from './pages/seller/SellerSupportPage';

// Admin Pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

export const App: React.FC = () => {
  const location = useLocation();
  const isSellerPortal = location.pathname.startsWith('/seller') && !['/seller/login', '/seller/register'].includes(location.pathname);
  const isAdminPortal = location.pathname.startsWith('/admin') && location.pathname !== '/admin/login';

  return (
    <div className="min-h-screen flex flex-col bg-parchment-50 text-charcoal">
      {/* Show main buyer navbar unless inside isolated seller or admin dashboard */}
      {!isSellerPortal && !isAdminPortal && <Navbar />}

      <main className="flex-1">
        <Routes>
          {/* Buyer Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/artisans" element={<ArtisansDirectoryPage />} />
          <Route path="/artisan/:id" element={<ArtisanDetailPage />} />
          <Route path="/regional" element={<RegionalExplorePage />} />
          <Route path="/crafts" element={<CraftStoriesPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />

          {/* Buyer Auth & Account */}
          <Route path="/buyer/login" element={<BuyerLoginPage />} />
          <Route path="/buyer/register" element={<BuyerRegisterPage />} />
          <Route path="/buyer/orders" element={<BuyerOrdersPage />} />
          <Route path="/buyer/custom-requests" element={<BuyerCustomRequestsPage />} />

          {/* Seller / Artisan Portal */}
          <Route path="/seller/login" element={<SellerLoginPage />} />
          <Route path="/seller/register" element={<SellerRegisterPage />} />
          <Route
            path="/seller/dashboard"
            element={
              <ProtectedRoute allowedRoles={['artisan']}>
                <SellerDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/orders"
            element={
              <ProtectedRoute allowedRoles={['artisan']}>
                <SellerOrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/products"
            element={
              <ProtectedRoute allowedRoles={['artisan']}>
                <SellerProductsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/products/new"
            element={
              <ProtectedRoute allowedRoles={['artisan']}>
                <SellerNewProductPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/custom-orders"
            element={
              <ProtectedRoute allowedRoles={['artisan']}>
                <SellerCustomOrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/profile"
            element={
              <ProtectedRoute allowedRoles={['artisan']}>
                <SellerProfilePage />
              </ProtectedRoute>
            }
          />
          <Route path="/seller/support" element={<SellerSupportPage />} />

          {/* Admin Portal */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      {/* Show main footer on public/buyer routes */}
      {!isSellerPortal && !isAdminPortal && <Footer />}
    </div>
  );
};

export default App;