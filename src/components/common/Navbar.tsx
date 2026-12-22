import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Menu, X, Store, Compass, Sparkles, LogOut } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useCartWishlist } from '../../context/CartWishlistContext';
import { LanguageToggle } from './LanguageToggle';
import { SearchBar } from './SearchBar';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const { user, role, logout, switchDemoRole } = useAuth();
  const { cartCount, wishlist } = useCartWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-parchment-50/95 backdrop-blur-md border-b border-parchment-300 shadow-sm transition-all">
      {/* Top micro bar for language & portal clarity with craft color accents */}
      <div className="bg-sand-100/90 text-charcoal-muted px-4 py-1.5 border-b border-sand-200 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-serif italic text-dullRed-700 font-medium">
              "{t.tagline}"
            </span>
            <span className="hidden md:inline text-sand-300">|</span>
            <span className="hidden md:inline text-[11px] text-charcoal-muted">
              {t.directFromMakers} • {t.zeroMiddlemen.split('.')[0]}
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Quick Demo Switcher with colourful craft pills */}
            <div className="hidden lg:flex items-center gap-1.5 text-[11px] bg-white/80 px-2.5 py-0.5 rounded-full border border-sand-200 shadow-xs">
              <span className="text-charcoal-muted font-medium">{t.switchRole}</span>
              <button 
                onClick={() => switchDemoRole('buyer')}
                className={`px-2 py-0.5 rounded-full transition-colors ${role === 'buyer' ? 'bg-mustard-500 text-white font-semibold shadow-xs' : 'hover:text-charcoal text-charcoal-muted'}`}
                style={role === 'buyer' ? { backgroundColor: '#E5A93C', color: '#FFFFFF' } : {}}
              >
                Buyer
              </button>
              <button 
                onClick={() => switchDemoRole('artisan')}
                className={`px-2 py-0.5 rounded-full transition-colors ${role === 'artisan' ? 'bg-[#264B38] text-white font-semibold shadow-xs' : 'hover:text-charcoal text-charcoal-muted'}`}
                style={role === 'artisan' ? { backgroundColor: '#264B38', color: '#FFFFFF' } : {}}
              >
                Artisan
              </button>
              <button 
                onClick={() => switchDemoRole('admin')}
                className={`px-2 py-0.5 rounded-full transition-colors ${role === 'admin' ? 'bg-[#2B4C7E] text-white font-semibold shadow-xs' : 'hover:text-charcoal text-charcoal-muted'}`}
                style={role === 'admin' ? { backgroundColor: '#2B4C7E', color: '#FFFFFF' } : {}}
              >
                Admin
              </button>
            </div>

            <LanguageToggle />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 py-2">
          {/* Exact Brand Identity Logo from Reference Picture */}
          <BrandLogo size="md" />

          {/* Desktop Search Bar */}
          <div className="hidden md:block flex-1 max-w-md mx-6">
            <SearchBar />
          </div>

          {/* Action Links */}
          <div className="hidden lg:flex items-center gap-5">
            <Link
              to="/explore"
              className="text-sm font-semibold text-charcoal hover:text-indigoCraft-600 flex items-center gap-1.5 transition-colors"
            >
              <Compass className="w-4 h-4 text-indigoCraft-600" />
              <span>{t.explore}</span>
            </Link>

            <Link
              to="/artisans"
              className="text-sm font-semibold text-charcoal hover:text-mustard-600 flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-mustard-600" />
              <span>{t.meetMakers}</span>
            </Link>

            <div className="h-5 w-px bg-parchment-300" />

            {/* Distinct Seller Entry Point with Earthy Green button */}
            <Link
              to={role === 'artisan' ? "/seller/dashboard" : "/seller/login"}
              className="px-4 py-2 rounded-full text-xs font-bold bg-earthyGreen-50 text-earthyGreen-700 border border-earthyGreen-300 hover:bg-earthyGreen-100 flex items-center gap-1.5 transition-all shadow-xs"
            >
              <Store className="w-4 h-4 text-earthyGreen-700" />
              <span>{role === 'artisan' ? t.sellerDashboard : t.sellOnKalaakriti}</span>
            </Link>

            {/* Wishlist Icon with Mustard hover */}
            <Link
              to="/wishlist"
              className="relative p-2 text-charcoal hover:text-dullRed-600 transition-colors"
              title={t.wishlist}
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-dullRed-600 text-white text-[10px] flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon with Indigo Blue badge */}
            <Link
              to="/cart"
              className="relative p-2 text-charcoal hover:text-indigoCraft-600 transition-colors"
              title={t.cart}
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigoCraft-600 text-white text-[10px] flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Account / User Menu */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-parchment-200/80 hover:bg-parchment-300 border border-parchment-300 text-xs font-semibold transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-dullRed-600 text-white flex items-center justify-center text-xs font-bold">
                    {user.fullName.charAt(0)}
                  </div>
                  <span className="max-w-[100px] truncate">{user.fullName}</span>
                </button>

                {userDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-parchment-200 py-2 z-50 text-xs"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-parchment-100">
                      <p className="font-semibold text-charcoal">{user.fullName}</p>
                      <p className="text-[11px] text-charcoal-muted truncate">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-mustard-100 text-mustard-800">
                        {user.role}
                      </span>
                    </div>

                    {user.role === 'artisan' && (
                      <>
                        <Link
                          to="/seller/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-parchment-50 text-charcoal font-medium"
                        >
                          {t.sellerDashboard}
                        </Link>
                        <Link
                          to="/seller/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-parchment-50 text-charcoal font-medium"
                        >
                          {t.ordersReceived}
                        </Link>
                        <Link
                          to="/seller/products/new"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-parchment-50 text-charcoal"
                        >
                          {t.addNewProduct}
                        </Link>
                        <Link
                          to="/seller/custom-orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-parchment-50 text-charcoal"
                        >
                          {t.customRequests}
                        </Link>
                        <Link
                          to="/seller/profile"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-parchment-50 text-charcoal"
                        >
                          {t.myProfile}
                        </Link>
                      </>
                    )}

                    {user.role === 'buyer' && (
                      <>
                        <Link
                          to="/buyer/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-parchment-50 text-charcoal"
                        >
                          {t.ordersReceived}
                        </Link>
                        <Link
                          to="/buyer/custom-requests"
                          onClick={() => setUserDropdownOpen(false)}
                          className="block px-4 py-2 hover:bg-parchment-50 text-charcoal"
                        >
                          {t.customRequests}
                        </Link>
                      </>
                    )}

                    {user.role === 'admin' && (
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="block px-4 py-2 hover:bg-parchment-50 text-indigoCraft-700 font-semibold"
                      >
                        Admin Curation
                      </Link>
                    )}

                    <div className="border-t border-parchment-100 mt-1">
                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                          navigate('/');
                        }}
                        className="w-full text-left px-4 py-2 text-dullRed-700 hover:bg-dullRed-50 flex items-center gap-1.5"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>{t.logout}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/buyer/login"
                  className="px-3.5 py-1.5 text-xs font-semibold text-charcoal hover:text-dullRed-600 transition-colors"
                >
                  {t.buyerLogin}
                </Link>
                <Link
                  to="/seller/login"
                  className="px-4 py-2 rounded-full text-xs font-semibold bg-dullRed-600 text-white hover:bg-dullRed-700 transition-all shadow-sm"
                  style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
                >
                  {t.artisanLogin}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link to="/cart" className="p-2 text-charcoal relative">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-dullRed-600 text-white text-[10px] flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-charcoal hover:text-dullRed-600 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="block md:hidden pb-3">
          <SearchBar />
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-parchment-100 border-t border-parchment-300 px-4 py-4 space-y-3">
          <Link
            to="/explore"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-charcoal border-b border-parchment-200"
          >
            {t.explore}
          </Link>
          <Link
            to="/artisans"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-charcoal border-b border-parchment-200"
          >
            {t.meetMakers}
          </Link>
          <Link
            to="/crafts"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-charcoal border-b border-parchment-200"
          >
            {t.craftHistory}
          </Link>
          <Link
            to="/regional"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-semibold text-charcoal border-b border-parchment-200"
          >
            {t.craftedAcrossIndia}
          </Link>
          <Link
            to={role === 'artisan' ? "/seller/dashboard" : "/seller/login"}
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 px-3 rounded-lg text-sm font-bold bg-earthyGreen-700 text-white text-center shadow-sm"
          >
            {role === 'artisan' ? t.sellerDashboard : t.sellOnKalaakriti}
          </Link>

          {/* Account status in mobile */}
          <div className="pt-2 border-t border-parchment-200">
            {user ? (
              <div className="space-y-2">
                <div className="text-xs text-charcoal-muted">
                  Signed in as <span className="font-bold text-charcoal">{user.fullName}</span> ({user.role})
                </div>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                    navigate('/');
                  }}
                  className="w-full text-center py-2 text-xs font-semibold text-dullRed-700 border border-dullRed-300 rounded-lg"
                >
                  {t.logout}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/buyer/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-xs text-center font-semibold bg-white border border-parchment-300 rounded-lg"
                >
                  {t.buyerLogin}
                </Link>
                <Link
                  to="/seller/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-xs text-center font-semibold bg-dullRed-600 text-white rounded-lg shadow-xs"
                  style={{ backgroundColor: '#B84A39', color: '#FFFFFF' }}
                >
                  {t.artisanLogin}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};